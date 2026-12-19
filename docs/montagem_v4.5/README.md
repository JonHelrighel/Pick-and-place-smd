# Montagem da versão 4.5, passo a passo

A lista do que comprar, os parafusos por medida, as ligações elétricas, os programas e os testes estão no [guia em PDF](../Guia_de_Montagem_v4.5.pdf). Materiais: [lista completa](../lista_de_materiais_v4.5.csv).

Nas figuras, a peça que entra no passo aparece escura, e o que já está montado, claro. Parafusos, porcas e setas estão em vermelho. Antes de cada passo, separe os itens da linha cinza. Os nomes das peças são links: eles abrem o modelo 3D no GitHub, onde dá para girar e aproximar a peça com o mouse.

## Insertos

São 19 insertos M3, de 4 mm: 8 no *head-base*, 4 em cada suporte do eixo X e 3 na caixa. Instale todos antes da montagem, com o ferro de solda perto de 220 °C, um de cada vez. O inserto deve ficar rente à face ou um pouco abaixo.

### Onde vão os insertos

<table><tr><td align="center"><img src="img/i1a.png" width="280" alt="head-base: 8"></td><td align="center"><img src="img/i1b.png" width="280" alt="MontSupMotorX: 2 na frente e 2 atrás"></td><td align="center"><img src="img/i1c.png" width="280" alt="MontSupPoliaX: 2 na frente e 2 atrás"></td></tr><tr><td align="center">head-base: 8</td><td align="center">MontSupMotorX: 2 na frente e 2 atrás</td><td align="center">MontSupPoliaX: 2 na frente e 2 atrás</td></tr></table>

**Separe:** [head-base](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/head-base.stl), [MontSupMotorX](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/MontSupMotorX.stl), [MontSupPoliaX](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/MontSupPoliaX.stl), [RaspBox](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/RaspBox.stl), 19 insertos M3 e broca de 4,0 mm.

1. Os furos do *head-base* já têm 4 mm.
2. Nos dois suportes do eixo X, os furos têm 4 mm, mas são rasos. Aprofunde para 5 mm com a broca, girada à mão.
3. Na RaspBox, abra para 4 mm os três furos dos suportes do Arduino.

> **Atenção:** no *head-base*, um inserto saliente entorta o trilho. Cada um desses furos também tem um rebaixo sextavado atrás. Se preferir, use porca M3 ali, com parafuso M3 × 10, no lugar do inserto com M3 × 6.

## Estrutura

Frente é o lado dos motores Y. Esquerda e direita são as de quem olha pela frente.

### Passo 1. Rosca nas pontas dos perfis

<table><tr><td align="center"><img src="img/p1a.png" width="450" alt="Perfis Y: furo de baixo"></td><td align="center"><img src="img/p1b.png" width="450" alt="Perfil X: furo de trás"></td></tr><tr><td align="center">Perfis Y: furo de baixo</td><td align="center">Perfil X: furo de trás</td></tr></table>

**Separe:** 3 perfis 20 × 40 de 500 mm, macho M5 e óleo de corte.

1. Abra rosca M5, com uns 15 mm de fundo, no furo central indicado, nas duas pontas de cada perfil. São seis roscas.
2. Avance meia volta e volte um pouco, para quebrar o cavaco.

> **Atenção:** marque a ponta e o furo com caneta. Os suportes são presos nessas roscas.

### Passo 2. Quadros da frente e de trás

<table><tr><td align="center"><img src="img/p2a.png" width="450" alt="Uma viga entre duas pernas"></td><td align="center"><img src="img/p2b.png" width="450" alt="Duas cantoneiras por canto, vistas por baixo"></td></tr><tr><td align="center">Uma viga entre duas pernas</td><td align="center">Duas cantoneiras por canto, vistas por baixo</td></tr></table>

**Separe:** 4 perfis 20 × 40 de 150 mm, 2 de 420 mm, 8 cantoneiras, 16 M5 × 8 e 16 porcas T M5.

1. Coloque as porcas T nos canais.
2. Encoste a viga nas pernas. A face de cima da viga fica 67 mm abaixo do topo das pernas.
3. Aperte duas cantoneiras em cada canto, por baixo da viga.
4. Repita no quadro de trás.

