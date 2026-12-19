/**
 * Yolo_2_Centralizar.js - move SO a camera (XY) para centralizar no alvo achado pela YOLO.
 * Nao desce o bico. Serve para conferir se a conversao pixel->mm e o sentido dos eixos estao certos:
 * depois de rodar, o alvo tem que estar no centro da imagem do OpenPnP.
 */
load(scripting.getScriptsDirectory().toString() + '/Yolo/lib/YoloBridge.js');

Yolo.run(function () {
    Yolo.health();
    Yolo.checkMachine();
    var mode = Yolo.choose("Centralizar a camera em qual alvo?", ["component", "pcb"]);
    if (!mode) return;
    var camera = Yolo.getCamera();
    var r = Yolo.locate(camera, mode);
    if (!r) { Yolo.info("Alvo '" + mode + "' nao encontrado."); return; }
    var l = r.loc.convertToUnits(LengthUnit.Millimeters);
    Yolo.checkWorkArea(l, "Alvo");
    camera.moveTo(Yolo.mm(l.getX(), l.getY(), r.det.camLoc.getZ(), r.det.camLoc.getRotation()));
    Yolo.log("camera centralizada em X=" + l.getX().toFixed(3) + " Y=" + l.getY().toFixed(3) + "  angulo do bico: " + r.angle.toFixed(1));
});
