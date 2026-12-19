#!/usr/bin/env python3
"""
Servidor de visao YOLO para o OpenPnP.

O OpenPnP continua dono da camera e da maquina. Um script dentro do OpenPnP
captura o frame, envia para ca por HTTP (POST /detect) e recebe de volta a
posicao do componente / desenho da PCB em pixels. Este servidor NAO abre a
webcam (ela fica com o OpenPnP), entao nao ha conflito de camera.

Exemplos:
  python yolo_server.py --detector opencv                  # sem YOLO, para testar a comunicacao
  python yolo_server.py --detector yolo --weights best.pt --comp-class resistor --pad-class pad
  python yolo_server.py --detector yolo --weights yoloe-11s-seg.pt --comp-class "smd resistor" --pad-class "drawn rectangle"
  python yolo_server.py --detector yolo --weights yolov8s-worldv2.pt --comp-class "smd resistor" --pad-class "drawn rectangle"

Painel de depuracao: http://127.0.0.1:8000/
"""
import argparse
import json
import threading
import time
from pathlib import Path

import cv2
import numpy as np
import uvicorn
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import HTMLResponse, JSONResponse, Response

MODES = ("component", "pcb")

# filtros do detector OpenCV (area = fracao da ROI, razao = lado maior / lado menor)
CV_FILTERS = {
    "component": dict(min_a=0.0015, max_a=0.30, rmin=1.15, rmax=3.5, thin=False),
    "pcb":       dict(min_a=0.02,   max_a=0.85, rmin=1.0,  rmax=5.0, thin=True),
}
CV_ROI_FRAC = 0.7


# ======================= geometria =======================
def long_axis_angle(rect):
    """Angulo do eixo maior de um cv2.RotatedRect, em graus, no intervalo (-90, 90].
    Referencial da IMAGEM: x para a direita, y para baixo."""
    _, (rw, rh), ang = rect
    if rw < rh:
        ang += 90
    ang %= 180
    return ang - 180 if ang > 90 else ang


def make_det(label, conf, pts, angle, size):
    """Monta o dicionario de uma deteccao a partir de 4 pontos (poligono orientado)."""
    pts = np.asarray(pts, dtype=np.float32).reshape(-1, 2)
    cx, cy = pts.mean(axis=0)
    return dict(label=label, conf=float(conf), px=float(cx), py=float(cy),
                angle=float(angle), width_px=float(size[0]), height_px=float(size[1]),
                pts=[[float(x), float(y)] for x, y in pts])


# ======================= detectores =======================
def _find_rect(roi, min_a, max_a, rmin, rmax, thin):
    gray = cv2.GaussianBlur(cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY), (5, 5), 0)
    _, th = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    h, w = gray.shape
    k = np.ones((3, 3), np.uint8)
    best = None
    for m in (th, cv2.bitwise_not(th)):
        m = cv2.dilate(m, k, iterations=2) if thin else cv2.morphologyEx(m, cv2.MORPH_OPEN, k)
        cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        for c in cnts:
            area = cv2.contourArea(c)
            if not (min_a * h * w <= area <= max_a * h * w):
                continue
            x, y, bw, bh = cv2.boundingRect(c)
            if x <= 2 or y <= 2 or x + bw >= w - 2 or y + bh >= h - 2:
                continue
            rect = cv2.minAreaRect(c)
            (_, _), (rw, rh), _ = rect
            if min(rw, rh) < 1:
                continue
            ratio = max(rw, rh) / min(rw, rh)
            fill = area / (rw * rh)
            if rmin <= ratio <= rmax and fill > 0.8 and (best is None or area > best[0]):
                best = (area, rect)
    return best[1] if best else None


class OpenCVDetector:
    """Detector classico do OpenCV. Serve para testar a comunicacao com o OpenPnP."""
    name = "OpenCV (classico)"

    def detect(self, frame, mode):
        H, W = frame.shape[:2]
        x0, y0 = int(W * (1 - CV_ROI_FRAC) / 2), int(H * (1 - CV_ROI_FRAC) / 2)
        roi = frame[y0:H - y0, x0:W - x0]
        rect = _find_rect(roi, **CV_FILTERS[mode])
        if rect is None:
            return []
        pts = cv2.boxPoints(rect) + [x0, y0]
        rw, rh = rect[1]
        return [make_det(mode, 1.0, pts, long_axis_angle(rect), (max(rw, rh), min(rw, rh)))]


