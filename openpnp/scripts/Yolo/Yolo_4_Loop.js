/**
 * Yolo_4_Loop.js - repete o ciclo (componente -> pick -> PCB -> place) varias vezes, SEM janelas de confirmacao.
 * Usa as posicoes gravadas (Yolo_2a / Yolo_2b) e o numero de ciclos em YoloConfig.loopCycles.
 *
 * PARAR: crie um arquivo vazio chamado parar.txt dentro da pasta Yolo (ele para depois do ciclo atual)
 *        ou use o botao de emergencia / Enable do OpenPnP. Comece com dryRun = true.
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
        var ok = Yolo.confirm("LOOP de " + YoloConfig.loopCycles + " ciclos\n" +
            "Modo: " + (YoloConfig.dryRun ? "DRY RUN (nao desce, sem vacuo)" : "REAL (desce e liga vacuo!)") + "\n\n" +
            "Para parar: crie o arquivo parar.txt na pasta Yolo.\nIniciar?");
        if (!ok) return;
    }
    Yolo.runLoop(camera, nozzle, compView, pcbView);
});
