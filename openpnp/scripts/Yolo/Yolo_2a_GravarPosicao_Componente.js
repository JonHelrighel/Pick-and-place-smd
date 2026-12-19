/**
 * Yolo_2a_GravarPosicao_Componente.js - grava a posicao ATUAL da camera como "onde olhar o componente".
 * Use: leve a camera ate o alimentador com o jog (a vontade) e rode este script. Nao abre janelas.
 */
load(scripting.getScriptsDirectory().toString() + '/Yolo/lib/YoloBridge.js');
Yolo.run(function () { Yolo.recordHere("component", "COMPONENTE"); });
