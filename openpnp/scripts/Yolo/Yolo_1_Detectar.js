/**
 * Yolo_1_Detectar.js - nao move a maquina.
 * Captura frames da camera, manda para a YOLO e mostra onde ela achou o alvo
 * (em pixels e em mm em relacao ao centro da camera). Use para validar servidor,
 * classes da YOLO e a escala (units-per-pixel) da camera.
 */
load(scripting.getScriptsDirectory().toString() + '/Yolo/lib/YoloBridge.js');

Yolo.run(function () {
    var h = Yolo.health();
    Yolo.log("servidor ok: " + h.detector);
    var mode = Yolo.choose("O que procurar na imagem da camera?", ["component", "pcb"]);
    if (!mode) return;
    var camera = Yolo.getCamera();
    var det = Yolo.detect(camera, mode);
    if (!det) { Yolo.info("Nada encontrado (" + mode + ").\nVeja o painel http://127.0.0.1:8000/ e as classes do servidor."); return; }
    var loc = Yolo.pixelToLocation(camera, det);
    var cl = det.camLoc.convertToUnits(LengthUnit.Millimeters);
    var msg = "Achou: " + det.label + "  (conf " + det.conf.toFixed(2) + ")\n" +
        "pixel: (" + det.px.toFixed(1) + ", " + det.py.toFixed(1) + ")  imagem " + det.imgW + "x" + det.imgH + "\n" +
        "posicao da maquina: X=" + loc.getX().toFixed(3) + "  Y=" + loc.getY().toFixed(3) + "\n" +
        "deslocamento do centro da camera: dX=" + (loc.getX() - cl.getX()).toFixed(3) + "  dY=" + (loc.getY() - cl.getY()).toFixed(3) + " mm\n" +
        "angulo (imagem): " + det.angle.toFixed(1) + "   angulo (bico): " + Yolo.machineAngle(det).toFixed(1);
    print("[YOLO] " + msg.replace(/\n/g, " | "));
    Yolo.info(msg);
});
