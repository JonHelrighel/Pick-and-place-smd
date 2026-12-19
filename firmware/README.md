# Firmware

A pasta `grbl_ramps` tem o GRBL 0.9j para Arduino Mega 2560 e RAMPS 1.4. A adaptação para a placa é de ArSi e Per Ivar Nerseth, sobre o GRBL de Simen Svale Skogsrud e Sungeun K. Jeon. A licença é a GPLv3, no arquivo `COPYING`.

Acrescentei dois eixos, A e B, nas saídas E0 e E1 da RAMPS. Eles vão girar os bicos.

## Gravação

Abra a pasta `grbl_ramps` no VS Code com a extensão PlatformIO e clique em Upload, ou use o terminal:

```
pio run --target upload
```

## Eixos

Os dois motores do eixo Y usam o conector Z da RAMPS, que tem dois soquetes no mesmo driver. Por isso as letras do GRBL não são as da máquina:

| Máquina | GRBL | Conector | Sensor |
|---|---|---|---|
| X | X | X | X_MIN (D3) |
| Y, dois motores | Z | Z | Z_MAX (D19) |
| Z do cabeçote | Y | Y | Y_MIN (D14) |
| Rotação do bico 1 | A | E0 | |
| Rotação do bico 2 | B | E1 | |

## Configuração

Os valores padrão são de uma máquina de fuso. Para correia GT2 com polia de 20 dentes e 1/16 de passo, use 80 passos por milímetro:

```
$100=80
$101=80
$102=80
```

Com polia de 25 dentes, use 64. Depois mova 100 mm, meça e corrija. Ajuste também o curso, de `$130` a `$132`.

As saídas de refrigeração do GRBL usam os pinos 0 e 1, os mesmos da USB. Não use os comandos M7 e M8. O vácuo deve ir na saída D6, com M3 e M5.
