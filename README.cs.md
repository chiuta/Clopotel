# CLOPOȚEL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.12 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** stabilní · **Offline:** úplný

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Časovač pro pódium se zvonkem pro konference: omezuje čas každého řečníka podle programu.
Jediný soubor HTML bez externích závislostí, který funguje zcela offline („bez hranic“, trade-free).

![CLOPOȚEL](screenshot.en.png)

## Použití

1. Otevřete `index.html` v prohlížeči (nebo stránku publikovanou přes GitHub Pages: **https://chiuta.github.io/Clopotel/**).
2. Vyplňte program: řečník, název, přidělené minuty. Program můžete přesouvat, mazat, exportovat a importovat (JSON) nebo jej vložit jako textový seznam (**Vložit seznam**: `Vorbitor | Titlu | minute`, jedno vystoupení na řádek; oddělovače `|`, `;` nebo tabulátor; bez minut se použije 10). Stejným způsobem lze importovat soubory `.csv`/`.txt` se stejným formátem.
3. Stiskněte **Start**. Zvonek zazvoní při upozornění (ve výchozím nastavení 2 minuty předem), na konci a pravidelně při překročení času.
4. **Obrazovka pódia** zobrazí časovač na celou obrazovku; **Okno projektoru** otevře druhé, synchronizované okno
   (stejný prohlížeč, stejný počítač), které přesunete na obrazovku v sále.

## Novinky (v2.0.0, 26. října 2026)

- **Synchronizovaný časovač na více obrazovkách** („Multi-screen sync“, modul `p2p` sady fff-kit): zařízení s programem je hostitel; pódium (obrazovka řečníka), sál a moderátor (telefon) se připojují s rolí zkopírováním kódu nebo naskenováním QR kódu, přímo mezi zařízeními (WebRTC, bez serveru, ve stejné místní síti). Všichni vidí stejný čas; moderátor může spustit/pozastavit, přejít na další a poslat na obrazovku pódia zprávy jako „Zbývají 2 minuty“. **Omezení:** symetrické NAT (mobilní/firemní sítě) nelze překonat bez serveru STUN/TURN; místní IP adresa je viditelná pro druhé zařízení.
- **Program se přepočítává**, když vystoupení překročí čas: následující řádky zobrazují odhadovaný čas zahájení a „Dohnat N min“ po potvrzení poměrně zkrátí zbývající vystoupení (minimálně 1 min).
- **Intenzivní vizuální signál** (Nastavení): pro neslyšící a nedoslýchavé osoby obrazovka při upozornění a na konci změní barvu a zobrazí text, k tomu vibruje telefon; pomalé pulzování, statické při „omezit pohyb“.

## Novinky (v1.1.0, 14. října 2026)

Funkce vybrané po prostudování aplikace, podle toho, co pořadateli po akci a v sále chybělo:

### Zpráva: plán versus skutečnost
Sbalitelná sekce „Zpráva: plán versus skutečnost“ (pod Nastavením) zobrazuje pro každé vystoupení plánovaný čas, skutečný čas, rozdíl (červeně = nad plán, zeleně = pod plán), stav (dokončeno / probíhá / nezačalo) a součty: součet za změřená vystoupení a plán pro celý program. Aktualizuje se v reálném čase. „Export CSV“ stáhne `raport-clopotel.csv` (oddělovač `;`, UTF-8 s BOM pro Excel/LibreOffice; buňky, které by mohly být interpretovány jako vzorce, jsou zneškodněny); „Vytisknout zprávu“ vytiskne pouze tabulku. Časy pocházejí z výsledků, které Clopoțel již uchovává (vystoupení se do zprávy dostane, když je dokončeno nebo opuštěno, aktuální s dosavadním časem). **Omezení:** neexistuje historie předchozích akcí; „Reset“ nebo „Vybrat“ u vystoupení smaže jeho skutečný čas ze zprávy (stávající chování).

### Hlasová oznámení (volitelně)
Zaškrtávací pole „Hlasová oznámení“ v Nastavení: při upozornění a na konci aplikace kromě zvonku nahlas řekne „Au rămas 2 minute.“ / „A rămas un minut.“ / „Au rămas N secunde.“ / „Timpul a expirat.“ (tj. „Zbývají 2 minuty.“ / „Zbývá jedna minuta.“ / „Zbývá N sekund.“ / „Čas vypršel.“; v angličtině, když je jazyk En). Používá hlasovou syntézu prohlížeče (`speechSynthesis`), respektuje hlasitost a přepínač „Zvuk“ (při vypnutém zvuku se nemluví), je ve výchozím stavu vypnuto a automaticky se zakáže, pokud prohlížeč nemá žádný hlas. Okno projektoru nemluví (aby nedocházelo k zdvojení). **Omezení:** kvalita a jazyk hlasu závisejí na systému; některé systémy nemají rumunský hlas a čtou s cizím přízvukem; některé hlasy poskytuje online výrobce prohlížeče, mimo kontrolu aplikace.

Rozhraní má 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU), volí se ve výběru jazyka; sada má rozhraní rovněž v 8 jazycích.