> **Atenção:** deixe nos canais as porcas T extras das travessas e da caixa. Depois de fechado, o canal só aceita porca de encaixe frontal.

### Passo 3. Travessas

<table><tr><td align="center"><img src="img/p3a.png" width="450" alt="As travessas unem os dois quadros"></td><td align="center"><img src="img/p3b.png" width="450" alt="Uma cantoneira de cada lado"></td></tr><tr><td align="center">As travessas unem os dois quadros</td><td align="center">Uma cantoneira de cada lado</td></tr></table>

**Separe:** 2 perfis 20 × 20 de 380 mm, 8 cantoneiras, 16 M5 × 8 e 16 porcas T M5.

1. Encaixe as travessas entre as vigas, com os centros a 130 mm e 290 mm da ponta esquerda da viga.
2. Prenda cada ponta com duas cantoneiras deitadas, uma de cada lado.

### Passo 4. Perfis Y

<table><tr><td align="center"><img src="img/p4a.png" width="450" alt="Os perfis apoiam no topo das pernas"></td><td align="center"><img src="img/p4b.png" width="450" alt="Uma cantoneira por perna, por dentro"></td></tr><tr><td align="center">Os perfis apoiam no topo das pernas</td><td align="center">Uma cantoneira por perna, por dentro</td></tr></table>

**Separe:** 2 perfis 20 × 40 de 500 mm com rosca, 4 cantoneiras, 8 M5 × 8 e 8 porcas T M5.

1. Apoie os perfis nas pernas, com os 40 mm na vertical e 20 mm para fora na frente e atrás. A ponta com o furo roscado fica para baixo.
2. Prenda cada perna com uma cantoneira por baixo do perfil.
3. Confira o esquadro e a distância entre os perfis, que é de 440 mm de centro a centro, na frente e atrás.
4. Aperte todos os parafusos da estrutura.

> **Atenção:** se a distância da frente for diferente da de trás, o pórtico prende.

### Passo 5. Pés

<table><tr><td align="center"><img src="img/p5a.png" width="520" alt="Um pé em cada perna"></td></tr><tr><td align="center">Um pé em cada perna</td></tr></table>

**Separe:** 4 [Apoio_Pic](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/Apoio_Pic.stl).

1. Encaixe um pé na ponta de cada perna.
2. Apoie a estrutura numa mesa plana. Ela não pode balançar.

### Passo 6. Trilhos Y

<table><tr><td align="center"><img src="img/p6a.png" width="450" alt="Um trilho em cada perfil Y"></td><td align="center"><img src="img/p6b.png" width="450" alt="Onze parafusos por trilho"></td></tr><tr><td align="center">Um trilho em cada perfil Y</td><td align="center">Onze parafusos por trilho</td></tr></table>

**Separe:** 2 trilhos MGN12 de 500 mm, 22 M3 × 8 e 22 porcas T M3.

1. Coloque 11 porcas T no canal de cima de cada perfil.
2. Centralize o trilho no perfil.
3. Coloque os M3 × 8 nas pontas e a cada dois furos. Aperte o trilho esquerdo, do meio para as pontas.
4. No direito, deixe os parafusos só encostados. Ele é ajustado no passo 17.

> **Atenção:** guarde os patins com o retentor de plástico. Sem ele, as esferas caem.

## Suportes do eixo Y

### Passo 7. Motor Y esquerdo

<table><tr><td align="center"><img src="img/p7a.png" width="450" alt="Primeiro a porca M5, depois o motor"></td><td align="center"><img src="img/p7b.png" width="450" alt="Parafusos pelos túneis do outro lado"></td></tr><tr><td align="center">Primeiro a porca M5, depois o motor</td><td align="center">Parafusos pelos túneis do outro lado</td></tr></table>

**Separe:** [MontSupMotorY(L)](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/MontSupMotorY%28L%29.stl), 1 motor NEMA 17, 1 polia GT2 de 20 dentes, 1 porca M5 e 4 M3 × 10.

1. Prenda a polia no eixo do motor, com os dentes alinhados com a janela por onde a correia passa.
2. Coloque a porca M5 no bolso sextavado.
3. Encaixe o motor e aperte os quatro M3 × 10 pelos túneis.

> **Atenção:** com o motor no lugar, a porca não entra mais.

### Passo 8. Correia e polia lisa do motor Y