class YoloDetector:
    """YOLO treinado (best.pt) ou open-vocabulary (YOLOE / YOLO-World).
    Aceita modelos de deteccao (caixa), segmentacao (mascara) e OBB (caixa rotacionada);
    quanto mais informacao de forma o modelo der, melhor o angulo."""

    def __init__(self, weights, comp_names, pad_names, conf, imgsz=None, device=None):
        low = Path(weights).name.lower()
        self.conf, self.imgsz, self.device = conf, imgsz, device
        self.names = {"component": [n.lower() for n in comp_names],
                      "pcb": [n.lower() for n in pad_names]}
        prompts = comp_names + pad_names
        if "yoloe" in low:
            from ultralytics import YOLOE
            self.model = YOLOE(weights)
            self.model.set_classes(prompts, self.model.get_text_pe(prompts))
        elif "world" in low:
            from ultralytics import YOLOWorld
            self.model = YOLOWorld(weights)
            self.model.set_classes(prompts)
        else:
            from ultralytics import YOLO
            self.model = YOLO(weights)
        self.name = f"YOLO ({Path(weights).name})"

    def _wanted(self, cname, mode):
        names = self.names[mode]
        return "*" in names or cname in names

    def detect(self, frame, mode):
        kw = dict(conf=self.conf, verbose=False)
        if self.imgsz:
            kw["imgsz"] = self.imgsz
        if self.device:
            kw["device"] = self.device
        r = self.model.predict(frame, **kw)[0]
        out = []
        names = r.names

        if getattr(r, "obb", None) is not None and len(r.obb):          # modelo OBB
            cls, conf = r.obb.cls.tolist(), r.obb.conf.tolist()
            polys = r.obb.xyxyxyxy.cpu().numpy()
            for c, cf, poly in zip(cls, conf, polys):
                cname = str(names[int(c)]).lower()
                if self._wanted(cname, mode):
                    rect = cv2.minAreaRect(poly.astype(np.float32))
                    out.append(make_det(cname, cf, cv2.boxPoints(rect), long_axis_angle(rect),
                                        (max(rect[1]), min(rect[1]))))
            return out

        masks = r.masks.xy if getattr(r, "masks", None) is not None else None
        for i, b in enumerate(r.boxes):
            cname = str(names[int(b.cls)]).lower()
            if not self._wanted(cname, mode):
                continue
            cf = float(b.conf)
            if masks is not None and len(masks[i]) >= 3:                 # segmentacao -> angulo real
                rect = cv2.minAreaRect(np.asarray(masks[i], np.float32))
                if min(rect[1]) >= 1:
                    out.append(make_det(cname, cf, cv2.boxPoints(rect), long_axis_angle(rect),
                                        (max(rect[1]), min(rect[1]))))
                    continue
            x1, y1, x2, y2 = [float(v) for v in b.xyxy[0].tolist()]      # so caixa -> 0 ou 90 graus
            w, h = x2 - x1, y2 - y1
            out.append(make_det(cname, cf, [[x1, y1], [x2, y1], [x2, y2], [x1, y2]],
                                0.0 if w >= h else 90.0, (max(w, h), min(w, h))))
        return out


# ======================= estado + desenho =======================
class State:
    def __init__(self, detector, select, max_size_frac=0.3, min_size_px=8):
        self.detector, self.select = detector, select
        self.max_size_frac, self.min_size_px = max_size_frac, min_size_px
        self.lock = threading.Lock()
        self.last_jpeg = None
        self.last_json = {"found": False, "note": "nenhuma deteccao ainda"}
        self.count = 0


def choose(dets, W, H, select):
    if not dets:
        return None
    if select == "conf":
        return max(dets, key=lambda d: d["conf"])
    # "center": o mais proximo do centro da imagem (a camera ja esta sobre o alvo)
    return min(dets, key=lambda d: (d["px"] - W / 2) ** 2 + (d["py"] - H / 2) ** 2)


