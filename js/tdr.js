// Reflectometría en el dominio del tiempo (TDR) a partir de S11: a qué distancia del conector está cada discontinuidad de un cable.
// Transformada inversa «paso bajo»: hacen falta frecuencias armónicas (Δf, 2Δf … N·Δf), que es lo que da planTDR(). Sin DOM.
import { C0 } from './coaxial.js';

const BETA = 6;          // ventana de Kaiser: lóbulos laterales a unos −44 dB
const SOBREMUESTREO = 8; // puntos por muestra independiente (solo para dibujar suave y afinar el pico)
const UMBRAL = 0.02;     // reflexión mínima que se da por discontinuidad
export const MAX_PUNTOS = 404; // 4 bloques de 101 puntos

const i0 = x => { let s = 1, t = 1; for (let k = 1; k < 40; k++) { t *= (x / (2 * k)) ** 2; s += t; if (t < 1e-12 * s) break; } return s; };
const mediana = a => { const b = [...a].sort((x, y) => x - y); return b[b.length >> 1]; };

// Anchura a media altura (m) de una reflexión puntual: dos fallos más juntos que esto no se separan. El 0,44 sale de esta ventana (hay una prueba).
export const resolucionM = (vf, fMax) => 0.44 * vf * C0 / fMax;

// Barrido necesario para ver un cable de hasta largoM metros. Devuelve null si los datos no valen o el cable es demasiado largo
// para la frecuencia más baja del equipo. El alcance sin ambigüedad es el doble del largo pedido.
export function planTDR({ largoM, vf, fMinHz = 50e3, fMaxHz = 900e6, puntos = MAX_PUNTOS }) {
  if (!(largoM > 0) || !(vf > 0.3 && vf <= 1) || !(fMaxHz > fMinHz)) return null;
  const df = Math.floor(Math.min(vf * C0 / (4 * largoM), fMaxHz / 200));
  if (df < fMinHz) return null;
  const n = Math.min(puntos, Math.floor(fMaxHz / df));
  return { df, n, fIni: df, fFin: n * df, resolucionM: resolucionM(vf, n * df) };
}

// crudo: { freq, re, im } con freq[k] = (k+1)·Δf. Devuelve la respuesta al impulso (h: la altura del pico es el coeficiente de
// reflexión), la impedancia a lo largo del cable (z, con la respuesta al escalón) y la lista de discontinuidades.
export function calcularTDR(crudo, { vf, largoM, z0 = 50 }) {
  const n = crudo.freq.length, df = crudo.freq[n - 1] / n;
  if (n < 16) throw new Error('TDR: pocos puntos');
  for (let k = 0; k < n; k++) if (Math.abs(crudo.freq[k] - (k + 1) * df) > df * 0.02) throw new Error('TDR: las frecuencias no son armónicas');
  const w = new Float64Array(n + 1), M = SOBREMUESTREO * 2 * n;
  for (let k = 0; k <= n; k++) w[k] = i0(BETA * Math.sqrt(1 - (k / n) ** 2)) / i0(BETA);
  let S = w[0];
  for (let k = 1; k <= n; k++) S += 2 * w[k];
  // h en la muestra m (tiempo m / (M·Δf)), sin la componente continua, que el equipo no mide
  const impulso = m => {
    let s = 0;
    for (let k = 1; k <= n; k++) {
      const a = 2 * Math.PI * ((k * m) % M) / M;
      s += w[k] * (crudo.re[k - 1] * Math.cos(a) - crudo.im[k - 1] * Math.sin(a));
    }
    return 2 * s / S;
  };
  // Causalidad: justo antes de t = 0 (el final del periodo) no puede haber reflexiones. De ahí salen la continua y el ruido.
  const quieto = [];
  for (let m = Math.round(0.72 * M); m < 0.95 * M; m += 5) quieto.push(impulso(m));
  const continua = mediana(quieto), ruido = 1.4826 * mediana(quieto.map(x => Math.abs(x - continua)));

  const porMuestra = vf * C0 / (2 * M * df), res = resolucionM(vf, n * df);
  const m0 = -Math.ceil(2 * res / porMuestra), m1 = Math.min(Math.floor(M / 2), Math.ceil(largoM / porMuestra));
  const total = m1 - m0 + 1, d = new Float64Array(total), h = new Float64Array(total), z = new Float64Array(total);
  let paso = 0;
  for (let i = 0; i < total; i++) {
    d[i] = (m0 + i) * porMuestra;
    h[i] = impulso(m0 + i) - continua;
    paso += h[i] * S / M;
    const g = Math.min(0.98, Math.max(-0.98, paso));
    z[i] = z0 * (1 + g) / (1 - g);
  }
  return { d, h, z, ruido, resolucionM: res, eventos: buscarEventos(d, h, ruido, res) };
}

function buscarEventos(d, h, ruido, res) {
  const umbral = Math.max(UMBRAL, 6 * ruido), cand = [];
  for (let i = 1; i < h.length - 1; i++) {
    const a = Math.abs(h[i]);
    if (a < umbral || a < Math.abs(h[i - 1]) || a <= Math.abs(h[i + 1]) || d[i] < -res) continue;
    const y0 = Math.abs(h[i - 1]), y2 = Math.abs(h[i + 1]), c = y0 - 2 * a + y2, u = c ? 0.5 * (y0 - y2) / c : 0;
    cand.push({ d: Math.max(0, d[i] + u * (d[i + 1] - d[i])), rho: h[i] });
  }
  // de mayor a menor: se descarta lo que quede pegado a uno más fuerte
  const ev = [];
  for (const c of cand.sort((a, b) => Math.abs(b.rho) - Math.abs(a.rho))) if (ev.every(e => Math.abs(e.d - c.d) > res)) ev.push(c);
  ev.sort((a, b) => a.d - b.d);
  ev.forEach((e, k) => { e.tipo = tipoDe(e, res); e.eco = esEco(ev, k, res); });
  // La última reflexión que no es eco es, lo más probable, el final del cable
  const reales = ev.filter(e => !e.eco);
  if (reales.length) reales.at(-1).ultima = true;
  return ev;
}

function tipoDe({ d, rho }, res) {
  if (d < res) return 'conector';
  if (rho > 0.5) return 'abierto';
  if (rho < -0.5) return 'corto';
  return rho > 0 ? 'sube' : 'baja';
}

// Rebotes entre dos discontinuidades: llegan a di + dj − dk (k está antes que i y j), con signo contrario al producto de las tres y
// una altura parecida a él (el 2,5 deja sitio a la pérdida del cable, que en el producto se cuenta de más)
function esEco(ev, n, res) {
  const e = ev[n], margen = Math.max(res, 0.01 * e.d);
  for (let k = 0; k < n; k++) for (let i = k + 1; i < n; i++) for (let j = i; j < n; j++) {
    const p = -ev[i].rho * ev[j].rho * ev[k].rho;
    if (Math.abs(ev[i].d + ev[j].d - ev[k].d - e.d) < margen && p * e.rho > 0 && Math.abs(e.rho) <= 2.5 * Math.abs(p)) return true;
  }
  return false;
}