<table><tr><td align="center"><img src="img/p8a.png" width="450" alt="A polia lisa entra por trás, por dentro da correia"></td><td align="center"><img src="img/p8b.png" width="450" alt="O M5 × 30 trava a polia"></td></tr><tr><td align="center">A polia lisa entra por trás, por dentro da correia</td><td align="center">O M5 × 30 trava a polia</td></tr></table>

**Separe:** 1 correia GT2 de 1,25 m, 1 polia lisa e 1 M5 × 30.

1. Passe a correia em volta da polia do motor, com os dentes para dentro.
2. Coloque a polia lisa acima dela.
3. Aperte o M5 × 30 na porca. A polia tem de girar livre.

### Passo 9. Motor Y direito

<table><tr><td align="center"><img src="img/p9a.png" width="450" alt="Porca e motor"></td><td align="center"><img src="img/p9b.png" width="450" alt="Parafusos do motor e da polia lisa"></td></tr><tr><td align="center">Porca e motor</td><td align="center">Parafusos do motor e da polia lisa</td></tr></table>

**Separe:** [MontSupMotorY(R)](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/MontSupMotorY%28R%29.stl), 1 motor com polia, 1 porca M5, 4 M3 × 10, 1 correia de 1,25 m, 1 polia lisa e 1 M5 × 30.

1. Repita os passos 7 e 8 nesta peça, que é o espelho da esquerda.

### Passo 10. Polias de trás

<table><tr><td align="center"><img src="img/p10a.png" width="280" alt="Polia de baixo"></td><td align="center"><img src="img/p10b.png" width="280" alt="Polia de cima"></td><td align="center"><img src="img/p10c.png" width="280" alt="Porcas, no outro lado"></td></tr><tr><td align="center">Polia de baixo</td><td align="center">Polia de cima</td><td align="center">Porcas, no outro lado</td></tr></table>

**Separe:** 2 [SuportePoliaYMont](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/SuportePoliaYMont.stl), 4 polias lisas, 4 porcas M5 e 4 M5 × 30.

1. Coloque as duas porcas nos bolsos sextavados.
2. Coloque a polia de baixo e aperte o M5 × 30.
3. Coloque a de cima e aperte.
4. Repita no outro suporte e deixe os dois separados para o passo 18.

> **Atenção:** siga esta ordem. Com a polia de cima no lugar, a de baixo não passa.

### Passo 11. Suportes da frente nos perfis

<table><tr><td align="center"><img src="img/p11a.png" width="450" alt="Os suportes encaixam na frente dos perfis Y"></td><td align="center"><img src="img/p11b.png" width="450" alt="Um M5 × 25 pela face da frente"></td></tr><tr><td align="center">Os suportes encaixam na frente dos perfis Y</td><td align="center">Um M5 × 25 pela face da frente</td></tr></table>

**Separe:** os dois suportes dos passos 7 a 9 e 2 M5 × 25.

1. Passe a ponta de baixo da correia por dentro do perfil Y, com a ajuda de um arame.
2. Encaixe o suporte até o fundo.
3. Aperte o M5 × 25 pelo furo redondo da frente, na rosca do perfil.

## Pórtico, na bancada

### Passo 12. Trilho e patim X

<table><tr><td align="center"><img src="img/p12a.png" width="450" alt="Onze parafusos M3 × 8"></td><td align="center"><img src="img/p12b.png" width="450" alt="O patim entra pela ponta"></td></tr><tr><td align="center">Onze parafusos M3 × 8</td><td align="center">O patim entra pela ponta</td></tr></table>

**Separe:** perfil 20 × 40 de 500 mm com rosca, 1 trilho MGN12, 11 M3 × 8, 11 porcas T M3 e 1 patim MGN12H.

1. Centralize o trilho na face da frente do perfil.
2. Aperte os parafusos do meio para as pontas.
3. Encoste o retentor do patim na ponta do trilho e empurre o patim para dentro.

### Passo 13. Motor X

<table><tr><td align="center"><img src="img/p13a.png" width="450" alt="Primeiro a porca, depois o motor"></td><td align="center"><img src="img/p13b.png" width="450" alt="Parafusos por baixo: 4 do motor e 1 da polia lisa"></td></tr><tr><td align="center">Primeiro a porca, depois o motor</td><td align="center">Parafusos por baixo: 4 do motor e 1 da polia lisa</td></tr></table>

