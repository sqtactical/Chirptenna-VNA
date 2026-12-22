// Medidas entre dos puertos (S21): respuesta + aislamiento y, si hay una calibración SOL de la app, respuesta mejorada.
//   respuesta + aislamiento:  S21 = (m − A) / (T − A)          m = medida, T = directo (THRU), A = aislamiento (0 si no se mide)
//   respuesta mejorada:       S21 = (m − A)·(1 − Es·Γm) / ((T − A)·(1 − Es·Γt))
//     Es = adaptación de fuente del CH0; Γm y Γt = reflexión ya corregida al medir el dispositivo y el directo.
// La reflexión del CH1 no se corrige (haría falta S22, que un NanoVNA no mide sin dar la vuelta al dispositivo). Sin DOM.
import { corregirPunto, terminosEn, tramoPara } from './calibracion.js';

const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cdiv = (a, b) => { const d = b[0] * b[0] + b[1] * b[1] || 1e-30; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };

export function mismaRejilla(a, b) {
  if (!a || !b || a.freq.length !== b.freq.length) return false;
  for (let i = 0; i < a.freq.length; i++) if (Math.abs(a.freq[i] - b.freq[i]) > 1 + a.freq[i] * 1e-7) return false;
  return true;
}

// medida, thru y aisl: barridos SIN corregir ({ freq, re, im, s21: { re, im } }) con las mismas frecuencias.
// juego: calibración SOL de la app (opcional). mejorada = true solo si se pudo aplicar en todos los puntos.
export function corregirS21(medida, thru, aisl = null, juego = null) {
  if (!medida.s21 || !thru.s21) throw new Error('S21: el equipo no envía S21');
  if (!mismaRejilla(medida, thru) || (aisl && !mismaRejilla(medida, aisl))) throw new Error('S21: rejillas distintas');
  const n = medida.freq.length, re = new Float64Array(n), im = new Float64Array(n);
  const segs = juego ? Array.from(medida.freq, f => tramoPara(juego, f)) : [];
  const mejorada = segs.length > 0 && segs.every(Boolean);
  for (let i = 0; i < n; i++) {
    const A = aisl ? [aisl.s21.re[i], aisl.s21.im[i]] : [0, 0];
    let num = [medida.s21.re[i] - A[0], medida.s21.im[i] - A[1]], den = [thru.s21.re[i] - A[0], thru.s21.im[i] - A[1]];
    if (mejorada) {
      const f = medida.freq[i], es = terminosEn(segs[i], f).es;
      const factor = b => { const p = cmul(es, corregirPunto(segs[i], f, b.re[i], b.im[i])); return [1 - p[0], -p[1]]; };
      num = cmul(num, factor(medida)); den = cmul(den, factor(thru));
    }
    [re[i], im[i]] = cdiv(num, den);
  }
  return { freq: medida.freq, re, im, mejorada };
}

export const aDb = ({ re, im }) => Float64Array.from(re, (r, i) => 20 * Math.log10(Math.max(Math.hypot(r, im[i]), 1e-7)));

// Suelo de medida (dB, mediana): lo que se ve con el dispositivo desconectado, referido al directo. Por debajo no se distingue nada.
export function sueloDb(thru, aisl) {
  if (!aisl) return null;
  const r = Array.from(thru.freq, (_, i) => Math.hypot(aisl.s21.re[i], aisl.s21.im[i]) / Math.max(Math.hypot(thru.s21.re[i], thru.s21.im[i]), 1e-12));
  r.sort((a, b) => a - b);
  return 20 * Math.log10(Math.max(r[r.length >> 1], 1e-7));
}

// Cruce del nivel entre i y j, interpolado en frecuencia
const cruce = (f, y, i, j, nivel) => f[i] + (nivel - y[i]) / (y[j] - y[i]) * (f[j] - f[i]);

// Resumen de una curva de S21 en dB: máximo, mínimo y banda a −3 dB alrededor del máximo (null en el lado donde no llega a caer)
export function resumenS21(freq, db) {
  const n = freq.length;
  let iMax = 0, iMin = 0;
  for (let i = 1; i < n; i++) { if (db[i] > db[iMax]) iMax = i; if (db[i] < db[iMin]) iMin = i; }
  const nivel = db[iMax] - 3;
  let a = iMax, b = iMax;
  while (a > 0 && db[a] > nivel) a--;
  while (b < n - 1 && db[b] > nivel) b++;
  const fBaja = db[a] <= nivel ? cruce(freq, db, a, a + 1, nivel) : null;
  const fAlta = db[b] <= nivel ? cruce(freq, db, b - 1, b, nivel) : null;
  const tipo = db[iMax] - db[iMin] < 3 ? 'plano' : fBaja && fAlta ? 'paso_banda' : fAlta ? 'paso_bajo' : fBaja ? 'paso_alto' : 'plano';
  return { tipo, max: db[iMax], fMax: freq[iMax], min: db[iMin], fMin: freq[iMin], fBaja, fAlta };
}

// Valor en una frecuencia: ganancia (dB), fase (°) y retardo de grupo (ns), interpolando entre los dos puntos vecinos
export function valorEn(c, db, f) {
  const fr = c.freq, n = fr.length;
  if (!(f >= fr[0] && f <= fr[n - 1])) return null;
  let i = 1;
  while (i < n - 1 && fr[i] < f) i++;
  const t = (f - fr[i - 1]) / (fr[i] - fr[i - 1]);
  const f1 = Math.atan2(c.im[i - 1], c.re[i - 1]), f2 = Math.atan2(c.im[i], c.re[i]);
  let df = f2 - f1; df -= 2 * Math.PI * Math.round(df / (2 * Math.PI));
  let fase = (f1 + t * df) * 180 / Math.PI; fase -= 360 * Math.round(fase / 360);
  return { db: db[i - 1] + t * (db[i] - db[i - 1]), fase, retardoNs: -df / (2 * Math.PI * (fr[i] - fr[i - 1])) * 1e9 };
}
