# CLOPOȚEL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.12 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Offline:** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një kohëmatës skenik me zile për konferenca: kufizon kohën e secilit folës sipas rendit të ditës.
Një skedar i vetëm HTML, pa varësi të jashtme, që funksionon plotësisht offline („pa kufij“, trade-free).

![CLOPOȚEL](screenshot.en.png)

## Përdorimi

1. Hapni `index.html` në një shfletues (ose faqen e publikuar me GitHub Pages: **https://chiuta.github.io/Clopotel/**).
2. Plotësoni rendin e ditës: folësi, titulli, minutat e caktuara. Mund ta zhvendosni, fshini, eksportoni dhe importoni rendin e ditës (JSON), ose ta ngjitni si listë teksti (**Ngjit listën**: `Vorbitor | Titlu | minute`, një paraqitje për rresht; ndarësit `|`, `;` ose tab; pa minuta përdoren 10). Skedarët `.csv`/`.txt` me të njëjtin format mund të importohen në të njëjtën mënyrë.
3. Shtypni **Start**. Zilja bie te paralajmërimi (si parazgjedhje 2 minuta më parë), në fund dhe periodikisht gjatë tejkalimit të kohës.
4. **Ekrani i skenës** vendos kohëmatësin në ekran të plotë; **Dritarja e projektorit** hap një dritare të dytë, të sinkronizuar
   (i njëjti shfletues, i njëjti kompjuter), që e zhvendosni te ekrani i sallës.

## Të rejat (v2.0.0, 26 tetor 2026)

- **Kohëmatës i sinkronizuar në disa ekrane** („Multi-screen sync“, moduli `p2p` i fff-kit): pajisja që mban rendin e ditës është pritësi; skena (ekrani i folësit), salla dhe moderatori (telefoni) bashkohen me një rol duke kopjuar një kod ose duke skanuar një QR, nga pajisja te pajisja (WebRTC, pa server, i njëjti rrjet lokal). Të gjithë shohin të njëjtën kohë; moderatori mund të nisë/pauzojë, të kalojë te tjetri dhe të dërgojë te ekrani i skenës mesazhe si „Edhe 2 minuta“. **Kufizim:** NAT-et simetrike (rrjetet celulare/të korporatave) nuk kalohen pa një server STUN/TURN; adresa IP lokale është e dukshme për pajisjen tjetër.
- **Rendi i ditës rillogaritet** kur një fjalim e tejkalon kohën: rreshtat e mëpasshëm shfaqin orën e vlerësuar të fillimit, dhe „Rikupero N min“ shkurton në mënyrë proporcionale fjalimet e mbetura (minimumi 1 min) pas konfirmimit.
- **Sinjal vizual i fortë** (Cilësimet): për njerëzit e shurdhër dhe me dëgjim të dobët, ekrani ndryshon ngjyrë dhe shfaq tekstin te paralajmërimi dhe te fundi, plus dridhje të telefonit; pulsime të ngadalta, statike me „zvogëlo lëvizjen“.

## Të rejat (v1.1.0, 14 tetor 2026)

Veçori të zgjedhura pas leximit të aplikacionit, për atë që i mungonte një organizatori pas ngjarjes dhe në sallë:

### Raporti: plani kundrejt realitetit
Seksioni i palosshëm „Raporti: plani kundrejt realitetit“ (nën Cilësimet) tregon, për çdo paraqitje, kohën e planifikuar, kohën reale, diferencën (e kuqe = mbi plan, e gjelbër = nën plan), gjendjen (e përfunduar / në vazhdim / e pafilluar) dhe totalet: shumën për paraqitjet e matura dhe planin për gjithë rendin e ditës. Përditësohet në kohë reale. „Eksporto CSV“ shkarkon `raport-clopotel.csv` (ndarës `;`, UTF-8 me BOM për Excel/LibreOffice; qelizat që mund të interpretohen si formula neutralizohen); „Printo raportin“ printon vetëm tabelën. Kohët vijnë nga rezultatet që Clopoțel i ruan tashmë (një paraqitje hyn në raport kur përfundon ose lihet, ajo aktuale me kohën deri tani). **Kufizim:** nuk ka histori të ngjarjeve të mëparshme; një „Rivendos“ ose „Zgjidh“ te një paraqitje fshin kohën e saj reale nga raporti (sjellje ekzistuese).

### Njoftime me zë (opsionale)
Kutiza „Njoftime me zë“ te Cilësimet: te paralajmërimi dhe te fundi, përveç zilës, aplikacioni thotë me zë të lartë „Au rămas 2 minute.“ / „A rămas un minut.“ / „Au rămas N secunde.“ / „Timpul a expirat.“ (domethënë „Edhe 2 minuta.“ / „Edhe një minutë.“ / „Edhe N sekonda.“ / „Koha mbaroi.“; në anglisht kur gjuha është En). Përdor sintezën e të folurit të shfletuesit (`speechSynthesis`), respekton volumin dhe çelësin „Zëri“ (me zërin të fikur nuk flitet asgjë), është i çaktivizuar si parazgjedhje dhe çaktivizohet automatikisht nëse shfletuesi nuk ka zë. Dritarja e projektorit nuk flet (për të shmangur dyfishimin). **Kufizim:** cilësia dhe gjuha e zërit varen nga sistemi; disa sisteme nuk kanë zë rumanisht dhe lexojnë me theks të huaj; disa zëra ofrohen online nga prodhuesi i shfletuesit, jashtë kontrollit të aplikacionit.

Ndërfaqja ka 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU), të zgjedhura nga përzgjedhësi i gjuhës; paketa e veglave e ka ndërfaqen gjithashtu në 8 gjuhë.

