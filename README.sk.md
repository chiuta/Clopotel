# CLOPOȚEL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.12 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Javiskový časovač so zvončekom pre konferencie: obmedzuje čas každého rečníka v programe.
Jediný súbor HTML, bez externých závislostí, fungujúci úplne offline („bez hraníc“, trade-free).

![CLOPOȚEL](screenshot.en.png)

## Použitie

1. Otvorte `index.html` v prehliadači (alebo stránku zverejnenú cez GitHub Pages: **https://chiuta.github.io/Clopotel/**).
2. Vyplňte program: rečník, názov, pridelené minúty. Program môžete presúvať, mazať, exportovať a importovať (JSON) alebo vložiť ako textový zoznam (**Vložiť zoznam**: `Vorbitor | Titlu | minute`, jedno vystúpenie na riadok; oddeľovače `|`, `;` alebo tabulátor; bez minút sa použije 10). Súbory `.csv`/`.txt` v rovnakom formáte možno importovať rovnakým spôsobom.
3. Stlačte **Štart**. Zvonček zazvoní pri upozornení (predvolene 2 minúty vopred), na konci a pravidelne pri prekročení času.
4. **Javiskový displej** zobrazí časovač na celej obrazovke; **Okno projektora** otvorí druhé, synchronizované okno
   (rovnaký prehliadač, rovnaký počítač), ktoré presuniete na obrazovku v sále.

## Novinky (v2.0.0, 26. októbra 2026)

- **Synchronizovaný časovač na viacerých obrazovkách** („Multi-screen sync“, modul `p2p` z fff-kit): zariadenie s programom je hostiteľ; javisko (obrazovka rečníka), sála a moderátor (telefón) sa pripájajú so svojou rolou skopírovaním kódu alebo naskenovaním QR kódu, zo zariadenia na zariadenie (WebRTC, bez servera, v tej istej lokálnej sieti). Všetci vidia rovnaký čas; moderátor môže spustiť/pozastaviť, prejsť na ďalšie a poslať na javiskovú obrazovku správy ako „ostávajú 2 minúty“. **Obmedzenie:** symetrickými NAT (mobilné/firemné siete) nemožno prejsť bez servera STUN/TURN; lokálna IP adresa je viditeľná pre druhé zariadenie.
- **Program sa prepočítava**, keď vystúpenie presiahne čas: nasledujúce riadky zobrazujú odhadovaný čas začiatku a „Dobehnúť N min“ po potvrdení pomerne skráti zostávajúce vystúpenia (minimálne 1 min).
- **Intenzívny vizuálny signál** (Nastavenia): pre nepočujúcich a nedoslychavých ľudí obrazovka mení farbu a pri upozornení a na konci zobrazí text, k tomu vibruje telefón; pomalé pulzovanie, statické zobrazenie pri „obmedzení pohybu“.

## Novinky (v1.1.0, 14. októbra 2026)

Funkcie vybrané po preštudovaní aplikácie podľa toho, čo organizátorovi chýbalo po podujatí a v sále:

### Správa: plán oproti skutočnosti
Zbaliteľná sekcia „Správa: plán oproti skutočnosti“ (pod Nastaveniami) zobrazuje pre každé vystúpenie plánovaný čas, skutočný čas, rozdiel (červená = nad plán, zelená = pod plán), stav (dokončené / prebieha / nezačaté) a súčty: súčet za merané vystúpenia a plán za celý program. Aktualizuje sa v reálnom čase. „Exportovať CSV“ stiahne `raport-clopotel.csv` (oddeľovač `;`, UTF-8 s BOM pre Excel/LibreOffice; bunky, ktoré by sa dali vyložiť ako vzorce, sa neutralizujú); „Vytlačiť správu“ vytlačí iba tabuľku. Časy pochádzajú z výsledkov, ktoré Clopoțel už uchováva (vystúpenie sa dostane do správy, keď je dokončené alebo opustené, aktuálne s doterajším časom). **Obmedzenie:** história predchádzajúcich podujatí neexistuje; „Reset“ alebo „Vybrať“ pri vystúpení vymaže jeho skutočný čas zo správy (existujúce správanie).

### Hlasové oznamy (voliteľné)
Políčko „Hlasové oznamy“ v Nastaveniach: pri upozornení a na konci aplikácia popri zvončeku nahlas povie „Au rămas 2 minute.“ / „A rămas un minut.“ / „Au rămas N secunde.“ / „Timpul a expirat.“ (t. j. „Ostávajú 2 minúty.“ / „Ostáva jedna minúta.“ / „Ostáva N sekúnd.“ / „Čas vypršal.“; po anglicky, keď je jazyk En). Používa syntézu reči prehliadača (`speechSynthesis`), rešpektuje hlasitosť a prepínač „Zvuk“ (pri vypnutom zvuku sa nehovorí nič), je predvolene vypnuté a automaticky sa deaktivuje, ak prehliadač nemá hlas. Okno projektora nehovorí (aby sa predišlo zdvojeniu). **Obmedzenie:** kvalita a jazyk hlasu závisia od systému; niektoré systémy nemajú rumunský hlas a čítajú s cudzím prízvukom; niektoré hlasy poskytuje online výrobca prehliadača mimo kontroly aplikácie.

Rozhranie má 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU), vyberaných cez prepínač jazyka; sada (kit) má rozhranie tiež v 8 jazykoch.

