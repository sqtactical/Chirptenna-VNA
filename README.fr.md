<p align="center"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/logo-vna-oscuro.png">
  <img src="img/logo-vna.png" alt="Chirptenna VNA" width="560">
</picture></p>

<h1 align="center">Mesure ton antenne et découvre combien couper</h1>

<p align="center">Branche le NanoVNA, appuie sur Mesurer et lis le verdict : « Raccourcis l'antenne de 3 % ».<br>Dans le navigateur, sans rien installer. Convient à toutes les antennes.</p>

<p align="center">
<a href="https://sqtactical.github.io/Chirptenna-VNA/"><img src="https://img.shields.io/badge/%F0%9F%8C%90_Ouvrir-l%27application-1565c0?style=for-the-badge" alt="Ouvrir l'application"></a>
<a href="https://sqtactical.github.io/Chirptenna-VNA/diagnostico.html"><img src="https://img.shields.io/badge/%F0%9F%94%8C_V%C3%A9rifier-ton_NanoVNA-c8892b?style=for-the-badge" alt="Vérifier ton NanoVNA"></a>
</p>

<p align="center">
<a href="https://github.com/sqtactical/Chirptenna-VNA/actions/workflows/pruebas.yml"><img src="https://github.com/sqtactical/Chirptenna-VNA/actions/workflows/pruebas.yml/badge.svg" alt="Tests"></a>
<a href="https://github.com/sqtactical/Chirptenna-VNA/releases"><img src="https://img.shields.io/github/v/release/sqtactical/Chirptenna-VNA?include_prereleases&label=version" alt="version"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/licence-AGPL--3.0-blue" alt="AGPL-3.0"></a>
</p>

<p align="center"><a href="README.md">Español</a> · <a href="README.en.md">English</a> · <b>Français</b> · <a href="README.de.md">Deutsch</a></p>

<p align="center"><a href="https://sqtactical.github.io/Chirptenna-VNA/"><img src="docs/capturas/fr/veredicto.png" alt="Résultat en mode Simple : il faut raccourcir l'antenne, avec la courbe de ROS en dessous" width="820"></a><br><sub>Résultat avec l'une des antennes d'exemple du mode simulé.</sub></p>

