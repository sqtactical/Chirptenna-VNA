<p align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/logo-vna-oscuro.png">
  <img src="img/logo-vna.png" alt="Chirptenna VNA" width="560">
</picture></p>

<h1 align="center">Measure your antenna and find out how much to cut</h1>

<p align="center">Plug in the NanoVNA, press Measure and read the verdict: "Shorten the antenna by 3 %".<br>In the browser, with nothing to install. Works for any antenna.</p>

<p align="center">
<a href="https://sqtactical.github.io/Chirptenna-VNA/"><img src="https://img.shields.io/badge/%F0%9F%8C%90_Open-the_app-1565c0?style=for-the-badge" alt="Open the app"></a>
<a href="https://sqtactical.github.io/Chirptenna-VNA/diagnostico.html"><img src="https://img.shields.io/badge/%F0%9F%94%8C_Check-your_NanoVNA-c8892b?style=for-the-badge" alt="Check your NanoVNA"></a>
</p>

<p align="center">
<a href="https://github.com/sqtactical/Chirptenna-VNA/actions/workflows/pruebas.yml"><img src="https://github.com/sqtactical/Chirptenna-VNA/actions/workflows/pruebas.yml/badge.svg" alt="Tests"></a>
<a href="https://github.com/sqtactical/Chirptenna-VNA/releases"><img src="https://img.shields.io/github/v/release/sqtactical/Chirptenna-VNA?include_prereleases&label=version" alt="version"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/licence-AGPL--3.0-blue" alt="AGPL-3.0"></a>
</p>

<p align="center"><a href="README.md">Español</a> · <b>English</b> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a></p>

<p align="center"><a href="https://sqtactical.github.io/Chirptenna-VNA/"><img src="docs/capturas/en/veredicto.png" alt="Result in Simple mode: the antenna must be shortened, with the SWR curve below" width="820"></a><br><sub>Result with one of the example antennas of the simulated mode.</sub></p>

