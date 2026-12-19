/**
 * Yolo_2b_GravarPosicao_PCB.js - grava a posicao ATUAL da camera como "onde olhar a PCB".
 * Use: leve a camera ate a area de montagem com o jog (a vontade) e rode este script. Nao abre janelas.
 */
load(scripting.getScriptsDirectory().toString() + '/Yolo/lib/YoloBridge.js');
Yolo.run(function () { Yolo.recordHere("pcb", "PCB"); });