### Transparentnosť a záloha (fff-kit)

Kliknutie (alebo Enter) na zobrazenú verziu (`v 1.1.1 · 2026-10-18`) otvorí okno „Transparentnosť“: deklarované sieťové hostiteľské servery (0 externých požiadaviek), kľúče lokálneho úložiska s veľkosťami, použité API, veľkosť a SHA-256 súboru (s kontrolou stiahnutého súboru) a **zálohu** údajov aplikácie v súbore `.fff.json` (voliteľne šifrovanú heslom, AES-GCM 256 / PBKDF2; heslo nemožno obnoviť), import s potvrdením a vymazanie údajov aplikácie. Sada (`fff-kit`, moduly: core, label, bundle) je vložená do `index.html`, nevykonáva sieťové požiadavky a nemení existujúce údaje; bez nej aplikácia funguje rovnako. Texty sady sú v 8 jazykoch (ro, en, fr, it, es, pt, hu, de); **preklady fr/it/es/pt/hu/de sú automatické a nie sú overené rodenými hovorcami**. Vlastné rozhranie aplikácie zostáva v rumunčine.

## Obrazovka rečníka, diaľkové ovládanie a farby: čo existuje

- **Samostatná obrazovka rečníka:** dvoma spôsobmi. (1) *Okno projektora* (rovnaký prehliadač, rovnaký počítač): presuňte druhé okno na druhý monitor alebo projektor. (2) *Multi-screen sync* (iné zariadenie, napr. telefón alebo tablet v rovnakej lokálnej sieti): pripojte sa ako **Javisko** (obrazovka rečníka) alebo **Sála**; bez servera.
- **Diaľkové ovládanie:** zariadenie pripojené ako **Moderátor** (zvyčajne telefón) môže spustiť/pozastaviť, prejsť na ďalšie vystúpenie, pridať minútu a poslať krátke správy (napr. „ostávajú 2 minúty“), ktoré sa zobrazia na javiskovej obrazovke. Hostiteľ (zariadenie s programom) si ponecháva kontrolu nad programom.
- **Farby podľa fáz:** kruh a číslice časovača sa menia podľa fázy: tyrkysová, kým je čas, zlatá od okamihu upozornenia (predvolene 2 minúty pred koncom), červená pri prekročení času, opäť zlatá, keď je program hotový. Farba nikdy nie je jediným signálom: každá fáza zobrazuje aj textový štítok a voliteľný **intenzívny vizuálny signál** (Nastavenia) rozblikáva obrazovku s textom a rozvibruje telefóny; pri „obmedzení pohybu“ sa blikanie nahradí statickou zmenou.
- **Stav testovania:** synchronizácia je pokrytá automatizovanými testami s dvoma alebo viacerými inštanciami prehliadača na tom istom stroji (`tests/sync.test.mjs`). **Nebola** testovaná na skutočných telefónoch, na Wi-Fi miesta konania ani na skutočnom projektore. Symetrickými NAT (mobilné alebo firemné siete) nemožno prejsť bez servera STUN/TURN, ktorý táto aplikácia nepoužíva.

## Skratky

| Kláves | Akcia |
|---|---|
| Medzerník | Štart / pauza |
| N alebo → | Ďalší rečník |
| P alebo ← | Predchádzajúci |
| R | Reset |
| + / − | Pridať / uberať jednu minútu |
| B | Zazvoniť zvončekom |
| M | Zvuk zap. / vyp. |
| F | Javiskový displej |

## Poznámky

