/**
 * YoloBridge.js - funcoes usadas pelos scripts Yolo_0 a Yolo_4.
 * Captura frames da camera do OpenPnP, manda para o servidor YOLO por HTTP e converte
 * o resultado (pixels) em coordenadas de maquina (mm).
 */
load(scripting.getScriptsDirectory().toString() + '/Yolo/lib/YoloConfig.js');

var Location        = Java.type("org.openpnp.model.Location");
var LengthUnit      = Java.type("org.openpnp.model.LengthUnit");
var MovableUtils    = Java.type("org.openpnp.util.MovableUtils");
var ImageIO         = Java.type("javax.imageio.ImageIO");
var BufferedImage   = Java.type("java.awt.image.BufferedImage");
var ByteArrayOutputStream = Java.type("java.io.ByteArrayOutputStream");
var URL             = Java.type("java.net.URL");
var Proxy           = Java.type("java.net.Proxy");
var Scanner         = Java.type("java.util.Scanner");
var JOptionPane     = Java.type("javax.swing.JOptionPane");
var Thread          = Java.type("java.lang.Thread");

var Yolo = {};

Yolo.log = function (msg) { if (YoloConfig.verbose) print("[YOLO] " + msg); };
Yolo.fail = function (msg) { throw new Error(msg); };
Yolo.sleep = function (ms) { Thread.sleep(ms); };

Yolo.info = function (msg, title) {
    JOptionPane.showMessageDialog(null, msg, title || "YOLO + OpenPnP", JOptionPane.INFORMATION_MESSAGE);
};
Yolo.confirm = function (msg, title) {
    return JOptionPane.showConfirmDialog(null, msg, title || "YOLO + OpenPnP",
        JOptionPane.OK_CANCEL_OPTION, JOptionPane.QUESTION_MESSAGE) === JOptionPane.OK_OPTION;
};
Yolo.choose = function (msg, options, title) {
    var i = JOptionPane.showOptionDialog(null, msg, title || "YOLO + OpenPnP", JOptionPane.DEFAULT_OPTION,
        JOptionPane.QUESTION_MESSAGE, null, Java.to(options, "java.lang.Object[]"), options[0]);
    return i < 0 ? null : options[i];
};

// ---------- maquina ----------
Yolo.getCamera = function () {
    var head = machine.getDefaultHead();
    if (YoloConfig.cameraName) {
        var cams = head.getCameras().toArray();
        for (var i = 0; i < cams.length; i++) {
            if (String(cams[i].getName()) === YoloConfig.cameraName) return cams[i];
        }
        Yolo.fail("Camera '" + YoloConfig.cameraName + "' nao encontrada na cabeca. Ajuste cameraName em YoloConfig.js");
    }
    return head.getDefaultCamera();
};
Yolo.getNozzle = function () { return machine.getDefaultHead().getDefaultNozzle(); };
Yolo.mm = function (x, y, z, rot) { return new Location(LengthUnit.Millimeters, x, y, z, rot); };

Yolo.checkMachine = function () {
    if (!machine.isEnabled()) Yolo.fail("A maquina esta desabilitada. Clique no botao de Enable (power) do OpenPnP e faca o Home.");
};

// ---------- HTTP ----------
Yolo.http = function (method, path, bodyBytes, contentType) {
    var url = new URL(YoloConfig.serverUrl + path);
    var c = url.openConnection(Proxy.NO_PROXY);               // localhost: nunca passar por proxy
    c.setConnectTimeout(3000);
    c.setReadTimeout(YoloConfig.timeoutMs);
    c.setRequestMethod(method);
    if (bodyBytes) {
        c.setDoOutput(true);
        c.setRequestProperty("Content-Type", contentType || "application/octet-stream");
        c.setFixedLengthStreamingMode(bodyBytes.length);
        var os = c.getOutputStream();
        os.write(bodyBytes);
        os.flush(); os.close();
    }
    var code = c.getResponseCode();
    return { code: code, conn: c };
};
Yolo.readText = function (resp) {
    var st = resp.code >= 400 ? resp.conn.getErrorStream() : resp.conn.getInputStream();
    var sc = new Scanner(st, "UTF-8").useDelimiter("\\A");
    var s = sc.hasNext() ? String(sc.next()) : "";
    st.close();
    return s;
};

Yolo.health = function () {
    try {
        var r = Yolo.http("GET", "/health");
        return JSON.parse(Yolo.readText(r));
    } catch (e) {
        Yolo.fail("Nao consegui falar com o servidor YOLO em " + YoloConfig.serverUrl +
            ".\nRode:  python yolo_server.py ...\n(" + e + ")");
    }
};

