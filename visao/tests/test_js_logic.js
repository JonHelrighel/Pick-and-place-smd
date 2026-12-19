// Testa YoloBridge.js sem o OpenPnP (conversao pixel->mm, angulos, refinamento, dryRun) com a API Java simulada.
const fs = require("fs"), vm = require("vm"), assert = require("assert");
const root = require("path").resolve(__dirname, "../../openpnp/scripts/Yolo/lib/");

class Location {
  constructor(u, x, y, z, r) { this.u = u; this.x = x; this.y = y; this.z = z; this.r = r; }
  getX() { return this.x; } getY() { return this.y; } getZ() { return this.z; } getRotation() { return this.r; }
  convertToUnits() { return this; }
}
const stubAny = new Proxy(function () {}, { get: () => stubAny, apply: () => stubAny, construct: () => stubAny });
const javaTypes = { "org.openpnp.model.Location": Location, "org.openpnp.model.LengthUnit": { Millimeters: "mm" } };
const ctx = {
  Java: { type: n => javaTypes[n] || stubAny, to: a => a },
  load: () => {}, scripting: { getScriptsDirectory: () => "" }, print: () => {}, console, Math, JSON, Error,
  machine: {}, gui: {},
};
vm.createContext(ctx);
// o JS do OpenPnP usa 'var' global; roda config + lib no mesmo contexto
vm.runInContext(fs.readFileSync(root + "/YoloConfig.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync(root + "/YoloBridge.js", "utf8"), ctx);
const run = c => vm.runInContext(c, ctx);

// --- median / angulo circular ---
assert.strictEqual(run("Yolo.median([3,1,2])"), 2);
assert.strictEqual(run("Yolo.median([4,1,2,3])"), 2.5);
let m = run("Yolo.meanAngle180([89,-89,90,-90])");
assert(Math.abs(Math.abs(m) - 90) < 1e-6, "media de angulos perto de +-90 nao pode virar 0: " + m);
assert(Math.abs(run("Yolo.meanAngle180([10,12,14])") - 12) < 0.2);

// --- angulo de maquina: sinal invertido, normalizado em (-90,90] ---
assert.strictEqual(run("Yolo.machineAngle({angle:30})"), -30);
assert.strictEqual(run("Yolo.machineAngle({angle:-80})"), 80);
assert.strictEqual(run("Yolo.machineAngle({angle:0})"), 0);
assert.strictEqual(run("Yolo.machineAngle({angle:90})"), 90);

// --- pixel -> mm (x img -> +X ; y img p/ baixo -> -Y) ---
ctx.cam = { getUnitsPerPixelAtZ: () => new Location("mm", 0.05, 0.05, 0, 0) };
ctx.det = { px: 700, py: 300, imgW: 1280, imgH: 720, camLoc: new Location("mm", 100, 50, 0, 0) };
let l = run("Yolo.pixelToLocation(cam, det)");
assert(Math.abs(l.x - 103) < 1e-9 && Math.abs(l.y - 53) < 1e-9, JSON.stringify(l));

// --- refinamento em malha fechada: camera simulada com 'mundo' onde o alvo esta em (110.2, 47.9) ---
function makeWorld(targetX, targetY, upp, rotErr) {
  const cam = { loc: new Location("mm", 100, 50, 0, 0), moves: [],
    getUnitsPerPixelAtZ: () => new Location("mm", upp, upp, 0, 0),
    getLocation() { return this.loc; },
    moveTo(l) { this.moves.push([l.x, l.y]); this.loc = new Location("mm", l.x, l.y, l.z, l.r); } };
  ctx.cam2 = cam;
  ctx.fakeDetect = function () {   // devolve a deteccao que a YOLO daria com a camera onde esta
    const px = 640 + (targetX - cam.loc.x) / upp, py = 360 - (targetY - cam.loc.y) / upp;
    return { found: true, px, py, angle: 25, conf: .9, label: "r", imgW: 1280, imgH: 720, camLoc: cam.loc };
  };
}
makeWorld(105.2, 47.9, 0.05);
run("Yolo.detect = function(c, mode){ return fakeDetect(); }");
let r = run("Yolo.locate(cam2, 'component')");
assert(Math.abs(r.loc.x - 105.2) < 1e-6 && Math.abs(r.loc.y - 47.9) < 1e-6, JSON.stringify(r.loc));
assert(ctx.cam2.moves.length >= 1, "deveria ter recentralizado a camera");
assert.strictEqual(r.angle, -25);

// --- limite de deslocamento: alvo muito longe ---
makeWorld(160, 50, 0.05);
assert.throws(() => run("Yolo.locate(cam2, 'component')"), /deslocar/);

// --- divergencia: eixo X invertido na camera -> erro cresce -> o script para e avisa ---
makeWorld(103, 50, 0.05);
const origMove = ctx.cam2.moveTo.bind(ctx.cam2);
ctx.cam2.moveTo = l => origMove(new Location("mm", 100 - (l.x - 100), l.y, l.z, l.r));   // camera anda p/ o lado oposto
assert.throws(() => run("Yolo.locate(cam2, 'component')"), /AUMENTOU/);

// --- axisSign corrige a conversao ---
run("YoloConfig.axisSignX = -1");
ctx.det = { px: 700, py: 360, imgW: 1280, imgH: 720, camLoc: new Location("mm", 100, 50, 0, 0) };
assert(Math.abs(run("Yolo.pixelToLocation(cam, det)").x - 97) < 1e-9);
run("YoloConfig.axisSignX = 1");

// --- dryRun: bico nunca desce abaixo de safeZ e nao aciona vacuo ---
const moves = [];
ctx.noz = { getLocation: () => new Location("mm", 0, 0, 0, 7), moveToSafeZ() {}, moveTo(l) { moves.push(l.z); } };
run("YoloConfig.dryRun = true; YoloConfig.useRotation = true;");
run("Yolo.pick(noz, new Location('mm', 10, 20, 0, 0), 15); Yolo.place(noz, new Location('mm', 30, 40, 0, 0), -10)");
assert(moves.length === 2 && moves.every(z => z === 0), "dryRun nao pode descer: " + moves);

// --- modo real (vacuo off): desce a pickZ/placeZ e volta ---
moves.length = 0;
run("YoloConfig.dryRun = false; YoloConfig.vacuum.pickDwellMs = 0; YoloConfig.vacuum.placeDwellMs = 0;");
ctx.Thread = { sleep() {} };
run("Yolo.sleep = function(){};");
run("Yolo.pick(noz, new Location('mm', 10, 20, 0, 0), 15)");
assert.deepStrictEqual(moves, [0, -10, 0]);

// --- checkZ e workArea ---
run("YoloConfig.pickZ = 5");
assert.throws(() => run("Yolo.checkZ()"), /MENORES/);
run("YoloConfig.workArea = {minX:0,maxX:50,minY:0,maxY:50}");
assert.throws(() => run("Yolo.checkWorkArea(new Location('mm', 60, 10, 0, 0), 'x')"), /fora da area/);
console.log("test_js_logic: OK");

// rotacao desligada: o angulo enviado ao bico fica igual ao atual (nenhum movimento no eixo A)
const rots = [];
ctx.noz.moveTo = l => rots.push(l.r);
run("YoloConfig.useRotation = false; YoloConfig.dryRun = true; YoloConfig.pickZ = -10;");
run("Yolo.pick(noz, new Location('mm', 1, 2, 0, 0), 33)");
assert.deepStrictEqual(rots, [7]);
console.log("rotacao desligada: OK");

// --- posicoes gravadas: grava a posicao da camera num arquivo e o ciclo le de volta ---
const os = require("os"), path = require("path");
const tmpFile = path.join(os.tmpdir(), "posicoes_test.json");
try { fs.unlinkSync(tmpFile); } catch (e) {}
const store = {};
ctx.__fsRead = () => fs.existsSync(tmpFile) ? fs.readFileSync(tmpFile, "utf8") : null;
ctx.__fsWrite = t => fs.writeFileSync(tmpFile, t);
run(`
Yolo.loadPositions = function(){ var t = __fsRead(); return t ? JSON.parse(t) : {}; };
Yolo.savePosition = function(n, p){ var a = Yolo.loadPositions(); a[n] = p; __fsWrite(JSON.stringify(a)); };
`);
ctx.camR = { getLocation: () => new Location("mm", 12.5, 34.25, 0, 0) };
run("Yolo.getCamera = function(){ return camR; }");
run("Yolo.recordHere('component', 'COMPONENTE'); Yolo.recordHere('pcb', 'PCB');");
let v = run("Yolo.view('component', null, 'COMPONENTE', 'x')");
assert.deepStrictEqual([v.x, v.y], [12.5, 34.25]);
v = run("Yolo.view('pcb', {x:1,y:2}, 'PCB', 'x')");                // config tem prioridade
assert.deepStrictEqual([v.x, v.y], [1, 2]);
fs.unlinkSync(tmpFile);
assert.throws(() => run("Yolo.view('pcb', null, 'PCB', 'Yolo_2b')"), /nao gravada/);
console.log("posicoes gravadas: OK");

// --- loop: conta ciclos, avanca a fita, para por arquivo e por falha ---
run("YoloConfig.loopCycles = 4; YoloConfig.loopPauseMs = 0; YoloConfig.feedStepMm = {x:0, y:-4}; YoloConfig.loopStopOnFail = true;");
const seen = [];
ctx.__seen = seen;
ctx.nozL = { moveToSafeZ() {} };
run("Yolo.sleep = function(){}; Yolo.stopRequested = function(){ return false; };");
run("Yolo.runCycle = function(c, n, cv, pv, confirm){ __seen.push([cv.x, cv.y, confirm]); return true; };");
assert.strictEqual(run("Yolo.runLoop(null, nozL, {x:10, y:50}, {x:0,y:0})"), 4);
assert.deepStrictEqual(seen.map(s => s[1]), [50, 46, 42, 38]);
assert(seen.every(s => s[2] === false), "o loop nao pode abrir janelas de confirmacao");
// parar.txt depois do 2o ciclo
seen.length = 0; let calls = 0; ctx.__tick = () => ++calls;
run("Yolo.stopRequested = function(){ return __tick() > 2; };");
assert.strictEqual(run("Yolo.runLoop(null, nozL, {x:10, y:50}, {x:0,y:0})"), 2);
// falha no 2o ciclo para o loop
seen.length = 0; let k = 0; ctx.__k = () => ++k;
run("Yolo.stopRequested = function(){ return false; }; Yolo.runCycle = function(){ if (__k() === 2) throw new Error('nao achei'); return true; };");
assert.throws(() => run("Yolo.runLoop(null, nozL, {x:10, y:50}, {x:0,y:0})"), /nao achei/);
console.log("loop: OK");
