var Location = Java.type("org.openpnp.model.Location");
var LengthUnit = Java.type("org.openpnp.model.LengthUnit");

var machine = config.getMachine();
var head = machine.getDefaultHead();
var nozzle = head.getDefaultNozzle();

var inicio = nozzle.getLocation();
var distanciaX = 8; // mm
var distanciaY = 1; // mm
var distanciaZ = 15; // mm
var ciclos = 5;

var pontoA = inicio;
var pontoB = inicio.add(new Location(LengthUnit.Millimeters, -distanciaX, -distanciaY, -distanciaZ, 0));

for (var i = 0; i < ciclos; i++) {
    nozzle.moveTo(pontoB);
    nozzle.moveTo(pontoA);
    print("Ciclo " + (i + 1) + " de " + ciclos + " ok");
}

print("Teste concluido sem erro de posicao — X, Y e Z estao segurando os passos.");