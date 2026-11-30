# CLOPOȚEL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.12 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Konferanslar için zilli bir sahne zamanlayıcısı: gündemdeki her konuşmacının süresini sınırlar.
Harici bağımlılığı olmayan tek bir HTML dosyası; tamamen çevrimdışı çalışır („sınırsız", trade-free).

![CLOPOȚEL](screenshot.en.png)

## Kullanım

1. `index.html` dosyasını bir tarayıcıda açın (ya da GitHub Pages ile yayımlanan sayfayı: **https://chiuta.github.io/Clopotel/**).
2. Gündemi doldurun: konuşmacı, başlık, ayrılan dakika. Gündemi taşıyabilir, silebilir, dışa ve içe aktarabilirsiniz (JSON) ya da metin listesi olarak yapıştırabilirsiniz (**Liste yapıştır**: `Vorbitor | Titlu | minute`, her satırda bir sunum; ayırıcılar `|`, `;` veya sekme; dakika yoksa 10 kullanılır). Aynı biçimdeki `.csv`/`.txt` dosyaları da aynı şekilde içe aktarılabilir.
3. **Start** düğmesine basın. Zil, uyarıda (varsayılan olarak bitişten 2 dakika önce), bitişte ve süre aşımında düzenli aralıklarla çalar.
4. **Sahne ekranı** zamanlayıcıyı tam ekrana getirir; **Projektör penceresi** ikinci, eşzamanlı bir pencere açar
   (aynı tarayıcı, aynı bilgisayar); bunu salonun ekranına taşırsınız.

## Yeni özellikler (v2.0.0, 26 Ekim 2026)

- **Çok ekranlı eşzamanlı zamanlayıcı** („Multi-screen sync", fff-kit `p2p` modülü): gündemi tutan cihaz ana makinedir (host); sahne (konuşmacı ekranı), salon ve moderatör (telefon), bir kodu kopyalayarak veya bir QR'ı tarayarak, cihazdan cihaza (WebRTC, sunucusuz, aynı yerel ağ) bir rolle katılır. Herkes aynı zamanı görür; moderatör başlatıp duraklatabilir, sonrakine geçebilir ve sahne ekranına „2 dakika kaldı" gibi mesajlar gönderebilir. **Sınır:** simetrik NAT'lar (mobil/kurumsal ağlar) bir STUN/TURN sunucusu olmadan aşılamaz; yerel IP adresi diğer cihaz tarafından görülür.
- **Gündem yeniden hesaplanır**: bir konuşma uzadığında sonraki satırlar tahmini başlangıç saatini gösterir ve „N dk telafi et" onaydan sonra kalan konuşmaları orantılı olarak kısaltır (en az 1 dk).
- **Yoğun görsel sinyal** (Ayarlar): sağır ve işitme güçlüğü olan kişiler için ekran uyarıda ve bitişte renk değiştirir ve metni gösterir, ayrıca telefon titrer; yavaş nabızlar, „hareketi azalt" ile sabit.

## Yeni özellikler (v1.1.0, 14 Ekim 2026)

Uygulama okunduktan sonra seçilen, bir organizatörün etkinlikten sonra ve salonda eksikliğini hissettiği özellikler:

### Rapor: plan ve gerçekleşen
Katlanabilir „Rapor: plan ve gerçekleşen" bölümü (Ayarlar'ın altında) her sunum için planlanan süreyi, gerçekleşen süreyi, farkı (kırmızı = fazla, yeşil = plandan az), durumu (bitti / sürüyor / başlamadı) ve toplamları gösterir: süresi ölçülen sunumların toplamı ve tüm gündemin planı. Gerçek zamanlı güncellenir. „Export CSV" `raport-clopotel.csv` dosyasını indirir (ayırıcı `;`, Excel/LibreOffice için BOM'lu UTF-8; formül olarak yorumlanabilecek hücreler etkisizleştirilir); „Raporu yazdır" yalnızca tabloyu yazdırır. Süreler Clopoțel'in zaten tuttuğu sonuçlardan gelir (bir sunum bittiğinde veya bırakıldığında rapora girer, geçerli sunum o ana kadarki süreyle girer). **Sınır:** önceki etkinliklerin geçmişi yoktur; bir sunumda „Reset" veya „Select" kullanmak gerçekleşen süresini rapordan siler (mevcut davranış).

### Sesli duyurular (isteğe bağlı)
Ayarlar'daki „Sesli duyurular" onay kutusu: uyarıda ve bitişte, zile ek olarak uygulama yüksek sesle „Au rămas 2 minute." / „A rămas un minut." / „Au rămas N secunde." / „Timpul a expirat." der (yani „2 dakika kaldı." / „Bir dakika kaldı." / „N saniye kaldı." / „Süre doldu."; dil En olduğunda İngilizce). Tarayıcının konuşma sentezini (`speechSynthesis`) kullanır, ses düzeyine ve „Ses" anahtarına uyar (ses kapalıyken hiçbir şey okunmaz), varsayılan olarak kapalıdır ve tarayıcıda ses yoksa otomatik olarak devre dışı kalır. Projektör penceresi konuşmaz (çift duyulmasın diye). **Sınır:** sesin kalitesi ve dili sisteme bağlıdır; bazı sistemlerde Romence ses yoktur ve yabancı aksanla okunur; bazı sesler tarayıcı üreticisi tarafından çevrimiçi sağlanır, uygulamanın denetimi dışındadır.

Arayüz 8 dillidir (RO, EN, FR, IT, ES, PT, DE, HU), dil seçiciden seçilir; kitin arayüzü de 8 dillidir.

### Şeffaflık ve yedek kopya (fff-kit)

Gösterilen sürüme (`v 1.1.1 · 2026-10-18`) tıklamak (veya Enter) „Şeffaflık" penceresini açar: bildirilen ağ ana makineleri (0 harici istek), boyutlarıyla yerel depolama anahtarları, kullanılan API'ler, dosyanın boyutu ve SHA-256 değeri (indirilmiş bir dosya için denetleyiciyle) ve uygulama verilerinin bir `.fff.json` dosyasındaki **yedek kopyası** (isteğe bağlı olarak parolayla şifrelenir, AES-GCM 256 / PBKDF2; parola kurtarılamaz), onayla içe aktarma ve uygulama verilerinin silinmesi. Kit (`fff-kit`, modüller: core, label, bundle) `index.html` içine yapıştırılmıştır, ağ isteği yapmaz ve mevcut verileri değiştirmez; o olmadan da uygulama aynı şekilde çalışır. Kitin metinleri 8 dildedir (ro, en, fr, it, es, pt, hu, de); **fr/it/es/pt/hu/de çevirileri otomatiktir ve ana dili konuşanlarca doğrulanmamıştır**. Uygulamanın kendi arayüzü Romence kalır.

## Konuşmacı ekranı, uzaktan kumanda ve renkler: mevcut olanlar

- **Ayrı konuşmacı ekranı:** iki yol. (1) *Projektör penceresi* (aynı tarayıcı, aynı bilgisayar): ikinci pencereyi ikinci monitöre veya projektöre sürükleyin. (2) *Multi-screen sync* (başka bir cihaz, örneğin aynı yerel ağdaki bir telefon veya tablet): **Sahne** (konuşmacı ekranı) veya **Salon** olarak katılın; sunucu yoktur.
- **Uzaktan kumanda:** **Moderatör** olarak katılan bir cihaz (genellikle telefon) başlatıp duraklatabilir, sonraki konuşmaya geçebilir, bir dakika ekleyebilir ve sahne ekranında görünen kısa mesajlar (örneğin „2 dakika kaldı") gönderebilir. Ana makine (gündemi tutan cihaz) gündemin denetimini elinde tutar.
- **Aşamaya göre renkler:** zamanlayıcı halkası ve rakamlar aşamaya göre değişir: zaman varken turkuaz, uyarı anından itibaren (varsayılan olarak bitişten 2 dakika önce) altın sarısı, süre aşımında kırmızı, gündem bittiğinde yine altın sarısı. Renk asla tek sinyal değildir: her aşama bir metin etiketi de gösterir ve isteğe bağlı **yoğun görsel sinyal** (Ayarlar) ekranı metinle yanıp söndürür ve telefonları titretir; „hareketi azalt" ile yanıp sönme sabit bir değişiklikle değiştirilir.
- **Test durumu:** eşzamanlama, aynı makinede iki veya daha fazla tarayıcı örneğiyle otomatik testlerle kapsanmıştır (`tests/sync.test.mjs`). Gerçek telefonlarda, bir mekânın Wi-Fi ağında veya gerçek bir projektörde **test edilmemiştir**. Simetrik NAT'lar (mobil veya kurumsal ağlar) bu uygulamanın kullanmadığı bir STUN/TURN sunucusu olmadan aşılamaz.

## Kısayollar

| Tuş | Eylem |
|---|---|
| Space | Başlat / duraklat |
| N veya → | Sonraki konuşmacı |
| P veya ← | Önceki |
| R | Sıfırla |
| + / − | Bir dakika ekle / çıkar |
| B | Zili çal |
| M | Ses açık / kapalı |
| F | Sahne ekranı |

## Notlar

- Başlığın yanındaki dil seçici arayüzü 8 dil arasında değiştirir (seçim tarayıcıda saklanır; projektör penceresi onu izler).
- **Açık/koyu tema** düğmesi temayı değiştirir (varsayılan koyu, sahneye uygun); seçim tarayıcıda saklanır. Yazdırma (Ctrl+P) yalnızca gündemi, siyah beyaz olarak üretir.
- Tarayıcı ilk tıklamaya kadar sesi engeller: etkinlikten önce Start'a veya herhangi bir düğmeye basın.
- Veriler (gündem, ayarlar, zamanlayıcı durumu) tarayıcıda saklanır (`localStorage`); yeniden yüklemeden sonra zamanlayıcı devam eder.
- Zamanlayıcı çalışırken ekran açık kalır (tarayıcının desteklediği yerde Wake Lock).

## GitHub Pages ile yayımlama

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. `.nojekyll` dosyası zaten dahildir.

## Geçmiş / Değişiklik günlüğü

### 1.2.5 — 2026-10-23
- Yerel alert/confirm/prompt, erişilebilir ve çevrilmiş FFF.dialog iletişim kutularıyla değiştirildi (fff-kit 1.2.0).

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri/metin düzeltildi

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking koruması

### 1.2.1 — 2026-10-22
- Dosya içe aktarma hataları (boş dosya, geçersiz JSON) ve engellenen açılır pencere mesajı artık engelleyici `alert()` kutuları değildir: geçerli dilde kalıcı olmayan bir bildirim olarak görünür (ekran okuyuculara da duyurulur).
- Mobil: ses düzeyi kaydırıcısı ve iki seçenek onay kutusu daha büyük dokunma hedeflerine sahiptir; alt bilgideki sürüm etiketi artık geçerli sürümü gösterir.

### 1.1.1 — 18 Ekim 2026
- Bir dosyadan (`.json`, `.csv`, `.txt`) gündem içe aktarma, mevcut gündemin yerine geçmeden önce artık onay ister („Liste yapıştır" gibi); vazgeçerseniz ne gündem ne de ayarlar değişir. Değiştirmeden sonra „geri al" yoktur: içe aktarmadan önce gündemi dışa aktarın.

### 1.1.0 — 14 Ekim 2026
- Plan/gerçekleşen raporu (+ CSV, yazdırma); isteğe bağlı sesli duyurular; fff-kit (Şeffaflık + yedek kopya); katlanabilir Ayarlar ve Rapor bölümleri artık erişilebilirlik için bir landmark (`aside`) içindedir (axe `region` daha önce ihlal ediliyordu).

### 1.0.0 — 12 Ekim 2026
- Sürüm ve son güncelleme tarihi uygulamada gösterilir (alt bilgi).

### 11.10.2026 (üçüncü güncelleme) — 11 Ekim 2026
- İki dilli arayüz: Romence ve İngilizce (başlığın yanındaki düğme); ARIA etiketleri, mesajlar, kısayollar ve yardım metni dahil; her iki dilde axe ile doğrulandı.
- „Plandan ileride/geride" satırı artık hesaplamanın kaç biten sunuma dayandığını gösterir (konuşmacılar arasında hızlı geçişten sonra karışıklığı önler).
- CSP: `connect-src 'none'` (uygulama ağ isteği yapmaz).

### 11.10.2026 (ikinci güncelleme) — 11 Ekim 2026
- Yapıştırılan metinden veya bir `.csv`/`.txt` dosyasından gündem içe aktarma (`Vorbitor | Titlu | minute` satırları), içe aktarılan veya ayarlanan satırlarla ilgili bir mesajla.
- Açık tema (kontrast axe ile doğrulandı) ve gündem için yazdırma stili; projektör penceresi seçilen temayı izler.

### 11.10.2026 — 11 Ekim 2026
- Projektör penceresi: tarayıcı açılır pencereyi engellerse, artık (hiç tepki vermemek yerine) izlenecek adımları içeren net bir mesaj görünür.
- Katı bir Content-Security-Policy eklendi (karma ile betik, ağ yok); ihlalsiz axe denetimi.

## Lisans

MIT — bkz. [LICENSE](LICENSE).

Yazar: Alexandru-Ionuț Chiuță (Alexio) · <alexio@trom.tf>

### 2.0.1 — 2026-10-27
- Yalnızca belgelendirme: „Konuşmacı ekranı, uzaktan kumanda ve renkler: mevcut olanlar" bölümü (bu yetenekler 2.0.0'da zaten vardı ama notlara dağılmıştı), açık bir test durumuyla; „Durum / Çevrimdışı" satırları.

**Aşama renkleri (2.1.0).** Ayarlar altında normal, uyarı ve süre aşımı aşamalarının rengini seçebilirsiniz. Arka plana göre kontrastı 3:1'in altında olan bir renk bir mesajla reddedilir; her aşama metin etiketini de korur. „Varsayılan renkler" özgün görünümü geri yükler. Alt bilgi artık diğer cihazlar için çok ekranlı eşzamanlamaya da işaret eder. Etiketler RO ve EN yazılmıştır; fr/it/es/pt/de/hu çevirileri (etiketler, mesajlar, alt bilgi ve bu README notu) makine çevirisidir, ana dili konuşanlarca doğrulanmamıştır.
