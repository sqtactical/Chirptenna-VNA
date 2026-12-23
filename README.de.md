<p align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/logo-vna-oscuro.png">
  <img src="img/logo-vna.png" alt="Chirptenna VNA" width="560">
</picture></p>

<h1 align="center">Miss deine Antenne und erfahre, wie viel du kürzen musst</h1>

<p align="center">NanoVNA anschließen, auf Messen drücken und das Urteil lesen: „Kürze die Antenne um 3 %“.<br>Im Browser, ohne Installation. Für jede Antenne.</p>

<p align="center">
<a href="https://sqtactical.github.io/Chirptenna-VNA/"><img src="https://img.shields.io/badge/%F0%9F%8C%90_App-%C3%B6ffnen-1565c0?style=for-the-badge" alt="App öffnen"></a>
<a href="https://sqtactical.github.io/Chirptenna-VNA/diagnostico.html"><img src="https://img.shields.io/badge/%F0%9F%94%8C_NanoVNA-pr%C3%BCfen-c8892b?style=for-the-badge" alt="NanoVNA prüfen"></a>
</p>

<p align="center">
<a href="https://github.com/sqtactical/Chirptenna-VNA/actions/workflows/pruebas.yml"><img src="https://github.com/sqtactical/Chirptenna-VNA/actions/workflows/pruebas.yml/badge.svg" alt="Tests"></a>
<a href="https://github.com/sqtactical/Chirptenna-VNA/releases"><img src="https://img.shields.io/github/v/release/sqtactical/Chirptenna-VNA?include_prereleases&label=Version" alt="Version"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/Lizenz-AGPL--3.0-blue" alt="AGPL-3.0"></a>
</p>

<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <a href="README.fr.md">Français</a> · <b>Deutsch</b></p>

<p align="center"><a href="https://sqtactical.github.io/Chirptenna-VNA/"><img src="docs/capturas/de/veredicto.png" alt="Ergebnis im einfachen Modus: Die Antenne muss gekürzt werden, darunter die SWR-Kurve" width="820"></a><br><sub>Ergebnis mit einer der Beispielantennen des simulierten Modus.</sub></p>