**Separe:** [MontSupMotorX](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/MontSupMotorX.stl), 1 motor com polia, 1 polia lisa, 1 porca M5, 4 M3 × 8 e 1 M5 × 30.

1. Coloque a porca M5 no bolso sextavado de cima.
2. Encaixe o motor por cima e aperte os quatro M3 × 8 por baixo.
3. Coloque a polia lisa na janela e aperte o M5 × 30 por baixo.

### Passo 14. Patim Y esquerdo

<table><tr><td align="center"><img src="img/p14a.png" width="450" alt="O patim encosta por baixo"></td><td align="center"><img src="img/p14b.png" width="450" alt="Parafusos por cima, em corte"></td></tr><tr><td align="center">O patim encosta por baixo</td><td align="center">Parafusos por cima, em corte</td></tr></table>

**Separe:** 1 patim MGN12H e 4 M3 × 8.

1. Encoste o patim embaixo do suporte, com o canal na direção do eixo Y.
2. Aperte os quatro M3 × 8 por cima.

> **Atenção:** as cabeças ficam embaixo do perfil X. Depois do passo 16, a chave não chega mais.

### Passo 15. Suporte das polias X

<table><tr><td align="center"><img src="img/p15a.png" width="450" alt="Duas polias, com as porcas em cima"></td><td align="center"><img src="img/p15b.png" width="450" alt="Patim Y direito"></td></tr><tr><td align="center">Duas polias, com as porcas em cima</td><td align="center">Patim Y direito</td></tr></table>

**Separe:** [MontSupPoliaX](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/MontSupPoliaX.stl), 2 polias lisas, 2 porcas M5, 2 M5 × 30, 1 patim MGN12H e 4 M3 × 8.

1. Coloque as porcas nos bolsos de cima e as polias na janela.
2. Aperte os dois M5 × 30 por baixo.
3. Prenda o patim Y embaixo, com quatro M3 × 8 por cima.

### Passo 16. Correia e perfil X

<table><tr><td align="center"><img src="img/p16a.png" width="450" alt="Um suporte em cada ponta"></td><td align="center"><img src="img/p16b.png" width="450" alt="Pórtico visto por trás, com os dois M5 × 25"></td></tr><tr><td align="center">Um suporte em cada ponta</td><td align="center">Pórtico visto por trás, com os dois M5 × 25</td></tr></table>

**Separe:** os dois suportes, o perfil X, 1 correia de 1,25 m e 2 M5 × 25.

1. Passe a correia pelas polias dos dois suportes. A parte de trás corre por dentro do perfil.
2. Deixe as duas pontas na frente, junto ao patim X.
3. Encaixe os suportes no perfil até o fundo.
4. Aperte um M5 × 25 de cada lado, na rosca do perfil.

## Pórtico na máquina

### Passo 17. Entrada do pórtico

<table><tr><td align="center"><img src="img/p17a.png" width="520" alt="O pórtico entra por trás"></td></tr><tr><td align="center">O pórtico entra por trás</td></tr></table>

**Separe:** o pórtico montado e mais uma pessoa.

1. Alinhe os dois patins Y com os trilhos, pela parte de trás da máquina.
2. Empurre os dois lados juntos. As correias Y passam por baixo dos suportes.
3. Corra o pórtico de ponta a ponta. Se prender, mova o trilho direito alguns décimos para o lado.
4. Aperte os parafusos do trilho direito e corra de novo.

> **Atenção:** empurrar um lado só entorta o pórtico e solta as esferas dos patins.

### Passo 18. Suportes de trás

<table><tr><td align="center"><img src="img/p18a.png" width="450" alt="Um suporte em cada perfil Y"></td><td align="center"><img src="img/p18b.png" width="450" alt="Um M5 × 25 por trás"></td></tr><tr><td align="center">Um suporte em cada perfil Y</td><td align="center">Um M5 × 25 por trás</td></tr></table>

**Separe:** os dois suportes do passo 10 e 2 M5 × 25.

1. Passe a correia pelas duas polias do suporte.
2. Encaixe o suporte no perfil Y e aperte o M5 × 25.
3. Repita do outro lado.

### Passo 19. Garras da correia Y