### Transparenca dhe kopja rezervë (fff-kit)

Një klikim (ose Enter) te versioni i shfaqur (`v 1.1.1 · 2026-10-18`) hap dritaren „Transparenca“: hostet e rrjetit të deklaruara (0 kërkesa të jashtme), çelësat e ruajtjes lokale me madhësitë, API-t e përdorura, madhësia dhe SHA-256 e skedarit (me një kontrollues për një skedar të shkarkuar) dhe **kopja rezervë** e të dhënave të aplikacionit në një skedar `.fff.json` (opsionalisht e enkriptuar me fjalëkalim, AES-GCM 256 / PBKDF2; fjalëkalimi nuk mund të rikuperohet), importi me konfirmim dhe fshirja e të dhënave të aplikacionit. Paketa (`fff-kit`, modulet: core, label, bundle) është ngjitur në `index.html`, nuk bën kërkesa rrjeti dhe nuk ndryshon të dhënat ekzistuese; pa të aplikacioni funksionon njësoj. Tekstet e paketës janë në 8 gjuhë (ro, en, fr, it, es, pt, hu, de); **përkthimet fr/it/es/pt/hu/de janë automatike dhe nuk janë verifikuar nga folës amtarë**. Ndërfaqja e vetë aplikacionit mbetet në rumanisht.

## Ekrani i folësit, telekomanda dhe ngjyrat: çfarë ekziston

- **Ekran i veçantë i folësit:** dy mënyra. (1) *Dritarja e projektorit* (i njëjti shfletues, i njëjti kompjuter): tërhiqeni dritaren e dytë te monitori i dytë ose projektori. (2) *Multi-screen sync* (pajisje tjetër, p.sh. telefon ose tablet në të njëjtin rrjet lokal): bashkohuni si **Skenë** (ekrani i folësit) ose **Sallë**; pa server.
- **Telekomanda:** një pajisje që bashkohet si **Moderator** (zakonisht një telefon) mund të nisë/pauzojë, të kalojë te fjalimi tjetër, të shtojë një minutë dhe të dërgojë mesazhe të shkurtra (p.sh. „Edhe 2 minuta“) që shfaqen në ekranin e skenës. Pritësi (pajisja që mban rendin e ditës) mbetet në kontroll të rendit të ditës.
- **Ngjyrat sipas fazës:** unaza e kohëmatësit dhe shifrat ndryshojnë me fazën: gjelbër-kaltër kur ka kohë, ar nga çasti i paralajmërimit (si parazgjedhje 2 minuta para fundit), e kuqe gjatë tejkalimit, përsëri ar kur rendi i ditës ka mbaruar. Ngjyra nuk është kurrë sinjali i vetëm: çdo fazë shfaq edhe një etiketë teksti, dhe **sinjali vizual i fortë** opsional (Cilësimet) e pulson ekranin me tekst dhe i bën telefonat të dridhen; me „zvogëlo lëvizjen“ pulsimi zëvendësohet me një ndryshim statik.
- **Gjendja e testimit:** sinkronizimi mbulohet nga teste automatike me dy ose më shumë instanca shfletuesi në të njëjtën makinë (`tests/sync.test.mjs`). **Nuk** është testuar në telefona realë, në Wi-Fi të një vendi ngjarjeje ose në një projektor real. NAT-et simetrike (rrjetet celulare ose të korporatave) nuk kalohen pa një server STUN/TURN, të cilin ky aplikacion nuk e përdor.

## Shkurtoret

| Tasti | Veprimi |
|---|---|
| Hapësira | Start / pauzë |
| N ose → | Folësi tjetër |
| P ose ← | I mëparshmi |
| R | Rivendos |
| + / − | Shto / hiq një minutë |
| B | Bie zilja |
| M | Zëri ndezur / fikur |
| F | Ekrani i skenës |

## Shënime

- Përzgjedhësi i gjuhës pranë titullit e ndërron ndërfaqen midis 8 gjuhëve (zgjedhja ruhet në shfletues; dritarja e projektorit e ndjek).
- Butoni **Tema e çelët/e errët** e ndryshon temën (e errët si parazgjedhje, e përshtatshme për skenën); zgjedhja ruhet në shfletues. Printimi (Ctrl+P) jep vetëm rendin e ditës, bardhë e zi.
- Shfletuesi e bllokon zërin deri te klikimi i parë: shtypni Start ose cilindo buton para ngjarjes.
- Të dhënat (rendi i ditës, cilësimet, gjendja e kohëmatësit) ruhen në shfletues (`localStorage`); pas rindezjes së faqes, kohëmatësi vazhdon.
- Ekrani mbetet i ndezur sa kohë punon kohëmatësi (Wake Lock, ku e mbështet shfletuesi).

