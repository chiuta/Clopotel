# CLOPOȚEL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.12 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Konferenciyalar içün çançıqlı sahne zaman ölçegi: çestirmedeki her bir çıqışçınıñ vaqtını sınırlay.
Haricî bağlılığı olmağan bir HTML dosyası; tamamen oflayn işley („sıñırsız", trade-free).

![CLOPOȚEL](screenshot.en.png)

## Qullanuv

1. `index.html` dosyasını brauzerde açıñız (yaki GitHub Pages ile neşir etilgen saifeni: **https://chiuta.github.io/Clopotel/**).
2. Çestirmeni toldurıñız: çıqışçı, serlevha, ayrılğan daqiqa. Çestirmeni köçürip, silip, ihraç ve idhal etip (JSON) yaki metin cetveli kibi yapıştırıp olasıñız (**Cetvelni yapıştır**: `Vorbitor | Titlu | minute`, her satırda bir sunuş; ayırıcılar `|`, `;` yaki sekme; daqiqa olmasa 10 qullanılır). Aynı biçimdeki `.csv`/`.txt` dosyaları da aynı usulda idhal etilip ola.
3. **Start** tuğmesine basıñız. Çançıq uyarıda (ögbaşından bitişten 2 daqiqa evel), bitişte ve vaqıt aşqanda muntazam arada çala.
4. **Sahne ekranı** zaman ölçegini tam ekranğa çıqara; **Proyektor penceresi** ekinci, bir vaqıtlı pencere açadı
   (aynı brauzer, aynı kompyuter); onı zalnıñ ekranına köçüresiñiz.

## Yañı imkânlar (v2.0.0, 26 oktâbr 2026)

- **Çoq ekranlı bir vaqıtlı zaman ölçegi** („Multi-screen sync", fff-kit `p2p` modulü): çestirmeni tutqan cihaz asıl cihaz (host) olur; sahne (çıqışçı ekranı), zal ve moderator (telefon) bir kodnı köçürip yaki QR-nı tarap, cihazdan cihazğa (WebRTC, serverlersiz, aynı yerli ağda) rol ile qoşula. Er kes aynı vaqıtnı köre; moderator başlatıp/toqtatıp, ilerlep ve sahne ekranına „2 daqiqa qaldı" kibi mesajlar yibere bilir. **Sıñır:** simetrik NAT-lar (mobil/korporativ ağlar) STUN/TURN serversiz keçilip olmay; yerli IP adresi ğayrı cihazğa körüne.
- **Çestirme yañıdan esaplana**: bir çıqış uzağanda soñraki satırlar tahminiy başlanğıç saatını köstere, „N daq. toldır" ise tasdıqtan soñ qalğan çıqışlarnı nisbiy olaraq qısqartadı (eñ az 1 daq.).
- **Küçlü körüv işareti** (Sazlamalar): ketik ve ağır işitken insanlar içün ekran uyarıda ve bitişte reñ deñiştire ve metin köstere, telefon da titrey; yavaş pulsler, „areketni azalt" ile sabit.

## Yañı imkânlar (v1.1.0, 14 oktâbr 2026)

Ilâvenıñ oqulğanından soñ saylanğan, teşkilâtçınıñ tedbirden soñ ve zalda yetişmegen imkânlar:

### Esabat: plan ve fiil
Yıyılğan „Esabat: plan ve fiil" bölümi (Sazlamalar altında) her sunuş içün planlanğan vaqıtnı, fiilen vaqıtnı, farqnı (qırmızı = fazla, yeşil = plandan az), vaziyetni (bitti / devam ete / başlanmadı) ve jemini köstere: ölçülgen sunuşlarnıñ yıyındısı ve bütün çestirmeniñ planı. Real vaqıtta yañarta. „Export CSV" `raport-clopotel.csv` dosyasını yükley (ayırıcı `;`, Excel/LibreOffice içün BOM ile UTF-8; formula kibi añlaşıla bilgen çekimler zararsızlaştırıla); „Esabatnı bastır" yalıñız cedvelni bastıra. Vaqıtlar Clopoțel'niñ onsuz da saqlağan neticelerinden ala (sunuş bitkende yaki taşlanğanda esabatqa kire, cari sunuş ise şimdige qadar vaqıtı ile). **Sıñır:** evelki tedbirlerniñ tarihı yoq; sunuşta „Reset" yaki „Select" onıñ fiilen vaqıtını esabattan sile (mevcut davranış).

### Sesli bildirüvler (ihtiyariy)
Sazlamalardaki „Sesli bildirüvler" belgi qutusı: uyarıda ve bitişte, çançıqtan ğayrı, ilâve yuqarı ses ile „Au rămas 2 minute." / „A rămas un minut." / „Au rămas N secunde." / „Timpul a expirat." deydi (yani „2 daqiqa qaldı." / „Bir daqiqa qaldı." / „N saniye qaldı." / „Vaqıt bitti."; til En olğanda inglizce). Brauzerniñ söz sintezini (`speechSynthesis`) qullana, ses derecesine ve „Ses" deñiştirgiçine itaat ete (ses ketilgen olsa, hiç bir şey oqulmay), ögbaşından ketilgen ve brauzerde ses olmasa, özünden ketile. Proyektor penceresi lâf etmey (eki kere eşitilmesin dep). **Sıñır:** sesniñ keyfiyeti ve tili sistemağa bağlı; bazı sistemlerde romen sesi yoq ve ecnebiy aksent ile oqula; bazı sesler brauzer yapıcısı tarafından onlayn berile, ilâvenıñ nezaretinden tışarıda.

Interfeys 8 tilli (RO, EN, FR, IT, ES, PT, DE, HU), til saylavcısından saylana; kitniñ interfeysi de 8 tilli.

### Şeffaflıq ve zapas nusha (fff-kit)

Köstergen sürümge (`v 1.1.1 · 2026-10-18`) çertüv (yaki Enter) „Şeffaflıq" penceresini aça: bildirilgen ağ hostları (0 haricî talap), ölçüleri ile yerli saqlav açarları, qullanılğan API-ler, dosyanıñ ölçüsi ve SHA-256 (yüklengen dosya içün teşkerüvci ile) ve ilâve malümatınıñ `.fff.json` dosyasındaki **zapas nushası** (ihtiyariy olaraq parol ile şifrelenir, AES-GCM 256 / PBKDF2; parolni tiklep olmaz), tasdıq ile idhal ve ilâve malümatınıñ silinmesi. Kit (`fff-kit`, modullär: core, label, bundle) `index.html` içine yapıştırılğan, ağ talabı yapmay ve bar olğan malümatnı deñiştirmey; onsız da ilâve aynı işley. Kitniñ metinleri 8 tilde (ro, en, fr, it, es, pt, hu, de); **fr/it/es/pt/hu/de tercimeleri avtomatik ve ana tili olğanlar tarafından teşkerilmegen**. Ilâvenıñ öz interfeysi romence qala.

## Çıqışçı ekranı, uzaqtan idare ve reñler: ne bar

- **Ayrı çıqışçı ekranı:** eki usul. (1) *Proyektor penceresi* (aynı brauzer, aynı kompyuter): ekinci pencereni ekinci monitorğa yaki proyektorğa sürüñiz. (2) *Multi-screen sync* (ğayrı cihaz, meselâ aynı yerli ağdaki telefon yaki planşet): **Sahne** (çıqışçı ekranı) yaki **Zal** olaraq qoşuluñız; server yoq.
- **Uzaqtan idare:** **Moderator** olaraq qoşulğan cihaz (adetince telefon) başlatıp/toqtatıp, soñraki çıqışqa keçip, bir daqiqa qoşıp ve sahne ekranında körüngen qısqa mesajlar (meselâ „2 daqiqa qaldı") yibere bilir. Host (çestirmeni tutqan cihaz) çestirme üzerinde idareni saqlay.
- **Fazalarğa köre reñler:** zaman ölçegi halqası ve rakamlar fazağa köre deñişe: vaqıt olğanda firuze, uyarı anından berli (ögbaşından bitişten 2 daqiqa evel) altın, vaqıt aşqanda qırmızı, çestirme bitkende yañıdan altın. Reñ hiç bir vaqıt yalıñız işaret degil: er faza metin etiketini de köstere ve ihtiyariy **küçlü körüv işareti** (Sazlamalar) ekranı metin ile yanıp-söndire ve telefonlarnı titrete; „areketni azalt" ile yanıp-sönüv sabit deñişim ile deñiştirile.
- **Sınav vaziyeti:** bir vaqıtlılaştırma aynı maşinada eki yaki daa çoq brauzer nusxası ile avtomatik sınavlar ile qaplanğan (`tests/sync.test.mjs`). Aqiqiy telefonlarda, mekânnıñ Wi-Fi ağında yaki aqiqiy proyektorda **sınalmağan**. Simetrik NAT-lar (mobil yaki korporativ ağlar) bu ilâve qullanmağan STUN/TURN serversiz keçilip olmay.

## Qısqa yollar

| Tuş | Areket |
|---|---|
| Space | Başlat / toqtat |
| N yaki → | Soñraki çıqışçı |
| P yaki ← | Evelki |
| R | Sıfırla |
| + / − | Bir daqiqa qoş / çıqar |
| B | Çançıqnı çal |
| M | Ses açıq / ketik |
| F | Sahne ekranı |

## Notlar

- Serlevha yanındaki til saylavcısı interfeysni 8 til arasında deñiştire (saylav brauzerde saqlanır; proyektor penceresi onı ta'kip ete).
- **Açıq/qara tema** tuğmesi temanı deñiştire (ögbaşından qara, sahneğa yaraşqan); saylav brauzerde saqlanır. Bastırma (Ctrl+P) yalıñız çestirmeni, qara-aq olaraq çıqara.
- Brauzer ilk çertüvge qadar sesni bloklay: tedbirden evel Start-qa yaki er hangi tuğmege basıñız.
- Malümat (çestirme, sazlamalar, zaman ölçegi vaziyeti) brauzerde saqlanır (`localStorage`); qayta yüklegennen soñ zaman ölçegi devam ete.
- Zaman ölçegi işlegen vaqıtta ekran yanıq qala (brauzer desteklegen yerde Wake Lock).

## GitHub Pages ile neşir etüv

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. `.nojekyll` dosyası onsız da qoşulğan.

## Tarih / Deñişiklikler jurnalı

### 1.2.5 — 2026-10-23
- Yerli alert/confirm/prompt erişilir ve tercime etilgen FFF.dialog diyalogları ile deñiştirildi (fff-kit 1.2.0).

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: çertüv ögeleri ve eñ kiçik metin ölçüsi; çertüv ögeleri/metin tüzetildi

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrar, clickjacking'ge qarşı qorçalav

### 1.2.1 — 2026-10-22
- Dosya idhal hataları (boş dosya, yaramaz JSON) ve bloklanğan açılır pencere mesajı endi bloklayıcı `alert()` diyalogları degil: cari tilde modal olmağan bildirüv olaraq körüne (ekran oquvcılarğa da añdırıla).
- Mobil: ses derecesi sürgüçi ve eki parametr belgi qutusı daa büyük çertüv ögelerine saip; astbilgideki sürüm etiketi endi cari sürümni köstere.

### 1.1.1 — 18 oktâbr 2026
- Dosyadan (`.json`, `.csv`, `.txt`) çestirme idhalı endi mevcut çestirmeniñ yerini almazdan evel tasdıq soray („Cetvelni yapıştır" kibi); vazgeçseñiz, ne çestirme, ne de sazlamalar deñişir. Almaştırmadan soñ „keri al" yoq: idhaldan evel çestirmeni ihraç etiñiz.

### 1.1.0 — 14 oktâbr 2026
- Plan/fiil esabatı (+ CSV, bastırma); ihtiyariy sesli bildirüvler; fff-kit (Şeffaflıq + zapas nusha); yıyılğan Sazlamalar ve Esabat bölümleri endi erişilebilirlik içün landmark (`aside`) içinde (axe `region` evel bozulğan edi).

### 1.0.0 — 12 oktâbr 2026
- Sürüm ve soñki yañartma tarihı ilâvede köstergen (astbilgi).

### 11.10.2026 (üçünci yañartma) — 11 oktâbr 2026
- Eki tilli interfeys: romence ve inglizce (serlevha yanındaki tuğme), ARIA etiketleri, mesajlar, qısqa yollar ve yardım metini dahil; eki tilde de axe ile teşkerildi.
- „Plandan ilerde/artta" satırı endi esaplavnıñ qaç bitken sunuşqa dayanğanını köstere (çıqışçılar üzerinden tez keçkennen soñ qarışıqlıqnıñ evini ala).
- CSP: `connect-src 'none'` (ilâve ağ talabı yapmay).

### 11.10.2026 (ekinci yañartma) — 11 oktâbr 2026
- Yapıştırılğan metinden yaki `.csv`/`.txt` dosyasından çestirme idhalı (`Vorbitor | Titlu | minute` satırları), idhal etilgen yaki ayarlanğan satırlar aqqında mesaj ile.
- Açıq tema (kontrast axe ile teşkerildi) ve çestirme içün bastırma üslübi; proyektor penceresi saylanğan temanı ta'kip ete.

### 11.10.2026 — 11 oktâbr 2026
- Proyektor penceresi: brauzer açılır pencereni blokılasa, endi (cevapsız qalmaq yerine) añlaşıqlı mesaj körüne ve keçilecek adımlarnı köstere.
- Qatı Content-Security-Policy qoşuldı (heş ile skript, ağsız); ihlâlsiz axe teşkerüvi.

## Lisenziya

MIT — bakıñız [LICENSE](LICENSE).

Müellif: Alexandru-Ionuț Chiuță (Alexio) · <alexio@trom.tf>

### 2.0.1 — 2026-10-27
- Yalıñız vesiqalandırma: „Çıqışçı ekranı, uzaqtan idare ve reñler: ne bar" bölümi (bu imkânlar 2.0.0-da onsız da bar edi, amma notlarda dağınıq edi), açıq sınav vaziyeti ile; „Vaziyet / Oflayn" satırları.

**Faza reñleri (2.1.0).** Sazlamalar altında adiy, uyarı ve vaqıt aşqan fazalarınıñ reñini saylap olasıñız. Zeminge köre kontrastı 3:1-den aşağı olğan reñ mesaj ile red etile; er faza metin etiketini de saqlay. „Ögbaşındaki reñler" aslî körünişni keri qaytara. Astbilgi endi ğayrı cihazlar içün çoq ekranlı bir vaqıtlılaştırmağa da işaret ete. Etiketler RO ve EN yazılğan; fr/it/es/pt/de/hu tercimeleri (etiketler, mesajlar, astbilgi ve bu README notı) maşina tercimeleridir, ana tili olğanlar tarafından teşkerilmegen.
