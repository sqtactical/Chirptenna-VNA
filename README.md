<p align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/logo-vna-oscuro.png">
  <img src="img/logo-vna.png" alt="Chirptenna VNA" width="560">
</picture></p>

<h1 align="center">Mide tu antena y descubre cuánto cortar</h1>

<p align="center">Conecta el NanoVNA, pulsa Medir y lee el veredicto: «Acorta la antena un 3 %».<br>En el navegador, sin instalar nada. Vale para cualquier antena.</p>

<p align="center">
<a href="https://sqtactical.github.io/Chirptenna-VNA/"><img src="https://img.shields.io/badge/%F0%9F%8C%90_Abrir-la_aplicaci%C3%B3n-1565c0?style=for-the-badge" alt="Abrir la aplicación"></a>
<a href="https://sqtactical.github.io/Chirptenna-VNA/diagnostico.html"><img src="https://img.shields.io/badge/%F0%9F%94%8C_Comprobar-tu_NanoVNA-c8892b?style=for-the-badge" alt="Comprobar tu NanoVNA"></a>
</p>

<p align="center">
<a href="https://github.com/sqtactical/Chirptenna-VNA/actions/workflows/pruebas.yml"><img src="https://github.com/sqtactical/Chirptenna-VNA/actions/workflows/pruebas.yml/badge.svg" alt="Pruebas"></a>
<a href="https://github.com/sqtactical/Chirptenna-VNA/releases"><img src="https://img.shields.io/github/v/release/sqtactical/Chirptenna-VNA?include_prereleases&label=versi%C3%B3n" alt="versión"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/licencia-AGPL--3.0-blue" alt="AGPL-3.0"></a>
</p>

<p align="center"><b>Español</b> · <a href="README.en.md">English</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a></p>

<p align="center"><a href="https://sqtactical.github.io/Chirptenna-VNA/"><img src="docs/capturas/es/veredicto.png" alt="Resultado en modo Simple: «Acorta la antena un 3 %», con la curva de ROE debajo" width="820"></a><br><sub>Resultado con una de las antenas de ejemplo del modo simulado.</sub></p>

