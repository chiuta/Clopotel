# CLOPOȚEL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.12 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Scenski mjerač vremena sa zvončićem za konferencije: ograničava vrijeme svakog govornika u programu.
Jedna HTML datoteka, bez vanjskih ovisnosti, koja potpuno radi izvan mreže („bez granica“, trade-free).

![CLOPOȚEL](screenshot.en.png)

## Korištenje

1. Otvorite `index.html` u pregledniku (ili stranicu objavljenu putem GitHub Pages: **https://chiuta.github.io/Clopotel/**).
2. Ispunite program: govornik, naslov, dodijeljene minute. Program možete premještati, brisati, izvoziti i uvoziti (JSON) ili ga zalijepiti kao tekstualni popis (**Zalijepi popis**: `Vorbitor | Titlu | minute`, jedno izlaganje po retku; razdjelnici `|`, `;` ili tabulator; bez minuta koristi se 10). Datoteke `.csv`/`.txt` istog formata mogu se uvesti na isti način.
3. Pritisnite **Start**. Zvončić zvoni pri upozorenju (zadano 2 minute ranije), na kraju i povremeno pri prekoračenju vremena.
4. **Scenski zaslon** prikazuje mjerač vremena preko cijelog zaslona; **Prozor projektora** otvara drugi, sinkronizirani prozor
   (isti preglednik, isto računalo) koji premještate na zaslon u dvorani.

## Nove značajke (v2.0.0, 26. listopada 2026.)

- **Sinkronizirani mjerač vremena na više zaslona** („Multi-screen sync“, modul `p2p` iz fff-kit): uređaj koji drži program je domaćin; pozornica (zaslon govornika), dvorana i moderator (telefon) pridružuju se sa svojom ulogom kopiranjem koda ili skeniranjem QR koda, s uređaja na uređaj (WebRTC, bez poslužitelja, ista lokalna mreža). Svi vide isto vrijeme; moderator može pokrenuti/pauzirati, prijeći na sljedeće i poslati na scenski zaslon poruke poput „preostale su 2 minute“. **Ograničenje:** simetrični NAT-ovi (mobilne/korporativne mreže) ne mogu se proći bez STUN/TURN poslužitelja; lokalna IP adresa vidljiva je drugom uređaju.
- **Program se preračunava** kada izlaganje prekorači vrijeme: sljedeći reci prikazuju procijenjeno vrijeme početka, a „Nadoknadi N min“ nakon potvrde razmjerno skraćuje preostala izlaganja (najmanje 1 min).
- **Intenzivan vizualni signal** (Postavke): za gluhe i nagluhe osobe zaslon mijenja boju i prikazuje tekst pri upozorenju i na kraju, uz vibraciju telefona; spore pulsacije, statično uz „smanjeno kretanje“.

## Nove značajke (v1.1.0, 14. listopada 2026.)

Značajke odabrane nakon pregleda aplikacije, prema onome što je organizatoru nedostajalo nakon događaja i u dvorani:

### Izvješće: plan naspram stvarnog
Sklopivi odjeljak „Izvješće: plan naspram stvarnog“ (ispod Postavki) prikazuje za svako izlaganje planirano vrijeme, stvarno vrijeme, razliku (crveno = iznad plana, zeleno = ispod plana), status (završeno / u tijeku / nije započeto) i zbrojeve: zbroj za izlaganja kojima je mjereno vrijeme i plan za cijeli program. Ažurira se u stvarnom vremenu. „Izvezi CSV“ preuzima `raport-clopotel.csv` (razdjelnik `;`, UTF-8 s BOM-om za Excel/LibreOffice; ćelije koje bi se mogle protumačiti kao formule neutraliziraju se); „Ispiši izvješće“ ispisuje samo tablicu. Vremena potječu iz rezultata koje Clopoțel već čuva (izlaganje ulazi u izvješće kada je završeno ili napušteno, a tekuće s dotadašnjim vremenom). **Ograničenje:** ne postoji povijest prethodnih događaja; „Resetiraj“ ili „Odaberi“ na izlaganju briše njegovo stvarno vrijeme iz izvješća (postojeće ponašanje).

### Glasovne najave (po želji)
Potvrdni okvir „Glasovne najave“ u Postavkama: pri upozorenju i na kraju, uz zvončić, aplikacija naglas izgovara „Au rămas 2 minute.“ / „A rămas un minut.“ / „Au rămas N secunde.“ / „Timpul a expirat.“ (tj. „Preostale su 2 minute.“ / „Preostala je jedna minuta.“ / „Preostalo je N sekundi.“ / „Vrijeme je isteklo.“; na engleskom kada je jezik En). Koristi sintezu govora preglednika (`speechSynthesis`), poštuje glasnoću i prekidač „Zvuk“ (kada je zvuk isključen, ništa se ne izgovara), zadano je isključena i automatski se onemogućuje ako preglednik nema glas. Prozor projektora ne govori (kako bi se izbjeglo udvostručenje). **Ograničenje:** kvaliteta i jezik glasa ovise o sustavu; neki sustavi nemaju rumunjski glas i čitaju sa stranim naglaskom; neke glasove putem interneta pruža proizvođač preglednika, izvan kontrole aplikacije.

Sučelje ima 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU), koji se biraju u izborniku jezika; komplet (kit) također ima sučelje na 8 jezika.