> [!WARNING]
> **Alpha version.** Tested with an emulator and with real NanoVNA-H data, **but the driver has not yet been run against a connected
> device**. If you try it with yours, [tell us how it went](https://github.com/sqtactical/Chirptenna-VNA/issues).

No NanoVNA at hand? Tick **"Simulated mode (no device)"**: it comes with 13 example antennas.

## How it works

<table>
<tr>
<td align="center" width="25%" valign="top"><img src="img/variantes/estado-conecta.svg" alt="" height="110"><br><b>1 · Connect</b><br>The NanoVNA over USB, in desktop Chrome or Edge</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/osl-tramos.svg" alt="" height="110"><br><b>2 · Calibrate</b><br>An assistant guides you through open, short and load</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/estado-midiendo.svg" alt="" height="110"><br><b>3 · Measure</b><br>Pick the band and step away during the countdown</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/roe-muy-bien.svg" alt="" height="110"><br><b>4 · Adjust</b><br>It tells you whether to lengthen or cut, and how much</td>
</tr>
</table>

## What you will see

<table>
<tr>
<td width="50%" valign="top"><a href="docs/capturas/en/calibracion.png"><img src="docs/capturas/en/calibracion.png" alt="Guided calibration" width="100%"></a><br><b>Guided calibration</b><br>With drawings and in sections: you can stop and continue another day.</td>
<td width="50%" valign="top"><a href="docs/capturas/en/avanzado.png"><img src="docs/capturas/en/avanzado.png" alt="Advanced mode" width="100%"></a><br><b>Advanced mode</b><br>Smith chart, impedance, phase, SWR and group delay.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="docs/capturas/en/comparar.png"><img src="docs/capturas/en/comparar.png" alt="Compare antennas" width="100%"></a><br><b>Compare antennas</b><br>The stock one, the bought one and the home-made one on the same chart.</td>
<td width="50%" valign="top"><a href="docs/capturas/en/tdr.png"><img src="docs/capturas/en/tdr.png" alt="Find cable faults" width="100%"></a><br><b>Find cable faults</b><br>The TDR tells you how many metres away the bad splice or the cut is.</td>
</tr>
</table>

## Who it is for

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-principiante.svg" alt="" height="110"><br><b>Beginners</b><br>Colours, plain sentences and not a single decibel</td>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-meshtastic.svg" alt="" height="110"><br><b>Meshtastic</b><br>Computes the frequency of your channel and judges the antenna there</td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-radioaficionado.svg" alt="" height="110"><br><b>Ham radio</b><br>L network, coax and stubs, traps, chokes and EFHW</td>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-experto.svg" alt="" height="110"><br><b>RF experts</b><br>Touchstone, S21, TDR and comparison with the simulation</td>
</tr>
</table>

<details>
<summary><b>All the features</b></summary>

- **Simple mode**: pick the band (HAM from MF to SHF, European and American ISM) or a general sweep, measure and read a
  verdict ("Lengthen the antenna by 3.2 %", "covers the band", "does not resonate within the range"…).
- **Advanced mode**: Smith chart, Z, phase, SWR, group delay, cursor, band table, CSV and Touchstone `.s1p` export, and a
  **PDF report** with the charts.
- **Single-band study with side margin** (lower edge ×(1−m), upper edge ×(1+m); 10 % by default) or a **general sweep** of
  the device's whole range (3000 points, logarithmic spacing) with automatic **refinement** around resonances.
- **Delay before measuring** so you can step away from the antenna (countdown and beeps).
- **Guided OSL calibration by segments**: calibrate the whole range at once or "in pieces", stop and continue another day;
  sets are stored in the browser and exported/imported as JSON. The app's calibration corrects the raw data and does not
  touch the device's slots.
- **Cricky**, the assistant cricket (a nod to Clippy): a discreet bubble that comments on what matters (connection,
  calibration, countdown, result). Simple mode only; closed with a click and can be muted for good.
- Weak resonances (noise, ripple on the skirt of another) are not mixed with real ones: they appear separately as
  **"possibly false"**.
- **Simulated mode with 13 example antennas** (no device): well centred, resonates low or high, badly matched, narrow,
  irregular curve, HF traps and the two typical mistakes (open cable and 50 Ω load). Picking one makes the app select
  the band that shows it best.
- **My Meshtastic node**: choose region and preset and the app computes the real frequency of your channel and judges the
  antenna there.
- **Compare antennas**: save several measurements with a name and compare them in a table and a chart.
- **Ham radio tools** (Advanced mode): L matching network with E24 values, coax and stub measurement, removing the cable
  from the measurement, Q of traps and resonators, a check of a 1:1 choke or balun and of an EFHW transformer (9:1, 49:1, 64:1), a "Live" mode to tune a tuner, and a per-band verdict for multiband antennas.
- **Cables and two ports** (Advanced mode): TDR to find how many metres away a cable fault is, and S21 through CH1 for filters, attenuators, cable loss and comparing the gain of two antennas. Tested with simulated data only.
- **Expert tools**: compare with a Touchstone file (`.s1p`/`.s2p`) or with the `resultado.json` of a Chirptenna simulation
  (estimates the real εr), sweep averaging with estimated noise, and a console API (`window.chirptenna`).
- **Read the verdict aloud**.
- **Regions**: Europe (R1), the Americas (R2) and Asia-Pacific (R3, with ITU bands not checked per country).
- **Languages**: Spanish, English, French and German (selector in the header; chosen automatically from the browser or
  with `?idioma=en`). The translations were made by Claude and should be reviewed by a native speaker.

</details>

## Works with

| NanoVNA | Does it work? |
|---|---|
| **NanoVNA-H / H4** with DiSlord 1.2.x or DipStick firmware | ✅ Supported, not yet tried with the device connected |
| NanoVNA V2, V2 Plus4, F V3 and LiteVNA | 🕓 Planned |

**Your measurements never leave your computer**: everything is computed in the browser. Nothing on the NanoVNA is erased either: `save` is never sent.

<details>
<summary><b>Detail per device</b></summary>

| Device | Status |
|---|---|
| NanoVNA-H / H4 with **DiSlord** firmware 1.2.x (up to 2.7 GHz) and [**DipStick**](https://github.com/HamRadioDude/NanoVNA-DipStick) (a DiSlord fork, same protocol; emulator-tested only) | Supported (driver `js/drivers/nanovna-h.js`); not tried with the hardware connected |
| NanoVNA V2, V2 Plus4, F V3, LiteVNA (up to 6 GHz) | Planned: bands up to 6 GHz are already in `bandas.json`; drivers are missing |

</details>

### Test with your NanoVNA

Open **[diagnostico.html](diagnostico.html)** with the device connected: it checks the protocol, the point limit, the
timings and that the raw measurement restores the calibration, and generates a text report to paste into an issue. It never sends `save`.

## The Chirptenna family

- **[Chirptenna](https://github.com/sqtactical/chirptenna)**: Design printed antennas for your PCB.
- **[Chirptenna Wire](https://github.com/sqtactical/Chirptenna-Wire)**: Build plans for wire, rod and coax antennas.
- **Chirptenna VNA**: Measure any of them. You are here.

<details>
<summary><b>How to move an antenna from one program to another</b></summary>

Antennas travel as ordinary files; nothing to configure. With **Chirptenna Wire** (wire antennas, NEC2):

| What | How |
|---|---|
| **Bring in the simulation** (`.s1p`) | In Wire: `python -m wire s1p <type> <MHz> --salida sim.s1p` or the *Download simulated S11* button (Simulation tab). Here, **Advanced** mode → **Compare with a Touchstone file** → pick the `.s1p`: it shows in grey over the SWR chart, with the point-by-point difference and how far the resonance is off |
| **Take your measurement out** (`.s1p`) | Measure, then in Advanced mode press **Touchstone (.s1p)**. In Wire, *Medir* tab → *Abrir .s1p medido*: it compares against the simulation and the design becomes "Measured" if the deviation is ≤ 2 % |
| **Take a cable's velocity factor out** | In **Coax and stubs**, **Download the VF for Chirptenna Wire** (`cable_*.json`). In Wire: *Abrir cable medido* (Design tab) or `--cable-medido` |

With **Chirptenna** (PCB-printed antennas) the comparison works the same way: the same **Compare with a Touchstone file** box also
accepts the `resultado.json` of a Chirptenna simulation (it compares the simulated resonance with the measured one and estimates the
real εr of the substrate). The simulation is free space with no cable: a reference, not a measurement. To compare several measured
antennas with each other use **Compare antennas**.

</details>

## Known limits

- Calibration standards are assumed **ideal** (OPEN +1, SHORT −1, LOAD 0): with cheap kits there is error above
  ~1 GHz. A model with OPEN delay and capacitance is pending.
- **Band edges were written from memory**, not checked against national frequency plans. Check them before relying on
  them (regulation, power limits and channels are separate matters).
- At most 101 points per device `scan`; long sweeps are chained and take time.
- Group delay is noisy (derivative of the phase).
- **The uncertainties are indicative only.** The return-loss range comes from the calibration check and assumed typical margins; the real uncertainty may be larger. Not suitable for metrology without calibrated, traceable standards.

<details>
<summary><b>Run it on your computer</b></summary>

You need **desktop Chrome or Edge** (Web Serial) and a page served over `https` or `localhost`.

```powershell
python -m http.server 8765
```

and open <http://localhost:8765>. Without a device, tick **"Simulated mode"**: an example antenna with two resonances and
realistic measurement errors to try the calibration.

</details>

<details>
<summary><b>For developers: tests and structure</b></summary>

```powershell
npm test
node herramientas/i18n.mjs faltan
```

Node ≥ 20, no dependencies. They cover the driver against a DiSlord shell emulator (`pruebas/emulador.mjs`), the analysis
(resonances, recommendation, bands), segmented calibration and **real data** (`pruebas/datos/`): the JS SOL correction
matches the Python one of the Chirptenna project (`vna/calibracion.py`) and a measured 868 MHz antenna gives the expected result.

```
index.html  estilos.css  bandas.json
js/app.js          interface and measurement flow
js/analisis.js     S11 → RL, SWR, Z, delay; resonances; recommendation; bands
js/calibracion.js  3-term OSL by segments, coverage, standards check
js/asistente.js    step-by-step calibration assistant
js/grafico.js      canvas charts (RL, Smith, series)
js/informe.js      PDF report (jsPDF, loaded on demand from cdnjs)
js/i18n.js         languages: T(), selector (catalogues in idiomas/*.json; tool in herramientas/i18n.mjs)
js/drivers/        nanovna-h.js (Web Serial) and simulado.js
pruebas/           node:test, emulator and real data
```

</details>

## Roadmap

Planned features for beginners, Meshtastic, ham radio and RF experts: [ROADMAP.md](ROADMAP.md) (in Spanish).

## License

[AGPL-3.0](LICENSE), like Chirptenna.