> [!WARNING]
> **Versión alpha.** Está probado con un emulador y con datos reales de un NanoVNA-H, **pero el driver aún no se ha ejecutado contra el
> equipo conectado**. Si lo pruebas con el tuyo, [cuéntanos qué tal](https://github.com/sqtactical/Chirptenna-VNA/issues).

¿Sin NanoVNA a mano? Marca **«Modo simulado (sin equipo)»**: trae 13 antenas de ejemplo.

## Cómo funciona

<table>
<tr>
<td align="center" width="25%" valign="top"><img src="img/variantes/estado-conecta.svg" alt="" height="110"><br><b>1 · Conecta</b><br>El NanoVNA por USB, en Chrome o Edge de escritorio</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/osl-tramos.svg" alt="" height="110"><br><b>2 · Calibra</b><br>Un asistente te guía con open, short y load</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/estado-midiendo.svg" alt="" height="110"><br><b>3 · Mide</b><br>Elige la banda y aléjate durante la cuenta atrás</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/roe-muy-bien.svg" alt="" height="110"><br><b>4 · Ajusta</b><br>Te dice si alargar o cortar, y cuánto</td>
</tr>
</table>

## Qué verás

<table>
<tr>
<td width="50%" valign="top"><a href="docs/capturas/es/calibracion.png"><img src="docs/capturas/es/calibracion.png" alt="Calibración guiada" width="100%"></a><br><b>Calibración guiada</b><br>Con dibujos y por tramos: puedes parar y seguir otro día.</td>
<td width="50%" valign="top"><a href="docs/capturas/es/avanzado.png"><img src="docs/capturas/es/avanzado.png" alt="Modo Avanzado" width="100%"></a><br><b>Modo Avanzado</b><br>Smith, impedancia, fase, VSWR y retardo de grupo.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="docs/capturas/es/comparar.png"><img src="docs/capturas/es/comparar.png" alt="Comparar antenas" width="100%"></a><br><b>Comparar antenas</b><br>La de serie, la comprada y la casera, en la misma gráfica.</td>
<td width="50%" valign="top"><a href="docs/capturas/es/tdr.png"><img src="docs/capturas/es/tdr.png" alt="Buscar fallos en un cable" width="100%"></a><br><b>Buscar fallos en un cable</b><br>El TDR dice a cuántos metros está el empalme malo o el corte.</td>
</tr>
</table>

## Para quién es

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-principiante.svg" alt="" height="110"><br><b>Empiezas</b><br>Colores, frases claras y ningún decibelio</td>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-meshtastic.svg" alt="" height="110"><br><b>Meshtastic</b><br>Calcula la frecuencia de tu canal y juzga la antena ahí</td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-radioaficionado.svg" alt="" height="110"><br><b>Radioaficionado</b><br>Red en L, coaxial y stubs, trampas, chokes y EFHW</td>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-experto.svg" alt="" height="110"><br><b>Experto en RF</b><br>Touchstone, S21, TDR y comparación con la simulación</td>
</tr>
</table>

<details>
<summary><b>Todas las funciones</b></summary>

- **Modo Simple**: eliges la banda (HAM de MF a SHF, ISM europeas y americanas) o un barrido general, mides y lees un
  veredicto («Alarga la antena un 3,2 %», «cubre la banda», «no resuena dentro del rango»…).
- **Modo Avanzado**: carta de Smith, Z, fase, VSWR, retardo de grupo, cursor, tabla de bandas, exportación CSV y
  Touchstone `.s1p`, e **informe PDF** con los gráficos.
- **Estudio de una banda con margen lateral** (borde inferior ×(1−m), superior ×(1+m); 10 % por defecto) o **barrido general**
  de todo el rango del equipo (3000 puntos, espaciado logarítmico) con **afinado** automático alrededor de las resonancias.
- **Retardo antes de medir** para apartarte de la antena (con cuenta atrás y pitidos).
- **Calibración guiada OSL por tramos**: puedes calibrar todo el rango de una vez o «a cachos», parar y seguir otro día;
  los juegos se guardan en el navegador y se exportan/importan en JSON. La calibración de la app corrige los datos en bruto
  y no toca los slots del equipo.
- **Cricky**, el grillo asistente (guiño a Clippy): una burbuja discreta que comenta lo importante (conexión, calibración, cuenta atrás, resultado). Solo en el modo Simple; se cierra de un clic y se puede silenciar para siempre.
- Las resonancias poco marcadas (ruido, rizado en la falda de otra) no se mezclan con las reales: salen aparte como
  **«posiblemente falsa»**.
- **Modo simulado con 13 antenas de ejemplo** (sin equipo): bien centrada, resuena baja o alta, mal adaptada, estrecha,
  curva irregular, trampas de HF y los dos errores típicos (cable abierto y carga de 50 Ω). Al elegir una, la app selecciona
  la banda que mejor la enseña.
- **Mi nodo Meshtastic**: eliges región y preset y la app calcula la frecuencia real de tu canal y juzga la antena ahí.
- **Comparar antenas**: guarda varias medidas con nombre y compáralas en una tabla y un gráfico.
- **Herramientas de radioaficionado** (modo Avanzado): red de adaptación en L con valores E24, medida de coaxial y stubs, quitar el cable de la medida, Q de trampas y resonadores, comprobación de un choke o balun 1:1 y del transformador de una EFHW (9:1, 49:1, 64:1), modo «En vivo» para ajustar un acoplador y veredicto por banda en antenas multibanda.
- **Cables y dos puertos** (modo Avanzado): TDR para saber a cuántos metros está un fallo del cable, y S21 con el CH1 para filtros, atenuadores, pérdida de cables y comparar la ganancia de dos antenas. Probado solo con datos simulados.
- **Herramientas de experto**: comparar con un archivo Touchstone (.s1p/.s2p) o con el esultado.json de una simulación de Chirptenna (estima la εr real), promediar barridos con ruido estimado y una API de consola (`window.chirptenna`).
- **Leer en voz alta** el veredicto.
- **Regiones**: Europa (R1), América (R2) y Asia-Pacífico (R3, con bandas ITU sin contrastar por país).
- **Idiomas**: castellano, inglés, francés y alemán (selector en la cabecera; se elige solo según el navegador o con
  `?idioma=en`). Las traducciones las ha hecho Claude y conviene que las revise alguien nativo.

</details>

## Funciona con

| NanoVNA | ¿Funciona? |
|---|---|
| **NanoVNA-H / H4** con firmware DiSlord 1.2.x o DipStick | ✅ Soportado, sin probar aún con el equipo conectado |
| NanoVNA V2, V2 Plus4, F V3 y LiteVNA | 🕓 Previsto |

**Tus medidas no salen de tu ordenador**: todo se calcula en el navegador. Tampoco se borra nada del NanoVNA: nunca se envía `save`.

<details>
<summary><b>Detalle por equipo</b></summary>

| Equipo | Estado |
|---|---|
| NanoVNA-H / H4 con firmware **DiSlord** 1.2.x (hasta 2,7 GHz) y [**DipStick**](https://github.com/HamRadioDude/NanoVNA-DipStick) (fork de DiSlord, mismo protocolo; solo probado con emulador) | Soportado (driver `js/drivers/nanovna-h.js`); sin probar con el hardware conectado |
| NanoVNA V2, V2 Plus4, F V3, LiteVNA (hasta 6 GHz) | Previsto: las bandas hasta 6 GHz ya están en `bandas.json`; faltan los drivers |

</details>

### Probar con tu NanoVNA

Abre **[diagnostico.html](diagnostico.html)** con el equipo conectado: comprueba el protocolo, el límite de puntos, los tiempos y que la
medida en bruto restaura la calibración, y genera un informe de texto para pegar en una incidencia. Nunca envía `save`.

## La familia Chirptenna

- **[Chirptenna](https://github.com/sqtactical/chirptenna)**: Diseña antenas impresas para tu PCB.
- **[Chirptenna Wire](https://github.com/sqtactical/Chirptenna-Wire)**: Planos de antenas de alambre, varilla y coaxial.
- **Chirptenna VNA**: Mide cualquiera de ellas. Estás aquí.

<details>
<summary><b>Cómo pasar una antena de un programa a otro</b></summary>

Las antenas viajan en archivos normales; no hay que configurar nada. Con **Chirptenna Wire** (antenas de alambre, NEC2):

| Qué | Cómo |
|---|---|
| **Traer lo simulado** (`.s1p`) | En Wire: `python -m wire s1p <tipo> <MHz> --salida sim.s1p` o el botón *Descargar S11 simulado* (pestaña Simulación). Aquí, modo **Avanzado** → **Comparar con un archivo Touchstone** → elige el `.s1p`: sale en gris sobre el gráfico de ROE, con la diferencia punto a punto y cuánto se desvía la resonancia |
| **Llevar tu medida** (`.s1p`) | Mide, y en modo Avanzado pulsa **Touchstone (.s1p)**. En Wire, pestaña *Medir* → *Abrir .s1p medido*: lo compara con la simulación y el diseño pasa a «Medido» si la desviación es ≤ 2 % |
| **Llevar el factor de velocidad de un cable** | En **Coaxial y stubs**, **Descargar el VF para Chirptenna Wire** (`cable_*.json`). En Wire: *Abrir cable medido* (pestaña Diseño) o `--cable-medido` |

Con **Chirptenna** (antenas impresas en PCB) vale lo mismo para la comparación: el mismo cuadro **Comparar con un archivo Touchstone**
acepta también el `resultado.json` de una simulación de Chirptenna (compara la resonancia simulada con la medida y estima la εr real
del sustrato). Lo simulado es espacio libre y sin cable: es una referencia, no una medida. Para comparar varias antenas medidas entre
sí usa **Comparar antenas**.

</details>

## Límites conocidos

- Los patrones de calibración se suponen **ideales** (OPEN +1, SHORT −1, LOAD 0): con kits baratos hay error por encima de
  ~1 GHz. Un modelo con retardo y capacidad del OPEN está pendiente.
- **Los bordes de las bandas están escritos de memoria**, sin comprobar con los planes de frecuencias nacionales. Compruébalos
  antes de depender de ellos (regulación, potencias y canales aparte).
- Máximo 101 puntos por `scan` del equipo; los barridos largos se encadenan y tardan.
- El retardo de grupo sale ruidoso (derivada de la fase).
- **Las incertidumbres son solo orientativas.** El rango de la pérdida de retorno sale de la verificación de la calibración y de márgenes típicos supuestos; la incertidumbre real puede ser mayor. No sirve para metrología sin patrones calibrados y trazables.

<details>
<summary><b>Ejecutarlo en tu ordenador</b></summary>

Hace falta **Chrome o Edge de escritorio** (Web Serial) y una página servida por `https` o `localhost`.

```powershell
python -m http.server 8765
```

y abre <http://localhost:8765>. Sin equipo, marca **«Modo simulado»**: una antena de ejemplo con dos resonancias y errores
de medida realistas para probar la calibración.

</details>

<details>
<summary><b>Para desarrolladores: pruebas y estructura</b></summary>

```powershell
npm test
node herramientas/i18n.mjs faltan
```

Node ≥ 20, sin dependencias. Cubren el driver contra un emulador del shell de DiSlord (`pruebas/emulador.mjs`), el análisis
(resonancias, recomendación, bandas), la calibración por tramos y **datos reales** (`pruebas/datos/`): la corrección SOL en
JS coincide con la de Python del proyecto Chirptenna (`vna/calibracion.py`) y una antena de 868 MHz medida da lo esperado.

```
index.html  estilos.css  bandas.json
js/app.js          interfaz y flujo de medida
js/analisis.js     S11 → RL, VSWR, Z, retardo; resonancias; recomendación; bandas
js/calibracion.js  OSL de 3 términos por tramos, cobertura, comprobación de patrones
js/asistente.js    asistente de calibración paso a paso
js/grafico.js      gráficos en canvas (RL, Smith, series)
js/informe.js      informe PDF (jsPDF, cargado bajo demanda desde cdnjs)
js/i18n.js         idiomas: T(), selector (catálogos en idiomas/*.json; herramienta en herramientas/i18n.mjs)
js/drivers/        nanovna-h.js (Web Serial) y simulado.js
pruebas/           node:test, emulador y datos reales
```

</details>

## Hoja de ruta

Funciones previstas para principiantes, Meshtastic, radioaficionados y expertos en RF: [ROADMAP.md](ROADMAP.md).

## Licencia

[AGPL-3.0](LICENSE), como Chirptenna.