<table><tr><td align="center"><img src="img/p19a.png" width="450" alt="Garra da frente, lado esquerdo"></td><td align="center"><img src="img/p19b.png" width="450" alt="Garra de trás, lado esquerdo"></td></tr><tr><td align="center">Garra da frente, lado esquerdo</td><td align="center">Garra de trás, lado esquerdo</td></tr></table>

**Separe:** [EncaixeCorreiaFront](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/EncaixeCorreiaFront.stl) e [EncaixeCorreiaMotorXBack](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/EncaixeCorreiaMotorXBack.stl) (esquerda), [EncaixeCorreiaFrontXPolia](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/EncaixeCorreiaFrontXPolia.stl) e [EncaixeCorreiaBackX](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/EncaixeCorreiaBackX.stl) (direita) e 8 M3 × 12.

1. Prenda uma ponta da correia entre a garra da frente e o suporte, com dois M3 × 12.
2. Puxe a outra ponta e prenda na garra de trás.
3. Repita do lado direito.
4. Compare a tensão dos dois lados com o dedo e ajuste até ficarem iguais.

> **Atenção:** se um lado ficar mais esticado, o pórtico fica torto. Corte as sobras só depois dos testes.

## Cabeçote

Siga esta ordem. A grade do *head-base* só deixa os trilhos entrarem por baixo e os carros por cima. Com o motor Z no lugar, os carros não passam mais.

### Passo 20. Trilhos Z com os patins

<table><tr><td align="center"><img src="img/p20a.png" width="450" alt="Os trilhos entram por baixo, já com os patins"></td><td align="center"><img src="img/p20b.png" width="450" alt="Quatro parafusos por trilho"></td></tr><tr><td align="center">Os trilhos entram por baixo, já com os patins</td><td align="center">Quatro parafusos por trilho</td></tr></table>

**Separe:** [head-base](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/head-base.stl) com os insertos, 2 trilhos MGW7 de 100 mm com patins MGW7C e 8 M3 × 6.

1. Coloque um patim em cada trilho.
2. Suba cada trilho por baixo, uns 10 mm à frente da placa, e encoste quando chegar à altura dos furos.
3. Aperte os quatro M3 × 6 de cada um. Corra o patim para alcançar os parafusos que ele cobre.

> **Atenção:** segure o patim, porque ele cai pela ponta do trilho. A cabeça do parafuso tem de ficar dentro do rebaixo.

### Passo 21. Polia lisa do cabeçote

<table><tr><td align="center"><img src="img/p21a.png" width="450" alt="Polia e M5 × 40, pela frente"></td><td align="center"><img src="img/p21b.png" width="450" alt="Porca M5, por trás"></td></tr><tr><td align="center">Polia e M5 × 40, pela frente</td><td align="center">Porca M5, por trás</td></tr></table>

**Separe:** 1 polia lisa, 1 M5 × 40 e 1 porca M5.

1. Segure a polia na posição e passe o M5 × 40 pela frente.
2. Coloque a porca no bolso de trás e aperte. A polia tem de girar livre.

### Passo 22. Carros Z

<table><tr><td align="center"><img src="img/p22a.png" width="450" alt="Os carros descem por cima"></td><td align="center"><img src="img/p22b.png" width="450" alt="Quatro parafusos em cada carro"></td></tr><tr><td align="center">Os carros descem por cima</td><td align="center">Quatro parafusos em cada carro</td></tr></table>

**Separe:** [HeadCar_Left](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/HeadCar_Left.stl) (esquerdo), [head-car](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/head-car.stl) (direito) e 8 M3 × 6.

1. Desça cada carro pela abertura de cima da grade.
2. Encoste o carro no patim e alinhe os furos.
3. Aperte os quatro M3 × 6 pelos vãos da grade.

> **Atenção:** suba ou desça o carro até os parafusos ficarem no vão, longe das barras.

### Passo 23. Motor Z

<table><tr><td align="center"><img src="img/p23a.png" width="450" alt="O motor entra por trás"></td><td align="center"><img src="img/p23b.png" width="450" alt="Parafusos com arruela, pela frente"></td></tr><tr><td align="center">O motor entra por trás</td><td align="center">Parafusos com arruela, pela frente</td></tr></table>

**Separe:** 1 motor com polia, 4 M3 × 6 e 4 arruelas M3.

