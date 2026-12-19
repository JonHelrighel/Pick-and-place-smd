/**
 * CONFIGURACAO da integracao YOLO <-> OpenPnP.
 * So este arquivo precisa ser editado. Unidades em mm e graus, coordenadas de maquina do OpenPnP.
 */
var YoloConfig = {
    // ---- servidor YOLO (python yolo_server.py) ----
    serverUrl: "http://127.0.0.1:8000",
    timeoutMs: 10000,

    // ---- camera ----
    cameraName: "Top",        // nome da camera no OpenPnP (null = camera padrao da cabeca)
    jpegQuality: 0.90,

    // ---- deteccao ----
    frames: 5,                // quantos frames capturar por deteccao (usa a mediana)
    minFramesFound: 3,        // minimo de frames com alvo achado para aceitar
    refineIterations: 2,      // vezes que recentraliza a camera no alvo e detecta de novo
    centerToleranceMm: 0.05,  // para de refinar quando o erro for menor que isso
    maxCorrectionMm: 10,      // recusa deteccoes que pedem um deslocamento maior que isso
    axisTestMm: 1.0,          // deslocamento usado pelo Yolo_0_TesteEixos

    // se o Yolo_0_TesteEixos disser que um eixo esta INVERTIDO, ponha -1 aqui (ou corrija o flip da camera no OpenPnP)
    axisSignX: 1,
    axisSignY: 1,

    // angulo: a YOLO devolve no referencial da imagem (y p/ baixo); o OpenPnP gira anti-horario
    // com y p/ cima. -1 inverte o sinal. Se a peca girar para o lado errado, troque para +1.
    angleSign: -1,
    useRotation: false,       // false = nao gira o bico (use enquanto nao houver motor de rotacao ligado no eixo A)
    angleOffsetDeg: 0,        // soma fixa ao angulo (ex.: 90 se o eixo do bico estiver girado)

    // ---- movimento (ciclo pick & place) ----
    dryRun: true,             // true = so desloca em XY na altura segura, NAO desce e NAO liga vacuo
    confirmBeforeMoving: true,// pede confirmacao antes de comecar
    confirmDetections: true,  // true = depois de achar o componente / a PCB, mostra a deteccao e espera o OK
    cycles: 1,
    // ---- loop (Yolo_4_Loop) ----
    loopCycles: 5,            // quantas pecas no loop
    loopPauseMs: 500,         // pausa entre ciclos
    loopStopOnFail: true,     // true = para o loop se nao achar o componente/PCB (recomendado)
    feedStepMm: {x: 0, y: 0}, // quanto a posicao de visao do componente avanca a cada ciclo (passo da fita, ex.: {x:0, y:-4}).
                              // Com 0,0 a camera olha sempre o mesmo ponto e a YOLO acha o componente mais perto do centro.
    safeZ: 0.0,               // Z seguro do bico (descer = valor menor, negativo)
    pickZ: -10.0,             // Z onde o bico encosta no componente
    placeZ: -10.0,            // Z onde o bico encosta na PCB
    workArea: null,           // ex.: {minX:0, maxX:200, minY:0, maxY:200}  (null = sem limite)

    // posicoes onde a camera olha o alimentador e a PCB. null = usa
    // as posicoes gravadas pelos scripts Yolo_2a e Yolo_2b.
    componentView: null,      // ex.: {x: 138.7, y: 88.2}
    pcbView: null,            // ex.: {x: 60.0,  y: 40.0}

    // ---- vacuo (so usado se dryRun = false) ----
    // O machine.xml ainda nao tem comando G-code para atuadores. Ate la, enabled fica em false.
    vacuum: {
        enabled: false,
        actuator: "PUMP",     // nome do atuador no OpenPnP
        pickDwellMs: 400,     // espera apos ligar o vacuo, antes de subir
        placeDwellMs: 300     // espera apos desligar o vacuo, antes de subir
    },

    // ---- interface ----
    showOverlayMs: 6000,      // mostra a imagem anotada da YOLO na janela da camera do OpenPnP (0 = nao)
    verbose: true
};
