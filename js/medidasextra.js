// Tarjeta «Cables y dos puertos» del modo Avanzado: TDR (js/tdr.js) y S21 (js/s21.js). Hacen sus propios barridos.
import { T } from './i18n.js';
import { faltante } from './calibracion.js';
import { planTDR, calcularTDR } from './tdr.js';
import { corregirS21, aDb, resumenS21, valorEn, sueloDb, mismaRejilla } from './s21.js';
import { dibujarSerie } from './grafico.js';

const $ = id => document.getElementById(id);
const fila = (celdas, th = false) => `<tr>${celdas.map(c => `<${th ? 'th' : 'td'}>${c}</${th ? 'th' : 'td'}>`).join('')}</tr>`;
const fMHz = hz => `${+(hz / 1e6).toPrecision(6)} MHz`;
const dB = x => `${x.toFixed(2)} dB`;
const signo = x => `${x >= 0 ? '+' : '−'}${Math.abs(x).toFixed(3)}`;

// usarEquipo(fn, avisar): reserva el equipo, llama a fn({ driver, escanearCal, juego }) y trata los errores. Devuelve true si acabó bien.
export function iniciarMedidasExtra({ usarEquipo, descargar }) {
  const botones = ['tdr-medir', 's21-thru', 's21-aisl', 's21-medir'].map($);
  const ocupar = si => botones.forEach(b => { b.disabled = si; });
  const nota = (id, texto, error = false) => { $(id).textContent = texto; $(id).classList.toggle('error', error); };
  async function correr(idNota, fn) {
    ocupar(true);
    try { return await usarEquipo(fn, (m, error) => nota(idNota, m, error)); } finally { ocupar(false); }
  }

  // ---------- TDR ----------
  let tdr = null;
  const NOMBRE_TIPO = {
    conector: T('en el propio conector de medida'),
    abierto: T('extremo abierto o cable cortado'),
    corto: T('cortocircuito'),
    sube: T('sube la impedancia: conector flojo, empalme o cable de más ohmios'),
    baja: T('baja la impedancia: cable aplastado, agua o cable de menos ohmios'),
  };

  function pintarTDR() {
    if (!tdr) return;
    $('tdr-resultado').hidden = false;
    const real = tdr.eventos.filter(e => !e.eco);
    let h = '';
    if (tdr.eventos.length) {
      h = fila([T('Distancia'), T('Reflexión'), T('Qué puede ser')], true);
      for (const e of tdr.eventos) {
        const que = e.eco ? T('eco: rebote entre dos de los puntos anteriores, no es un fallo')
          : e.ultima && real.length > 1 && !['abierto', 'corto'].includes(e.tipo) ? T('final del cable, probablemente ({0})', NOMBRE_TIPO[e.tipo]) : NOMBRE_TIPO[e.tipo];
        h += fila([`${e.d.toFixed(2)} m`, signo(e.rho), que]);
      }
    }
    $('tdr-tabla').innerHTML = h;
    const i0 = tdr.d.findIndex(d => d >= -tdr.resolucionM), x = tdr.d.slice(i0);
    const ops = { lineal: true, fmtX: d => `${+d.toPrecision(3)} m` };
    if ($('tdr-g').clientWidth) {
      const h = tdr.h.slice(i0), tope = Math.max(0.05, ...h) * 1.25, fondo = Math.min(-0.05, ...h) * 1.1;
      dibujarSerie($('tdr-g'), x, [{ y: h }], { ...ops, yMin: fondo, yMax: tope, titulo: T('Reflexión según la distancia (arriba: sube la impedancia; abajo: baja)') });
      const z = tdr.z.slice(i0), alto = Math.min(300, Math.max(100, ...z.filter(v => v < 300)) * 1.05);
      dibujarSerie($('tdr-gz'), x, [{ y: z }], { ...ops, yMin: 0, yMax: alto, unidad: 'Ω', titulo: T('Impedancia a lo largo del cable (orientativa)') });
    }
  }

  $('tdr-medir').onclick = () => correr('tdr-nota', async ({ driver, escanearCal, juego, avisar }) => {
    const largoM = +$('tdr-largo').value, vf = +$('tdr-vf').value;
    if (!(largoM > 0) || !(vf > 0.3 && vf <= 1)) return avisar(T('Escribe un largo mayor que 0 y un factor de velocidad entre 0,3 y 1.'), true);
    let fMax = Math.min(driver.fMaxHz, +$('tdr-fmax').value * 1e6 || 900e6);
    let plan = planTDR({ largoM, vf, fMinHz: driver.fMinHz, fMaxHz: fMax });
    // con una calibración de la app se mide solo hasta donde llega
    const hueco = plan && juego ? faltante(juego.segmentos, plan.fIni, plan.fFin)[0] : null;
    if (hueco) {
      if (hueco[0] <= plan.fIni * 1.01) return avisar(T('La calibración «{0}» no cubre {1}, que es donde empieza este barrido. Calibra desde ahí o usa la del equipo.', juego.nombre, fMHz(plan.fIni)), true);
      fMax = hueco[0];
      plan = planTDR({ largoM, vf, fMinHz: driver.fMinHz, fMaxHz: fMax });
      if (plan && faltante(juego.segmentos, plan.fIni, plan.fFin).length) plan = null;
    }
    if (!plan || plan.n < 16) return avisar(T('No se puede: el cable es demasiado largo para la frecuencia más baja disponible, o la frecuencia máxima es demasiado pequeña.'), true);
    let crudo;
    try {
      driver.setDispositivo?.('cable'); // solo existe en el simulado
      crudo = await escanearCal(plan.fIni, plan.fFin, plan.n, p => avisar(T('Midiendo… {0} %', (p * 100).toFixed(0))), 'lineal');
    } finally { driver.setDispositivo?.(null); }
    tdr = calcularTDR(crudo, { vf, largoM });
    pintarTDR();
    avisar([
      T('Medido de {0} a {1}. Dos fallos a menos de {2} m se ven como uno solo.', fMHz(plan.fIni), fMHz(plan.fFin), tdr.resolucionM.toFixed(2)),
      tdr.eventos.length ? '' : T('No se ve ninguna discontinuidad: el cable está bien y acabado en 50 Ω, o es más largo de lo que has puesto.'),
      T('Las distancias dependen del factor de velocidad: con un 5 % de error en él, se equivocan un 5 %.'),
    ].filter(Boolean).join(' '));
  });

  // ---------- S21 ----------
  let thru = null, aisl = null, curva = null, ref = null;

  function estadoThru() {
    $('s21-pasos').textContent = !thru ? T('Falta medir el directo.')
      : T('Directo medido de {0} a {1}, {2} puntos. Aislamiento: {3}.', fMHz(thru.freq[0]), fMHz(thru.freq.at(-1)), thru.freq.length, aisl ? T('medido') : T('sin medir (opcional)'));
  }

  function pintarS21() {
    if (!curva) return;
    $('s21-resultado').hidden = false;
    const { c, db, suelo } = curva, r = resumenS21(c.freq, db);
    const TIPO = { plano: T('plano (cable, atenuador o amplificador)'), paso_banda: T('paso banda'), paso_bajo: T('paso bajo'), paso_alto: T('paso alto') };
    let h = fila([T('Dato'), T('Valor')], true);
    h += fila([T('Forma de la curva en este rango'), TIPO[r.tipo]]);
    h += fila([T('Máximo'), `${dB(r.max)} · ${fMHz(r.fMax)}`]) + fila([T('Mínimo'), `${dB(r.min)} · ${fMHz(r.fMin)}`]);
    if (r.fBaja) h += fila([T('Corte inferior a −3 dB'), fMHz(r.fBaja)]);
    if (r.fAlta) h += fila([T('Corte superior a −3 dB'), fMHz(r.fAlta)]);
    if (r.fBaja && r.fAlta) h += fila([T('Ancho de banda a −3 dB'), fMHz(r.fAlta - r.fBaja)]);
    const f = +$('s21-f').value * 1e6, v = f > 0 ? valorEn(c, db, f) : null;
    if (v) {
      h += fila([T('A {0}', fMHz(f)), `${dB(v.db)} · ${v.fase.toFixed(1)}° · ${v.retardoNs.toFixed(2)} ns`]);
      const vr = ref && valorEn(ref.c, ref.db, f);
      if (vr) h += fila([T('Diferencia con la referencia a {0}', fMHz(f)), `${v.db - vr.db >= 0 ? '+' : '−'}${dB(Math.abs(v.db - vr.db))}`]);
    }
    if (suelo != null) h += fila([T('Suelo de medida'), dB(suelo)]);
    $('s21-tabla').innerHTML = h;
    if ($('s21-g').clientWidth) {
      const series = [{ y: db, nombre: T('Ahora') }];
      if (ref && mismaRejilla(ref.c, c)) series.unshift({ y: ref.db, nombre: T('Referencia'), color: '#9aa0a6', discontinua: true });
      let lo = Infinity, hi = -Infinity;
      for (const s of series) for (const y of s.y) { lo = Math.min(lo, y); hi = Math.max(hi, y); }
      dibujarSerie($('s21-g'), c.freq, series, {
        yMin: Math.max(-100, 10 * Math.floor((lo - 1) / 10)), yMax: 10 * Math.ceil((hi + 1) / 10), unidad: 'dB',
        lineal: c.freq.at(-1) < 5 * c.freq[0], titulo: T('Ganancia (S21): 0 dB = igual que el cable directo'), marcadorF: f || null,
      });
    }
  }

  // Barrido sin corregir con los datos de los campos (o los del directo ya medido)
  async function barrer({ driver, avisar }, dispositivo) {
    let ini, fin, n;
    if (dispositivo === 'directo') {
      ini = Math.max(driver.fMinHz, +$('s21-ini').value * 1e6); fin = Math.min(driver.fMaxHz, +$('s21-fin').value * 1e6);
      n = Math.round(Math.min(2001, Math.max(11, +$('s21-n').value || 201)));
      if (!(fin > ini)) { avisar(T('Parámetros de barrido no válidos'), true); return null; }
    } else { ({ ini, fin, n } = thru.plan); }
    let b;
    try {
      driver.setDispositivo?.(dispositivo);
      b = await driver.scan(ini, fin, n, p => avisar(T('Midiendo… {0} %', (p * 100).toFixed(0))), fin >= 5 * ini ? 'log' : 'lineal', { bruto: true });
    } finally { driver.setDispositivo?.(null); }
    if (!b.s21) { avisar(T('Este equipo no envía la medida del CH1 (S21).'), true); return null; }
    return { ...b, plan: { ini, fin, n }, driver };
  }
  const hayThru = ({ driver, avisar }) => {
    if (thru && thru.driver === driver) return true;
    avisar(T('Primero une los dos cables y mide el directo (paso 1).'), true);
    return false;
  };

  $('s21-thru').onclick = () => correr('s21-nota', async ctx => {
    const b = await barrer(ctx, 'directo');
    if (!b) return;
    thru = b; aisl = null; curva = null; ref = null;
    $('s21-resultado').hidden = true;
    estadoThru();
    let s = 0;
    for (let i = 0; i < b.freq.length; i++) s += Math.hypot(b.s21.re[i], b.s21.im[i]) / b.freq.length;
    if (s < 0.01) ctx.avisar(T('Llega muy poca señal al CH1. ¿Están los dos cables unidos entre sí y bien apretados?'), true);
    else ctx.avisar(T('Directo medido. Si quieres más precisión con filtros, mide el aislamiento; si no, pon el dispositivo y pulsa el paso 3.'));
  });
  $('s21-aisl').onclick = () => correr('s21-nota', async ctx => {
    if (!hayThru(ctx)) return;
    const b = await barrer(ctx, 'nada');
    if (!b) return;
    const suelo = sueloDb(thru, b);
    if (suelo > -20) return ctx.avisar(T('Pasa demasiada señal ({0}): parece que los cables siguen unidos. Sepáralos y repite.', dB(suelo)), true);
    aisl = b; estadoThru();
    ctx.avisar(T('Aislamiento medido: el suelo de medida está en {0}.', dB(suelo)));
  });
  $('s21-medir').onclick = () => correr('s21-nota', async ctx => {
    if (!hayThru(ctx)) return;
    const b = await barrer(ctx, 'filtro');
    if (!b) return;
    const c = corregirS21(b, thru, aisl, ctx.juego), db = aDb(c);
    curva = { c, db, suelo: sueloDb(thru, aisl) };
    pintarS21();
    const avisos = [c.mejorada ? T('Corregido también con la calibración «{0}» (respuesta mejorada).', ctx.juego.nombre)
      : T('Corregido solo con el directo. Con una calibración de la app que cubra este rango se corrige además la reflexión del CH0.')];
    if (curva.suelo != null && db.some(y => y < curva.suelo + 6)) avisos.push(T('Hay puntos pegados al suelo de medida: ahí la atenuación real puede ser mayor.'));
    ctx.avisar(avisos.join(' '));
  });
  $('s21-ref').onclick = () => { if (curva) { ref = curva; pintarS21(); nota('s21-nota', T('Guardada como referencia. Cambia de dispositivo o de antena sin mover nada más y vuelve a medir.')); } };
  $('s21-csv').onclick = () => {
    if (!curva) return;
    const { c, db } = curva;
    descargar('s21.csv', 'freq_Hz,s21_re,s21_im,s21_dB\n' + Array.from(c.freq, (f, i) => `${f},${c.re[i]},${c.im[i]},${db[i].toFixed(3)}`).join('\n'), 'text/csv');
  };
  $('s21-f').oninput = pintarS21;

  const redibujar = () => { pintarTDR(); pintarS21(); };
  for (const id of ['extra-tdr', 'extra-s21']) $(id).addEventListener('toggle', redibujar);
  estadoThru();
  return { redibujar };
}
