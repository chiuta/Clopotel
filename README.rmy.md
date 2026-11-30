# CLOPOȚEL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.12 · **Ultimo nevipe:** 2026-11-22

**Statuso:** stabilo · **Offline:** kompleto

Čhibă le interfaçaki: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh orologio pe scena le zvonoça pala konferințe: limitil o vreme le fiecare vorbitoresko pe agendă.
Jekh singuro HTML fișieri, bi avrutne dependențe, so keruvel sa offline („bi granițe", trade-free).

![CLOPOȚEL](screenshot.en.png)

## Phirabe

1. Putăr o `index.html` ando browseri (vaj i patrin publikime le GitHub Pages: **https://chiuta.github.io/Clopotel/**).
2. Pherde i agendă: vorbitoresko, titlu, minuturi dine. Šaj mištes, našades, eksportines thaj importines i agendă (JSON), vaj šaj ćhives sar lista andar text (**Ćhiv lista**: `Vorbitor | Titlu | minute`, jekh prezentare pe rândo; separatoruri `|`, `;` vaj tab; bi minuturi, lelă 10). Fișierurea `.csv`/`.txt` andar o isto format šaj importin pe o isto drom.
3. Mukh **Start**. O zvonoço bajrel kana si avertizare (sar si ando kam, 2 minuturi angla o agor), ando agor thaj periodik ando overtime.
4. **Ekrano le scenako** ćhivel o orologio pe tot ekrano; **Fereastra le proiectoresko** putrel jekh dujto, sincronizime fereastră
   (o isto browseri, o isto kompjuteri) so ćhives pe ekrano le sălako.

## Neve funcții (v2.0.0, 26 oktombri 2026)

- **Orologio sincronizime pe maj but ekrane** („Multi-screen sync", modulo `p2p` andar fff-kit): o aparato kai si i agendă si host; i scena (ekrano le vorbitoresko), i sală thaj o moderatoro (telefono) ankeren pe rolo, kopiind jekh kod vaj skaniind jekh QR, aparato la aparato (WebRTC, bi server, ando isto rețea locală). Sa dikhen o isto vreme; o moderatoro šaj starteil/pauzeil, džal pe următoro thaj bičhalel mesaje sar „Ačhile 2 minuturi" pe ekrano le scenako. **Limită:** simetriko NAT (rețele mobile/korporative) na šaj te nakhen bi STUN/TURN server; i adresa IP locală dikhel le avre aparato.
- **I agendă pale kalkulil**, kana jekh prezentare nakhel o vreme: le următoare rânduri sikaven o vreme estimime le startoske, thaj „Recuperare N min" skurtil proporțional le aver prezentări (minimum 1 min) pala konfirmare.
- **Intenso vizualo semnal** (Setări): le kăre na šunen vaj šunen xarano, o ekrano pharuvel o kolor thaj sikavel o text ando avertizare thaj ando agor, thaj o telefono vibril; ćhavorrikane pulsuri, statik le „reduce motion".

## Neve funcții (v1.1.0, 14 oktombri 2026)

Funcții alese pala dikhibe le aplikațiake, anda so lipsisardă le organizatoreske pala eveniment thaj ando sală:

### Raporto: plano pe fakto
I sekție so šaj te închidel „Raporto: plano pe fakto" (tele Setări) sikavel, pala fiecare prezentare, o vreme planuime, o vreme realo, i diferență (lolo = pe plus, zeleno = tele plano), o statuso (agorisardo / ando kurs / na starteime) thaj totaluri: i suma pe prezentările măsurime thaj o plano le sa agendăke. Pale nevil ando vreme realo. „Export CSV" ladel o `raport-clopotel.csv` (separatoro `;`, UTF-8 le BOM-oça pala Excel/LibreOffice; celulele so šaj te interpretin sar formule si neutralizime); „Printuiel o raporto" printuil numai i tabelă. O vremuri aven andar o rezultate so Clopoțel mai ćhivel (jekh prezentare ćhivel ando raporto kana agorisarel vaj mukhel la, i akanutni le vremeça dži akana). **Limită:** nai istoria le angluno evenimentenge; jekh „Reset" vaj „Select" pe jekh prezentare našavel lako vreme realo andar o raporto (akanutno comportament).

### Glasuime anunțuri (opțional)
O kutiță „Glasuime anunțuri" ando Setări: ando avertizare thaj ando agor, pa zvonoço, i aplikație phenel ando glaso „Au rămas 2 minute." / „A rămas un minut." / „Au rămas N secunde." / „Timpul a expirat." (adica „Ačhile 2 minuturi." / „Ačhilo jekh minuto." / „Ačhile N sekunde." / „O vreme agorisardă."; ando englezika kana i čhib si En). Ladel i sinteză vocală le browserosko (`speechSynthesis`), respektil o volumo thaj o buton „Sunet" (le sunetoça mukhlo, ništo na vorbil), si mukhlo sar si ando început thaj si automat dezaktivime te o browseri naj leste glaso. I fereastra le proiectoresko na vorbil (te na avel dublime). **Limită:** i kalitate thaj i čhib le glasoski ćhinen pe sistemo; nekobor sisteme naj len romanes glaso thaj genen le străino akcento; nekobor glasuri aven online le browserosko kerdităno, avri andar kontrolo le aplikațiako.

I interfață si pe 8 čhiba (RO, EN, FR, IT, ES, PT, DE, HU), alese andar o selektoro le čhibăko; o kit si lesko interfață pe 8 čhiba kaj.

### Transparență thaj kopie de siguranță (fff-kit)

Jekh klik (vaj Enter) pe i versia sikavdi (`v 1.1.1 · 2026-10-18`) putrel i fereastra „Transparență": o hostura de rețea declarime (0 avrutne cereri), o cheile le local-storage le mărimeça, o API-ja ladine, i mărime thaj SHA-256 le fișieroski (jekhe verifikatoreça pala jekh ladino fișieri) thaj i **kopie de siguranță** le datenge le aplikațiake ando jekh fișieri `.fff.json` (opțional kriptuime jekhe parolăça, AES-GCM 256 / PBKDF2; i parolă na šaj te pale arakhel), importo konfirmaçiaça thaj našaibe le datenge le aplikațiake. O kit (`fff-kit`, moduluri: core, label, bundle) si ćhido ando `index.html`, na kerel rețea cereri thaj na pharuvel e datenge so si; bi leste i aplikație keruvel o isto. O texturi le kitoske si pe 8 čhiba (ro, en, fr, it, es, pt, hu, de); **o traduceri fr/it/es/pt/hu/de si automate thaj na verificime katar nativo vorbitoresko**. I interfață la aplikațiaki korkoři ačhel romanes.

## Ekrano le vorbitoresko, telekomandă thaj koloruri: so si

- **Alăturea ekrano le vorbitoresko:** duj droma. (1) *Fereastra le proiectoresko* (o isto browseri, o isto kompjuteri): ćhiv i dujto fereastră pe o dujto monitoro vaj proiectoro. (2) *Multi-screen sync* (avro aparato, sar jekh telefono vaj tablet ando isto rețea locală): ankeren sar **Scena** (ekrano le vorbitoresko) vaj **Sala**; bi server.
- **Telekomandă:** jekh aparato so ankerel sar **Moderator** (sar si, jekh telefono) šaj starteil/pauzeil, džal pe următoro, ćhivel jekh minuto thaj bičhalel xarne mesaje (sar „Ačhile 2 minuturi") so aven pe ekrano le scenako. O host (o aparato kai si i agendă) ačhel kontrolo pe i agendă.
- **Koloruri pala fază:** o inelo le orologioski thaj o cifre pharuven pala fază: kaliko-zeleno sar si vreme, somnakuno anda o momento le avertizarăko (sar si, 2 minuturi angla o agor), lolo ando overtime, pale somnakuno kana i agendă agorisardă. O kolor nikana nai o korkoro semnal: fiecare fază sikavel i text etiketă, thaj o opțional **intenso vizualo semnal** (Setări) migărel o ekrano le textoça thaj vibrilel o telefonuri; le „reduce motion" o migărimos pharuvel ande statik pharuvibe.
- **Statuso le testurenge:** i sincronizare si acoperime katar automate testuri le duj vaj maj but instanțe le browserosko pe jekh mašină (`tests/sync.test.mjs`). **Na** si testime pe čačuno telefonuri, pe Wi-Fi le locoski vaj pe čačuno proiectoro. Simetriko NAT (rețele mobile vaj korporative) na šaj te nakhen bi STUN/TURN server, so i aplikație na ladel.

## Scurtături

| Tastă | Akțiune |
|---|---|
| Space | Start / pauză |
| N vaj → | Următoro vorbitoresko |
| P vaj ← | Anglunes |
| R | Reset |
| + / − | Ćhiv / lel jekh minuto |
| B | Bajrel o zvonoço |
| M | Sunet ande / avri |
| F | Ekrano le scenako |

## Note

- O selektoro le čhibăko paše o titlu pharuvel i čhib le interfațako pe 8 čhiba (o alegere ačhel ando browseri; i fereastra le proiectoresko džal pala leste).
- O buton **Tema sveta/tunjerime** pharuvel i temă (tunjerime sar si, ćhinde pala scena); o alegere ačhel ando browseri. O printuibe (Ctrl+P) kerel numai i agendă, kale-parne.
- O browseri phandel o sunet dži ando angluno klik: mukh Start vaj vaisavo buton angla o eveniment.
- O dateni (agendă, setări, statuso le orologioski) ačhen ando browseri (`localStorage`); pala jekh reload, o orologio džal maj dur.
- O ekrano ačhel aprinso sar keruvel o orologio (Wake Lock, kai o browseri sprijinil).

## Publikuibe le GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. O fișieri `.nojekyll` si dejă ćhido.

## Istoria / Changelog

### 1.2.5 — 2026-10-23
- Nativo alert/confirm/prompt pharude le accesibilo, tradusime dialogurenca FFF.dialog (fff-kit 1.2.0).

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: ținte tactile thaj minimo mărime le textoski; ținte tactile/text îndreptime

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iterații, protecție anti-clickjacking

### 1.2.1 — 2026-10-22
- O greșeli le importoski le fișierenge (fișieri zuvlo, JSON na valabil) thaj o mesaj le pop-up phandlo na mai si blokante dialoguri `alert()`: aven sar jekh nemodalo anunț ande i čhib akanutni (anunțime thaj le cititorura le ekranoske).
- Mobil: o slider le volumoski thaj o duj kutiți le opțiunenge si le maj bare ținte tactile; i etiketă le versiaki ando subsol akana sikavel i versia akanutni.

### 1.1.1 — 18 oktombri 2026
- O importo le agendake andar fișieri (`.json`, `.csv`, `.txt`) akana puchel konfirmare angla te pharuvel i agendă so si (sar „Ćhiv lista"); te mukhes, na pharuvel nisave i agendă, nisave o setări. Nai „undo" pala pharuibe: eksporti i agendă angla te importines.

### 1.1.0 — 14 oktombri 2026
- Raporto plano/fakto (+ CSV, printuibe); opțional glasuime anunțuri; fff-kit (Transparență + kopie de siguranță); o sekții le Setărenge thaj le Raportoski so šaj te închiden si akana ande jekh landmark (`aside`) pala accesibilitate (axe `region` sas violime maj anglal).

### 1.0.0 — 12 oktombri 2026
- I versia thaj i data le ultimone nevipaske si sikavde ando aplikație (subsol).

### 11.10.2026 (o trito nevipe) — 11 oktombri 2026
- Interfață pe duj čhiba: romanes thaj englezika (buton paše o titlu), mindar ARIA etiketi, mesaje, scurtături thaj ajutor text; verificime axe-oça ande duj čhiba.
- O rândo „Anglal/Pala plano" akana sikavel pe kobor agorisarde prezentări si bazime o kalkulo (na mai kerel zbarka pala jekh užo nakhibe pe o vorbitoresko).
- CSP: `connect-src 'none'` (i aplikație na kerel rețea cereri).

### 11.10.2026 (o dujto nevipe) — 11 oktombri 2026
- Importo le agendake andar text ćhido vaj andar fișieri `.csv`/`.txt` (rânduri `Vorbitor | Titlu | minute`), mesajoça pala rânduri importime vaj ajustime.
- Tema sveta (kontrasto verificime axe-oça) thaj stil de printuibe pala agendă; i fereastra le proiectoresko džal pala tema aleasă.

### 11.10.2026 — 11 oktombri 2026
- Fereastra le proiectoresko: te o browseri phandel i fereastra pop-up, akana avel jekh mesaj sasto le pașii so te keres (na mai si bi reaktsia).
- Ćhido jekh strikto Content-Security-Policy (skript pala hash, bi rețea); axe verificare bi violări.

## Licență

MIT — dikh [LICENSE](LICENSE).

Autoro: Alexandru-Ionuț Chiuță (Alexio) · <alexio@trom.tf>

### 2.0.1 — 2026-10-27
- Numai dokumentația: i sekție „Ekrano le vorbitoresko, telekomandă thaj koloruri: so si" (kala funcții sas dejă ande 2.0.0 numa sas împrăștiate ande note), jekhe expliciti statusoça le testurenge; rânduri „Statuso / Offline".

**Koloruri pala fază (2.1.0).** Tele Setări šaj alesares o kolor le normale, le avertizarăko thaj le overtime fază. Jekh kolor kontrastoça tele 3:1 pala fundal si refuzime mesajoça; fiecare fază mai ćhivel o text etiketă. „Koloruri implicite" pale ćhivel o angluno dikhipe. O subsol akana mai sikavel i sincronizare pe maj but ekrane pala avre aparate. O etiketi si ramome ande RO thaj EN; o traduceri ande fr/it/es/pt/de/hu (etiketi, mesaje, subsol thaj kaja README notă) si mašinako traduceri, na verificime katar nativo vorbitoria.