1. Prenda a polia no eixo, alinhada com a polia lisa de baixo.
2. Encoste o motor por trás, com a polia passando pelo furo.
3. Aperte os quatro M3 × 6 com arruela.

> **Atenção:** a chapa tem 1,5 mm sob a cabeça do parafuso. Não use parafuso maior.

### Passo 24. Câmera

<table><tr><td align="center"><img src="img/p24a.png" width="450" alt="A caixa encosta por trás"></td><td align="center"><img src="img/p24b.png" width="450" alt="Seis parafusos, pela frente"></td></tr><tr><td align="center">A caixa encosta por trás</td><td align="center">Seis parafusos, pela frente</td></tr></table>

**Separe:** [head-cam-case](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/head-cam-case.stl), câmera USB e 6 M3 × 10.

1. Monte a câmera na caixa, com a lente para baixo.
2. Encoste a caixa por trás do *head-base* e aperte os seis M3 × 10.

### Passo 25. Cabeçote no patim X

<table><tr><td align="center"><img src="img/p25a.png" width="450" alt="O cabeçote encosta no patim"></td><td align="center"><img src="img/p25b.png" width="450" alt="Quatro parafusos no centro, com os carros embaixo"></td></tr><tr><td align="center">O cabeçote encosta no patim</td><td align="center">Quatro parafusos no centro, com os carros embaixo</td></tr></table>

**Separe:** o cabeçote montado e 4 M3 × 6.

1. Desça os dois carros até o fim. Em cima, eles tapam os parafusos.
2. Encoste o cabeçote no patim X.
3. Aperte os quatro M3 × 6 do centro, em X.

### Passo 26. Correia Z

<table><tr><td align="center"><img src="img/p26a.png" width="450" alt="A correia entra pela frente"></td><td align="center"><img src="img/p26b.png" width="450" alt="Em corte: 1, carro esquerdo; 2, carro direito"></td></tr><tr><td align="center">A correia entra pela frente</td><td align="center">Em corte: 1, carro esquerdo; 2, carro direito</td></tr></table>

**Separe:** 1 correia GT2 de 6 mm, com percurso de 272 mm.

1. Passe a correia pela polia do motor e pela polia lisa.
2. Ponha os dois carros na mesma altura.
3. Prenda um lado da correia na garra de cada carro. Quando um desce, o outro sobe.

> **Atenção:** o motor não tem ajuste, e a correia fechada de 280 mm fica frouxa. Use uma correia aberta, com as pontas presas em uma das garras.

### Passo 27. Correia X no cabeçote

<table><tr><td align="center"><img src="img/p27a.png" width="450" alt="Lado esquerdo"></td><td align="center"><img src="img/p27b.png" width="450" alt="Lado direito"></td></tr><tr><td align="center">Lado esquerdo</td><td align="center">Lado direito</td></tr></table>

**Separe:** 2 [ApoioInserto](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/ApoioInserto.stl) e 4 M3 × 8.

1. Prenda uma ponta da correia X entre a lateral do cabeçote e uma ApoioInserto, com dois M3 × 8.
2. Do outro lado, puxe a correia e aperte.
3. Corra o cabeçote de ponta a ponta.

### Passo 28. Tampa dos cabos e sensor Z

<table><tr><td align="center"><img src="img/p28a.png" width="450" alt="A tampa cobre o motor por trás"></td><td align="center"><img src="img/p28b.png" width="450" alt="Parafusos da tampa e do sensor"></td></tr><tr><td align="center">A tampa cobre o motor por trás</td><td align="center">Parafusos da tampa e do sensor</td></tr></table>

**Separe:** [EscondeCabosMotor](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/EscondeCabosMotor.stl), [SwitchKeyZ](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/SwitchKeyZ.stl), 1 sensor óptico, 4 M3 × 6, 2 M3 × 10 e 2 porcas M3.

1. Encaixe a EscondeCabosMotor por trás, com os cabos por dentro.
2. Aperte os quatro M3 × 6 pela frente.
3. Prenda o sensor Z com dois M3 × 10 e porcas.
4. Coloque a lâmina SwitchKeyZ no carro direito. Ela tem de passar pelo vão do sensor sem encostar.

## Eletrônica e cabos

### Passo 29. Arduino e RAMPS

