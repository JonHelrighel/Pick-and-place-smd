# OpenPnP

Configuração da máquina no OpenPnP 2 e scripts de movimento e visão.

1. Abra o OpenPnP uma vez e feche, para ele criar a pasta `.openpnp2` no seu usuário.
2. Copie os arquivos `.xml` e a pasta `scripts` para lá. Se já usa o OpenPnP, guarde antes uma cópia dos seus arquivos.
3. Em Machine Setup, escolha a porta serial do Arduino no driver (está como COM8) e selecione a câmera.
4. Meça a escala da câmera, que está em 0,05 mm por pixel, e a distância entre a câmera e o bico, que está em zero.

## Scripts

| Script | O que faz |
|---|---|
| `ScriptMoveX.js` | Anda 2 mm para cada lado em X, 50 vezes |
| `ScriptMoveAll.js` | Teste de movimento dos eixos |
| `Yolo_0_TesteEixos.js` | Anda 1 mm em X e em Y e confere o sentido e a escala da câmera |
| `Yolo_1_Detectar.js` | Mostra o que foi detectado, sem mover a máquina |
| `Yolo_2_Centralizar.js` | Centraliza a câmera no alvo |
| `Yolo_2a`, `Yolo_2b` | Gravam a posição do componente e a da placa |
| `Yolo_3_CicloPickPlace.js` | Faz um ciclo |
| `Yolo_4_Loop.js` | Repete o ciclo. Para interromper, crie o arquivo `parar.txt` na pasta `Yolo` |

As opções estão em `scripts/Yolo/lib/YoloConfig.js`. Com `dryRun: true`, a máquina anda em X e Y e o bico não desce. Os scripts `Yolo` precisam do servidor da pasta `visao` aberto.
