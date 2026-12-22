// TDR (js/tdr.js) y medidas entre dos puertos (js/s21.js), con datos sintéticos, el simulador y el emulador del equipo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { planTDR, calcularTDR } from '../js/tdr.js';
import { corregirS21, aDb, resumenS21, valorEn, sueloDb, mismaRejilla } from '../js/s21.js';
import { calcularTramo } from '../js/calibracion.js';
import { EmuladorNanoVNA, instalarSerial } from './emulador.mjs';
import { DriverNanoVNAH } from '../js/drivers/nanovna-h.js';
import { DriverSimulado, CABLE_SIMULADO } from '../js/drivers/simulado.js';

const C0 = 299792458;
// Suma de reflexiones puntuales [distancia, coeficiente] en un cable sin pérdidas (sin rebotes)
function cable(plan, vf, refl, ruido = 0) {
  const n = plan.n, freq = new Float64Array(n), re = new Float64Array(n), im = new Float64Array(n);
  for (let k = 0; k < n; k++) {
    freq[k] = (k + 1) * plan.df;
    for (const [d, r] of refl) { const a = -4 * Math.PI * freq[k] * d / (vf * C0); re[k] += r * Math.cos(a); im[k] += r * Math.sin(a); }
    re[k] += ruido * Math.sin(k * 12.9898) * Math.cos(k * 78.233); im[k] += ruido * Math.cos(k * 39.425);
  }
  return { freq, re, im };
}

test('TDR: plan armónico, alcance y cables demasiado largos', () => {
  const p = planTDR({ largoM: 20, vf: 0.66 });
  assert.ok(Number.isInteger(p.df) && p.n <= 404 && p.fIni === p.df && p.fFin === p.n * p.df && p.fFin <= 900e6);
  assert.ok(0.66 * C0 / (2 * p.df) >= 2 * 20); // sin ambigüedad hasta el doble
  assert.equal(planTDR({ largoM: 2000, vf: 0.66 }), null);
  assert.equal(planTDR({ largoM: 10, vf: 0 }), null);
});

test('TDR: distancia, signo y altura de cada reflexión (abierto, corto y fallo intermedio)', () => {
  for (const L of [1.5, 12, 100, 500]) for (const s of [1, -1]) {
    const p = planTDR({ largoM: L * 1.2, vf: 0.66 }), t = calcularTDR(cable(p, 0.66, [[L * 0.4, 0.1], [L, 0.9 * s]]), { vf: 0.66, largoM: L * 1.2 });
    assert.equal(t.eventos.length, 2, `L=${L}: ${JSON.stringify(t.eventos)}`);
    assert.ok(Math.abs(t.eventos[0].d - L * 0.4) < t.resolucionM * 0.15 && t.eventos[0].tipo === 'sube');
    assert.ok(Math.abs(t.eventos[1].d - L) < t.resolucionM * 0.1);
    assert.ok(Math.abs(t.eventos[1].rho - 0.9 * s) < 0.03, `rho ${t.eventos[1].rho}`);
    assert.equal(t.eventos[1].tipo, s > 0 ? 'abierto' : 'corto');
    assert.ok(t.eventos[1].ultima && !t.eventos[0].ultima);
  }
});

test('TDR: la resolución declarada es la anchura a media altura del pico', () => {
  const p = planTDR({ largoM: 20, vf: 0.8 }), t = calcularTDR(cable(p, 0.8, [[10, 1]]), { vf: 0.8, largoM: 20 });
  const sobre = Array.from(t.d).filter((_, i) => t.h[i] > 0.5);
  const ancho = sobre.at(-1) - sobre[0];
  assert.ok(Math.abs(ancho / t.resolucionM - 1) < 0.15, `ancho ${ancho}, declarada ${t.resolucionM}`);
});

test('TDR: un tramo de 75 Ω sale con 75 Ω y una carga adaptada no da discontinuidades', () => {
  const p = planTDR({ largoM: 20, vf: 0.66 });
  const t = calcularTDR(cable(p, 0.66, [[8, 0.2]]), { vf: 0.66, largoM: 20 });
  const en = x => t.z[t.d.findIndex(d => d >= x)];
  assert.ok(Math.abs(en(4) - 50) < 1.5, `${en(4)}`);
  assert.ok(Math.abs(en(14) - 75) < 3, `${en(14)}`);
  assert.equal(calcularTDR(cable(p, 0.66, [], 0.004), { vf: 0.66, largoM: 20 }).eventos.length, 0);
});

test('TDR: rechaza un barrido que no es armónico', () => {
  const p = planTDR({ largoM: 20, vf: 0.66 }), c = cable(p, 0.66, [[5, 1]]);
  c.freq = c.freq.map(f => f + 5e6);
  assert.throws(() => calcularTDR(c, { vf: 0.66, largoM: 20 }), /armónicas/);
});

test('TDR: cable simulado con un empalme malo; el rebote se marca como eco', async () => {
  const d = new DriverSimulado(); d.setDispositivo('cable');
  const vf = CABLE_SIMULADO.vf, p = planTDR({ largoM: 25, vf });
  const t = calcularTDR(await d.scan(p.fIni, p.fFin, p.n, () => {}, 'lineal'), { vf, largoM: 25 });
  const [a, b, ...resto] = t.eventos;
  assert.ok(Math.abs(a.d - 7) < 0.1 && Math.abs(b.d - 12) < 0.15, JSON.stringify(t.eventos));
  assert.ok(b.ultima && resto.every(e => e.eco), JSON.stringify(t.eventos));
});

async function medirFiltro(d, conAisl) {
  const s = async nombre => { d.setDispositivo(nombre); return d.scan(700e6, 1000e6, 301, () => {}, 'lineal', { bruto: true }); };
  return { thru: await s('directo'), aisl: conAisl ? await s('nada') : null, m: await s('filtro') };
}