<table><tr><td align="center"><img src="img/p29a.png" width="450" alt="Arduino Mega, com três parafusos"></td><td align="center"><img src="img/p29b.png" width="450" alt="A RAMPS encaixa por cima"></td></tr><tr><td align="center">Arduino Mega, com três parafusos</td><td align="center">A RAMPS encaixa por cima</td></tr></table>

**Separe:** [RaspBox](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/RaspBox.stl) com os insertos, Arduino Mega 2560, RAMPS 1.4 com 3 drivers e 3 M3 × 8.

1. Parafuse o Arduino na caixa, com o USB na abertura.
2. Coloque os jumpers de micropasso e os drivers na RAMPS.
3. Encaixe a RAMPS no Arduino.
4. Coloque a fonte no espaço da frente da caixa.

> **Atenção:** driver invertido queima ao ligar. Confira o pino EN.

### Passo 30. Caixa na estrutura

<table><tr><td align="center"><img src="img/p30a.png" width="450" alt="A caixa sobe entre a viga da frente e a travessa"></td><td align="center"><img src="img/p30b.png" width="450" alt="Cinco parafusos por dentro"></td></tr><tr><td align="center">A caixa sobe entre a viga da frente e a travessa</td><td align="center">Cinco parafusos por dentro</td></tr></table>

**Separe:** 5 M5 × 10 e 5 porcas T M5.

1. Coloque as porcas T nos canais da viga e da travessa.
2. Suba a caixa até os furos ficarem na altura do canal.
3. Aperte os cinco M5 × 10 por dentro.

> **Atenção:** no modelo 3D, os furos estão 10 mm abaixo do canal. A posição certa é a da figura, com a caixa mais alta.

### Passo 31. Sensores Y e X

<table><tr><td align="center"><img src="img/p31a.png" width="450" alt="Sensor Y, no suporte do motor esquerdo"></td><td align="center"><img src="img/p31b.png" width="450" alt="Sensor X, no suporte do motor X"></td></tr><tr><td align="center">Sensor Y, no suporte do motor esquerdo</td><td align="center">Sensor X, no suporte do motor X</td></tr></table>

**Separe:** 2 sensores ópticos, 4 M3 × 10, 4 porcas M3 e [KeySwitch](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/KeySwitch.stl).

1. Prenda cada sensor com dois M3 × 10 e porcas.
2. Coloque a lâmina KeySwitch no cabeçote.
3. Mova os eixos à mão até os sensores. A lâmina passa pelo vão sem encostar.

### Passo 32. Guias dos cabos

<table><tr><td align="center"><img src="img/p32a.png" width="450" alt="PassaCabosY(L), na perna, e PassaCabosTeste, no pórtico"></td><td align="center"><img src="img/p32b.png" width="450" alt="Parafusos da PassaCabosTeste"></td></tr><tr><td align="center">PassaCabosY(L), na perna, e PassaCabosTeste, no pórtico</td><td align="center">Parafusos da PassaCabosTeste</td></tr></table>

**Separe:** [PassaCabosY(L)](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/PassaCabosY%28L%29.stl), [PassaCabosTeste](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/PassaCabosTeste.stl), 4 M3 × 10, 4 porcas M3 e esteira porta-cabos.

1. Prenda a PassaCabosTeste embaixo do suporte do motor X.
2. Encoste a PassaCabosY(L) na face de fora da perna esquerda.
3. Leve os cabos do cabeçote e do motor X pelo pórtico, pela PassaCabosTeste e pela esteira até a caixa.
4. Corra os eixos à mão até os extremos. Nenhum cabo pode esticar.

### Passo 33. Tampa da caixa

<table><tr><td align="center"><img src="img/p33a.png" width="450" alt="A tampa entra depois das ligações e dos testes"></td><td align="center"><img src="img/p33b.png" width="450" alt="Máquina montada"></td></tr><tr><td align="center">A tampa entra depois das ligações e dos testes</td><td align="center">Máquina montada</td></tr></table>

**Separe:** [CoverBox](https://github.com/JonHelrighel/pick-and-place-smd/blob/main/hardware/v4.5/stl/CoverBox.stl).

1. Faça primeiro as ligações da seção 7 e os testes da seção 9 do guia em PDF.
2. Encaixe a tampa na caixa.