> [!WARNING]
> **Alpha-Version.** Getestet mit einem Emulator und mit echten Daten eines NanoVNA-H, **aber der Treiber lief noch nicht gegen ein
> angeschlossenes Gerät**. Wenn du es mit deinem ausprobierst, [erzähl uns, wie es lief](https://github.com/sqtactical/Chirptenna-VNA/issues).

Kein NanoVNA zur Hand? Aktiviere den **simulierten Modus**: Er bringt 13 Beispielantennen mit.

## So funktioniert es

<table>
<tr>
<td align="center" width="25%" valign="top"><img src="img/variantes/estado-conecta.svg" alt="" height="110"><br><b>1 · Anschließen</b><br>Den NanoVNA per USB, in Chrome oder Edge am Desktop</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/osl-tramos.svg" alt="" height="110"><br><b>2 · Kalibrieren</b><br>Ein Assistent führt dich durch Open, Short und Load</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/estado-midiendo.svg" alt="" height="110"><br><b>3 · Messen</b><br>Band wählen und während des Countdowns weggehen</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/roe-muy-bien.svg" alt="" height="110"><br><b>4 · Anpassen</b><br>Er sagt dir, ob du verlängern oder kürzen musst und um wie viel</td>
</tr>
</table>

## Was du siehst

<table>
<tr>
<td width="50%" valign="top"><a href="docs/capturas/de/calibracion.png"><img src="docs/capturas/de/calibracion.png" alt="Geführte Kalibrierung" width="100%"></a><br><b>Geführte Kalibrierung</b><br>Mit Zeichnungen und in Abschnitten: Du kannst anhalten und später weitermachen.</td>
<td width="50%" valign="top"><a href="docs/capturas/de/avanzado.png"><img src="docs/capturas/de/avanzado.png" alt="Erweiterter Modus" width="100%"></a><br><b>Erweiterter Modus</b><br>Smith-Diagramm, Impedanz, Phase, SWR und Gruppenlaufzeit.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="docs/capturas/de/comparar.png"><img src="docs/capturas/de/comparar.png" alt="Antennen vergleichen" width="100%"></a><br><b>Antennen vergleichen</b><br>Serienantenne, gekaufte und selbst gebaute im selben Diagramm.</td>
<td width="50%" valign="top"><a href="docs/capturas/de/tdr.png"><img src="docs/capturas/de/tdr.png" alt="Kabelfehler finden" width="100%"></a><br><b>Kabelfehler finden</b><br>Das TDR sagt, in wie vielen Metern die schlechte Verbindung oder der Bruch liegt.</td>
</tr>
</table>

## Für wen

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-principiante.svg" alt="" height="110"><br><b>Einsteiger</b><br>Farben, klare Sätze und kein einziges Dezibel</td>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-meshtastic.svg" alt="" height="110"><br><b>Meshtastic</b><br>Berechnet die Frequenz deines Kanals und beurteilt die Antenne dort</td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-radioaficionado.svg" alt="" height="110"><br><b>Funkamateure</b><br>L-Netzwerk, Koax und Stubs, Sperrkreise, Chokes und EFHW</td>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-experto.svg" alt="" height="110"><br><b>HF-Experten</b><br>Touchstone, S21, TDR und Vergleich mit der Simulation</td>
</tr>
</table>

<details>
<summary><b>Alle Funktionen</b></summary>

- **Einfacher Modus**: Band wählen (Amateurfunk von MF bis SHF, europäische und amerikanische ISM) oder einen allgemeinen
  Sweep, messen und ein Urteil lesen („Verlängere die Antenne um 3,2 %“, „deckt das Band ab“, „resoniert nicht im Bereich“ …).
- **Erweiterter Modus**: Smith-Diagramm, Z, Phase, SWR, Gruppenlaufzeit, Cursor, Bandtabelle, CSV- und Touchstone-`.s1p`-Export
  sowie **PDF-Bericht** mit den Diagrammen.
- **Untersuchung eines Bands mit seitlichem Rand** (untere Kante ×(1−m), obere ×(1+m); standardmäßig 10 %) oder **allgemeiner
  Sweep** über den ganzen Bereich des Geräts (3000 Punkte, logarithmisch) mit automatischer **Verfeinerung** um Resonanzen.
- **Verzögerung vor der Messung**, damit du dich von der Antenne entfernen kannst (Countdown und Pieptöne).
- **Geführte OSL-Kalibrierung in Abschnitten**: den ganzen Bereich auf einmal oder „stückweise“ kalibrieren, anhalten und an
  einem anderen Tag weitermachen; die Sätze werden im Browser gespeichert und als JSON exportiert/importiert. Die Kalibrierung
  der App korrigiert die Rohdaten und berührt die Speicherplätze des Geräts nicht.
- **Cricky**, die Assistenten-Grille (ein Augenzwinkern Richtung Clippy): eine dezente Sprechblase, die das Wichtige
  kommentiert (Verbindung, Kalibrierung, Countdown, Ergebnis). Nur im einfachen Modus; per Klick schließbar und dauerhaft stummschaltbar.
- Schwache Resonanzen (Rauschen, Welligkeit an der Flanke einer anderen) werden nicht mit echten vermischt: Sie erscheinen
  getrennt als **„möglicherweise falsch“**.
- **Simulierter Modus mit 13 Beispielantennen** (ohne Gerät): gut zentriert, resoniert zu tief oder zu hoch, schlecht angepasst,
  schmal, unregelmäßige Kurve, KW-Sperrkreise und die zwei typischen Fehler (offenes Kabel und 50-Ω-Abschluss). Wählst du
  eine aus, wählt die App das Band, das sie am besten zeigt.
- **Mein Meshtastic-Knoten**: Region und Preset wählen; die App berechnet die echte Frequenz deines Kanals und beurteilt die Antenne dort.
- **Antennen vergleichen**: mehrere Messungen mit Namen speichern und in Tabelle und Diagramm vergleichen.
- **Amateurfunk-Werkzeuge** (erweiterter Modus): L-Anpassnetzwerk mit E24-Werten, Messung von Koaxkabel und Stubs, Kabel aus
  der Messung herausrechnen, Güte von Sperrkreisen und Resonatoren, Prüfung einer Mantelwellensperre oder eines 1:1-Baluns und des EFHW-Übertragers (9:1, 49:1, 64:1), „Live“-Modus zum Einstellen eines Tuners und Urteil pro Band für Multiband-Antennen.
- **Kabel und zwei Ports** (erweiterter Modus): TDR zeigt, in wie vielen Metern ein Kabelfehler liegt, und S21 über CH1 misst Filter, Dämpfungsglieder, Kabeldämpfung und den Gewinnunterschied zweier Antennen. Nur mit simulierten Daten getestet.
- **Expertenwerkzeuge**: Vergleich mit einer Touchstone-Datei (`.s1p`/`.s2p`) oder mit der `resultado.json` einer
  Chirptenna-Simulation (schätzt die reale εr), Mitteln von Sweeps mit geschätztem Rauschen und eine Konsolen-API (`window.chirptenna`).
- **Urteil vorlesen**.
- **Regionen**: Europa (R1), Amerika (R2) und Asien-Pazifik (R3, mit ITU-Bändern, die nicht je Land geprüft sind).
- **Sprachen**: Spanisch, Englisch, Französisch und Deutsch (Auswahl in der Kopfzeile; automatisch nach dem Browser oder
  mit `?idioma=de`). Die Übersetzungen stammen von Claude und sollten von Muttersprachlern geprüft werden.

</details>

## Funktioniert mit

| NanoVNA | Funktioniert es? |
|---|---|
| **NanoVNA-H / H4** mit DiSlord-Firmware 1.2.x oder DipStick | ✅ Unterstützt, mit angeschlossenem Gerät noch nicht erprobt |
| NanoVNA V2, V2 Plus4, F V3 und LiteVNA | 🕓 Geplant |

**Deine Messungen verlassen deinen Rechner nicht**: Alles wird im Browser berechnet. Auf dem NanoVNA wird auch nichts gelöscht: `save` wird nie gesendet.

<details>
<summary><b>Details je Gerät</b></summary>

| Gerät | Status |
|---|---|
| NanoVNA-H / H4 mit **DiSlord**-Firmware 1.2.x (bis 2,7 GHz) und [**DipStick**](https://github.com/HamRadioDude/NanoVNA-DipStick) (DiSlord-Fork, gleiches Protokoll; nur mit Emulator getestet) | Unterstützt (Treiber `js/drivers/nanovna-h.js`); mit angeschlossener Hardware noch nicht erprobt |
| NanoVNA V2, V2 Plus4, F V3, LiteVNA (bis 6 GHz) | Geplant: Bänder bis 6 GHz stehen schon in `bandas.json`; Treiber fehlen |

</details>

### Mit deinem NanoVNA testen

Öffne **[diagnostico.html](diagnostico.html)** bei angeschlossenem Gerät: Es prüft das Protokoll, das Punktelimit, die Zeiten
und ob die Rohmessung die Kalibrierung wiederherstellt, und erzeugt einen Textbericht zum Einfügen in ein Issue. Es sendet nie `save`.

## Die Chirptenna-Familie

- **[Chirptenna](https://github.com/sqtactical/chirptenna)**: Gedruckte Antennen für deine Platine entwerfen.
- **[Chirptenna Wire](https://github.com/sqtactical/Chirptenna-Wire)**: Baupläne für Draht-, Stab- und Koaxantennen.
- **Chirptenna VNA**: Jede davon messen. Du bist hier.

<details>
<summary><b>Wie eine Antenne von einem Programm ins andere kommt</b></summary>

Antennen reisen in gewöhnlichen Dateien; es ist nichts einzustellen. Mit **Chirptenna Wire** (Drahtantennen, NEC2):

| Was | Wie |
|---|---|
| **Die Simulation herholen** (`.s1p`) | In Wire: `python -m wire s1p <Typ> <MHz> --salida sim.s1p` oder die Schaltfläche *Simuliertes S11 herunterladen* (Reiter Simulation). Hier im Modus **Erweitert** → **Mit einer Touchstone-Datei vergleichen** → die `.s1p` wählen: sie erscheint grau über dem SWR-Diagramm, mit der Punkt-für-Punkt-Differenz und der Abweichung der Resonanz |
| **Deine Messung mitnehmen** (`.s1p`) | Messen, dann im Modus Erweitert **Touchstone (.s1p)** drücken. In Wire, Reiter *Medir* → *Abrir .s1p medido*: Wire vergleicht sie mit der Simulation, und der Entwurf wird «Gemessen», wenn die Abweichung ≤ 2 % beträgt |
| **Den Verkürzungsfaktor eines Kabels mitnehmen** | Unter **Koax und Stubs** **VF für Chirptenna Wire herunterladen** (`cable_*.json`). In Wire: *Abrir cable medido* (Reiter Diseño) oder `--cable-medido` |

Mit **Chirptenna** (auf Leiterplatten gedruckte Antennen) funktioniert der Vergleich genauso: Dasselbe Feld **Mit einer Touchstone-Datei
vergleichen** nimmt auch die `resultado.json` einer Chirptenna-Simulation an (sie vergleicht die simulierte mit der gemessenen Resonanz
und schätzt die reale εr des Substrats). Die Simulation gilt im freien Raum ohne Kabel: eine Referenz, keine Messung. Um mehrere
gemessene Antennen miteinander zu vergleichen, nutze **Antennen vergleichen**.

</details>

## Bekannte Grenzen

- Die Kalibrierstandards werden als **ideal** angenommen (OPEN +1, SHORT −1, LOAD 0): Mit günstigen Sets gibt es oberhalb von
  ~1 GHz Fehler. Ein Modell mit Laufzeit und Kapazität des OPEN steht noch aus.
- **Die Bandgrenzen sind aus dem Gedächtnis geschrieben**, nicht mit nationalen Frequenzplänen abgeglichen. Prüfe sie, bevor
  du dich darauf verlässt (Regulierung, Leistung und Kanäle sind separate Themen).
- Höchstens 101 Punkte pro `scan` des Geräts; lange Sweeps werden verkettet und dauern.
- Die Gruppenlaufzeit ist verrauscht (Ableitung der Phase).
- **Die Unsicherheiten sind nur Richtwerte.** Der Bereich der Rückflussdämpfung stammt aus der Kalibrierprüfung und angenommenen typischen Spielräumen; die tatsächliche Unsicherheit kann größer sein. Für die Metrologie ohne kalibrierte, rückführbare Normale ungeeignet.

<details>
<summary><b>Auf deinem Rechner ausführen</b></summary>

Du brauchst **Chrome oder Edge am Desktop** (Web Serial) und eine Seite über `https` oder `localhost`.

```powershell
python -m http.server 8765
```

und öffne <http://localhost:8765>. Ohne Gerät aktiviere **„Simulierter Modus“**: eine Beispielantenne mit zwei Resonanzen und
realistischen Messfehlern zum Ausprobieren der Kalibrierung.

</details>

<details>
<summary><b>Für Entwickler: Tests und Struktur</b></summary>

```powershell
npm test
node herramientas/i18n.mjs faltan
```

Node ≥ 20, keine Abhängigkeiten. Sie decken den Treiber gegen einen DiSlord-Shell-Emulator (`pruebas/emulador.mjs`), die Analyse
(Resonanzen, Empfehlung, Bänder), die abschnittsweise Kalibrierung und **echte Daten** (`pruebas/datos/`) ab: Die SOL-Korrektur
in JS stimmt mit der Python-Version des Chirptenna-Projekts (`vna/calibracion.py`) überein, und eine gemessene 868-MHz-Antenne liefert das erwartete Ergebnis.

```
index.html  estilos.css  bandas.json
js/app.js          Oberfläche und Messablauf
js/analisis.js     S11 → RL, SWR, Z, Laufzeit; Resonanzen; Empfehlung; Bänder
js/calibracion.js  3-Term-OSL in Abschnitten, Abdeckung, Prüfung der Standards
js/asistente.js    Kalibrierassistent Schritt für Schritt
js/grafico.js      Canvas-Diagramme (RL, Smith, Reihen)
js/informe.js      PDF-Bericht (jsPDF, bei Bedarf von cdnjs geladen)
js/i18n.js         Sprachen: T(), Auswahl (Kataloge in idiomas/*.json; Werkzeug in herramientas/i18n.mjs)
js/drivers/        nanovna-h.js (Web Serial) und simulado.js
pruebas/           node:test, Emulator und echte Daten
```

</details>

## Fahrplan

Geplante Funktionen für Einsteiger, Meshtastic, Funkamateure und HF-Experten: [ROADMAP.md](ROADMAP.md) (auf Spanisch).

## Lizenz

[AGPL-3.0](LICENSE), wie Chirptenna.