## Publikimi me GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. Skedari `.nojekyll` është tashmë i përfshirë.

## Historiku / Regjistri i ndryshimeve

### 1.2.5 — 2026-10-23
- Alert/confirm/prompt origjinalë u zëvendësuan me dialogë FFF.dialog të aksesueshëm dhe të përkthyer (fff-kit 1.2.0).

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: zonat e prekjes dhe madhësia minimale e tekstit; zonat e prekjes/teksti u rregulluan

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.1 — 2026-10-22
- Gabimet e importit të skedarit (skedar bosh, JSON i pavlefshëm) dhe mesazhi për dritaren kërcyese të bllokuar nuk janë më dialogë bllokues `alert()`: shfaqen si njoftim jomodal në gjuhën aktuale (të njoftuar edhe te lexuesit e ekranit).
- Celulari: rrëshqitësi i volumit dhe dy kutizat e opsioneve kanë zona prekjeje më të mëdha; etiketa e versionit në fund tani shfaq versionin aktual.

### 1.1.1 — 18 tetor 2026
- Importimi i një rendi dite nga një skedar (`.json`, `.csv`, `.txt`) tani kërkon konfirmim para se të zëvendësojë rendin ekzistues (si „Ngjit listën“); nëse tërhiqeni, nuk ndryshon as rendi i ditës, as cilësimet. Pas zëvendësimit nuk ka „zhbëj“: eksportoni rendin e ditës para se ta importoni.

### 1.1.0 — 14 tetor 2026
- Raporti plan/real (+ CSV, printim); njoftime me zë opsionale; fff-kit (Transparenca + kopja rezervë); seksionet e palosshme Cilësimet dhe Raporti tani janë në një pikë orientimi (landmark, `aside`) për aksesueshmëri (axe `region` ishte shkelur më parë).

### 1.0.0 — 12 tetor 2026
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (në fund).

### 11.10.2026 (përditësimi i tretë) — 11 tetor 2026
- Ndërfaqe në dy gjuhë: rumanisht dhe anglisht (butoni pranë titullit), përfshirë etiketat ARIA, mesazhet, shkurtoret dhe tekstin e ndihmës; verifikuar me axe në të dyja gjuhët.
- Rreshti „Përpara/Prapa planit“ tani tregon mbi sa paraqitje të përfunduara bazohet llogaritja (shmang konfuzionin pas një kalimi të shpejtë nëpër folësit).
- CSP: `connect-src 'none'` (aplikacioni nuk bën kërkesa rrjeti).

### 11.10.2026 (përditësimi i dytë) — 11 tetor 2026
- Importimi i rendit të ditës nga teksti i ngjitur ose nga një skedar `.csv`/`.txt` (rreshtat `Vorbitor | Titlu | minute`), me një mesazh për rreshtat e importuar ose të rregulluar.
- Temë e çelët (kontrasti u verifikua me axe) dhe stil printimi për rendin e ditës; dritarja e projektorit ndjek temën e zgjedhur.

### 11.10.2026 — 11 tetor 2026
- Dritarja e projektorit: nëse shfletuesi e bllokon dritaren kërcyese, tani shfaqet një mesazh i qartë me hapat që duhen ndjekur (në vend të mungesës së reagimit).
- U shtua një Content-Security-Policy e rreptë (skript sipas hash-it, pa rrjet); kontrolli axe pa shkelje.

## Licenca

MIT — shihni [LICENSE](LICENSE).

Autori: Alexandru-Ionuț Chiuță (Alexio) · <alexio@trom.tf>

### 2.0.1 — 2026-10-27
- Vetëm dokumentim: seksioni „Ekrani i folësit, telekomanda dhe ngjyrat: çfarë ekziston“ (këto mundësi ishin tashmë në 2.0.0 por ishin të shpërndara nëpër shënime), me një gjendje të qartë testimi; rreshtat „Statusi / Offline“.

**Ngjyrat e fazave (2.1.0).** Te Cilësimet mund të zgjidhni ngjyrën e fazës normale, të paralajmërimit dhe të tejkalimit. Një ngjyrë me kontrast nën 3:1 ndaj sfondit refuzohet me një mesazh; çdo fazë ruan gjithashtu etiketën e saj të tekstit. „Ngjyrat e parazgjedhura“ rikthen pamjen origjinale. Në fund tani tregohet edhe multi-screen sync për pajisje të tjera. Etiketat janë shkruar në RO dhe EN; përkthimet në fr/it/es/pt/de/hu (etiketat, mesazhet, fundi i faqes dhe ky shënim i README) janë përkthime makinerike, të pavalidatuara nga folës amtarë.
