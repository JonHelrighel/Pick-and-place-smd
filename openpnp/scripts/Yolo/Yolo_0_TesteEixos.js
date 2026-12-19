/**
 * Yolo_0_TesteEixos.js - mede o sentido dos eixos e a escala (mm/pixel) da camera.
 * Deixe UM componente visivel perto do centro da imagem. O script move a camera
 * +1 mm em X e +1 mm em Y (e volta), acompanha o MESMO componente e compara
 * quanto ele andou na imagem com o que era esperado.
 */
load(scripting.getScriptsDirectory().toString() + '/Yolo/lib/YoloBridge.js');

Yolo.run(function () {
    Yolo.health();
    Yolo.checkMachine();
    var camera = Yolo.getCamera();
    var step = YoloConfig.axisTestMm;
    if (!Yolo.confirm("A camera vai andar " + step + " mm em +X e +Y e voltar.\nDeixe um componente visivel perto do centro.\n\nContinuar?")) return;

    var base = Yolo.detect(camera, "component");
    if (!base) Yolo.fail("Nao achei o componente na posicao inicial.");
    var c0 = base.camLoc.convertToUnits(LengthUnit.Millimeters);
    var upp = camera.getUnitsPerPixelAtZ();
    var uppX = upp.getX(), uppY = upp.getY();
    var maxD = 0.7 * step / Math.min(uppX, uppY);          // raio de busca (px) ~ 70% do deslocamento esperado

    function go(x, y) { camera.moveTo(Yolo.mm(x, y, c0.getZ(), c0.getRotation())); }

    go(c0.getX() + step, c0.getY());
    var a = Yolo.detectNear(camera, base.px, base.py, Math.max(maxD * 2, 60));
    go(c0.getX(), c0.getY() + step);
    var b = Yolo.detectNear(camera, base.px, base.py, Math.max(maxD * 2, 60));
    go(c0.getX(), c0.getY());                                // volta
    if (!a || !b) Yolo.fail("Perdi o componente depois de mover. Aproxime-o do centro, melhore a luz ou suba o --conf do servidor.");

    var dxPx = a.px - base.px;   // esperado NEGATIVO se estiver certo (camera foi p/ +X, a cena anda p/ a esquerda)
    var dyPx = b.py - base.py;   // esperado POSITIVO se estiver certo (camera foi p/ +Y, a cena anda p/ baixo)
    var expX = -step / uppX, expY = step / uppY;
    function verdict(name, meas, exp, upp0, sign) {
        var ratio = meas / exp, real = step / Math.abs(meas);
        var s = name + ": andou " + meas.toFixed(1) + " px (esperado " + exp.toFixed(1) + ").";
        if (Math.abs(meas) < 3) return s + " MOVIMENTO QUASE ZERO: detecao instavel ou eixo nao anda.";
        s += ratio > 0 ? " Sentido OK." : " Sentido INVERTIDO -> coloque axisSign" + name + ": " + (-sign) + " no YoloConfig.js.";
        s += " Escala medida " + real.toFixed(4) + " mm/px (configurado " + upp0.toFixed(4) + ")" +
            (Math.abs(real / upp0 - 1) > 0.1 ? "  <-- DIFERENTE, ajuste o Units per Pixel da camera." : "  (ok).");
        return s;
    }
    var msg = verdict("X", dxPx, expX, uppX, YoloConfig.axisSignX) + "\n\n" + verdict("Y", dyPx, expY, uppY, YoloConfig.axisSignY);
    print("[YOLO] " + msg.replace(/\n/g, " | "));
    Yolo.info(msg, "Resultado do teste de eixos");
});