### Transparentnost a záložní kopie (fff-kit)

Kliknutí (nebo Enter) na zobrazenou verzi (`v 1.1.1 · 2026-10-18`) otevře okno „Transparentnost“: deklarované síťové hostitele (0 externích požadavků), klíče místního úložiště s velikostmi, použitá API, velikost a SHA-256 souboru (s kontrolou pro stažený soubor) a **záložní kopii** dat aplikace do souboru `.fff.json` (volitelně šifrovanou heslem, AES-GCM 256 / PBKDF2; heslo nelze obnovit), import s potvrzením a smazání dat aplikace. Sada (`fff-kit`, moduly: core, label, bundle) je vložena do `index.html`, neprovádí žádné síťové požadavky a nemění existující data; bez ní aplikace funguje stejně. Texty sady jsou v 8 jazycích (ro, en, fr, it, es, pt, hu, de); **překlady fr/it/es/pt/hu/de jsou automatické a nebyly ověřeny rodilými mluvčími**. Vlastní rozhraní aplikace zůstává v rumunštině.

## Obrazovka řečníka, dálkové ovládání a barvy: co existuje

- **Samostatná obrazovka řečníka:** dva způsoby. (1) *Okno projektoru* (stejný prohlížeč, stejný počítač): přetáhněte druhé okno na druhý monitor nebo projektor. (2) *Multi-screen sync* (jiné zařízení, např. telefon nebo tablet ve stejné místní síti): připojte se jako **Pódium** (obrazovka řečníka) nebo **Sál**; bez účasti serveru.
- **Dálkové ovládání:** zařízení, které se připojí jako **Moderátor** (obvykle telefon), může spustit/pozastavit, přejít na další vystoupení, přidat minutu a poslat krátké zprávy (např. „Zbývají 2 minuty“), které se zobrazí na obrazovce pódia. Hostitel (zařízení s programem) zůstává pánem programu.
- **Barvy podle fáze:** kruh časovače a číslice se mění podle fáze: modrozelená, dokud je čas, zlatá od okamžiku upozornění (ve výchozím nastavení 2 minuty před koncem), červená při překročení času, znovu zlatá, když je program hotov. Barva nikdy není jediným signálem: každá fáze zobrazuje také textový popisek a volitelný **intenzivní vizuální signál** (Nastavení) rozbliká obrazovku s textem a rozvibruje telefony; při „omezit pohyb“ se blikání nahradí statickou změnou.
- **Stav testování:** synchronizace je pokryta automatickými testy s dvěma nebo více instancemi prohlížeče na stejném počítači (`tests/sync.test.mjs`). **Nebyla** testována na skutečných telefonech, na Wi-Fi v místě konání ani na skutečném projektoru. Symetrické NAT (mobilní nebo firemní sítě) nelze překonat bez serveru STUN/TURN, který tato aplikace nepoužívá.

## Zkratky

| Klávesa | Akce |
|---|---|
| Mezerník | Start / pauza |
| N nebo → | Další řečník |
| P nebo ← | Předchozí |
| R | Reset |
| + / − | Přidat / ubrat jednu minutu |
| B | Zazvonit |
| M | Zvuk zapnout / vypnout |
| F | Obrazovka pódia |

## Poznámky

- Výběr jazyka vedle nadpisu přepíná rozhraní mezi 8 jazyky (volba se uchovává v prohlížeči; okno projektoru ji následuje).
- Tlačítko **Světlý/tmavý motiv** mění motiv (ve výchozím stavu tmavý, vhodný pro pódium); volba se uchovává v prohlížeči. Tisk (Ctrl+P) vytvoří pouze program, černobíle.
- Prohlížeč blokuje zvuk do prvního kliknutí: před akcí stiskněte Start nebo kterékoli tlačítko.
- Data (program, nastavení, stav časovače) se uchovávají v prohlížeči (`localStorage`); po opětovném načtení časovač pokračuje.
- Obrazovka zůstává zapnutá, dokud časovač běží (Wake Lock, pokud to prohlížeč podporuje).

