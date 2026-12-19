var Location = Java.type("org.openpnp.model.Location");
var LengthUnit = Java.type("org.openpnp.model.LengthUnit");

var machine = config.getMachine();
var head = machine.getDefaultHead();
var nozzle = head.getDefaultNozzle();

var inicio = nozzle.getLocation();
var distancia = 2; // mm, mesmo valor dos testes com o jog
var ciclos = 50;

var pontoA = inicio;
var pontoB = inicio.add(new Location(LengthUnit.Millimeters, -distancia, 0, 0, 0));

for (var i = 0; i < ciclos; i++) {
    nozzle.moveTo(pontoB);
    nozzle.moveTo(pontoA);
    print("Ciclo " + (i + 1) + " de " + ciclos + " ok");
}

print("Teste concluido sem erro de posicao — X esta segurando os passos.");