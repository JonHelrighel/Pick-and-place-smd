# Máquina pick and place para componentes SMD

Máquina que pega componentes SMD na fita e os coloca na placa de circuito impresso. A estrutura é de perfis de alumínio com peças impressas em 3D. Uma câmera no cabeçote localiza o componente e a placa com um modelo YOLOE, e o OpenPnP comanda os eixos.

O repositório tem duas versões. A 4.5 é a máquina que construí. A 5.0 é o projeto revisado, que ainda vou montar.

<p align="center">
  <img src="midia/maquina.jpg" height="300" alt="Máquina montada">
  <img src="midia/demo.gif" height="300" alt="Máquina em movimento com a tela do OpenPnP">
</p>

[Montagem da 4.5, passo a passo](docs/montagem_v4.5/README.md) | Guias em PDF: [4.5](docs/Guia_de_Montagem_v4.5.pdf), [5.0](docs/Guia_de_Montagem_v5.0.pdf) | [Vídeo com narração, 5 min](midia/pick_and_place_funcionando.mp4) | Materiais: [4.5](docs/lista_de_materiais_v4.5.csv), [5.0](docs/lista_de_materiais_v5.0.csv) | [Ensaios](docs/ensaios/README.md)

## Pesquisa

A máquina faz parte do projeto de pesquisa "Integração de Módulos de Fonte Aberta para Controle de um Robô Cartesiano para Inserção de Componentes SMD", do Instituto Federal de Santa Catarina (IFSC), Câmpus Chapecó. O coordenador é o professor Adan Kvitschal, e eu fui o bolsista.

## Como funciona

<p align="center"><img src="docs/explodida_v4.5.png" width="620" alt="Vista explodida da versão 4.5"></p>

Dois motores movem o pórtico no eixo Y, um de cada lado. Outro motor leva o cabeçote no eixo X. No cabeçote, um quarto motor move dois carros presos à mesma correia: quando um desce, o outro sobe.

Um Arduino Mega com RAMPS 1.4 roda o GRBL e recebe os comandos do OpenPnP pela USB. Quando um script pede uma detecção, o OpenPnP captura a imagem e a envia a um servidor local em Python. O servidor devolve a posição e o ângulo do alvo, e o script corrige a posição da câmera até o erro ficar abaixo de 0,05 mm.

| Componente na fita | Desenho que representa a placa |
|---|---|
| ![Detecção do componente](midia/deteccao_componente.jpg) | ![Detecção da placa](midia/deteccao_placa.jpg) |

Os três eixos, os sensores, a câmera e a detecção funcionam. O ciclo completo roda sem descer o bico. Faltam a bomba de vácuo, os motores que giram os bicos e o teste com peças.

## Ensaios

Medi a repetibilidade da 4.5 com a câmera do cabeçote e uma folha com 20 marcas, em duas séries de 12 e 18 ciclos.

| | X | Y |
|---|---|---|
| Repetibilidade (±3 desvios padrão) | ±43 µm | ±99 µm |
| Folga entre os sentidos de aproximação | 139 µm | 214 µm |

<p align="center"><img src="docs/ensaios/img/dispersao.jpg" width="400" alt="Dispersão das visitas em torno da média de cada ponto"></p>

O método, os outros gráficos e as limitações estão em [Ensaios de repetibilidade](docs/ensaios/README.md).

## Versão 5.0

| Cabeçote da 4.5 | Cabeçote da 5.0 |
|---|---|
| <img src="docs/cabecote_v4.5.png" width="330" alt="Cabeçote da versão 4.5"> | <img src="docs/cabecote_v5.0.png" width="330" alt="Cabeçote da versão 5.0"> |

O cabeçote da 4.5 é uma peça alta, com grades, demorada de imprimir e ruim de alcançar com a chave. Na 5.0, ele vira uma placa, o CorpoZ, e a câmera fica em uma caixa separada.

Também mudam:

- os suportes, que encaixam nos perfis sem parafuso;
- as garras das correias, que ganham dentes;
- a correia do Z, que passa a ter ajuste e usa um tamanho comum, de 280 mm;
- a caixa da eletrônica, que vai para o lado de fora, com tampa lateral;
- os cabos, que correm em esteiras e calhas.

Perfis, trilhos, motores, eletrônica e programas são os mesmos. O [documento do projeto](docs/Projeto_v5.0.pdf) compara as duas versões.

<p align="center"><img src="docs/conjunto_v5.0.png" width="560" alt="Versão 5.0 montada no SolidWorks"></p>

## Materiais da 4.5

| Item | Quantidade |
|---|---|
| Perfil de alumínio 20 × 40 | 3 de 500 mm, 2 de 420 mm e 4 de 150 mm |
| Perfil de alumínio 20 × 20 | 2 de 380 mm |
| Trilho MGN12 de 500 mm com patim MGN12H | 3 |
| Trilho MGW7 de 100 mm com patim MGW7C | 2 |
| Motor NEMA 17, corpo de 40 mm | 4 |
| Polia GT2 de 20 dentes | 4 |
| Polia lisa para correia de 6 mm | 10 |
| Correia GT2 de 6 mm | 3 de 1,25 m e 1 do eixo Z |
| Arduino Mega 2560 com RAMPS 1.4 e 3 drivers | 1 |
| Sensor óptico de fim de curso | 3 |
| Câmera USB | 1 |
| Fonte 12 V 5 A | 1 |
| Filamento PETG | até 2,1 kg |

Os parafusos, as porcas e os insertos estão nas listas completas.

## Montagem

A 4.5 tem 33 passos, cada um com figuras do encaixe e dos parafusos e com a lista do que separar. Eles podem ser seguidos [aqui no GitHub](docs/montagem_v4.5/README.md), onde o nome de cada peça abre o modelo 3D.

<p align="center"><img src="docs/montagem_v4.5/img/p7a.png" width="330" alt="Encaixe do motor Y"> <img src="docs/montagem_v4.5/img/p22a.png" width="260" alt="Encaixe dos carros Z"></p>

O [guia da 4.5 em PDF](docs/Guia_de_Montagem_v4.5.pdf) tem os mesmos passos e também o que comprar, as ligações, a configuração e os testes. A 5.0 tem 34 passos, no [guia dela](docs/Guia_de_Montagem_v5.0.pdf).

## Programas

1. Grave o GRBL de [`firmware/grbl_ramps`](firmware/grbl_ramps) no Arduino Mega com o PlatformIO e ajuste os passos por milímetro ([instruções](firmware/README.md)).
2. Copie os arquivos de [`openpnp`](openpnp) para a pasta `.openpnp2` do seu usuário ([instruções](openpnp/README.md)).
3. Instale e abra o servidor de [`visao`](visao) ([instruções](visao/README.md)).

## Arquivos

```
docs/       guias em PDF, montagem passo a passo, ensaios, vistas e listas de materiais
hardware/   v4.5 e v5.0: STL, STEP e SolidWorks
firmware/   GRBL para Arduino Mega e RAMPS 1.4
openpnp/    configuração da máquina e scripts
visao/      servidor de detecção e testes
midia/      fotos e vídeo
```

## Autor e licença

João Emiliano Helrighel Freitas

As peças, os guias, os scripts do OpenPnP e o servidor de visão têm [licença MIT](LICENSE). O GRBL tem licença [GPLv3](firmware/grbl_ramps/COPYING) e é dos autores citados em [`firmware`](firmware/README.md). O YOLOE é usado pela biblioteca Ultralytics, que tem licença AGPL-3.0.