- Prepínač jazyka vedľa nadpisu mení jazyk rozhrania medzi 8 jazykmi (voľba sa uchováva v prehliadači; okno projektora ju nasleduje).
- Tlačidlo **Svetlá/tmavá téma** mení tému (predvolene tmavá, vhodná na javisko); voľba sa uchováva v prehliadači. Tlač (Ctrl+P) vytvorí iba program, čiernobielo.
- Prehliadač blokuje zvuk do prvého kliknutia: pred podujatím stlačte Štart alebo ľubovoľné tlačidlo.
- Údaje (program, nastavenia, stav časovača) sa uchovávajú v prehliadači (`localStorage`); po opätovnom načítaní časovač pokračuje.
- Obrazovka zostáva zapnutá, kým časovač beží (Wake Lock, ak to prehliadač podporuje).

## Zverejnenie cez GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. Súbor `.nojekyll` je už zahrnutý.

## História / Zoznam zmien

### 1.2.5 — 2026-10-23
- Natívne alert/confirm/prompt nahradené prístupnými, preloženými dialógmi FFF.dialog (fff-kit 1.2.0).

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; opravené dotykové plochy/text

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu

### 1.2.1 — 2026-10-22
- Chyby pri importe súboru (prázdny súbor, neplatný JSON) a správa o zablokovanom vyskakovacom okne už nie sú blokujúce dialógy `alert()`: zobrazia sa ako nemodálne oznámenie v aktuálnom jazyku (oznamované aj čítačkám obrazovky).
- Mobil: posuvník hlasitosti a dve políčka volieb majú väčšie dotykové plochy; štítok verzie v pätičke teraz zobrazuje aktuálnu verziu.

### 1.1.1 — 18. októbra 2026
- Import programu zo súboru (`.json`, `.csv`, `.txt`) teraz pred nahradením existujúceho programu žiada o potvrdenie (ako „Vložiť zoznam“); ak ustúpite, nezmení sa ani program, ani nastavenia. Po nahradení neexistuje „späť“: pred importom program exportujte.

### 1.1.0 — 14. októbra 2026
- Správa plán/skutočnosť (+ CSV, tlač); voliteľné hlasové oznamy; fff-kit (Transparentnosť + záloha); zbaliteľné sekcie Nastavenia a Správa sú teraz v orientačnom bode (`aside`) kvôli prístupnosti (axe `region` bol predtým porušený).

### 1.0.0 — 12. októbra 2026
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (pätička).

### 11.10.2026 (tretia aktualizácia) — 11. októbra 2026
- Rozhranie v dvoch jazykoch: rumunčine a angličtine (tlačidlo vedľa nadpisu), vrátane štítkov ARIA, správ, skratiek a textu pomocníka; overené pomocou axe v oboch jazykoch.
- Riadok „Pred plánom/Za plánom“ teraz zobrazuje, na koľkých dokončených vystúpeniach je výpočet založený (predchádza zámene po rýchlom prejdení rečníkov).
- CSP: `connect-src 'none'` (aplikácia nevykonáva sieťové požiadavky).

### 11.10.2026 (druhá aktualizácia) — 11. októbra 2026
- Import programu z vloženého textu alebo zo súboru `.csv`/`.txt` (riadky `Vorbitor | Titlu | minute`) so správou o importovaných alebo upravených riadkoch.
- Svetlá téma (kontrast overený pomocou axe) a tlačový štýl pre program; okno projektora nasleduje zvolenú tému.

### 11.10.2026 — 11. októbra 2026
- Okno projektora: ak prehliadač zablokuje vyskakovacie okno, zobrazí sa jasná správa s krokmi, ktoré treba vykonať (namiesto žiadnej reakcie).
- Pridaná prísna Content-Security-Policy (skript podľa hashu, bez siete); kontrola axe bez porušení.

## Licencia

MIT — pozri [LICENSE](LICENSE).

Autor: Alexandru-Ionuț Chiuță (Alexio) · <alexio@trom.tf>

### 2.0.1 — 2026-10-27
- Iba dokumentácia: sekcia „Obrazovka rečníka, diaľkové ovládanie a farby: čo existuje“ (tieto schopnosti už boli v 2.0.0, ale boli roztrúsené v poznámkach), s explicitným stavom testovania; riadky „Stav / Offline“.

**Farby fáz (2.1.0).** V Nastaveniach si môžete zvoliť farbu normálnej fázy, fázy upozornenia a fázy prekročenia času. Farba s kontrastom pod 3:1 voči pozadiu sa odmietne so správou; každá fáza si zachová aj textový štítok. „Predvolené farby“ obnoví pôvodný vzhľad. Pätička teraz odkazuje aj na synchronizáciu na viacerých obrazovkách pre iné zariadenia. Štítky sú napísané v RO a EN; preklady do fr/it/es/pt/de/hu (štítky, správy, pätička a táto poznámka v README) sú strojové preklady, ktoré neoverili rodení hovorcovia.
