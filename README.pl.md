# CLOPOȚEL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.12 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Minutnik scenyczny z dzwonkiem na konferencje: ogranicza czas każdego prelegenta zgodnie z programem.
Pojedynczy plik HTML, bez zewnętrznych zależności, działający w pełni offline („bez granic”, trade-free).

![CLOPOȚEL](screenshot.en.png)

## Użycie

1. Otwórz `index.html` w przeglądarce (lub stronę opublikowaną przez GitHub Pages: **https://chiuta.github.io/Clopotel/**).
2. Wypełnij program: prelegent, tytuł, przydzielone minuty. Program można przesuwać, usuwać, eksportować i importować (JSON) albo wkleić jako listę tekstową (**Wklej listę**: `Vorbitor | Titlu | minute`, jedno wystąpienie w wierszu; separatory `|`, `;` lub tabulator; bez minut używane jest 10). W ten sam sposób można importować pliki `.csv`/`.txt` o tym samym formacie.
3. Naciśnij **Start**. Dzwonek rozbrzmiewa przy ostrzeżeniu (domyślnie 2 minuty wcześniej), na końcu oraz okresowo po przekroczeniu czasu.
4. **Ekran sceny** wyświetla minutnik na pełnym ekranie; **Okno projektora** otwiera drugie, zsynchronizowane okno
   (ta sama przeglądarka, ten sam komputer), które przesuwasz na ekran w sali.

## Nowości (v2.0.0, 26 października 2026)

- **Zsynchronizowany minutnik na wielu ekranach** („Multi-screen sync”, moduł `p2p` zestawu fff-kit): urządzenie z programem jest gospodarzem; scena (ekran prelegenta), sala i moderator (telefon) dołączają z przypisaną rolą, kopiując kod lub skanując kod QR, bezpośrednio między urządzeniami (WebRTC, bez serwera, w tej samej sieci lokalnej). Wszyscy widzą ten sam czas; moderator może uruchomić/wstrzymać, przejść dalej i wysyłać na ekran sceny komunikaty takie jak „Zostały 2 minuty”. **Ograniczenie:** symetrycznych NAT (sieci komórkowe/firmowe) nie da się przejść bez serwera STUN/TURN; lokalny adres IP jest widoczny dla drugiego urządzenia.
- **Program jest przeliczany**, gdy wystąpienie przekracza czas: kolejne wiersze pokazują szacowaną godzinę rozpoczęcia, a „Nadrób N min” po potwierdzeniu proporcjonalnie skraca pozostałe wystąpienia (minimum 1 min).
- **Intensywny sygnał wizualny** (Ustawienia): dla osób niesłyszących i słabosłyszących ekran zmienia kolor i wyświetla tekst przy ostrzeżeniu i na końcu, a telefon wibruje; powolne pulsowanie, statycznie przy „ogranicz ruch”.

## Nowości (v1.1.0, 14 października 2026)

Funkcje wybrane po przeczytaniu aplikacji, pod kątem tego, czego organizatorowi brakowało po wydarzeniu i w sali:

### Raport: plan a rzeczywistość
Zwijana sekcja „Raport: plan a rzeczywistość” (pod Ustawieniami) pokazuje dla każdego wystąpienia czas planowany, czas rzeczywisty, różnicę (czerwony = ponad plan, zielony = poniżej planu), stan (zakończone / w toku / nierozpoczęte) oraz sumy: sumę dla zmierzonych wystąpień i plan dla całego programu. Aktualizuje się w czasie rzeczywistym. „Eksport CSV” pobiera `raport-clopotel.csv` (separator `;`, UTF-8 z BOM dla Excela/LibreOffice; komórki, które mogłyby zostać zinterpretowane jako formuły, są zneutralizowane); „Drukuj raport” drukuje wyłącznie tabelę. Czasy pochodzą z wyników, które Clopoțel już przechowuje (wystąpienie trafia do raportu, gdy zostanie zakończone lub opuszczone, bieżące z dotychczasowym czasem). **Ograniczenie:** brak historii poprzednich wydarzeń; „Reset” lub „Wybierz” przy wystąpieniu usuwa jego czas rzeczywisty z raportu (dotychczasowe zachowanie).

### Komunikaty głosowe (opcjonalne)
Pole wyboru „Komunikaty głosowe” w Ustawieniach: przy ostrzeżeniu i na końcu aplikacja, oprócz dzwonka, mówi na głos „Au rămas 2 minute.” / „A rămas un minut.” / „Au rămas N secunde.” / „Timpul a expirat.” (tj. „Zostały 2 minuty.” / „Została jedna minuta.” / „Zostało N sekund.” / „Czas minął.”; po angielsku, gdy językiem jest En). Używa syntezy mowy przeglądarki (`speechSynthesis`), respektuje głośność i przełącznik „Dźwięk” (przy wyłączonym dźwięku nic nie jest mówione), jest domyślnie wyłączone i automatycznie wyłącza się, jeśli przeglądarka nie ma głosu. Okno projektora nie mówi (aby uniknąć dublowania). **Ograniczenie:** jakość i język głosu zależą od systemu; niektóre systemy nie mają głosu rumuńskiego i czytają z obcym akcentem; niektóre głosy są dostarczane online przez producenta przeglądarki, poza kontrolą aplikacji.

Interfejs ma 8 języków (RO, EN, FR, IT, ES, PT, DE, HU), wybieranych w selektorze języka; zestaw ma interfejs również w 8 językach.

### Przejrzystość i kopia zapasowa (fff-kit)

Kliknięcie (lub Enter) na wyświetlanej wersji (`v 1.1.1 · 2026-10-18`) otwiera okno „Przejrzystość”: zadeklarowane hosty sieciowe (0 żądań zewnętrznych), klucze pamięci lokalnej z rozmiarami, używane API, rozmiar i SHA-256 pliku (z weryfikatorem dla pobranego pliku) oraz **kopię zapasową** danych aplikacji w pliku `.fff.json` (opcjonalnie szyfrowaną hasłem, AES-GCM 256 / PBKDF2; hasła nie można odzyskać), import z potwierdzeniem i usunięcie danych aplikacji. Zestaw (`fff-kit`, moduły: core, label, bundle) jest wklejony do `index.html`, nie wykonuje żądań sieciowych i nie zmienia istniejących danych; bez niego aplikacja działa tak samo. Teksty zestawu są w 8 językach (ro, en, fr, it, es, pt, hu, de); **tłumaczenia fr/it/es/pt/hu/de są automatyczne i nie zostały zweryfikowane przez native speakerów**. Własny interfejs aplikacji pozostaje po rumuńsku.

## Ekran prelegenta, zdalne sterowanie i kolory: co istnieje

- **Oddzielny ekran prelegenta:** dwa sposoby. (1) *Okno projektora* (ta sama przeglądarka, ten sam komputer): przeciągnij drugie okno na drugi monitor lub projektor. (2) *Multi-screen sync* (inne urządzenie, np. telefon lub tablet w tej samej sieci lokalnej): dołącz jako **Scena** (ekran prelegenta) lub **Sala**; bez udziału serwera.
- **Zdalne sterowanie:** urządzenie, które dołącza jako **Moderator** (zwykle telefon), może uruchomić/wstrzymać, przejść do następnego wystąpienia, dodać minutę i wysyłać krótkie komunikaty (np. „Zostały 2 minuty”), które pojawiają się na ekranie sceny. Gospodarz (urządzenie z programem) zachowuje kontrolę nad programem.
- **Kolory według fazy:** pierścień minutnika i cyfry zmieniają się wraz z fazą: morski, gdy jest czas, złoty od momentu ostrzeżenia (domyślnie 2 minuty przed końcem), czerwony po przekroczeniu czasu, znów złoty, gdy program jest zakończony. Kolor nigdy nie jest jedynym sygnałem: każda faza pokazuje też etykietę tekstową, a opcjonalny **intensywny sygnał wizualny** (Ustawienia) miga ekranem z tekstem i wibruje telefonami; przy „ogranicz ruch” miganie jest zastępowane zmianą statyczną.
- **Stan testów:** synchronizacja jest objęta testami automatycznymi z dwiema lub więcej instancjami przeglądarki na tym samym komputerze (`tests/sync.test.mjs`). **Nie** została przetestowana na prawdziwych telefonach, w sieci Wi-Fi miejsca wydarzenia ani na prawdziwym projektorze. Symetrycznych NAT (sieci komórkowe lub firmowe) nie da się przejść bez serwera STUN/TURN, którego ta aplikacja nie używa.

## Skróty

| Klawisz | Działanie |
|---|---|
| Spacja | Start / pauza |
| N lub → | Następny prelegent |
| P lub ← | Poprzedni |
| R | Reset |
| + / − | Dodaj / odejmij jedną minutę |
| B | Zadzwoń dzwonkiem |
| M | Dźwięk włączony / wyłączony |
| F | Ekran sceny |

## Uwagi

- Selektor języka obok tytułu przełącza interfejs między 8 językami (wybór jest zapamiętywany w przeglądarce; okno projektora go przejmuje).
- Przycisk **Motyw jasny/ciemny** zmienia motyw (domyślnie ciemny, odpowiedni na scenę); wybór jest zapamiętywany w przeglądarce. Drukowanie (Ctrl+P) daje wyłącznie program, w czerni i bieli.
- Przeglądarka blokuje dźwięk do pierwszego kliknięcia: przed wydarzeniem naciśnij Start lub dowolny przycisk.
- Dane (program, ustawienia, stan minutnika) są przechowywane w przeglądarce (`localStorage`); po przeładowaniu minutnik jest kontynuowany.
- Ekran pozostaje włączony, gdy minutnik działa (Wake Lock, jeśli przeglądarka to obsługuje).

## Publikowanie przez GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. Plik `.nojekyll` jest już dołączony.

## Historia / Dziennik zmian

### 1.2.5 — 2026-10-23
- Natywne alert/confirm/prompt zastąpione dostępnymi, przetłumaczonymi oknami dialogowymi FFF.dialog (fff-kit 1.2.0).

### 1.2.3 — 2026-10-22
- fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu; obszary dotykowe/tekst poprawione

### 1.2.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.1 — 2026-10-22
- Błędy importu pliku (pusty plik, nieprawidłowy JSON) oraz komunikat o zablokowanym oknie podręcznym nie są już blokującymi oknami `alert()`: pojawiają się jako niemodalne powiadomienie w bieżącym języku (zapowiadane także czytnikom ekranu).
- Telefon: suwak głośności i dwa pola wyboru opcji mają większe obszary dotykowe; etykieta wersji w stopce pokazuje teraz bieżącą wersję.

### 1.1.1 — 18 października 2026
- Import programu z pliku (`.json`, `.csv`, `.txt`) prosi teraz o potwierdzenie przed zastąpieniem istniejącego programu (jak „Wklej listę”); jeśli się wycofasz, nie zmieni się ani program, ani ustawienia. Po zastąpieniu nie ma „cofnij”: wyeksportuj program przed importem.

### 1.1.0 — 14 października 2026
- Raport plan/rzeczywistość (+ CSV, drukowanie); opcjonalne komunikaty głosowe; fff-kit (Przejrzystość + kopia zapasowa); zwijane sekcje Ustawienia i Raport znajdują się teraz w obszarze nawigacyjnym (landmark, `aside`) ze względu na dostępność (axe `region` było wcześniej naruszone).

### 1.0.0 — 12 października 2026
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (stopka).

### 11.10.2026 (trzecia aktualizacja) — 11 października 2026
- Interfejs w dwóch językach: rumuńskim i angielskim (przycisk obok tytułu), w tym etykiety ARIA, komunikaty, skróty i tekst pomocy; zweryfikowano za pomocą axe w obu językach.
- Wiersz „Przed planem/Za planem” pokazuje teraz, na ilu zakończonych wystąpieniach oparte jest obliczenie (unika nieporozumień po szybkim przejściu przez prelegentów).
- CSP: `connect-src 'none'` (aplikacja nie wykonuje żadnych żądań sieciowych).

### 11.10.2026 (druga aktualizacja) — 11 października 2026
- Import programu z wklejonego tekstu lub z pliku `.csv`/`.txt` (wiersze `Vorbitor | Titlu | minute`), z komunikatem o zaimportowanych lub poprawionych wierszach.
- Motyw jasny (kontrast zweryfikowany za pomocą axe) i styl wydruku programu; okno projektora podąża za wybranym motywem.

### 11.10.2026 — 11 października 2026
- Okno projektora: jeśli przeglądarka zablokuje okno podręczne, pojawia się teraz czytelny komunikat z krokami do wykonania (zamiast braku reakcji).
- Dodano ścisłą Content-Security-Policy (skrypt według skrótu, bez sieci); kontrola axe bez naruszeń.

## Licencja

MIT — zob. [LICENSE](LICENSE).

Autor: Alexandru-Ionuț Chiuță (Alexio) · <alexio@trom.tf>

### 2.0.1 — 2026-10-27
- Tylko dokumentacja: sekcja „Ekran prelegenta, zdalne sterowanie i kolory: co istnieje” (te możliwości były już w 2.0.0, ale były rozproszone w uwagach), z jawnym stanem testów; wiersze „Status / Offline”.

**Kolory faz (2.1.0).** W Ustawieniach można wybrać kolor fazy normalnej, ostrzeżenia i przekroczenia czasu. Kolor o kontraście poniżej 3:1 względem tła jest odrzucany z komunikatem; każda faza zachowuje też etykietę tekstową. „Kolory domyślne” przywraca pierwotny wygląd. Stopka wskazuje teraz także multi-screen sync dla innych urządzeń. Etykiety napisane w RO i EN; tłumaczenia na fr/it/es/pt/de/hu (etykiety, komunikaty, stopka i ta uwaga w README) są tłumaczeniami maszynowymi, niezweryfikowanymi przez native speakerów.