### Transparentnost i sigurnosna kopija (fff-kit)

Klik (ili Enter) na prikazanu verziju (`v 1.1.1 · 2026-10-18`) otvara prozor „Transparentnost“: deklarirane mrežne hostove (0 vanjskih zahtjeva), ključeve lokalne pohrane s veličinama, korištene API-je, veličinu i SHA-256 datoteke (s provjerom za preuzetu datoteku) i **sigurnosnu kopiju** podataka aplikacije u datoteci `.fff.json` (po želji šifriranu lozinkom, AES-GCM 256 / PBKDF2; lozinka se ne može povratiti), uvoz uz potvrdu i brisanje podataka aplikacije. Komplet (`fff-kit`, moduli: core, label, bundle) zalijepljen je u `index.html`, ne šalje mrežne zahtjeve i ne mijenja postojeće podatke; bez njega aplikacija radi jednako. Tekstovi kompleta su na 8 jezika (ro, en, fr, it, es, pt, hu, de); **prijevodi fr/it/es/pt/hu/de automatski su i nisu provjereni od izvornih govornika**. Vlastito sučelje aplikacije ostaje na rumunjskom.

## Zaslon govornika, daljinsko upravljanje i boje: što postoji

- **Zasebni zaslon govornika:** na dva načina. (1) *Prozor projektora* (isti preglednik, isto računalo): povucite drugi prozor na drugi monitor ili projektor. (2) *Multi-screen sync* (drugi uređaj, npr. telefon ili tablet u istoj lokalnoj mreži): pridružite se kao **Pozornica** (zaslon govornika) ili **Dvorana**; bez poslužitelja.
- **Daljinsko upravljanje:** uređaj koji se pridruži kao **Moderator** (obično telefon) može pokrenuti/pauzirati, prijeći na sljedeće izlaganje, dodati minutu i poslati kratke poruke (npr. „preostale su 2 minute“) koje se pojavljuju na scenskom zaslonu. Domaćin (uređaj koji drži program) zadržava kontrolu nad programom.
- **Boje po fazama:** prsten i znamenke mjerača vremena mijenjaju se s fazom: tirkizna dok ima vremena, zlatna od trenutka upozorenja (zadano 2 minute prije kraja), crvena pri prekoračenju, ponovno zlatna kada je program završen. Boja nikada nije jedini signal: svaka faza prikazuje i tekstualnu oznaku, a neobvezni **intenzivan vizualni signal** (Postavke) treperi zaslonom s tekstom i vibrira telefone; uz „smanjeno kretanje“ treperenje se zamjenjuje statičnom promjenom.
- **Status testiranja:** sinkronizacija je pokrivena automatiziranim testovima s dvije ili više instanci preglednika na istom računalu (`tests/sync.test.mjs`). **Nije** testirana na stvarnim telefonima, na Wi-Fi mreži mjesta održavanja ni sa stvarnim projektorom. Simetrični NAT-ovi (mobilne ili korporativne mreže) ne mogu se proći bez STUN/TURN poslužitelja, koji ova aplikacija ne koristi.

## Tipkovnički prečaci

| Tipka | Radnja |
|---|---|
| Razmaknica | Start / pauza |
| N ili → | Sljedeći govornik |
| P ili ← | Prethodni |
| R | Resetiraj |
| + / − | Dodaj / oduzmi jednu minutu |
| B | Zazvoni zvončićem |
| M | Zvuk uklj. / isklj. |
| F | Scenski zaslon |

## Napomene

