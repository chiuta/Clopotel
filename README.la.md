# CLOPOȚEL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.12 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine retiaculo:** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Horologium scaenicum cum campana pro conventibus: tempus cuiusque oratoris in ordine dierum limitat.
Unum fasciculum HTML, sine ullis dependentiis externis, plene sine retiaculo operans ("sine finibus", sine mercatura).

![CLOPOȚEL](screenshot.en.png)

## Usus

1. Aperi `index.html` in navigatro (vel paginam cum GitHub Pages editam: **https://chiuta.github.io/Clopotel/**).
2. Imple ordinem dierum: orator, titulus, minuta attributa. Ordinem movere, delere, exportare et importare (JSON) potes, vel eum ut indicem textualem inserere (**Paste list**: `Vorbitor | Titlu | minute`, una praelectio in singulis lineis; separatores `|`, `;` vel tabula; sine minutis, 10 adhibentur). Fasciculi `.csv`/`.txt` eiusdem formae eodem modo importari possunt.
3. Preme **Start**. Campana sonat ad monitum (ex defectu 2 minutis ante), ad finem, et periodice in excessu temporis.
4. **Stage screen** horologium toto in schermo ponit; **Projector window** secundam fenestram synchronizatam aperit
   (idem navigator, idem computatrum), quam ad schermum aulae transferes.

## Novae facultates (v2.0.0, 26 Octobris 2026)

- **Horologium synchronizatum multis schermis** ("Multi-screen sync", modulus `p2p` fff-kit): instrumentum quod ordinem dierum tenet est hospes; scaena (schermus oratoris), aula et moderator (telephonum) cum munere accedunt codicem exscribendo vel QR legendo, instrumento ad instrumentum (WebRTC, sine servitore, eadem rete locale). Omnes idem tempus vident; moderator incipere/intermittere, ad sequentem procedere et nuntios, ut "2 minutae supersunt", ad schermum scaenae mittere potest. **Limes:** NAT symmetrici (retia mobilia/corporativa) sine servitore STUN/TURN transiri non possunt; inscriptio IP localis alteri instrumento visibilis est.
- **Ordo dierum recalculatur** cum praelectio modum excedit: lineae sequentes tempus initii aestimatum ostendunt, et "Recover N min" praelectiones reliquas proportionaliter breviat (minimum 1 min) post confirmationem.
- **Signum visuale intensum** (Settings): pro surdis et male audientibus, schermus colorem mutat et textum ad monitum et ad finem ostendit, praeterea telephonum vibrat; pulsus lenti, statice cum "reduce motion".

## Novae facultates (v1.1.0, 14 Octobris 2026)

Facultates electae post lectionem applicationis, ob id quod organizator post eventum et in aula desiderabat:

### Relatio: consilium contra rem actam
Sectio plicabilis "Report: plan versus actual" (sub Settings) pro qualibet praelectione ostendit tempus consilio destinatum, tempus verum, differentiam (ruber = supra, viridis = infra consilium), statum (finita / in progressu / non incepta) et summas: summam praelectionum dimensarum et consilium totius ordinis dierum. Tempore reali renovatur. "Export CSV" `raport-clopotel.csv` deponit (separator `;`, UTF-8 cum BOM pro Excel/LibreOffice; cellulae quae ut formulae interpretari possent neutralizantur); "Print the report" tabulam solam imprimit. Tempora ex eventibus sumuntur quos Clopoțel iam servat (praelectio in relationem ingreditur cum finita vel relicta est, praesens cum tempore adhuc consumpto). **Limes:** nulla est historia eventuum praecedentium; "Reset" vel "Select" in praelectione tempus eius verum ex relatione delet (mos iam existens).

### Nuntii vocales (optionales)
Capsula "Voice announcements" in Settings: ad monitum et ad finem, praeter campanam, applicatio alta voce dicit "Au rămas 2 minute." / "A rămas un minut." / "Au rămas N secunde." / "Timpul a expirat." (id est "2 minutae supersunt." / "Una minuta superest." / "N secundae supersunt." / "Tempus exactum est."; Anglice cum lingua est En). Synthesi vocis navigatri (`speechSynthesis`) utitur, volumen et commutatorem "Sound" observat (sono exstincto nihil dicitur), ex defectu exstinctus est et sponte inhabilitatur si navigator vocem non habet. Fenestra projectoris non loquitur (ne duplicetur). **Limes:** qualitas et lingua vocis a systemate pendent; quaedam systemata vocem Romanicam non habent et cum accentu externo legunt; quaedam voces ab auctore navigatri in rete praebentur, extra applicationis potestatem.

Interfacies octo linguas habet (RO, EN, FR, IT, ES, PT, DE, HU), ex selectore linguae electas; instrumentum quoque interfaciem in octo linguis habet.

### Perspicuitas et exemplar subsidiarium (fff-kit)

Ictus (vel Enter) in versionem ostensam (`v 1.1.1 · 2026-10-18`) fenestram "Transparency" aperit: hospites retis declarati (0 petitiones externae), claves memoriae localis cum magnitudinibus, APIs adhibitae, magnitudo et SHA-256 fasciculi (cum verificatore pro fasciculo deposito) et **exemplar subsidiarium** datorum applicationis in fasciculo `.fff.json` (optione cum tessera cifratum, AES-GCM 256 / PBKDF2; tessera recuperari non potest), importatio cum confirmatione et deletio datorum applicationis. Instrumentum (`fff-kit`, modulos: core, label, bundle) in `index.html` insertum est, nullas petitiones retis facit et data existentia non mutat; sine eo applicatio eodem modo operatur. Textus instrumenti in octo linguis sunt (ro, en, fr, it, es, pt, hu, de); **versiones fr/it/es/pt/hu/de automaticae sunt et a native loquentibus non verificatae**. Interfacies ipsius applicationis Romanice manet.

## Schermus oratoris, telecontrol et colores: quid exstat

- **Schermus oratoris separatus:** duobus modis. (1) *Projector window* (idem navigator, idem computatrum): trahe fenestram secundam ad secundum monitorium vel projectorem. (2) *Multi-screen sync* (aliud instrumentum, v. g. telephonum vel tabula in eadem rete locale): accede ut **Stage** (schermus oratoris) vel **Hall**; nullus servitor adhibetur.
- **Telecontrol:** instrumentum quod ut **Moderator** accedit (typice telephonum) incipere/intermittere, ad praelectionem sequentem procedere, minutam addere et nuntios breves (v. g. "2 minutae supersunt") mittere potest, qui in schermo scaenae apparent. Hospes (instrumentum quod ordinem dierum tenet) ordinem dierum regere pergit.
- **Colores per phases:** anulus horologii et cifrae cum phase mutantur: viridi-caeruleus dum tempus est, aureus ab momento monitus (ex defectu 2 minutis ante finem), ruber in excessu temporis, iterum aureus cum ordo dierum peractus est. Color numquam solus signum est: omnis phasis etiam titulum textualem ostendit, et **signum visuale intensum** optionale (Settings) schermum cum textu coruscare facit et telephona vibrare; cum "reduce motion", coruscatio per mutationem staticam substituitur.
- **Status probationum:** synchronizatio probationibus automaticis cum duobus pluribusve exemplaribus navigatri in eadem machina continetur (`tests/sync.test.mjs`). **Non** in telephonis veris, in Wi-Fi loci vel in projectore vero probata est. NAT symmetrici (retia mobilia vel corporativa) sine servitore STUN/TURN transiri non possunt, quo haec applicatio non utitur.

## Compendia

| Clavis | Actio |
|---|---|
| Space | Start / intermissio |
| N vel → | Orator sequens |
| P vel ← | Praecedens |
| R | Reset |
| + / − | Minutam addere / demere |
| B | Campanam pulsare |
| M | Sonus accensus / exstinctus |
| F | Schermus scaenae |

## Notae

- Selector linguae iuxta titulum interfaciem inter octo linguas mutat (electio in navigatro servatur; fenestra projectoris eam sequitur).
- Bulla **Light/dark theme** thema mutat (ex defectu obscurum, scaenae aptum); electio in navigatro servatur. Impressio (Ctrl+P) solum ordinem dierum, nigro et albo, producit.
- Navigator sonum usque ad primum ictum obstruit: preme Start vel quamlibet bullam ante eventum.
- Data (ordo dierum, optiones, status horologii) in navigatro servantur (`localStorage`); post renovationem paginae horologium pergit.
- Schermus accensus manet dum horologium currit (Wake Lock, ubi navigator sustinet).

## Editio cum GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. Fasciculus `.nojekyll` iam inclusus est.

## Historia / Acta mutationum

### 1.2.5 — 2026-10-23
- Alert/confirm/prompt nativa per fenestras FFF.dialog accessibiles et translatas substituta sunt (fff-kit 1.2.0).

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: areae tactus et magnitudo textus minima; areae tactus/textus correctae

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking

### 1.2.1 — 2026-10-22
- Errores importationis fasciculi (fasciculus vacuus, JSON invalidus) et nuntius de fenestra emergenti obstructa non iam sunt dialogi `alert()` obstruentes: apparent ut notificatio non modalis in lingua praesenti (etiam lectoribus schermi nuntiata).
- Mobile: sliders voluminis et duae capsulae optionum maiores areas tactus habent; titulus versionis in pede nunc versionem praesentem ostendit.

### 1.1.1 — 18 Octobris 2026
- Importatio ordinis dierum ex fasciculo (`.json`, `.csv`, `.txt`) nunc confirmationem petit ante quam ordinem existentem substituat (sicut "Paste list"); si recedis, nec ordo nec optiones mutantur. Post substitutionem nulla est "undo": exporta ordinem dierum ante importationem.

### 1.1.0 — 14 Octobris 2026
- Relatio consilii/rei actae (+ CSV, impressio); nuntii vocales optionales; fff-kit (Transparency + exemplar subsidiarium); sectiones plicabiles Settings et Report nunc in landmark (`aside`) sunt propter accessibilitatem (axe `region` antea violabatur).

### 1.0.0 — 12 Octobris 2026
- Versio et dies ultimae renovationis in applicatione ostenduntur (pes paginae).

### 11.10.2026 (tertia renovatio) — 11 Octobris 2026
- Interfacies duabus linguis: Romanice et Anglice (bulla iuxta titulum), inclusis titulis ARIA, nuntiis, compendiis et textu auxilii; axe in utraque lingua verificatum.
- Linea "Ahead/Behind plan" nunc ostendit quot praelectiones finitae calculo subsint (confusionem vitat post transitum celerem per oratores).
- CSP: `connect-src 'none'` (applicatio nullas petitiones retis facit).

### 11.10.2026 (secunda renovatio) — 11 Octobris 2026
- Importatio ordinis dierum ex textu inserto vel ex fasciculo `.csv`/`.txt` (lineae `Vorbitor | Titlu | minute`), cum nuntio de lineis importatis vel adaptatis.
- Thema clarum (contrastus per axe verificatus) et stilus impressionis pro ordine dierum; fenestra projectoris thema electum sequitur.

### 11.10.2026 — 11 Octobris 2026
- Fenestra projectoris: si navigator fenestram emergentem obstruit, nuntius clarus cum gradibus sequendis nunc apparet (loco nullius reactionis).
- Addita est Content-Security-Policy stricta (scriptum per hash, nullum rete); verificatio axe sine violationibus.

## Licentia

MIT — vide [LICENSE](LICENSE).

Auctor: Alexandru-Ionuț Chiuță (Alexio) · <alexio@trom.tf>

### 2.0.1 — 2026-10-27
- Documentatio tantum: sectio "Schermus oratoris, telecontrol et colores: quid exstat" (hae facultates iam in 2.0.0 erant sed in notis dispersae), cum statu probationum explicito; lineae "Status / Offline".

**Colores phasium (2.1.0).** Sub Settings colorem phasis normalis, monitus et excessus temporis eligere potes. Color cum contrastu infra 3:1 contra fundum cum nuntio repudiatur; omnis phasis etiam titulum textualem servat. "Default colours" speciem originalem restituit. Pes paginae nunc etiam ad synchronizationem multorum schermorum pro aliis instrumentis remittit. Tituli Romanice et Anglice scripti; translationes in fr/it/es/pt/de/hu (tituli, nuntii, pes paginae et haec nota README) translationes machinales sunt, a native loquentibus non validatae.