// ---------- captura + deteccao ----------
Yolo.toJpeg = function (img) {
    var rgb = img;
    if (img.getType() !== BufferedImage.TYPE_3BYTE_BGR && img.getType() !== BufferedImage.TYPE_INT_RGB) {
        rgb = new BufferedImage(img.getWidth(), img.getHeight(), BufferedImage.TYPE_INT_RGB);
        var g = rgb.createGraphics(); g.drawImage(img, 0, 0, null); g.dispose();
    }
    var baos = new ByteArrayOutputStream();
    var writers = ImageIO.getImageWritersByFormatName("jpg");
    var w = writers.next();
    var p = w.getDefaultWriteParam();
    p.setCompressionMode(Java.type("javax.imageio.ImageWriteParam").MODE_EXPLICIT);
    p.setCompressionQuality(YoloConfig.jpegQuality);
    var ios = ImageIO.createImageOutputStream(baos);
    w.setOutput(ios);
    w.write(null, new (Java.type("javax.imageio.IIOImage"))(rgb, null, null), p);
    ios.close(); w.dispose();
    return baos.toByteArray();
};

/** Captura um frame, manda para a YOLO e devolve o JSON (campos px, py, angle, conf, ...). */
Yolo.detectOnce = function (camera, mode) {
    var img = camera.lightSettleAndCapture();
    var camLoc = camera.getLocation();                          // onde a camera estava ao capturar
    var jpg = Yolo.toJpeg(img);
    var r = Yolo.http("POST", "/detect?mode=" + mode, jpg, "image/jpeg");
    var txt = Yolo.readText(r);
    if (r.code !== 200) Yolo.fail("Servidor YOLO respondeu " + r.code + ": " + txt);
    var det = JSON.parse(txt);
    det.camLoc = camLoc;
    det.imgW = img.getWidth(); det.imgH = img.getHeight();
    return det;
};