## Publikování přes GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. Soubor `.nojekyll` je již součástí.

## Historie / Seznam změn

### 1.2.5 — 2026-10-23
- Nativní alert/confirm/prompt nahrazeny přístupnými, přeloženými dialogy FFF.dialog (fff-kit 1.2.0).

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimální velikost textu; dotykové plochy/text opraveny

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.2.1 — 2026-10-22
- Chyby při importu souboru (prázdný soubor, neplatný JSON) a zpráva o zablokovaném vyskakovacím okně již nejsou blokující dialogy `alert()`: zobrazují se jako nemodální oznámení v aktuálním jazyce (oznamovaná i čtečkám obrazovky).
- Mobil: posuvník hlasitosti a dvě zaškrtávací pole voleb mají větší dotykové plochy; popisek verze v zápatí nyní zobrazuje aktuální verzi.

### 1.1.1 — 18. října 2026
- Import programu ze souboru (`.json`, `.csv`, `.txt`) nyní před nahrazením stávajícího programu žádá o potvrzení (jako „Vložit seznam“); pokud ustoupíte, nezmění se ani program, ani nastavení. Po nahrazení neexistuje „zpět“: před importem program exportujte.

### 1.1.0 — 14. října 2026
- Zpráva plán/skutečnost (+ CSV, tisk); volitelná hlasová oznámení; fff-kit (Transparentnost + záložní kopie); sbalitelné sekce Nastavení a Zpráva jsou nyní v oblasti (landmark, `aside`) kvůli přístupnosti (axe `region` bylo dříve porušeno).

### 1.0.0 — 12. října 2026
- Verze a datum poslední aktualizace se zobrazují v aplikaci (zápatí).

### 11.10.2026 (třetí aktualizace) — 11. října 2026
- Rozhraní ve dvou jazycích: rumunštině a angličtině (tlačítko vedle nadpisu), včetně popisků ARIA, zpráv, zkratek a nápovědy; ověřeno pomocí axe v obou jazycích.
- Řádek „Před plánem/Za plánem“ nyní ukazuje, na kolika dokončených vystoupeních je výpočet založen (zabraňuje nejasnostem po rychlém projití řečníků).
- CSP: `connect-src 'none'` (aplikace neprovádí žádné síťové požadavky).

### 11.10.2026 (druhá aktualizace) — 11. října 2026
- Import programu z vloženého textu nebo ze souboru `.csv`/`.txt` (řádky `Vorbitor | Titlu | minute`), se zprávou o importovaných či upravených řádcích.
- Světlý motiv (kontrast ověřen pomocí axe) a tiskový styl pro program; okno projektoru následuje zvolený motiv.

### 11.10.2026 — 11. října 2026
- Okno projektoru: pokud prohlížeč vyskakovací okno zablokuje, nyní se zobrazí jasná zpráva s kroky, které je třeba udělat (místo žádné reakce).
- Přidána přísná Content-Security-Policy (skript podle hashe, bez sítě); kontrola axe bez porušení.

## Licence

MIT — viz [LICENSE](LICENSE).

Autor: Alexandru-Ionuț Chiuță (Alexio) · <alexio@trom.tf>

### 2.0.1 — 2026-10-27
- Pouze dokumentace: sekce „Obrazovka řečníka, dálkové ovládání a barvy: co existuje“ (tyto schopnosti byly již ve verzi 2.0.0, ale byly roztroušeny v poznámkách), s explicitním stavem testování; řádky „Stav / Offline“.

**Barvy fází (2.1.0).** V Nastavení lze zvolit barvu normální fáze, fáze upozornění a fáze překročení času. Barva s kontrastem pod 3:1 vůči pozadí je zamítnuta se zprávou; každá fáze si také ponechává textový popisek. „Výchozí barvy“ obnoví původní vzhled. Zápatí nyní odkazuje i na multi-screen sync pro další zařízení. Popisky jsou napsány v RO a EN; překlady do fr/it/es/pt/de/hu (popisky, zprávy, zápatí a tato poznámka v README) jsou strojové překlady, neověřené rodilými mluvčími.
