# Ensaios de repetibilidade

Medi a repetibilidade, a folga mecânica e o erro de posição da versão 4.5 com a própria câmera do cabeçote. Os ensaios fazem parte do projeto de pesquisa no IFSC Câmpus Chapecó, coordenado pelo professor Adan Kvitschal.

## Método

O alvo é uma folha impressa com 20 marcas de 2 mm, em uma malha de 5 × 4 pontos com passo de 30 mm. A máquina leva a câmera até cada marca e fotografa. Um programa acha o centro da marca na imagem. A distância entre esse centro e o centro do quadro é o erro daquela visita.

<p align="center"><img src="img/alvo.jpg" width="760" alt="Malha de marcas e imagem da câmera sobre uma delas"></p>

Foram duas séries, de 12 e de 18 ciclos, com a ordem dos pontos sorteada a cada ciclo. Entre blocos de três ciclos, a máquina ficou três minutos parada para os drivers esfriarem.

Antes das séries:

- a escala da imagem foi medida com deslocamentos conhecidos da máquina;
- o ruído da detecção foi medido com a máquina parada;
- o alvo impresso foi conferido com paquímetro. O vão de 150 mm saiu com 146,2 mm, e as coordenadas foram corrigidas por esse fator.

## Resultados

O eixo X é o cabeçote na travessa. O eixo Y é o pórtico inteiro.

| Grandeza | X | Y |
|---|---|---|
| Ruído da detecção, desvio padrão | 1,6 µm | 2,1 µm |
| Repetibilidade, desvio padrão nas duas séries | 14,7 e 14,3 µm | 30,8 e 33,0 µm |
| Repetibilidade, ±3 desvios padrão | ±43 µm | ±99 µm |
| Folga entre os sentidos de aproximação | 139 ± 10 µm | 214 ± 12 µm |
| Erro residual após o ajuste afim, RMS | 37 µm | 45 µm |
| Erro residual após o ajuste afim, máximo | 121 µm | 121 µm |
| Erro de escala | −5,27 % | −5,83 % |

Os eixos estão 0,06° fora de esquadro. Não houve perda de passo em cerca de uma hora de operação.

A tabela traz os valores típicos e descarta o primeiro ciclo depois de cada pausa. Nesse ciclo o pórtico ainda está aquecendo e se desvia mais: com ele, o desvio padrão do Y sobe de 31 para 68 µm. Os gráficos abaixo juntam todos os ciclos e pontos e mostram uma dispersão maior que a da tabela.

### Ruído da câmera e dispersão da máquina

<p align="center"><img src="img/ruido.png" width="560" alt="Desvio padrão com a máquina parada e em movimento"></p>

A dispersão com a máquina em movimento é 32 vezes o ruído da detecção no X e 38 vezes no Y. O ensaio mede a máquina, e o erro da câmera pesa pouco.

### Dispersão das visitas

<p align="center"><img src="img/dispersao.jpg" width="520" alt="Desvio de cada visita em relação à média do ponto"></p>

Cada ponto do gráfico é uma visita, medida em relação à média da marca. A nuvem é mais alta que larga porque o pórtico repete pior que o cabeçote.

<p align="center"><img src="img/distribuicao.png" width="760" alt="Histogramas dos desvios em X e em Y"></p>

### Erro em cada ponto da malha

<p align="center"><img src="img/erro_residual.jpg" width="600" alt="Vetores do erro residual na malha, ampliados 50 vezes"></p>

As setas mostram o erro que sobra depois de descontar escala, rotação e esquadro. Elas estão ampliadas 50 vezes.

## O que falta esclarecer

- O erro de escala é quase igual nos dois eixos, o que aponta para a medição (escala da imagem ou do alvo) e não para os passos por milímetro. Falta conferir o alvo com paquímetro no sentido Y.
- Em uma coluna da malha, três pontos têm dispersão em X cerca de cinco vezes maior que a dos vizinhos. Isso se repetiu nas duas séries, e ainda não sei a causa.
- O alvo não é um padrão calibrado. Os ensaios dão a repetibilidade da máquina, e a exatidão absoluta continua sem medida.