test('S21: filtro simulado con respuesta + aislamiento y con respuesta mejorada', async () => {
  const d = new DriverSimulado(), { thru, aisl, m } = await medirFiltro(d, true);
  assert.ok(mismaRejilla(thru, m));
  const simple = corregirS21(m, thru, aisl);
  assert.equal(simple.mejorada, false);
  // calibración SOL de la app en el mismo rango
  d.setDispositivo(null);
  const pat = {};
  for (const e of ['open', 'short', 'load']) { d.setEstandar(e); pat[e] = await d.scan(700e6, 1000e6, 301, () => {}, 'lineal', { bruto: true }); }
  const juego = { segmentos: [calcularTramo(pat.open.freq, pat.open, pat.short, pat.load)] };
  const c = corregirS21(m, thru, aisl, juego), db = aDb(c), r = resumenS21(c.freq, db);
  assert.equal(c.mejorada, true);
  assert.equal(r.tipo, 'paso_banda');
  assert.ok(Math.abs(r.max + 1.5) < 0.15, `max ${r.max}`);
  assert.ok(Math.abs((r.fAlta - r.fBaja) / 60e6 - 1) < 0.04, `ancho ${(r.fAlta - r.fBaja) / 1e6}`);
  assert.ok(sueloDb(thru, aisl) < -60);
  assert.equal(sueloDb(thru, null), null);
});

test('S21: el directo medido contra sí mismo da 0 dB plano, y rejillas distintas se rechazan', async () => {
  const d = new DriverSimulado(), { thru } = await medirFiltro(d, false);
  const c = corregirS21(thru, thru), db = aDb(c);
  assert.ok(db.every(x => Math.abs(x) < 1e-9));
  assert.equal(resumenS21(c.freq, db).tipo, 'plano');
  const otra = await d.scan(700e6, 1000e6, 201, () => {}, 'lineal', { bruto: true });
  assert.throws(() => corregirS21(otra, thru), /rejillas/);
  assert.throws(() => corregirS21({ ...thru, s21: null }, thru), /no envía/);
});

test('S21: valorEn da ganancia, fase y retardo de un cable de 5 ns y 2 dB', () => {
  const n = 101, freq = Float64Array.from({ length: n }, (_, i) => 100e6 + i * 1e6), a = 10 ** (-2 / 20);
  const c = { freq, re: freq.map(f => a * Math.cos(-2 * Math.PI * f * 5e-9)), im: freq.map(f => a * Math.sin(-2 * Math.PI * f * 5e-9)) };
  const v = valorEn(c, aDb(c), 150.5e6);
  assert.ok(Math.abs(v.db + 2) < 0.01 && Math.abs(v.retardoNs - 5) < 1e-6);
  assert.equal(valorEn(c, aDb(c), 50e6), null);
});

test('S21: el driver del NanoVNA devuelve también S21 (emulador), en varios bloques y con cal off', async () => {
  const em = new EmuladorNanoVNA(); instalarSerial(em);
  const d = new DriverNanoVNAH(); d.escalaTiempo = 0.05;
  await d.connect();
  const r = await d.scan(100e6, 300e6, 202, () => {}, 'lineal', { bruto: true });
  assert.equal(r.s21.re.length, 202);
  r.freq.forEach((f, i) => { assert.ok(Math.abs(r.s21.re[i] - 0.01 * Math.cos(f / 1e9)) < 1e-6 && Math.abs(r.s21.im[i] - 0.01) < 1e-6); });
  assert.ok(em.calActiva && !em.log.some(c => c.startsWith('save')));
  await d.disconnect();
});

test('S21: la respuesta mejorada quita el error de adaptación de fuente (sin ruido, exacta)', () => {
  const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const inv = a => { const d = a[0] ** 2 + a[1] ** 2; return [a[0] / d, -a[1] / d]; };
  const freq = Float64Array.from([100e6, 200e6, 300e6]);
  const ed = [0.05, 0.02], es = [0.15, -0.1], er = [0.7, 0.4], et = [0.5, -0.6], fuga = [1e-3, 2e-3];
  // barrido en bruto de un dispositivo con reflexión g y transmisión t
  const bruto = (g, t) => {
    const den = inv([1 - mul(es, g)[0], -mul(es, g)[1]]), m = mul(mul(er, g), den), x = mul(mul(et, t), den);
    const v = z => freq.map(() => z);
    return { freq, re: v(ed[0] + m[0]), im: v(ed[1] + m[1]), s21: { re: v(x[0] + fuga[0]), im: v(x[1] + fuga[1]) } };
  };
  const juego = { segmentos: [calcularTramo(freq, bruto([1, 0], [0, 0]), bruto([-1, 0], [0, 0]), bruto([0, 0], [0, 0]))] };
  const real = [-0.2, 0.3], m = bruto([0.6, 0.5], real), thru = bruto([0.04, -0.03], [1, 0]), aisl = bruto([1, 0], [0, 0]);
  const c = corregirS21(m, thru, aisl, juego), s = corregirS21(m, thru, aisl);
  for (let i = 0; i < 3; i++) assert.ok(Math.hypot(c.re[i] - real[0], c.im[i] - real[1]) < 1e-9);
  assert.ok(Math.abs(aDb(s)[0] - aDb(c)[0]) > 0.5); // sin ella, aquí el error pasa de 0,5 dB
  // una calibración que no cubre el rango no se aplica
  const lejos = { segmentos: [{ ...juego.segmentos[0], freq: freq.map(f => f + 1e9) }] };
  assert.equal(corregirS21(m, thru, aisl, lejos).mejorada, false);
});
