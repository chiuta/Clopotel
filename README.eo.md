# CLOPOȚEL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.12 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plena

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Scena tempomezurilo kun sonorilo por konferencoj: ĝi limigas la tempon de ĉiu parolanto laŭ la tagordo.
Unu sola HTML-dosiero, sen eksteraj dependecoj, funkcianta plene senrete („sen landlimoj“, trade-free).

![CLOPOȚEL](screenshot.en.png)

## Uzado

1. Malfermu `index.html` en retumilo (aŭ la paĝon publikigitan per GitHub Pages: **https://chiuta.github.io/Clopotel/**).
2. Plenigu la tagordon: parolanto, titolo, asignitaj minutoj. Vi povas movi, forigi, eksporti kaj importi la tagordon (JSON), aŭ alglui ĝin kiel tekstan liston (**Alglui liston**: `Vorbitor | Titlu | minute`, unu prezentaĵo por linio; apartigiloj `|`, `;` aŭ tabo; sen minutoj oni uzas 10). Dosierojn `.csv`/`.txt` kun la sama formato eblas importi same.
3. Premu **Start**. La sonorilo sonoras ĉe la averto (implicite 2 minutojn antaŭe), ĉe la fino, kaj periode dum troiĝo.
4. **Scena ekrano** metas la tempomezurilon sur plenan ekranon; **Projekcia fenestro** malfermas duan, sinkronigitan fenestron
   (sama retumilo, sama komputilo), kiun vi movas al la ekrano de la salono.

## Novaĵoj (v2.0.0, 26 oktobro 2026)

- **Plurekrana sinkronigita tempomezurilo** („Multi-screen sync“, modulo `p2p` de fff-kit): la aparato kiu tenas la tagordon estas la gastiganto; la scenejo (ekrano de la parolanto), la salono kaj la moderanto (telefono) aliĝas kun rolo kopiante kodon aŭ skanante QR-kodon, de aparato al aparato (WebRTC, sen servilo, sama loka reto). Ĉiuj vidas la saman tempon; la moderanto povas starti/paŭzigi, iri al la sekva kaj sendi mesaĝojn kiel „Restas 2 minutoj“ al la scena ekrano. **Limigo:** simetriaj NAT (poŝtelefonaj/entreprenaj retoj) ne trairiĝas sen STUN/TURN-servilo; la loka IP-adreso estas videbla por la alia aparato.
- **La tagordo rekalkuliĝas** kiam prelego superas sian tempon: la sekvaj linioj montras la taksitan komencan horon, kaj „Rekuperi N min“ proporcie mallongigas la restantajn prelegojn (minimume 1 min) post konfirmo.
- **Intensa vida signalo** (Agordoj): por surdaj kaj malbone aŭdantaj homoj, la ekrano ŝanĝas koloron kaj montras la tekston ĉe la averto kaj la fino, plus telefona vibrado; malrapidaj pulsoj, statika kun „redukti movon“.

## Novaĵoj (v1.1.0, 14 oktobro 2026)

Funkcioj elektitaj post legado de la aplikaĵo, laŭ tio, kio mankis al organizanto post la evento kaj en la salono:

### Raporto: plano kontraŭ realo
La faldebla sekcio „Raporto: plano kontraŭ realo“ (sub Agordoj) montras, por ĉiu prezentaĵo, la planitan tempon, la realan tempon, la diferencon (ruĝa = super la plano, verda = sub la plano), la staton (finita / daŭranta / ne komencita) kaj sumojn: la sumon de la mezuritaj prezentaĵoj kaj la planon por la tuta tagordo. Ĝi ĝisdatiĝas en reala tempo. „Eksporti CSV“ elŝutas `raport-clopotel.csv` (apartigilo `;`, UTF-8 kun BOM por Excel/LibreOffice; ĉeloj kiuj povus esti interpretataj kiel formuloj estas neŭtraligitaj); „Presi la raporton“ presas nur la tabelon. La tempoj venas el la rezultoj, kiujn Clopoțel jam konservas (prezentaĵo eniras la raporton kiam ĝi estas finita aŭ forlasita, la nuna kun la ĝis nun pasinta tempo). **Limigo:** ne ekzistas historio de antaŭaj eventoj; „Rekomenci“ aŭ „Elekti“ ĉe prezentaĵo forigas ĝian realan tempon el la raporto (ekzistanta konduto).

### Voĉaj anoncoj (laŭvole)
La markobutono „Voĉaj anoncoj“ en Agordoj: ĉe la averto kaj la fino, krom la sonorilo, la aplikaĵo laŭte diras „Au rămas 2 minute.“ / „A rămas un minut.“ / „Au rămas N secunde.“ / „Timpul a expirat.“ (t.e. „Restas 2 minutoj.“ / „Restas unu minuto.“ / „Restas N sekundoj.“ / „La tempo finiĝis.“; en la angla kiam la lingvo estas En). Ĝi uzas la parolsintezon de la retumilo (`speechSynthesis`), respektas la volumon kaj la ŝaltilon „Sono“ (kun elŝaltita sono nenio estas dirata), estas implicite malŝaltita kaj aŭtomate malaktiviĝas se la retumilo ne havas voĉon. La projekcia fenestro ne parolas (por eviti duoblon). **Limigo:** la kvalito kaj lingvo de la voĉo dependas de la sistemo; kelkaj sistemoj ne havas rumanan voĉon kaj legas kun fremda akcento; kelkaj voĉoj estas provizataj interrete de la kreinto de la retumilo, ekster la kontrolo de la aplikaĵo.

La interfaco havas 8 lingvojn (RO, EN, FR, IT, ES, PT, DE, HU), elekteblajn per la lingva elektilo; la ilaro havas sian interfacon ankaŭ en 8 lingvoj.

### Travidebleco kaj sekurkopio (fff-kit)

Klako (aŭ Enter) sur la montrata versio (`v 1.1.1 · 2026-10-18`) malfermas la fenestron „Travidebleco“: la deklaritaj retaj gastigantoj (0 eksteraj petoj), la ŝlosiloj de loka konservejo kun grandecoj, la uzataj API-oj, la grandeco kaj SHA-256 de la dosiero (kun kontrolilo por elŝutita dosiero) kaj la **sekurkopio** de la datumoj de la aplikaĵo en dosiero `.fff.json` (laŭvole ĉifrita per pasvorto, AES-GCM 256 / PBKDF2; la pasvorto ne estas rehavebla), importo kun konfirmo kaj forigo de la datumoj de la aplikaĵo. La ilaro (`fff-kit`, moduloj: core, label, bundle) estas algluita en `index.html`, faras neniujn retajn petojn kaj ne ŝanĝas ekzistantajn datumojn; sen ĝi la aplikaĵo funkcias same. La tekstoj de la ilaro estas en 8 lingvoj (ro, en, fr, it, es, pt, hu, de); **la tradukoj fr/it/es/pt/hu/de estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj**. La propra interfaco de la aplikaĵo restas en la rumana.

## Parolanta ekrano, teleregilo kaj koloroj: kio ekzistas

- **Aparta parolanta ekrano:** du manieroj. (1) *Projekcia fenestro* (sama retumilo, sama komputilo): treni la duan fenestron al la dua ekrano aŭ projekciilo. (2) *Multi-screen sync* (alia aparato, ekz. telefono aŭ tabulkomputilo en la sama loka reto): aliĝu kiel **Scenejo** (la ekrano de la parolanto) aŭ **Salono**; sen servilo.
- **Teleregilo:** aparato kiu aliĝas kiel **Moderanto** (tipe telefono) povas starti/paŭzigi, iri al la sekva prelego, aldoni minuton kaj sendi mallongajn mesaĝojn (ekz. „Restas 2 minutoj“), kiuj aperas sur la scena ekrano. La gastiganto (la aparato kiu tenas la tagordon) restas kontrolanto de la tagordo.
- **Koloroj laŭ fazo:** la ringo kaj ciferoj de la tempomezurilo ŝanĝiĝas laŭ la fazo: bluverda dum ekzistas tempo, ora ekde la averto (implicite 2 minutojn antaŭ la fino), ruĝa dum troiĝo, denove ora kiam la tagordo finiĝis. Koloro neniam estas la sola signalo: ĉiu fazo montras ankaŭ tekstan etikedon, kaj la laŭvola **intensa vida signalo** (Agordoj) palpebrumigas la ekranon kun teksto kaj vibrigas telefonojn; kun „redukti movon“ la palpebrumado estas anstataŭita per statika ŝanĝo.
- **Stato de testado:** la sinkronigo estas kovrita de aŭtomataj testoj kun du aŭ pli da retumilaj ekzempleroj sur la sama maŝino (`tests/sync.test.mjs`). Ĝi **ne** estis testita sur realaj telefonoj, sur Wi-Fi de evento-loko nek sur reala projekciilo. Simetriaj NAT (poŝtelefonaj aŭ entreprenaj retoj) ne trairiĝas sen STUN/TURN-servilo, kiun ĉi tiu aplikaĵo ne uzas.

## Fulmoklavoj

| Klavo | Ago |
|---|---|
| Spaco | Start / paŭzo |
| N aŭ → | Sekva parolanto |
| P aŭ ← | Antaŭa |
| R | Rekomenci |
| + / − | Aldoni / subtrahi unu minuton |
| B | Sonorigi la sonorilon |
| M | Sono ŝaltita / malŝaltita |
| F | Scena ekrano |

## Notoj

- La lingva elektilo apud la titolo ŝanĝas la interfacon inter la 8 lingvoj (la elekto restas en la retumilo; la projekcia fenestro sekvas ĝin).
- La butono **Hela/malhela etoso** ŝanĝas la etoson (implicite malhela, taŭga por la scenejo); la elekto restas en la retumilo. Presado (Ctrl+P) produktas nur la tagordon, nigre-blanke.
- La retumilo blokas sonon ĝis la unua klako: premu Start aŭ ajnan butonon antaŭ la evento.
- La datumoj (tagordo, agordoj, stato de la tempomezurilo) estas konservataj en la retumilo (`localStorage`); post reŝargo la tempomezurilo daŭras.
- La ekrano restas ŝaltita dum la tempomezurilo funkcias (Wake Lock, kie la retumilo subtenas ĝin).

## Publikigo per GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. La dosiero `.nojekyll` jam estas inkluzivita.

## Historio / Ŝanĝprotokolo

### 1.2.5 — 2026-10-23
- Denaskaj alert/confirm/prompt anstataŭitaj per alireblaj, tradukitaj dialogoj FFF.dialog (fff-kit 1.2.0).

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: tuŝaj celoj kaj minimuma teksta grandeco; tuŝaj celoj/teksto korektitaj

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.1 — 2026-10-22
- La eraroj de dosiera importo (malplena dosiero, nevalida JSON) kaj la mesaĝo pri blokita ŝprucfenestro ne plu estas blokantaj dialogoj `alert()`: ili aperas kiel nemodala sciigo en la nuna lingvo (anoncata ankaŭ al ekranlegiloj).
- Poŝtelefono: la glitilo de volumo kaj la du markobutonoj de opcioj havas pli grandajn tuŝajn celojn; la versia etikedo en la piedlinio nun montras la nunan version.

### 1.1.1 — 18 oktobro 2026
- Importo de tagordo el dosiero (`.json`, `.csv`, `.txt`) nun petas konfirmon antaŭ ol anstataŭi la ekzistantan tagordon (kiel „Alglui liston“); se vi retiriĝas, nek la tagordo nek la agordoj ŝanĝiĝas. Post anstataŭo ne ekzistas „malfari“: eksportu la tagordon antaŭ ol importi.

### 1.1.0 — 14 oktobro 2026
- Raporto plano/reala (+ CSV, presado); laŭvolaj voĉaj anoncoj; fff-kit (Travidebleco + sekurkopio); la faldeblaj sekcioj Agordoj kaj Raporto nun troviĝas en orientilo (`aside`) pro alirebleco (axe `region` antaŭe estis malobservita).

### 1.0.0 — 12 oktobro 2026
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (piedlinio).

### 11.10.2026 (tria ĝisdatigo) — 11 oktobro 2026
- Interfaco en du lingvoj: rumana kaj angla (butono apud la titolo), inkluzive de ARIA-etikedoj, mesaĝoj, fulmoklavoj kaj helptekstoj; kontrolita per axe en ambaŭ lingvoj.
- La linio „Antaŭ/Malantaŭ la plano“ nun montras sur kiom da finitaj prezentaĵoj baziĝas la kalkulo (evitas konfuzon post rapida trairo de la parolantoj).
- CSP: `connect-src 'none'` (la aplikaĵo faras neniujn retajn petojn).

### 11.10.2026 (dua ĝisdatigo) — 11 oktobro 2026
- Importo de tagordo el algluita teksto aŭ el dosiero `.csv`/`.txt` (linioj `Vorbitor | Titlu | minute`), kun mesaĝo pri la importitaj aŭ ĝustigitaj linioj.
- Hela etoso (kontrasto kontrolita per axe) kaj presstilo por la tagordo; la projekcia fenestro sekvas la elektitan etoson.

### 11.10.2026 — 11 oktobro 2026
- Projekcia fenestro: se la retumilo blokas la ŝprucfenestron, nun aperas klara mesaĝo kun la sekvendaj paŝoj (anstataŭ neniu reago).
- Aldonita strikta Content-Security-Policy (skripto laŭ haketo, sen reto); kontrolo per axe sen malobservoj.

## Permesilo

MIT — vidu [LICENSE](LICENSE).

Aŭtoro: Alexandru-Ionuț Chiuță (Alexio) · <alexio@trom.tf>

### 2.0.1 — 2026-10-27
- Nur dokumentaro: la sekcio „Parolanta ekrano, teleregilo kaj koloroj: kio ekzistas“ (ĉi tiuj kapabloj jam estis en 2.0.0 sed estis disaj en la notoj), kun eksplicita stato de testado; linioj „Stato / Senrete“.

**Koloroj de la fazoj (2.1.0).** En Agordoj vi povas elekti la koloron de la normala fazo, de la averto kaj de la troiĝo. Koloro kun kontrasto sub 3:1 kontraŭ la fono estas rifuzata kun mesaĝo; ĉiu fazo konservas ankaŭ sian tekstan etikedon. „Implicitaj koloroj“ restarigas la originalan aspekton. La piedlinio nun montras ankaŭ al multi-screen sync por aliaj aparatoj. La etikedoj estas skribitaj en RO kaj EN; la tradukoj en fr/it/es/pt/de/hu (etikedoj, mesaĝoj, piedlinio kaj ĉi tiu noto de README) estas maŝintradukoj, ne validigitaj de denaskaj parolantoj.
