import test from 'node:test';
import assert from 'node:assert/strict';
import { EmuladorNanoVNA, instalarSerial, gammaCorregido } from './emulador.mjs';
import { DriverNanoVNAH, esDipStick } from '../js/drivers/nanovna-h.js';

// DipStick (HamRadioDude, fork de NanoVNA-D): mismo shell «ch> » y USB; el H4 admite 201 puntos por scan, el Lite 101.
// El texto exacto de `version`/`info` del equipo real no está documentado: se prueba el reconocimiento por varias formas.
async function conectado(opts) {
  const emu = new EmuladorNanoVNA(opts);
  instalarSerial(emu);
  const drv = new DriverNanoVNAH();
  await drv.connect();
  return { emu, drv };
}

test('DipStick: se reconoce por version o info y no da aviso', async () => {
  for (const [version, info] of [['DT-1.16', 'Board: NanoVNA-H4'], ['1.2.42', 'Dude Tested DipStick DT-1.16'], ['1.2.42', 'DipStick Lite 0.15']]) {
    const { drv } = await conectado({ version, info });
    assert.equal(drv.id, 'nanovna-dipstick', `${version} / ${info}`);
    assert.match(drv.nombre, /DipStick/);
    assert.equal(drv.aviso, '');
    await drv.disconnect();
  }
});

test('DipStick: un NanoVNA-H normal no se confunde y esDipStick rechaza otros textos', async () => {
  const { drv } = await conectado();
  assert.equal(drv.id, 'nanovna-h');
  await drv.disconnect();
  assert.ok(esDipStick('Dude Tested DipStick') && esDipStick('version DT-1.16') && esDipStick('Lite DipStick'));
  assert.ok(!esDipStick('1.2.42 NanoVNA DiSlord') && !esDipStick('Board: NanoVNA') && !esDipStick('NOTDT-12'));
});

test('DipStick H4 (201 puntos por scan): mide en bloques de 101 y los datos coinciden', async () => {
  const { emu, drv } = await conectado({ version: 'DT-1.16', info: 'Board: NanoVNA-H4 DipStick', puntosPorScan: 201 });
  const r = await drv.scan(1e6, 100e6, 300, () => {}, 'lineal');
  assert.equal(r.freq.length, 300);
  assert.ok(emu.log.filter(c => c.startsWith('scan')).every(c => +c.split(' ')[3] <= 201));
  const g = gammaCorregido(r.freq[150]);
  assert.ok(Math.abs(r.re[150] - g.re) < 2e-6);
  await drv.disconnect();
});