def annotate(frame, dets, chosen, mode, ms):
    out = frame.copy()
    H, W = out.shape[:2]
    cv2.drawMarker(out, (W // 2, H // 2), (255, 255, 0), cv2.MARKER_CROSS, 30, 1)
    for d in dets:
        pts = np.array(d["pts"], np.int32)
        cv2.polylines(out, [pts], True, (0, 160, 255), 1)
    if chosen:
        pts = np.array(chosen["pts"], np.int32)
        cv2.polylines(out, [pts], True, (0, 255, 0), 3)
        c = (int(chosen["px"]), int(chosen["py"]))
        cv2.circle(out, c, 5, (0, 255, 0), -1)
        cv2.line(out, (W // 2, H // 2), c, (0, 255, 0), 1)
        txt = f"{mode}: {chosen['label']} {chosen['conf']:.2f}  ang={chosen['angle']:.1f}"
    else:
        txt = f"{mode}: nada encontrado"
    cv2.putText(out, f"{txt}  ({ms:.0f} ms)", (16, 32), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0) if chosen else (0, 0, 255), 2)
    if out.shape[1] > 960:
        s = 960 / out.shape[1]
        out = cv2.resize(out, (960, int(out.shape[0] * s)))
    return out


# ======================= app =======================
def build_app(state: State) -> FastAPI:
    app = FastAPI(title="YOLO bridge para OpenPnP")

    @app.get("/health")
    def health():
        return {"ok": True, "detector": state.detector.name, "detections_served": state.count}

    @app.post("/detect")
    async def detect(request: Request, mode: str = "component"):
        if mode not in MODES:
            raise HTTPException(400, f"mode deve ser um de {MODES}")
        data = await request.body()
        if not data:
            raise HTTPException(400, "corpo vazio: envie a imagem (JPEG/PNG) no corpo do POST")
        frame = cv2.imdecode(np.frombuffer(data, np.uint8), cv2.IMREAD_COLOR)
        if frame is None:
            raise HTTPException(400, "nao consegui decodificar a imagem")
        H, W = frame.shape[:2]
        t0 = time.perf_counter()
        with state.lock:                                  # uma inferencia por vez
            dets = state.detector.detect(frame, mode)
        # descarta o que e grande ou pequeno demais (fita inteira, borda da imagem, ruido)
        dets = [d for d in dets
                if state.min_size_px <= d["width_px"] <= state.max_size_frac * W]
        chosen = choose(dets, W, H, state.select)
        ms = (time.perf_counter() - t0) * 1000
        res = dict(found=chosen is not None, mode=mode, image=dict(w=W, h=H), ms=round(ms, 1),
                   detector=state.detector.name, n_detections=len(dets))
        if chosen:
            res.update(chosen)
        res["detections"] = dets
        ok, buf = cv2.imencode(".jpg", annotate(frame, dets, chosen, mode, ms), [cv2.IMWRITE_JPEG_QUALITY, 85])
        if ok:
            state.last_jpeg = buf.tobytes()
        state.last_json = res
        state.count += 1
        return res

    @app.get("/last.jpg")
    def last_jpg():
        if state.last_jpeg is None:
            raise HTTPException(404, "ainda nao ha imagem")
        return Response(state.last_jpeg, media_type="image/jpeg")

    @app.get("/last.json")
    def last_json():
        return JSONResponse({k: v for k, v in state.last_json.items() if k != "detections"})

    @app.get("/", response_class=HTMLResponse)
    def index():
        return INDEX_HTML

    return app


INDEX_HTML = """<!doctype html><meta charset=utf-8><title>YOLO bridge</title>
<style>body{font:14px system-ui;background:#111;color:#ddd;margin:16px}img{max-width:100%;border:1px solid #444}
pre{background:#1b1b1b;padding:10px;border-radius:6px}</style>
<h3>YOLO bridge &mdash; ultima deteccao recebida do OpenPnP</h3>
<img id=im src=/last.jpg onerror="this.alt='(aguardando o primeiro frame do OpenPnP)'">
<pre id=js>...</pre>
<script>
setInterval(async()=>{
  document.getElementById('im').src='/last.jpg?'+Date.now();
  try{const r=await fetch('/last.json');document.getElementById('js').textContent=JSON.stringify(await r.json(),null,2)}catch(e){}
},700);
</script>"""


def main():
    ap = argparse.ArgumentParser(description="Servidor de visao YOLO para o OpenPnP")
    ap.add_argument("--detector", choices=["opencv", "yolo"], default="yolo")
    ap.add_argument("--weights", default="best.pt", help="best.pt, yoloe-11s-seg.pt, yolov8s-worldv2.pt, ...")
    ap.add_argument("--comp-class", default="component", help="classe(s) do componente, separadas por virgula ('*' = qualquer)")
    ap.add_argument("--pad-class", default="pad", help="classe(s) do desenho da PCB, separadas por virgula ('*' = qualquer)")
    ap.add_argument("--conf", type=float, default=0.35)
    ap.add_argument("--imgsz", type=int, default=None, help="tamanho de inferencia (ex.: 640, 1280)")
    ap.add_argument("--device", default=None, help="cpu, 0 (GPU), mps ...")
    ap.add_argument("--select", choices=["center", "conf"], default="center",
                    help="center: escolhe a deteccao mais proxima do centro da imagem; conf: a de maior confianca")
    ap.add_argument("--max-size-frac", type=float, default=0.3,
                    help="ignora deteccoes cujo lado maior passe dessa fracao da largura da imagem")
    ap.add_argument("--min-size-px", type=float, default=8, help="ignora deteccoes menores que isso (px)")
    ap.add_argument("--host", default="127.0.0.1")
    ap.add_argument("--port", type=int, default=8000)
    args = ap.parse_args()

    if args.detector == "yolo":
        det = YoloDetector(args.weights,
                           [s.strip() for s in args.comp_class.split(",") if s.strip()],
                           [s.strip() for s in args.pad_class.split(",") if s.strip()],
                           args.conf, args.imgsz, args.device)
    else:
        det = OpenCVDetector()
    state = State(det, args.select, args.max_size_frac, args.min_size_px)
    print(f"Detector: {det.name} | selecao: {args.select} | painel: http://{args.host}:{args.port}/")
    uvicorn.run(build_app(state), host=args.host, port=args.port, log_level="warning")


if __name__ == "__main__":
    main()