Yolo.median = function (a) {
    var s = a.slice().sort(function (x, y) { return x - y; });
    var n = s.length;
    return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
/** Media circular de angulos com periodo de 180 graus (eixo de uma peca nao tem sentido). */
Yolo.meanAngle180 = function (angles) {
    var sx = 0, sy = 0;
    for (var i = 0; i < angles.length; i++) {
        var t = angles[i] * 2 * Math.PI / 180;
        sx += Math.cos(t); sy += Math.sin(t);
    }
    var a = Math.atan2(sy, sx) * 180 / Math.PI / 2;
    return a;                                                  // (-90, 90]
};

Yolo.showOverlay = function (camera) {
    if (!YoloConfig.showOverlayMs) return;
    try {
        var r = Yolo.http("GET", "/last.jpg");
        if (r.code !== 200) return;
        var img = ImageIO.read(r.conn.getInputStream());
        gui.getCameraViews().getCameraView(camera).showFilteredImage(img, "YOLO", YoloConfig.showOverlayMs);
    } catch (e) { /* so visual, nao para o ciclo */ }
};

/** Varios frames -> deteccao robusta (mediana). Devolve null se o alvo nao foi visto o bastante. */
Yolo.detect = function (camera, mode) {
    var hits = [], last = null;
    for (var i = 0; i < YoloConfig.frames; i++) {
        var d = Yolo.detectOnce(camera, mode);
        last = d;
        if (d.found) hits.push(d);
    }
    Yolo.showOverlay(camera);
    if (hits.length < YoloConfig.minFramesFound) {
        Yolo.log(mode + ": visto em " + hits.length + "/" + YoloConfig.frames + " frames (minimo " + YoloConfig.minFramesFound + ")");
        return null;
    }
    var res = {
        found: true, mode: mode, frames: hits.length,
        px: Yolo.median(hits.map(function (h) { return h.px; })),
        py: Yolo.median(hits.map(function (h) { return h.py; })),
        angle: Yolo.meanAngle180(hits.map(function (h) { return h.angle; })),
        conf: Yolo.median(hits.map(function (h) { return h.conf; })),
        label: hits[0].label, imgW: last.imgW, imgH: last.imgH, camLoc: last.camLoc
    };
    Yolo.log(mode + " '" + res.label + "' conf=" + res.conf.toFixed(2) + " px=(" + res.px.toFixed(1) + "," +
        res.py.toFixed(1) + ") angulo_img=" + res.angle.toFixed(1) + " [" + hits.length + "/" + YoloConfig.frames + " frames]");
    return res;
};

// ---------- pixel -> mm ----------
/** Posicao de MAQUINA (mm) do ponto (px,py) da imagem. Mesma convencao do OpenPnP: x da imagem -> +X,
 *  y da imagem (para baixo) -> -Y; o centro da imagem e a posicao da camera. */
Yolo.pixelToLocation = function (camera, det) {
    var upp = camera.getUnitsPerPixelAtZ();                    // mm por pixel (igual ao VisionUtils do OpenPnP)
    var dx = YoloConfig.axisSignX * (det.px - det.imgW / 2) * upp.getX();
    var dy = -YoloConfig.axisSignY * (det.py - det.imgH / 2) * upp.getY();
    var c = det.camLoc.convertToUnits(LengthUnit.Millimeters);
    return Yolo.mm(c.getX() + dx, c.getY() + dy, c.getZ(), 0);
};
Yolo.machineAngle = function (det) {
    var a = det.angle * YoloConfig.angleSign + YoloConfig.angleOffsetDeg;
    a = ((a % 180) + 180) % 180;                                // 0..180
    return a > 90 ? a - 180 : a;                                // (-90, 90]
};
Yolo.dist = function (a, b) {
    var p = a.convertToUnits(LengthUnit.Millimeters), q = b.convertToUnits(LengthUnit.Millimeters);
    return Math.sqrt(Math.pow(p.getX() - q.getX(), 2) + Math.pow(p.getY() - q.getY(), 2));
};
Yolo.checkWorkArea = function (loc, what) {
    var w = YoloConfig.workArea;
    if (!w) return;
    var l = loc.convertToUnits(LengthUnit.Millimeters);
    if (l.getX() < w.minX || l.getX() > w.maxX || l.getY() < w.minY || l.getY() > w.maxY)
        Yolo.fail(what + " fora da area de trabalho: X=" + l.getX().toFixed(2) + " Y=" + l.getY().toFixed(2));
};

/**
 * Acha o alvo e CENTRALIZA a camera nele (refinamento em malha fechada).
 * A camera tem que estar com o alvo no campo de visao. Devolve {loc, angle, det} ou null.
 */
Yolo.locate = function (camera, mode) {
    var det = null, target = null, errs = [];
    for (var it = 0; it <= YoloConfig.refineIterations; it++) {
        det = Yolo.detect(camera, mode);
        if (!det) return null;
        target = Yolo.pixelToLocation(camera, det);
        var err = Yolo.dist(target, det.camLoc);
        errs.push(err);
        Yolo.log("  iteracao " + it + ": alvo a " + err.toFixed(3) + " mm do centro da camera");
        if (it > 0 && err > errs[it - 1] * 1.3 && err > YoloConfig.centerToleranceMm * 2)
            Yolo.fail("O erro AUMENTOU depois de mover a camera (" + errs.map(function (e) { return e.toFixed(2); }).join(" -> ") +
                " mm). Sentido de eixo invertido, escala (units-per-pixel) errada, ou a YOLO trocou de componente.\n" +
                "Rode Scripts > Yolo > Yolo_0_TesteEixos para descobrir qual.");
        if (err > YoloConfig.maxCorrectionMm)
            Yolo.fail("Deteccao pede deslocar " + err.toFixed(1) + " mm (limite " + YoloConfig.maxCorrectionMm +
                "). Provavelmente falso positivo ou units-per-pixel da camera errado.");
        if (err <= YoloConfig.centerToleranceMm || it === YoloConfig.refineIterations) break;
        Yolo.checkWorkArea(target, "Alvo");
        camera.moveTo(Yolo.mm(target.getX(), target.getY(), det.camLoc.getZ(), det.camLoc.getRotation()));
    }
    return { loc: target, angle: Yolo.machineAngle(det), det: det };
};

/** Varios frames; em cada um pega a deteccao MAIS PERTO de (px0,py0). Usado para seguir o MESMO componente. */
Yolo.detectNear = function (camera, px0, py0, maxDist, frames) {
    var xs = [], ys = [];
    for (var i = 0; i < (frames || 3); i++) {
        var d = Yolo.detectOnce(camera, "component");
        var best = null, bd = 1e9;
        for (var k = 0; k < d.detections.length; k++) {
            var q = d.detections[k];
            var dd = Math.sqrt(Math.pow(q.px - px0, 2) + Math.pow(q.py - py0, 2));
            if (dd < bd) { bd = dd; best = q; }
        }
        if (best && bd <= maxDist) { xs.push(best.px); ys.push(best.py); }
    }
    Yolo.showOverlay(camera);
    if (xs.length < 2) return null;
    return { px: Yolo.median(xs), py: Yolo.median(ys), n: xs.length };
};

/** Move a camera para (x,y) na altura segura e olha. */
Yolo.moveCameraTo = function (camera, p) {
    var z = camera.getLocation().convertToUnits(LengthUnit.Millimeters).getZ();
    MovableUtils.moveToLocationAtSafeZ(camera, Yolo.mm(p.x, p.y, z, 0));
};

// ---------- posicoes gravadas (arquivo Yolo/posicoes.json) ----------
Yolo.posFile = function () { return scripting.getScriptsDirectory().toString() + "/Yolo/posicoes.json"; };
Yolo.loadPositions = function () {
    try {
        var Files = Java.type("java.nio.file.Files"), Paths = Java.type("java.nio.file.Paths");
        var path = Paths.get(Yolo.posFile());
        if (!Files.exists(path)) return {};
        return JSON.parse(String(new (Java.type("java.lang.String"))(Files.readAllBytes(path), "UTF-8")));
    } catch (e) { return {}; }
};
Yolo.savePosition = function (name, p) {
    var Files = Java.type("java.nio.file.Files"), Paths = Java.type("java.nio.file.Paths");
    var all = Yolo.loadPositions();
    all[name] = p;
    Files.write(Paths.get(Yolo.posFile()), new (Java.type("java.lang.String"))(JSON.stringify(all, null, 2)).getBytes("UTF-8"));
};
/** Grava a posicao ATUAL da camera sob um nome ("component" ou "pcb"). Sem janelas, sem esperar. */
Yolo.recordHere = function (name, label) {
    var cam = Yolo.getCamera();
    var l = cam.getLocation().convertToUnits(LengthUnit.Millimeters);
    var p = { x: l.getX(), y: l.getY() };
    Yolo.savePosition(name, p);
    Yolo.log("posicao do " + label + " gravada: X=" + p.x.toFixed(3) + " Y=" + p.y.toFixed(3));
    return p;
};
/** Posicao de visao: YoloConfig tem prioridade, depois o arquivo gravado. */
Yolo.view = function (name, cfgValue, label, scriptName) {
    if (cfgValue) return cfgValue;
    var saved = Yolo.loadPositions()[name];
    if (saved) return saved;
    Yolo.fail("Posicao do " + label + " ainda nao gravada.\nLeve a camera ate la com o jog e rode Scripts > Yolo > " + scriptName + ".");
};

// ---------- pick & place ----------
Yolo.vacuum = function (on) {
    var v = YoloConfig.vacuum;
    if (YoloConfig.dryRun || !v.enabled) { Yolo.log("vacuo " + (on ? "ON" : "OFF") + " (simulado)"); return; }
    var a = machine.getDefaultHead().getActuatorByName(v.actuator) || machine.getActuatorByName(v.actuator);
    if (!a) Yolo.fail("Atuador '" + v.actuator + "' nao encontrado");
    a.actuate(on);
};

Yolo.checkZ = function () {
    if (!(YoloConfig.pickZ < YoloConfig.safeZ) || !(YoloConfig.placeZ < YoloConfig.safeZ))
        Yolo.fail("Esperava pickZ e placeZ MENORES que safeZ (descer = Z menor). Revise YoloConfig.js.");
};

Yolo.rot = function (nozzle, angle) {
    if (YoloConfig.useRotation) return angle;
    Yolo.log("rotacao desligada (useRotation=false): angulo detectado " + angle.toFixed(1) + " ignorado");
    return nozzle.getLocation().convertToUnits(LengthUnit.Millimeters).getRotation();
};

Yolo.pick = function (nozzle, loc, angle) {
    angle = Yolo.rot(nozzle, angle);
    var l = loc.convertToUnits(LengthUnit.Millimeters);
    Yolo.checkWorkArea(l, "Ponto de pick");
    nozzle.moveToSafeZ();
    nozzle.moveTo(Yolo.mm(l.getX(), l.getY(), YoloConfig.safeZ, angle));
    if (YoloConfig.dryRun) { Yolo.log("[dryRun] pick sem descer em X=" + l.getX().toFixed(2) + " Y=" + l.getY().toFixed(2) + " ang=" + angle.toFixed(1)); return; }
    Yolo.vacuum(true);
    nozzle.moveTo(Yolo.mm(l.getX(), l.getY(), YoloConfig.pickZ, angle));
    Yolo.sleep(YoloConfig.vacuum.pickDwellMs);
    nozzle.moveTo(Yolo.mm(l.getX(), l.getY(), YoloConfig.safeZ, angle));
};

Yolo.place = function (nozzle, loc, angle) {
    angle = Yolo.rot(nozzle, angle);
    var l = loc.convertToUnits(LengthUnit.Millimeters);
    Yolo.checkWorkArea(l, "Ponto de place");
    nozzle.moveTo(Yolo.mm(l.getX(), l.getY(), YoloConfig.safeZ, angle));
    if (YoloConfig.dryRun) { Yolo.log("[dryRun] place sem descer em X=" + l.getX().toFixed(2) + " Y=" + l.getY().toFixed(2) + " ang=" + angle.toFixed(1)); return; }
    nozzle.moveTo(Yolo.mm(l.getX(), l.getY(), YoloConfig.placeZ, angle));
    Yolo.vacuum(false);
    Yolo.sleep(YoloConfig.vacuum.placeDwellMs);
    nozzle.moveTo(Yolo.mm(l.getX(), l.getY(), YoloConfig.safeZ, angle));
};

/** Um ciclo completo: componente -> pick -> PCB -> place. Devolve false se o usuario cancelou. */
Yolo.runCycle = function (camera, nozzle, compView, pcbView, confirm) {
    nozzle.moveToSafeZ();
    Yolo.moveCameraTo(camera, compView);
    var comp = Yolo.locate(camera, "component");
    if (!comp) Yolo.fail("Componente nao encontrado no alimentador.");
    if (confirm && !Yolo.confirmDetection("COMPONENTE", comp)) return false;
    Yolo.pick(nozzle, comp.loc, comp.angle);

    nozzle.moveToSafeZ();
    Yolo.moveCameraTo(camera, pcbView);
    var pad = Yolo.locate(camera, "pcb");
    if (!pad) Yolo.fail("Desenho da PCB nao encontrado.");
    if (confirm && !Yolo.confirmDetection("DESENHO DA PCB", pad)) return false;
    Yolo.place(nozzle, pad.loc, pad.angle);
    return true;
};

/** Para o loop se existir o arquivo Yolo/parar.txt (crie o arquivo para parar depois do ciclo atual). */
Yolo.stopRequested = function () {
    try {
        var Files = Java.type("java.nio.file.Files"), Paths = Java.type("java.nio.file.Paths");
        var p = Paths.get(scripting.getScriptsDirectory().toString() + "/Yolo/parar.txt");
        if (Files.exists(p)) { Files.delete(p); return true; }
    } catch (e) {}
    return false;
};

/** Repete runCycle n vezes (sem janelas). Devolve quantos ciclos completou. */
Yolo.runLoop = function (camera, nozzle, compView, pcbView) {
    var done = 0, cv = { x: compView.x, y: compView.y };
    for (var n = 1; n <= YoloConfig.loopCycles; n++) {
        if (Yolo.stopRequested()) { Yolo.log("parar.txt encontrado: loop interrompido."); break; }
        Yolo.log("===== loop " + n + "/" + YoloConfig.loopCycles + " =====");
        try {
            if (!Yolo.runCycle(camera, nozzle, cv, pcbView, false)) break;
            done++;
        } catch (e) {
            Yolo.log("ciclo " + n + " falhou: " + (e.message || e));
            if (YoloConfig.loopStopOnFail) throw e;
        }
        cv = { x: cv.x + YoloConfig.feedStepMm.x, y: cv.y + YoloConfig.feedStepMm.y };
        Yolo.sleep(YoloConfig.loopPauseMs);
    }
    nozzle.moveToSafeZ();
    Yolo.log("loop terminado: " + done + " ciclo(s) completo(s).");
    return done;
};

/** Mostra o que foi achado e pergunta se pode continuar (se confirmDetections = true). */
Yolo.confirmDetection = function (what, r) {
    if (!YoloConfig.confirmDetections) return true;
    var l = r.loc.convertToUnits(LengthUnit.Millimeters);
    return Yolo.confirm(what + " encontrado (conf " + r.det.conf.toFixed(2) + ").\n" +
        "Posicao: X=" + l.getX().toFixed(3) + "  Y=" + l.getY().toFixed(3) + "\n\n" +
        "Confira na imagem da camera se esta certo. OK = continuar, Cancelar = parar.", "Confirmar " + what);
};

/** Executa fn(); mostra o erro em uma janela. */
Yolo.run = function (fn) {
    try { fn(); }
    catch (e) {
        print("[YOLO] ERRO: " + e);
        try { JOptionPane.showMessageDialog(null, String(e.message || e), "YOLO + OpenPnP - erro", JOptionPane.ERROR_MESSAGE); } catch (e2) {}
    }
};
