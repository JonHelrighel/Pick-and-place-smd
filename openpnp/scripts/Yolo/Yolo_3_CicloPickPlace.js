/**
 * Yolo_3_CicloPickPlace.js - ciclo completo guiado pela YOLO:
 *   camera vai ao alimentador -> YOLO acha o componente -> bico pega ->
 *   camera vai a PCB -> YOLO acha o desenho -> bico posiciona (com o angulo detectado).
 *
 * ANTES: grave as duas posicoes (jog ate o alimentador -> Yolo_2a ; jog ate a PCB -> Yolo_2b).
 *
 * Comece com dryRun = true (YoloConfig.js): o bico anda em XY mas NAO desce e NAO liga vacuo.
 * Para abortar: botao de parada/Enable do OpenPnP.
 */
load(scripting.getScriptsDirectory().toString() + '/Yolo/lib/YoloBridge.js');

Yolo.run(function () {
    Yolo.health();
    Yolo.checkMachine();
    Yolo.checkZ();
    var camera = Yolo.getCamera();
    var nozzle = Yolo.getNozzle();

    var compView = Yolo.view("component", YoloConfig.componentView, "COMPONENTE (alimentador)", "Yolo_2a_GravarPosicao_Componente");
    var pcbView = Yolo.view("pcb", YoloConfig.pcbView, "PCB", "Yolo_2b_GravarPosicao_PCB");

    if (YoloConfig.confirmBeforeMoving) {
        var ok = Yolo.confirm("Ciclos: " + YoloConfig.cycles + "\n" +
            "Modo: " + (YoloConfig.dryRun ? "DRY RUN (nao desce, sem vacuo)" : "REAL (desce e liga vacuo!)") + "\n" +
            "safeZ=" + YoloConfig.safeZ + "  pickZ=" + YoloConfig.pickZ + "  placeZ=" + YoloConfig.placeZ + "\n\nIniciar?");
        if (!ok) return;
    }

    for (var n = 1; n <= YoloConfig.cycles; n++) {
        Yolo.log("===== ciclo " + n + "/" + YoloConfig.cycles + " =====");
        if (!Yolo.runCycle(camera, nozzle, compView, pcbView, true)) { Yolo.log("cancelado pelo usuario"); return; }
    }
    nozzle.moveToSafeZ();
    Yolo.log("concluido: " + YoloConfig.cycles + " ciclo(s).");
});
