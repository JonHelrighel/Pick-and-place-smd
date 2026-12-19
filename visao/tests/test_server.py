"""Testes do servidor: detector OpenCV com imagens sinteticas + parsing do YoloDetector com ultralytics falso."""
import sys, types, io
from pathlib import Path
import numpy as np, cv2
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "server"))
import yolo_server as ys
from fastapi.testclient import TestClient


def synth(angle, size=(120, 50), W=1280, H=720, dark=True):
    img = np.full((H, W, 3), 200 if dark else 40, np.uint8)
    rect = ((W / 2 + 40, H / 2 - 25), size, angle)
    cv2.fillPoly(img, [cv2.boxPoints(rect).astype(np.int32)], (30, 30, 30) if dark else (230, 230, 230))
    return img, rect


def post(client, img, mode):
    ok, buf = cv2.imencode(".jpg", img)
    return client.post(f"/detect?mode={mode}", content=buf.tobytes(), headers={"Content-Type": "image/jpeg"})


def test_opencv_component_angle_and_center():
    c = TestClient(ys.build_app(ys.State(ys.OpenCVDetector(), "center")))
    assert c.get("/health").json()["ok"]
    for ang in (0, 20, -35, 60):
        img, rect = synth(ang)
        r = post(c, img, "component").json()
        assert r["found"], ang
        assert abs(r["px"] - rect[0][0]) < 2 and abs(r["py"] - rect[0][1]) < 2, r
        want = ys.long_axis_angle(rect)
        d = abs(((r["angle"] - want) + 90) % 180 - 90)
        assert d < 2.5, (ang, r["angle"], want)
    assert c.get("/last.jpg").status_code == 200
    assert c.get("/").status_code == 200


def test_not_found_and_errors():
    c = TestClient(ys.build_app(ys.State(ys.OpenCVDetector(), "center")))
    blank = np.full((720, 1280, 3), 128, np.uint8)
    assert post(c, blank, "component").json()["found"] is False
    assert c.post("/detect?mode=xxx", content=b"1").status_code == 400
    assert c.post("/detect?mode=pcb", content=b"").status_code == 400
    assert c.post("/detect?mode=pcb", content=b"notanimage").status_code == 400


# ---------- ultralytics falso: confere o parsing de caixa / segmentacao / OBB ----------
class T:  # tensor-like
    def __init__(self, a): self.a = np.array(a)
    def tolist(self): return self.a.tolist()
    def cpu(self): return self
    def numpy(self): return self.a
    def __getitem__(self, i): return T(self.a[i])
    def __len__(self): return len(self.a)

def fake_module(result):
    class M:
        def __init__(self, *a, **k): pass
        def predict(self, *a, **k): return [result]
        def set_classes(self, *a, **k): pass
        def get_text_pe(self, *a): return None
    m = types.ModuleType("ultralytics"); m.YOLO = M; m.YOLOE = M; m.YOLOWorld = M
    sys.modules["ultralytics"] = m

class Box:
    def __init__(self, cls, conf, xyxy): self.cls, self.conf, self.xyxy = cls, conf, T([xyxy])

def test_yolo_box_only():
    r = types.SimpleNamespace(names={0: "Resistor", 1: "pad"}, obb=None, masks=None,
                              boxes=[Box(0, .9, [100, 100, 200, 140]), Box(1, .8, [500, 300, 540, 400])])
    fake_module(r)
    d = ys.YoloDetector("best.pt", ["resistor"], ["pad"], .35)
    comp = d.detect(None, "component"); pad = d.detect(None, "pcb")
    assert len(comp) == 1 and comp[0]["angle"] == 0 and abs(comp[0]["px"] - 150) < 1e-6
    assert len(pad) == 1 and pad[0]["angle"] == 90          # caixa mais alta que larga

def test_yolo_seg_gives_real_angle():
    rect = ((300, 200), (100, 40), 25)
    poly = cv2.boxPoints(rect)
    r = types.SimpleNamespace(names={0: "resistor"}, obb=None,
                              masks=types.SimpleNamespace(xy=[poly]),
                              boxes=[Box(0, .9, [250, 150, 350, 250])])
    fake_module(r)
    d = ys.YoloDetector("yoloe-11s-seg.pt", ["resistor"], ["pad"], .35)
    out = d.detect(None, "component")
    want = ys.long_axis_angle(rect)
    assert abs(((out[0]["angle"] - want) + 90) % 180 - 90) < 1.0, (out[0]["angle"], want)

def test_yolo_obb():
    rect = ((300, 200), (100, 40), -40)
    poly = cv2.boxPoints(rect)
    obb = types.SimpleNamespace(cls=T([0]), conf=T([.9]), xyxyxyxy=T([poly]))
    obb.__len__ = lambda: 1
    class O:
        cls = T([0]); conf = T([.9]); xyxyxyxy = T([poly])
        def __len__(self): return 1
    r = types.SimpleNamespace(names={0: "resistor"}, obb=O(), masks=None, boxes=None)
    fake_module(r)
    d = ys.YoloDetector("best-obb.pt", ["*"], ["pad"], .35)
    out = d.detect(None, "component")
    want = ys.long_axis_angle(rect)
    assert abs(((out[0]["angle"] - want) + 90) % 180 - 90) < 1.0

def test_select_center():
    dets = [dict(px=100, py=100, conf=.99), dict(px=650, py=360, conf=.5)]
    assert ys.choose(dets, 1280, 720, "center")["conf"] == .5
    assert ys.choose(dets, 1280, 720, "conf")["conf"] == .99