- Izbornik jezika pokraj naslova mijenja jezik sučelja među 8 jezika (izbor se pamti u pregledniku; prozor projektora ga prati).
- Gumb **Svijetla/tamna tema** mijenja temu (zadano tamna, prikladna za pozornicu); izbor se pamti u pregledniku. Ispis (Ctrl+P) daje samo program, crno-bijelo.
- Preglednik blokira zvuk do prvog klika: pritisnite Start ili bilo koji gumb prije događaja.
- Podaci (program, postavke, stanje mjerača vremena) pohranjuju se u pregledniku (`localStorage`); nakon ponovnog učitavanja mjerač vremena nastavlja.
- Zaslon ostaje uključen dok mjerač vremena radi (Wake Lock, gdje ga preglednik podržava).

## Objava putem GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. Datoteka `.nojekyll` već je uključena.

## Povijest / Popis promjena

### 1.2.5 — 2026-10-23
- Izvorni alert/confirm/prompt zamijenjeni pristupačnim, prevedenim dijalozima FFF.dialog (fff-kit 1.2.0).

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta; ispravljeni ciljevi dodira/tekst

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600.000 iteracija, zaštita od clickjackinga

### 1.2.1 — 2026-10-22
- Pogreške pri uvozu datoteke (prazna datoteka, nevažeći JSON) i poruka o blokiranom skočnom prozoru više nisu blokirajući dijalozi `alert()`: pojavljuju se kao nemodalna obavijest na trenutnom jeziku (koju najavljuju i čitači zaslona).
- Mobilno: klizač glasnoće i dva potvrdna okvira opcija imaju veće ciljeve dodira; oznaka verzije u podnožju sada prikazuje trenutnu verziju.

### 1.1.1 — 18. listopada 2026.
- Uvoz programa iz datoteke (`.json`, `.csv`, `.txt`) sada traži potvrdu prije zamjene postojećeg programa (kao „Zalijepi popis“); ako odustanete, ne mijenjaju se ni program ni postavke. Nakon zamjene ne postoji „poništi“: izvezite program prije uvoza.

### 1.1.0 — 14. listopada 2026.
- Izvješće plan/stvarno (+ CSV, ispis); neobvezne glasovne najave; fff-kit (Transparentnost + sigurnosna kopija); sklopivi odjeljci Postavke i Izvješće sada su u orijentiru (`aside`) radi pristupačnosti (axe `region` ranije je bio prekršen).

### 1.0.0 — 12. listopada 2026.
- Verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (podnožje).

### 11.10.2026 (treće ažuriranje) — 11. listopada 2026.
- Sučelje na dva jezika: rumunjskom i engleskom (gumb pokraj naslova), uključujući ARIA oznake, poruke, prečace i tekst pomoći; provjereno pomoću axe na oba jezika.
- Redak „Ispred/Iza plana“ sada prikazuje na koliko se završenih izlaganja izračun temelji (izbjegava zabunu nakon brzog prolaska kroz govornike).
- CSP: `connect-src 'none'` (aplikacija ne šalje mrežne zahtjeve).

### 11.10.2026 (drugo ažuriranje) — 11. listopada 2026.
- Uvoz programa iz zalijepljenog teksta ili iz datoteke `.csv`/`.txt` (reci `Vorbitor | Titlu | minute`), uz poruku o uvezenim ili prilagođenim recima.
- Svijetla tema (kontrast provjeren pomoću axe) i stil ispisa za program; prozor projektora prati odabranu temu.

### 11.10.2026 — 11. listopada 2026.
- Prozor projektora: ako preglednik blokira skočni prozor, sada se pojavljuje jasna poruka s koracima koje treba slijediti (umjesto bez reakcije).
- Dodana stroga Content-Security-Policy (skripta po hashu, bez mreže); axe provjera bez prekršaja.

## Licencija

MIT — vidi [LICENSE](LICENSE).

Autor: Alexandru-Ionuț Chiuță (Alexio) · <alexio@trom.tf>

### 2.0.1 — 2026-10-27
- Samo dokumentacija: odjeljak „Zaslon govornika, daljinsko upravljanje i boje: što postoji“ (te su mogućnosti već bile u 2.0.0, ali su bile raspršene po napomenama), s izričitim statusom testiranja; reci „Status / Izvan mreže“.

**Boje faza (2.1.0).** U Postavkama možete odabrati boju normalne faze, faze upozorenja i faze prekoračenja. Boja s kontrastom ispod 3:1 u odnosu na pozadinu odbija se uz poruku; svaka faza zadržava i svoju tekstualnu oznaku. „Zadane boje“ vraćaju izvorni izgled. Podnožje sada upućuje i na sinkronizaciju na više zaslona za druge uređaje. Oznake su napisane na RO i EN; prijevodi na fr/it/es/pt/de/hu (oznake, poruke, podnožje i ova napomena u README-u) strojni su prijevodi koje izvorni govornici nisu potvrdili.