> [!WARNING]
> **Version alpha.** Testé avec un émulateur et avec des données réelles d'un NanoVNA-H, **mais le pilote n'a pas encore été exécuté sur un
> appareil connecté**. Si tu l'essaies avec le tien, [dis-nous comment ça s'est passé](https://github.com/sqtactical/Chirptenna-VNA/issues).

Pas de NanoVNA sous la main ? Coche **« Mode simulé »** : il contient 13 antennes d'exemple.

## Comment ça marche

<table>
<tr>
<td align="center" width="25%" valign="top"><img src="img/variantes/estado-conecta.svg" alt="" height="110"><br><b>1 · Branche</b><br>Le NanoVNA en USB, avec Chrome ou Edge de bureau</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/osl-tramos.svg" alt="" height="110"><br><b>2 · Étalonne</b><br>Un assistant te guide avec open, short et load</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/estado-midiendo.svg" alt="" height="110"><br><b>3 · Mesure</b><br>Choisis la bande et éloigne-toi pendant le compte à rebours</td>
<td align="center" width="25%" valign="top"><img src="img/variantes/roe-muy-bien.svg" alt="" height="110"><br><b>4 · Ajuste</b><br>Il te dit s'il faut allonger ou couper, et de combien</td>
</tr>
</table>

## Ce que tu verras

<table>
<tr>
<td width="50%" valign="top"><a href="docs/capturas/fr/calibracion.png"><img src="docs/capturas/fr/calibracion.png" alt="Étalonnage guidé" width="100%"></a><br><b>Étalonnage guidé</b><br>Avec des dessins et par tronçons : tu peux t'arrêter et reprendre un autre jour.</td>
<td width="50%" valign="top"><a href="docs/capturas/fr/avanzado.png"><img src="docs/capturas/fr/avanzado.png" alt="Mode Avancé" width="100%"></a><br><b>Mode Avancé</b><br>Abaque de Smith, impédance, phase, ROS et temps de groupe.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="docs/capturas/fr/comparar.png"><img src="docs/capturas/fr/comparar.png" alt="Comparer des antennes" width="100%"></a><br><b>Comparer des antennes</b><br>Celle d'origine, celle achetée et celle faite maison sur le même graphique.</td>
<td width="50%" valign="top"><a href="docs/capturas/fr/tdr.png"><img src="docs/capturas/fr/tdr.png" alt="Chercher les défauts d'un câble" width="100%"></a><br><b>Chercher les défauts d'un câble</b><br>Le TDR dit à combien de mètres se trouve la mauvaise épissure ou la coupure.</td>
</tr>
</table>

## Pour qui

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-principiante.svg" alt="" height="110"><br><b>Débutants</b><br>Des couleurs, des phrases claires et aucun décibel</td>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-meshtastic.svg" alt="" height="110"><br><b>Meshtastic</b><br>Calcule la fréquence de ton canal et y juge l'antenne</td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-radioaficionado.svg" alt="" height="110"><br><b>Radioamateurs</b><br>Réseau en L, coaxial et stubs, trappes, chokes et EFHW</td>
<td align="center" width="50%" valign="top"><img src="img/variantes/tipo-experto.svg" alt="" height="110"><br><b>Experts RF</b><br>Touchstone, S21, TDR et comparaison avec la simulation</td>
</tr>
</table>

<details>
<summary><b>Toutes les fonctions</b></summary>

- **Mode Simple** : tu choisis la bande (radioamateur de MF à SHF, ISM européennes et américaines) ou un balayage
  général, tu mesures et tu lis un verdict (« Allonge l'antenne de 3,2 % », « couvre la bande », « ne résonne pas dans la plage »…).
- **Mode Avancé** : abaque de Smith, Z, phase, ROS, temps de groupe, curseur, tableau des bandes, export CSV et Touchstone
  `.s1p`, et **rapport PDF** avec les graphiques.
- **Étude d'une bande avec marge latérale** (bord inférieur ×(1−m), supérieur ×(1+m) ; 10 % par défaut) ou **balayage
  général** de toute la plage de l'appareil (3000 points, espacement logarithmique) avec **affinage** automatique autour des résonances.
- **Délai avant la mesure** pour t'éloigner de l'antenne (compte à rebours et bips).
- **Étalonnage OSL guidé par tronçons** : tu peux étalonner toute la plage d'un coup ou « par morceaux », t'arrêter et
  reprendre un autre jour ; les jeux sont stockés dans le navigateur et exportés/importés en JSON. L'étalonnage de
  l'application corrige les données brutes et ne touche pas aux emplacements de l'appareil.
- **Cricky**, le grillon assistant (clin d'œil à Clippy) : une bulle discrète qui commente l'essentiel (connexion,
  étalonnage, compte à rebours, résultat). Mode Simple uniquement ; se ferme d'un clic et peut être coupé définitivement.
- Les résonances peu marquées (bruit, ondulation sur le flanc d'une autre) ne sont pas mélangées aux vraies : elles
  apparaissent à part comme **« peut-être fausse »**.
- **Mode simulé avec 13 antennes d'exemple** (sans appareil) : bien centrée, résonne bas ou haut, mal adaptée, étroite,
  courbe irrégulière, trappes HF et les deux erreurs typiques (câble ouvert et charge de 50 Ω). En en choisissant une,
  l'application sélectionne la bande qui la montre le mieux.
- **Mon nœud Meshtastic** : tu choisis région et preset et l'application calcule la fréquence réelle de ton canal et juge
  l'antenne à cet endroit.
- **Comparer des antennes** : enregistre plusieurs mesures avec un nom et compare-les dans un tableau et un graphique.
- **Outils radioamateur** (mode Avancé) : réseau d'adaptation en L avec valeurs E24, mesure de coaxial et de stubs, retrait
  du câble de la mesure, Q des trappes et résonateurs, contrôle d'un choke ou balun 1:1 et du transformateur d'une EFHW (9:1, 49:1, 64:1), mode « En direct » pour régler un coupleur et verdict par bande pour les antennes multibandes.
- **Câbles et deux ports** (mode Avancé) : TDR pour savoir à combien de mètres se trouve un défaut du câble, et S21 par CH1 pour les filtres, les atténuateurs, la perte des câbles et la comparaison du gain de deux antennes. Testé uniquement avec des données simulées.
- **Outils d'expert** : comparer avec un fichier Touchstone (`.s1p`/`.s2p`) ou avec le `resultado.json` d'une simulation
  Chirptenna (estime l'εr réelle), moyenne de balayages avec bruit estimé et une API de console (`window.chirptenna`).
- **Lecture à voix haute** du verdict.
- **Régions** : Europe (R1), Amériques (R2) et Asie-Pacifique (R3, avec des bandes UIT non vérifiées par pays).
- **Langues** : espagnol, anglais, français et allemand (sélecteur dans l'en-tête ; choisie automatiquement selon le
  navigateur ou avec `?idioma=fr`). Les traductions ont été faites par Claude et gagneraient à être relues par un locuteur natif.

</details>

## Compatible avec

| NanoVNA | Ça marche ? |
|---|---|
| **NanoVNA-H / H4** avec firmware DiSlord 1.2.x ou DipStick | ✅ Pris en charge, pas encore essayé avec l'appareil connecté |
| NanoVNA V2, V2 Plus4, F V3 et LiteVNA | 🕓 Prévu |

**Tes mesures ne quittent pas ton ordinateur** : tout est calculé dans le navigateur. Rien n'est effacé non plus sur le NanoVNA : `save` n'est jamais envoyé.

<details>
<summary><b>Détail par appareil</b></summary>

| Appareil | État |
|---|---|
| NanoVNA-H / H4 avec firmware **DiSlord** 1.2.x (jusqu'à 2,7 GHz) et [**DipStick**](https://github.com/HamRadioDude/NanoVNA-DipStick) (fork de DiSlord, même protocole ; testé uniquement avec l'émulateur) | Pris en charge (pilote `js/drivers/nanovna-h.js`) ; non essayé avec le matériel connecté |
| NanoVNA V2, V2 Plus4, F V3, LiteVNA (jusqu'à 6 GHz) | Prévu : les bandes jusqu'à 6 GHz sont déjà dans `bandas.json` ; les pilotes manquent |

</details>

### Essayer avec ton NanoVNA

Ouvre **[diagnostico.html](diagnostico.html)** avec l'appareil connecté : il vérifie le protocole, la limite de points, les
temps et que la mesure brute restaure l'étalonnage, et génère un rapport texte à coller dans un ticket. Il n'envoie jamais `save`.

## La famille Chirptenna

- **[Chirptenna](https://github.com/sqtactical/chirptenna)**: Conçois des antennes imprimées pour ton PCB.
- **[Chirptenna Wire](https://github.com/sqtactical/Chirptenna-Wire)**: Plans d'antennes en fil, tige et coaxial.
- **Chirptenna VNA**: Mesure n'importe laquelle. Tu es ici.

<details>
<summary><b>Comment passer une antenne d'un programme à l'autre</b></summary>

Les antennes voyagent dans des fichiers ordinaires ; rien à configurer. Avec **Chirptenna Wire** (antennes filaires, NEC2) :

| Quoi | Comment |
|---|---|
| **Récupérer la simulation** (`.s1p`) | Dans Wire : `python -m wire s1p <type> <MHz> --salida sim.s1p` ou le bouton *Télécharger le S11 simulé* (onglet Simulation). Ici, mode **Avancé** → **Comparer avec un fichier Touchstone** → choisis le `.s1p` : il s'affiche en gris sur le graphique du ROS, avec la différence point à point et l'écart de la résonance |
| **Emporter ta mesure** (`.s1p`) | Mesure, puis en mode Avancé appuie sur **Touchstone (.s1p)**. Dans Wire, onglet *Medir* → *Abrir .s1p medido* : il la compare à la simulation et le design passe à « Mesuré » si l'écart est ≤ 2 % |
| **Emporter le facteur de vitesse d'un câble** | Dans **Coaxial et stubs**, **Télécharger le VF pour Chirptenna Wire** (`cable_*.json`). Dans Wire : *Abrir cable medido* (onglet Diseño) ou `--cable-medido` |

Avec **Chirptenna** (antennes imprimées sur PCB), la comparaison marche pareil : la même case **Comparer avec un fichier Touchstone**
accepte aussi le `resultado.json` d'une simulation de Chirptenna (elle compare la résonance simulée à la mesurée et estime l'εr réelle
du substrat). La simulation est en espace libre, sans câble : une référence, pas une mesure. Pour comparer plusieurs antennes mesurées
entre elles, utilise **Comparer des antennes**.

</details>

## Limites connues

- Les étalons sont supposés **idéaux** (OPEN +1, SHORT −1, LOAD 0) : avec des kits bon marché il y a une erreur au-dessus
  de ~1 GHz. Un modèle avec retard et capacité de l'OPEN est en attente.
- **Les bords des bandes sont écrits de mémoire**, sans vérification avec les plans de fréquences nationaux. Vérifie-les
  avant de t'y fier (réglementation, puissances et canaux sont à part).
- 101 points maximum par `scan` de l'appareil ; les longs balayages sont enchaînés et prennent du temps.
- Le temps de groupe est bruité (dérivée de la phase).
- **Les incertitudes sont uniquement indicatives.** La plage de la perte de retour vient de la vérification de l'étalonnage et de marges typiques supposées ; l'incertitude réelle peut être plus grande. Inadapté à la métrologie sans étalons calibrés et traçables.

<details>
<summary><b>L'exécuter sur ton ordinateur</b></summary>

Il faut **Chrome ou Edge de bureau** (Web Serial) et une page servie en `https` ou en `localhost`.

```powershell
python -m http.server 8765
```

puis ouvre <http://localhost:8765>. Sans appareil, coche **« Mode simulé »** : une antenne d'exemple avec deux résonances et
des erreurs de mesure réalistes pour essayer l'étalonnage.

</details>

<details>
<summary><b>Pour les développeurs : tests et structure</b></summary>

```powershell
npm test
node herramientas/i18n.mjs faltan
```

Node ≥ 20, sans dépendances. Ils couvrent le pilote face à un émulateur du shell DiSlord (`pruebas/emulador.mjs`),
l'analyse (résonances, recommandation, bandes), l'étalonnage par tronçons et des **données réelles** (`pruebas/datos/`) :
la correction SOL en JS coïncide avec celle en Python du projet Chirptenna (`vna/calibracion.py`) et une antenne de 868 MHz mesurée donne le résultat attendu.

```
index.html  estilos.css  bandas.json
js/app.js          interface et flux de mesure
js/analisis.js     S11 → RL, ROS, Z, délai ; résonances ; recommandation ; bandes
js/calibracion.js  OSL à 3 termes par tronçons, couverture, vérification des étalons
js/asistente.js    assistant d'étalonnage pas à pas
js/grafico.js      graphiques canvas (RL, Smith, séries)
js/informe.js      rapport PDF (jsPDF, chargé à la demande depuis cdnjs)
js/i18n.js         langues : T(), sélecteur (catalogues dans idiomas/*.json ; outil dans herramientas/i18n.mjs)
js/drivers/        nanovna-h.js (Web Serial) et simulado.js
pruebas/           node:test, émulateur et données réelles
```

</details>

## Feuille de route

Fonctions prévues pour débutants, Meshtastic, radioamateurs et experts RF : [ROADMAP.md](ROADMAP.md) (en espagnol).

## Licence

[AGPL-3.0](LICENSE), comme Chirptenna.
