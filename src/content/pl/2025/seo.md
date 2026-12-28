---
#See https://github.com/HTTPArchive/almanac.httparchive.org/wiki/Authors'-Guide#metadata-to-add-at-the-top-of-your-chapters
title: SEO
description: Rozdział SEO w Web Almanac 2025 o skanowaniu, indeksowaniu, wrażeniach z korzystania ze strony, SEO na stronie, linkach, AMP, internacjonalizacji i innych zagadnieniach.
hero_alt: Ilustracja tytułowa przedstawia strony internetowe pod polem wyszukiwania. Postacie z Web Almanac oświetlają je i sprawdzają na różne sposoby.
authors: [Amaka-maxi, chr156r33n, SophieBrannon]
reviewers: [fellowhuman1101]
analysts: [augustin_delport, chr156r33n]
editors: [MichaelLewittes, montsec, hello-sharon]
translators: [kbajsarowicz]
results: https://docs.google.com/spreadsheets/d/1MoWoxogYWH6fv5r485EttvVgJuw7dMzzcot66X3MWu4/edit
Amaka-maxi_bio: Amaka jest specjalistką od strategii SEO i treści. Od siedmiu lat kształtuje to, jak marki prezentują się w internecie. Współpracowała z agencjami w Wielkiej Brytanii, USA i Australii, m.in. z Whitecoat SEO i Switch Key Digital. Tworzy w nich systemy treści, podstawy technicznego SEO i storytelling oparty na wyszukiwaniu dla klientów z branży prawniczej, medycznej, usług domowych i B2B. W jej pracy łączą się jasność przekazu, przemyślana strategia i empatia. Te same cechy wnosi do życia poza pracą, zwłaszcza do czasu spędzanego z córką, na który najbardziej czeka każdego dnia.
chr156r33n_bio: Chris Green jest dyrektorem technicznym w <a hreflang="en" href="https://www.torquepartnership.com/">Torque Partnership</a> i od ponad 15 lat zajmuje się marketingiem w wyszukiwarkach. Doradza firmom z listy Fortune 500 w sprawie strategii wyszukiwania i zmieniających się relacji między markami, algorytmami i systemami AI.
SophieBrannon_bio: Sophie Brannon jest współzałożycielką i dyrektorką StudioHawk US z siedzibą w Atlancie. Ma ponad dziesięć lat doświadczenia w SEO zdobytego w agencjach, w działach SEO firm i w doradztwie. Pracowała w wielu branżach, m.in. w e-commerce, finansach, branży gier, ochronie zdrowia i SaaS. Do wzrostu ruchu organicznego podchodzi strategicznie i opiera się na danych. Pomaga markom rosnąć w zrównoważony sposób dzięki technicznemu SEO, testom UX, treściom i digital PR. Chce, by SEO było przystępne dla każdego, i jest mentorką kolejnego pokolenia specjalistów od marketingu w wyszukiwarkach.
featured_quote: Wyszukiwanie AI zmienia sposób, w jaki odkrywamy treści, więc podstawy sieci liczą się bardziej niż kiedykolwiek. Na szczęście dane wskazują, że te podstawy trzymają się mocno.
featured_stat_1: 2,10%
featured_stat_label_1: witryn w wersji mobilnej ma plik `llms.txt`.
featured_stat_2: 92%
featured_stat_label_2: Odsetek stron z HTTPS doszedł do ok. 92%. To stały, choć ważny wzrost z ok. 89%.
featured_stat_3: 50%
featured_stat_label_3: wszystkich stron zawiera dane strukturalne
doi: 10.5281/zenodo.18246492
---

## Wprowadzenie

Optymalizacja pod kątem wyszukiwarek (ang. <i lang="en">Search Engine Optimization</i>, SEO) wciąż odgrywa główną rolę w tym, jak ludzie znajdują i rozumieją informacje w internecie. Obejmuje praktyki techniczne, strukturalne i dotyczące treści, od których zależy, czy roboty skutecznie zeskanują i zindeksują witrynę, a wyszukiwarka pokaże ją w wynikach.

Solidne podstawy SEO pomagają w widoczności w tradycyjnych wyszukiwarkach, a ich znaczenie rośnie, odkąd systemy AI zaczęły na nowe sposoby interpretować i streszczać treści z sieci.

Dane i wnioski w rozdziale SEO Web Almanac 2025 pochodzą ze skanowania HTTP Archive, raportów Lighthouse, raportów Chrome User Experience (CrUX) i niestandardowych wskaźników. Chcemy opisać, jak zmienia się techniczny stan sieci, i wskazać czynniki, które dziś najbardziej wpływają na widoczność w wynikach organicznych.

Wiele wskaźników SEO w sieci się ustabilizowało, ale ich otoczenie szybko się zmienia. Coraz więcej robotów AI, pojawienie się `llms.txt` i rosnący nacisk na czytelność dla maszyn wskazują, że w optymalizacji liczy się już to, czy boty treść *zrozumieją*, a nie tylko czy ją *znajdą*. Jak te zmiany w wyszukiwaniu wpłyną na optymalizację w kolejnych latach i w jakim stopniu najnowsze dane już pokazują wpływ AI na SEO?

## Skanowanie i indeksowanie

Aby treść pojawiła się w wynikach wyszukiwania, roboty wyszukiwarek muszą ją najpierw zeskanować i zindeksować. Od możliwości skanowania zależy, czy boty znajdą stronę i uzyskają do niej dostęp, a od możliwości indeksowania, czy strona może się pojawić w wynikach wyszukiwania. Razem te dwa warunki są podstawą widoczności w wyszukiwarkach. Strona nie zajmie pozycji ani nie trafi do użytkowników, jeśli boty jej najpierw nie znajdą i nie zrozumieją. Tak samo platformy AI nie zacytują treści z witryny, której nie da się zindeksować.

[Dokumentacja Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt) wyjaśnia, że przestrzeganie reguł skanowania zależy od tego, czy plik `robots.txt` istnieje, i od tego, czy ma poprawną strukturę. Wyszukiwarki stosują też praktyczne limity i ustandaryzowane zasady buforowania, żeby dyrektywy dało się sprawnie przetworzyć i jednolicie zinterpretować.

Jednocześnie, jak <a hreflang="en" href="https://www.cloudflare.com/learning/bots/what-is-robots-txt/">wyjaśnia Cloudflare</a>, `robots.txt` działa raczej jak kodeks postępowania niż polecenie, które zawsze zostanie wykonane. Boty znanych, wiarygodnych firm respektują te sygnały, inne mogą je całkowicie ignorować. Ta mieszanka współpracy i nieprzewidywalności wyznacza dzisiejsze warunki skanowania. Na tym tle sprawdzamy, jak witryny w praktyce zarządzają dostępem robotów.

### `robots.txt`

Plik `robots.txt` pełni w sieci funkcję „punktu informacji” dla robotów: z niego boty dowiadują się, które części witryny są otwarte, a które zastrzeżone. Odkąd trzy lata temu <a hreflang="en" href="https://www.ietf.org/about/">IETF ustandaryzowała</a> protokół wykluczania robotów (<i lang="en">Robots Exclusion Protocol</i>, <a hreflang="en" href="https://datatracker.ietf.org/doc/html/rfc9309">RFC 9309</a>), jego składnia, buforowanie i obsługa błędów są jasno określone. To daje robotom stabilne ramy interpretowania reguł dostępu.

Prace nad dopracowaniem tych ram trwają. Pod koniec 2024 r. <a hreflang="en" href="https://garyillyes.github.io/ietf-rep-ext/draft-illyes-repext.html">w IETF przedstawiono</a> roboczy projekt REPext. Rozwija on RFC 9309 o kontrolę skanowania na poziomie pojedynczej strony za pomocą nagłówków odpowiedzi i tagów HTML `meta`, dzięki czemu przyszłe wdrożenia mogą być bardziej szczegółowe i elastyczne.

Na razie jednak to plik `robots.txt` pozostaje podstawą zarządzania skanowaniem. Większość witryn udostępnia poprawny plik, a pomija go tylko niewielka mniejszość. Właściciele witryn, które go mają, wolą zwykle proste, uniwersalne dyrektywy niż złożone reguły dla poszczególnych botów. W kolejnych sekcjach sprawdzamy, jak te preferencje widać w danych z 2025 r.

#### Kody odpowiedzi dla `robots.txt`

{{ figure_markup(
  image="robotstxt-status-codes.png",
  caption="Kody odpowiedzi dla `robots.txt`.",
  description="Wykres słupkowy z rozkładem kodów odpowiedzi HTTP zwracanych przy próbie pobrania plików `robots.txt`. Kod 200 (sukces) występuje w 84,9% witryn zarówno na komputerach, jak i na urządzeniach mobilnych. Przekroczenie limitu czasu występuje w 1,0% witryn na komputerach i 1,1% na urządzeniach mobilnych. Kod 404 (nie znaleziono) występuje w 13,3% witryn na komputerach i 13,2% na urządzeniach mobilnych. Kod 403 (brak dostępu) występuje w 0,5% witryn zarówno na komputerach, jak i na urządzeniach mobilnych. Kod 500 (błąd serwera) występuje w 0,1% witryn na komputerach i na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1134590836&format=interactive",
  sheets_gid="1959645667",
  sql_file="robots-txt-status-codes-2025.sql"
  )
}}

W 2025 r. 85% żądań plików `robots.txt` zwróciło poprawny kod 200, wobec 84% w 2024 r. Ten niewielki wzrost wskazuje, że standaryzacja z 2022 r. wciąż się upowszechnia, a coraz więcej systemów CMS domyślnie udostępnia poprawne pliki `robots.txt`. Odpowiedź 200 potwierdza jednak tylko, że plik istnieje. Nie gwarantuje, że jego dyrektywy są poprawne ani korzystne dla witryny.

Pod względem poprawnych kodów odpowiedzi (200) dla `robots.txt` różnica między wersją mobilną a wersją na komputery praktycznie zniknęła: wersja mobilna wyprzedza teraz wersję na komputery o zaledwie 0,06%. Odzwierciedla to odejście branży od osobnych witryn mobilnych w subdomenie „m.” na rzecz projektowania responsywnego ze wspólną konfiguracją.

Odsetek błędów 404 dla plików `robots.txt` spadł z 14% w 2024 r. do 13%. Mniej brakujących plików oznacza, że więcej witryn świadomie udostępnia `robots.txt`, zamiast go pomijać. Brak pliku oznacza domyślnie skanowanie bez ograniczeń.

Przekroczenia limitu czasu stanowią ok. 1,0%, odpowiedzi 403 ok. 0,5%, a 5xx ok. 0,1%. [Odpowiedzi 5xx](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt#:~:text=Other%20errors-,A%20robots.,treated%20as%20a%20server%20error.) dla pliku `robots.txt` zdarzają się rzadko, ale mogą sprawić, że wyszukiwarki tymczasowo potraktują witrynę jako zablokowaną, dopóki nie będą miały kopii pliku z pamięci podręcznej albo nie pobiorą go później bez błędu.

#### Rozmiar pliku `robots.txt`

{{ figure_markup(
  image="robotstxt-size.png",
  caption="Rozmiar pliku `robots.txt`.",
  description="Wykres słupkowy z rozkładem rozmiarów plików `robots.txt`. Pliki o rozmiarze 0–100 bajtów występują w 97,5% witryn na komputerach i 97,6% na urządzeniach mobilnych. Pliki o rozmiarze 100–200 bajtów występują w 0,3% witryn na komputerach i 0,3% na urządzeniach mobilnych. Pliki o rozmiarze 200–300 bajtów występują w 0,1% witryn na komputerach i 0,1% na urządzeniach mobilnych. Pliki o rozmiarze 300–400 bajtów występują w 0,1% witryn na komputerach i 0,1% na urządzeniach mobilnych. Pliki o rozmiarze 400–500 bajtów występują w 0,0% witryn na komputerach i 0,0% na urządzeniach mobilnych. Pliki większe niż 500 bajtów występują w 0,1% witryn na komputerach i 0,1% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=379008836&format=interactive",
  sheets_gid="52352071",
  sql_file="robots-txt-size-2025.sql"
  )
}}

Prawie wszystkie pliki `robots.txt` mieszczą się z dużym zapasem w limitach rozmiaru i spełniają standardy, np. nie są puste. [Google stosuje limit 500 KB](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt#:~:text=Google%20enforces%20a%20robots.,the%20size%20of%20the%20robots.), powyżej którego przestaje przetwarzać plik.

Niewielka część witryn udostępnia całkowicie puste pliki `robots.txt`: obecnie 1,8% na komputerach i 1,7% na urządzeniach mobilnych, nieco więcej niż w 2024 r. Większość [głównych robotów traktuje pusty plik jako zgodę na wszystko](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt#:~:text=For%20the%20first%2012%20hours,checking%20for%20a%20new%20version\).), ale standard <a hreflang="en" href="https://www.rfc-editor.org/rfc/rfc9309.html">RFC 9309</a> nie określa tego wprost, więc mniej znane boty mogą to interpretować różnie. Bezpieczniej jest zwrócić poprawny plik albo kod 404, jeśli witryna nie ma niczego ograniczać.

W 2025 r. 98% plików miało poniżej 100 KB, odrobinę mniej niż w 2024 r. Niewielka zmiana rok do roku wskazuje na stabilny i dojrzały sposób wdrażania.

Pliki o rozmiarze 100–200 KB stanowiły 0,3% plików `robots.txt`, a pliki 200–300 KB zaledwie 0,1%, prawie tyle samo co przed rokiem. Tylko 0,1% witryn przekroczyło stosowany przez Google limit przetwarzania 500 KB. To potwierdza, że witryny trzymają się limitów robotów, a zbyt duże pliki `robots.txt` są przypadkiem skrajnym.

Rozmiar pliku `robots.txt` rzadko utrudnia skanowanie. Większym problemem pozostają puste albo źle skonfigurowane pliki, przez które nie wiadomo, jak roboty zinterpretują reguły witryny.

#### Roboty wymienione w `robots.txt`

{{ figure_markup(
  image="robotstxt-user-agents.png",
  caption="Roboty wymienione w `robots.txt`.",
  description="Wykres słupkowy z robotami (user agentami) najczęściej wymienianymi w plikach `robots.txt`. Symbol wieloznaczny (`*`) występuje w 77,04% witryn na komputerach i 77,14% na urządzeniach mobilnych. adsbot-google występuje w 9,82% witryn na komputerach i 9,51% na urządzeniach mobilnych. ahrefsbot występuje w 9,29% witryn na komputerach i 9,50% na urządzeniach mobilnych. mj12bot występuje w 7,31% witryn na komputerach i 7,28% na urządzeniach mobilnych. googlebot występuje w 6,22% witryn na komputerach i 6,66% na urządzeniach mobilnych. nutch występuje w 5,03% witryn na komputerach i 4,81% na urządzeniach mobilnych. dotbot występuje w 4,58% witryn na komputerach i 5,02% na urządzeniach mobilnych. adsbot-google-mobile występuje w 4,76% witryn na komputerach i 4,71% na urządzeniach mobilnych. pinterest występuje w 4,59% witryn na komputerach i 4,35% na urządzeniach mobilnych. ahrefssiteaudit występuje w 4,57% witryn na komputerach i 4,27% na urządzeniach mobilnych. Pozostałe roboty pokazuje wykres.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=315238915&format=interactive",
  sheets_gid="1725497160",
  sql_file="robots-txt-user-agent-usage-2025.sql"
  )
}}

_Na potrzeby analizy zamieniliśmy wszystkie nazwy user agentów znalezione podczas skanowania na małe litery, żeby pominąć różnice w zapisie między witrynami. Niektóre roboty podają w dokumentacji preferowaną wielkość liter, ale przy przetwarzaniu plików `robots.txt` <a hreflang="en" href="https://datatracker.ietf.org/doc/html/rfc9309#section-2.2.1:~:text=Crawlers%20MUST%20use%20case%2Dinsensitive%20matching%20to%20find%20the%20group%20that%20matches%20the%20product%20token%20and%20then%20obey%20the%20rules%20of%20the%20group">teoretycznie powinny ją ignorować</a>._

Uniwersalny user agent `*` to dziś najczęstszy sposób kierowania dyrektyw do robotów w plikach `robots.txt`. W 2025 r. występował w 77% plików, czyli nieco częściej niż w 2024 r. i częściej niż w 2022 r., gdy było to ok. 75%. Stały wzrost pokazuje, że większość właścicieli witryn woli szerokie, uniwersalne reguły od utrzymywania złożonych instrukcji dla poszczególnych botów.

Gdy plik `robots.txt` _wymienia_ konkretne roboty, najczęściej są to robot reklamowy Google (`adsbot-google`) i `ahrefsbots`. Tak samo było przed rokiem.

Odsetek plików `robots.txt` z dyrektywami dla `adsbot-google` wzrósł w 2025 r. do 9,8% (komputery) i 9,5% (urządzenia mobilne) z 9,1% (komputery) i 8,9% (urządzenia mobilne) w 2024 r.

`ahrefsbot` także pozostał jednym z najczęściej wymienianych robotów: występuje w 9,3% plików `robots.txt` na komputerach i 9,5% na urządzeniach mobilnych. Jeśli doliczyć `ahrefssiteaudit` (4,6% na komputerach, 4,3% na urządzeniach mobilnych), widać, że witryny wciąż chcą kontrolować dostęp narzędzi SEO, które potrafią wysłać bardzo dużo żądań.

W tym roku często pojawiały się też inne roboty:

- `mj12bot` (Majestic): 7,3% na komputerach, 7,3% na urządzeniach mobilnych
- `googlebot`: 6,2% na komputerach, 6,7% na urządzeniach mobilnych
- `nutch`: 5,0% na komputerach, 4,8% na urządzeniach mobilnych

##### `bingbot` rzadko wymieniany w `robots.txt`

`bingbot` zajmuje 22. miejsce wśród robotów wymienianych w plikach `robots.txt` i występuje w mniej niż 3% z nich. Jeśli bot pojawia się w `robots.txt`, znaczy to, że zarządcom witryny zależy na tym robocie na tyle, by wprost kontrolować jego zachowanie: wpuścić go, ograniczyć mu dostęp albo ustawić tempo skanowania. Rzadkie wzmianki wskazują na obojętność, a nie na niechęć. Mimo ogromnych <a hreflang="en" href="https://blogs.microsoft.com/on-the-issues/2025/01/03/the-golden-opportunity-for-american-ai/">inwestycji Microsoftu w AI</a> i <a hreflang="en" href="https://blogs.microsoft.com/blog/2023/02/07/reinventing-search-with-a-new-ai-powered-microsoft-bing-and-edge-your-copilot-for-the-web/">włączenia ChatGPT do Binga</a> sam robot nie zyskał na znaczeniu w plikach `robots.txt`. Choć Bing zyskał funkcje AI, jego obecność w sieci i znaczenie dla właścicieli witryn w dużej mierze się nie zmieniły. Kontrastuje to z szybkim wzrostem liczby wzmianek o robotach AI, takich jak `gptbot`, w plikach `robots.txt`, o czym piszemy dalej.

##### Nieco częstsze wymienianie robotów z nazwy

{{ figure_markup(
  image="robotstxt-seo-tool-related-user-agents.png",
  caption="Roboty narzędzi SEO wymienione w `robots.txt`.",
  description="Wykres słupkowy pokazujący, jak często pliki `robots.txt` wymieniają roboty narzędzi SEO. `ahrefsbot` występuje w 9,3% witryn na komputerach i 9,5% na urządzeniach mobilnych. `ahrefssiteaudit` występuje w 4,6% witryn na komputerach i 4,3% na urządzeniach mobilnych. `mj12bot` występuje w 7,3% witryn na komputerach i 7,3% na urządzeniach mobilnych. `semrushbot` występuje w 3,0% witryn na komputerach i 3,1% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=747347117&format=interactive",
  sheets_gid="1725497160",
  sql_file="robots-txt-user-agent-usage-2025.sql"
  )
}}

W porównaniu z 2024 r. nieco większa część plików `robots.txt` zawiera w 2025 r. dyrektywy dla robotów wymienionych z nazwy, zamiast polegać wyłącznie na uniwersalnym symbolu wieloznacznym `*`. Na przykład na urządzeniach mobilnych MJ12Bot wzrósł z 6,6% w zeszłym roku do 7,3% w 2025 r., Googlebot z 6,4% do 6,7%, a Nutch z 4,3% do 4,81%. Te niewielkie wzrosty wskazują na stopniowe dopracowywanie reguł. Coraz więcej właścicieli witryn ustawia reguły skanowania dla konkretnych robotów tam, gdzie ma to znaczenie, ale nie rezygnuje z prostoty uniwersalnych ustawień.

Dominacja `*` przy rosnącej liczbie wzmianek o konkretnych botach w `robots.txt` wskazuje na pragmatyczną równowagę. Uniwersalne dyrektywy pozostają normą, a witryny dodają reguły dla wybranych robotów tam, gdzie uzasadniają to względy biznesowe. Nie wszystkie roboty interpretują `*` tak samo. AdsBot Google go ignoruje, a Applebot najpierw stosuje reguły dla Googlebota, a dopiero potem `*`, dlatego w niektórych przypadkach trzeba wskazać robota wprost.

##### Roboty AI wymienione w `robots.txt`

Rozwój robotów AI zmienił `robots.txt` z tradycyjnego narzędzia optymalizacji pod kątem wyszukiwarek w szerszy mechanizm zarządzania uprawnieniami do treści. W 2025 r. dyrektyw dla botów związanych z AI było znacznie więcej niż w 2024 r.

{{ figure_markup(
  image="robotstxt-ai-related-user-agents.png",
  caption="Roboty AI wymienione w `robots.txt`.",
  description="Wykres słupkowy pokazujący wzrost częstości wymieniania robotów z nazwy w plikach `robots.txt`. `gptbot` występuje w 4,5% witryn na komputerach i 4,2% na urządzeniach mobilnych. `petalbot` występuje w 4,0% witryn na komputerach i 4,4% na urządzeniach mobilnych. `claudebot` występuje w 3,6% witryn na komputerach i 3,4% na urządzeniach mobilnych. `ccbot` występuje w 3,5% witryn na komputerach i 3,2% na urządzeniach mobilnych. `amazonbot` występuje w 3,3% witryn na komputerach i 3,0% na urządzeniach mobilnych. `google-extended` występuje w 3,4% witryn na komputerach i 3,0% na urządzeniach mobilnych. `perplexitybot` występuje w 2,8% witryn na komputerach i 2,7% na urządzeniach mobilnych. `chatgpt-user` występuje w 2,8% witryn na komputerach i 2,5% na urządzeniach mobilnych. `facebookbot` występuje w 2,9% witryn na komputerach i 2,5% na urządzeniach mobilnych. `meta-externalagent` występuje w 2,8% witryn na komputerach i 2,5% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=725000646&format=interactive",
  sheets_gid="1725497160",
  sql_file="robots-txt-user-agent-usage-2025.sql"
  )
}}

Porównanie rok do roku pokazuje coraz szybszy wzrost:

- `gptbot`: 4,5% (komputery) i 4,2% (urządzenia mobilne) wobec 2,9% (komputery) i 2,7% (urządzenia mobilne) w 2024 r., czyli wzrost o ok. 55%.
- `ccbot`: 3,5% (komputery) i 3,2% (urządzenia mobilne) wobec 2,7% (komputery) i 2,4% (urządzenia mobilne) w 2024 r.
- `petalbot`: 4,0% (komputery) i 4,4% (urządzenia mobilne) w tym roku. W 2024 r. nie był liczony osobno.
- `claudebot`: 3,6% (komputery) i 3,4% (urządzenia mobilne) wobec 1,9% (komputery) i 1,6% (urządzenia mobilne) w 2024 r., czyli prawie dwa razy więcej.

Dane z 2024 r. obejmowały szersze kategorie, takie jak `anthropic-ai` (w zeszłym roku 2,0% na komputerach i 1,7% na urządzeniach mobilnych) i `chatgpt-user` (w zeszłym roku 2,0% na komputerach i 1,7% na urządzeniach mobilnych), a dane z 2025 r. pokazują, że witryny częściej wskazują konkretne boty.

W tym roku wśród robotów AI pojawiły się też `amazonbot` (3,3% na komputerach, 3,0% na urządzeniach mobilnych), `google-extended` (3,4% na komputerach, 3,0% na urządzeniach mobilnych), `perplexitybot` (2,8% na komputerach, 2,7% na urządzeniach mobilnych), `chatgpt-user` (2,8% na komputerach, 2,5% na urządzeniach mobilnych), `facebookbot` (2,9% na komputerach, 2,5% na urządzeniach mobilnych) i `meta-externalagent` (2,8% na komputerach, 2,5% na urządzeniach mobilnych).

Wskazywanie robotów z nazwy rośnie z roku na rok powoli, ale w przypadku robotów AI zmiana była znacznie gwałtowniejsza. Prawie dwukrotny wzrost dla `gptbot` od 2024 r. oraz wyraźna obecność `petalbot`, `claudebot` i innych to jeden z najszybszych przyrostów dyrektyw `robots.txt` dla konkretnych robotów w ostatnich latach: od marginalnej obecności w 2023 r. do kilku procent w 2025 r.

Ta zmiana komplikuje sprawy właścicielom witryn. Oprócz pytania „Czy ta strona powinna być indeksowana w wyszukiwarce?” muszą teraz zadawać też pytanie „Czy te treści mogą posłużyć do trenowania modeli AI?”. To odrębne kwestie o innych skutkach biznesowych i etycznych.

Plik `robots.txt` stał się narzędziem kontroli o dwóch zadaniach, które trzeba wyważyć: widoczności w wyszukiwarkach i ochrony przed masowym zbieraniem danych. Ten trend zapewne się nasili, w miarę jak będzie przybywać modeli i robotów AI.

## `llms.txt`

Plik `llms.txt` zaproponowano jako nowy standard, który ma „dostarczać informacji pomagających dużym modelom językowym (LLM) korzystać z witryny podczas wnioskowania” (według <a hreflang="en" href="http://llmstxt.org">llmstxt.org</a>). Ten plik tekstowy zawiera mocno uproszczoną wersję treści witryny w formacie Markdown, żeby modele językowe mogły ją łatwiej przyswoić, a potem wykorzystać w generowanych odpowiedziach.

Standard nie upowszechnił się i wywołuje spory w branży SEO. Google wielokrotnie podkreślał, że nie korzysta z `llms.txt`, i <a hreflang="en" href="https://www.seroundtable.com/google-ai-llms-txt-39607.html">żadna usługa Google obecnie tego nie robi</a>. Anthropic <a hreflang="en" href="https://docs.claude.com/llms-full.txt">przejął jednak inicjatywę w sprawie `llms.txt`</a>, co budzi nadzieję, że format może się stać niezawodnym narzędziem do zarządzania tym, jak modele wykorzystują treści podczas wnioskowania, i do optymalizowania tego procesu.

### Popularność `llms.txt`

Niezależnie od tego, czy `llms.txt` okaże się sensownym narzędziem SEO albo optymalizacji pod AI, pojawienie się nowego formatu plików i proponowanego standardu może wpłynąć na to, jak witryny będą budowane i optymalizowane.

Na potrzeby Web Almanac 2025 dodaliśmy pomiary, które pokazują, jak bardzo `llms.txt` upowszechnił się w sieci.

{{ figure_markup(
  image="valid-llms-txt.png",
  caption="Poprawny plik `llms.txt`",
  description="Wykres słupkowy pokazujący popularność `llms.txt`: plik występuje w 2,13% witryn na komputerach i 2,10% na urządzeniach mobilnych. Oznacza to, że 97,87% witryn na komputerach i 97,90% na urządzeniach mobilnych nie ma pliku `llms.txt`.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=637355278&format=interactive",
  sheets_gid="1895020036",
  sql_file="llms-status-2025.sql"
  )
}}

Odsetek witryn z tym plikiem jest stosunkowo niski i wynosi 2%. Mimo to te liczby można uznać za warte uwagi, bo format `llms.txt` jest bardzo nowy, a we wszystkich przeanalizowanych witrynach mobilnych znaleźliśmy łącznie 324 184 poprawne pliki.

Treść tych plików `llms.txt` podpowiada, skąd na razie biorą się wdrożenia tego standardu i co zapewne będzie je napędzać w przyszłości.

- 39,6% plików `llms.txt` wiąże się z wtyczką All in One SEO
- 3,6% plików `llms.txt` wiąże się z wtyczką Yoast SEO

Wiemy to z komentarzy, które te rozszerzenia CMS domyślnie zostawiają w generowanych plikach. Pokazuje to, że u wielu właścicieli witryn plik `llms.txt` wygenerował CMS albo wtyczka. Nie możemy zatem mieć pewności, czy obecność pliku `llms.txt` to zawsze świadoma decyzja i poparcie dla standardu, czy przypadek.

Od stycznia 2025 r. [zainteresowanie tym nowym standardem rośnie](https://trends.google.com/trends/explore?q=llms.txt), a jego przyszłość zależy od uznania ze strony jednej czy dwóch najważniejszych firm AI. Mimo to dane z 2026 r. będą ciekawe.

## Dyrektywy dla robotów

[Dyrektywa dla robotów](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) pozwala na poziomie strony kontrolować, jak konkretna strona jest indeksowana i wyświetlana w wynikach wyszukiwania. Dyrektywy działają podobnie jak pliki `robots.txt`, ale mają inne zadania:

- *dyrektywy* dla robotów wpływają na **indeksowanie i wyświetlanie w wynikach**,
- `robots.txt` reguluje **skanowanie**.

Aby dyrektywa zadziałała, robot musi mieć dostęp do strony. Jeśli robots.txt blokuje stronę, robot może nigdy nie zobaczyć jej dyrektyw ani ich nie zastosować.

### Wdrażanie dyrektyw dla robotów

Dyrektywy dla robotów wdraża się na dwa główne sposoby:

1. Tagiem [`<meta name=robots>`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/meta/name/robots) umieszczonym w sekcji `<head>` strony
2. Nagłówkiem HTTP [`X-Robots-Tag`](https://developer.mozilla.org/docs/Web/HTTP/Reference/Headers/X-Robots-Tag)

Wybór metody zależy od konkretnego zastosowania oraz od dostępnych środków i narzędzi.

Tagów `meta` robots używa się głównie na stronach HTML. Większość popularnych systemów CMS obsługuje je od razu albo przez wtyczki. Obsługują je też inne popularne i dobrze wspierane frameworki.

Dużą zaletą `X-Robots-Tags` jest to, że można je stosować także do plików innych niż HTML, np. PDF-ów czy dokumentów. Użytkownikom CMS-ów często trudniej je jednak ustawić, więc nie zawsze wchodzą w grę.

{{ figure_markup(
  image="robots-directive-implementation.png",
  caption="Sposób wdrożenia dyrektyw dla robotów",
  description="Wykres słupkowy z metodami wdrażania dyrektyw dla robotów w witrynach. Dyrektyw w tagu meta robots używa 47,0% witryn na komputerach i 47,9% na urządzeniach mobilnych. Dyrektyw `X-Robots-Tag` używa 0,6% witryn na komputerach i 0,7% na urządzeniach mobilnych. Obu metod jednocześnie, czyli tagu meta robots i `X-Robots-Tag`, używa 0,4% witryn na komputerach i 0,4% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=736143902&format=interactive",
  sheets_gid="574446946",
  sql_file="seo-stats-2025.sql"
  )
}}

Tag `meta` robots jest zdecydowanie najczęstszym sposobem wdrażania dyrektyw dla robotów: występuje na 47,0% stron na komputerach i 47,9% na urządzeniach mobilnych. X-Robots jest daleko w tyle z wynikiem 0,6% (komputery) i 0,7% (urządzenia mobilne).

Odsetek stron z tagiem `meta` robots wzrósł rok do roku: przed rokiem wynosił 45,5% (komputery) i 46,2% (urządzenia mobilne). Wdrożenia `X-Robots-Tag` utrzymały się mniej więcej na tym samym poziomie. Dyrektywa dla robotów występuje na 50% podstron i 46% stron głównych.

Na 0,4% stron na komputerach i na urządzeniach mobilnych wdrożono jednocześnie tag `meta` robots i nagłówek `X-Robot-Tag`. Ten odsetek nie zmienił się od zeszłego roku. Takie rozwiązanie nie jest jednak polecane, bo zwiększa ryzyko sprzecznych sygnałów z obu źródeł.

#### Reguły w dyrektywach dla robotów

Sposób wdrożenia to nie wszystko. O tym, jak traktować stronę lub dokument, decydują [reguły dyrektyw](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag#directives).

Reguły można dodać do tagu `meta` robots albo do `X-Robots-Tag` jako wartości rozdzielone przecinkami.

W analizie reguł dyrektyw opieraliśmy się na wyrenderowanym kodzie HTML.

{{ figure_markup(
  image="robots-directive-rules.png",
  caption="Reguły dyrektyw dla robotów",
  description="Wykres słupkowy pokazujący, jak często strony stosują reguły dyrektyw dla robotów. Dyrektywa `follow` występuje w 64,0% witryn na komputerach i 60,5% na urządzeniach mobilnych. Dyrektywa index występuje w 69,0% witryn na komputerach i 59,3% na urządzeniach mobilnych. Dyrektywa `nofollow` występuje w 2,4% witryn na komputerach i 2,8% na urządzeniach mobilnych. Dyrektywa `noindex` występuje w 3,5% witryn na komputerach i 2,4% na urządzeniach mobilnych. Dyrektywa `max-image-preview` występuje w 5,0% witryn na komputerach i 2,8% na urządzeniach mobilnych. Dyrektywa `max-snippet` występuje w 2,2% witryn na komputerach i 1,1% na urządzeniach mobilnych. Dyrektywa `max-video-preview` występuje w 1,6% witryn na komputerach i 0,8% na urządzeniach mobilnych. Dyrektywa `noarchive` występuje w 2,5% witryn na komputerach i 1,8% na urządzeniach mobilnych. Dyrektywa `nosnippet` występuje w 0,1% witryn na komputerach i 0,1% na urządzeniach mobilnych. Dyrektywa `notranslate` występuje w 0,0% witryn na komputerach i 0,0% na urządzeniach mobilnych. Pozostałe dyrektywy pokazuje wykres.
",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=779209791&format=interactive",
  sheets_gid="3780528",
  sql_file="robots-meta-usage-2025.sql"
  )
}}

Dwie najczęstsze reguły, `follow` i `index`, to wartości domyślne. Obowiązują, gdy na stronie nie ma reguł o przeciwnym działaniu, takich jak `noindex` i `nofollow`. Google pomija `index` i `follow`.

Oznaczają one, że roboty mają zindeksować stronę i podążać za linkami na niej. Na urządzeniach mobilnych `follow` występuje na 60,5% stron, a `index` na 59,3%, co sugeruje, że obie reguły zwykle pojawiają się razem i się uzupełniają.

Tak dużą liczbę technicznie zbędnych połączeń reguł `meta` robots może tłumaczyć wtyczka Yoast SEO, <a hreflang="en" href="https://developer.yoast.com/features/seo-tags/meta-robots/functional-specification/#:~:text=Unless%20otherwise%20defined%20by%20the%20user%20(or%20via%20page/template/filtering%20logic)%2C%20%7B%7Bvalues%7D%7D%20outputs%20index%2C%20follow.">która domyślnie dodaje `index,follow`</a>. Yoast działa na ok. 16% stron głównych zarówno na komputerach, jak i na urządzeniach mobilnych, a wśród <a hreflang="en" href="https://www.wappalyzer.com/technologies/seo/">wszystkich wykrytych narzędzi SEO</a> odpowiada za prawie 70% przypadków.

Na kolejnych miejscach wśród reguł `meta` robots są `nofollow` i `noindex`. Występują znacznie rzadziej: na 2,8% stron na komputerach i 2,4% na urządzeniach mobilnych.

{{ figure_markup(
  image="seo-tools.png",
  caption="Najczęstsze wdrożenia dyrektyw dla robotów",
  description="Wykres słupkowy z najczęstszymi regułami dyrektyw dla robotów wdrożonymi w witrynach. Yoast SEO występuje w 15,96% witryn na komputerach i 15,49% na urządzeniach mobilnych. RankMath SEO występuje w 3,56% witryn na komputerach i 3,60% na urządzeniach mobilnych. All in One SEO występuje w 2,96% witryn na komputerach i 2,92% na urządzeniach mobilnych. Yoast SEO Premium występuje w 1,42% witryn na komputerach i 1,30% na urządzeniach mobilnych. Ahrefs występuje w 0,28% witryn na komputerach i 0,25% na urządzeniach mobilnych. The SEO Framework występuje w 0,18% witryn na komputerach i 0,15% na urządzeniach mobilnych. SEOmatic występuje w 0,07% witryn na komputerach i 0,05% na urządzeniach mobilnych. Avada SEO występuje w 0,06% witryn na komputerach i 0,06% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1233372001&format=interactive",
  sheets_gid="2072167686",
  sql_file="wordpress_seo_plugin-2025.sql"
  )
}}

Kolejny element dyrektyw `meta` robots to atrybut `name`, który pozwala wskazać, czy dyrektywy dotyczą user agenta konkretnego robota. Dzięki temu można na przykład dopasować zachowanie, jeśli niektóre roboty wymagają osobnych reguł, a inne nie.

Najczęściej wymieniane w tym atrybucie roboty są takie same jak w 2024 r.: obok domyślnego `robots` najczęściej pojawiają się `bingbot`, `msnbot`, `googlebot` i `google-news`.

{{ figure_markup(
  image="robots-directive-rules-by-name.png",
  caption="Reguły dyrektyw dla robotów według nazwy robota",
  description="Wykres słupkowy porównujący reguły dyrektyw dla robotów na stronach mobilnych według robota wymienionego w dyrektywie. Wymienione boty to `bingbot`, `msnbot`, `googlebot` i `googlebot-news`. Wartości wyglądają tak: `follow`: 94,9%; 78,8%; 61,0%; 75,6%; 54,0%. index: 92,6%; 66,8%; 60,7%; 77,3%; 58,3%. `nofollow`: 0,8%; 3,9%; 1,9%; 2,4%; 3,9%. `noindex`: 1,4%; 5,0%; 3,5%; 3,5%; 9,1%. `max_image_preview`: 84,4%; 0,5%; 71,1%; 25,2%; 3,8%. `max_snippet`: 84,4%; 0,5%; 42,1%; 24,9%; 1,6%. `max_video_preview`: 84,2%; 0,5%; 42,1%; 24,6%; 1,2%. `noarchive`: 2,0%; 3,5%; 0,9%; 4,5%; 1,1%. `nosnippet`: 0,1%; 0,1%; 0,1%; 0,8%; 5,5%. `notranslate`: 0,0%; 0,0%; 0,0%; 1,2%; 0,1%. `noimageindex`: 0,1%; 0,0%; 0,1%; 0,7%; 0,1%.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1906268341&format=interactive",
  sheets_gid="3780528",
  sql_file="robots-meta-usage-2025.sql",
  width=600,
  height=648
  )
}}

`msnbot` to dawny robot, którego zastąpił `bingbot`. To, że wciąż pojawia się w dyrektywach dla robotów, sugeruje, że witryny z opóźnieniem aktualizują albo usuwają nieaktualne nazwy robotów. Potwierdza to także fakt, że nowsze reguły, takie jak `max_image_preview`, `max_snippet` i `max_video_preview`, są często stosowane wobec `googlebot` i `bingbot`, ale nie wobec `msnbot`.

### Tag `indexifembedded`

`indexifembedded` to dobrze już ugruntowana reguła meta robots. Ten bardzo wyspecjalizowany tag pozwala wskazać, że treść w ramce iframe ma być traktowana jako część strony, na której ją osadzono. Działa tylko w połączeniu z `noindex`, a obecnie obsługuje go wyłącznie Google.

{{ figure_markup(
  image="indexifembedded-usage-in-iframe-content.png",
  caption="Użycie `indexifembedded` w treści `iframe`",
  description="Wykres słupkowy pokazujący, jak często w sekcji head stron występują nieprawidłowe elementy HTML. Elementy `iframe` z regułą `indexifembedded` występują w 88,9% witryn na komputerach i 87,7% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=489480572&format=interactive",
  sheets_gid="3780528",
  sql_file="robots-meta-usage-2025.sql"
  )
}}

W treści ramek iframe reguła `indexifembedded` występuje w prawie 90% przypadków: 88,9% na komputerach i 87,7% na urządzeniach mobilnych. Ciekawe, że po wzrostach w latach 2022–2024 w 2025 r. jej użycie spadło z 99,9%.

### Nieprawidłowe elementy w `<head>`

Roboty wyszukiwarek przetwarzają treść zgodnie ze standardami HTML. Jednym z problemów, na jakie mogą trafić, są nieprawidłowe elementy HTML w sekcji `<head>` strony. Przez nie sekcja `<head>` może się niejawnie zamknąć przedwcześnie, a wszystkie pozostałe elementy `<head>` trafiają wtedy do `<body>` strony.

SEO traci na tym najbardziej, gdy ważne metadane, takie jak `title`, tagi `canonical`, hreflang czy dyrektywy meta robots, znajdują się poniżej nieprawidłowego elementu w `head`. W `body` przestają one działać.

{{ figure_markup(
  image="pages-with-invalid-html-in-head.png",
  caption="Strony z nieprawidłowym kodem HTML w ``<head>``",
  description="Wykres pokazujący strony z nieprawidłowym kodem HTML w sekcji head. Nieprawidłowe elementy HTML występują w 10,1% witryn na komputerach i 10,3% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1130119859&format=interactive",
  sheets_gid="702547823",
  sql_file="invalid-head-sites-2025.sql"
  )
}}

Nieprawidłowych elementów w head jest w tym roku mniej, więc trend spadkowy z danych z 2024 r. trwa. Rok do roku znów widzimy mniej nieprawidłowych elementów w sekcjach `<head>` stron.

W 2025 r. nieprawidłowe elementy w `<head>` występują na 10,1% stron na komputerach i 10,3% na urządzeniach mobilnych. W porównaniu z danymi z 2024 r., czyli 10,6% na komputerach i 10,9% na urządzeniach mobilnych, to spadek o 4,7% (komputery) i 5,2% (urządzenia mobilne).

Za „nieprawidłowe” elementy `<head>` uznajemy wszystko, co znajduje się w sekcji `<head>` strony i nie wynika ze standardów W3C. Według [dokumentacji wyszukiwarki Google](https://developers.google.com/search/docs/crawling-indexing/valid-page-metadata#use-valid-elements-in-the-head-element) w `<head>` można używać ośmiu prawidłowych elementów:

- `<title>`
- `<meta>`
- `<link>`
- `<script>`
- `<style>`
- `<base>`
- `<noscript>`
- `<template>`

Najczęstsze nieprawidłowe elementy w 2025 r. są takie same jak w danych z 2024 r.: tagi `<img>`, `<div>` i `<a>`.

{{ figure_markup(
  image="invalid-head-elements.png",
  caption="Nieprawidłowe elementy w `head`",
  description="Wykres słupkowy z nieprawidłowymi elementami HTML w sekcji `head` stron. Element `img` występuje tam błędnie w 27,2% witryn na komputerach i 23,0% na urządzeniach mobilnych. Element `div` występuje w 11,5% witryn na komputerach i 10,6% na urządzeniach mobilnych. Element `a` występuje w 5,2% witryn na komputerach i 4,9% na urządzeniach mobilnych. Element `iframe` występuje w 3,5% witryn na komputerach i 3,1% na urządzeniach mobilnych. Element `p` występuje w 3,3% witryn na komputerach i 3,2% na urządzeniach mobilnych. Element `span` występuje w 3,2% witryn na komputerach i 3,1% na urządzeniach mobilnych. Element `br` występuje w 2,6% witryn na komputerach i 2,5% na urządzeniach mobilnych. Element `input` występuje w 2,4% witryn na komputerach i 2,42% na urządzeniach mobilnych. Element `li` występuje w 1,9% witryn na komputerach i 2,2% na urządzeniach mobilnych. Element `ul` występuje w 1,9% witryn na komputerach i 2,2% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=9729751&format=interactive",
  sheets_gid="702547823",
  sql_file="invalid-head-sites-2025.sql"
  )
}}

W przypadku nieprawidłowych tagów `<img>` w 2024 r. nastąpił gwałtowny wzrost w porównaniu z 2022 r., a wyniki z 2025 r. są stabilniejsze: w tym roku 27,2% na komputerach i 23% na urządzeniach mobilnych wobec 29% na komputerach i 22% na urządzeniach mobilnych przed rokiem. Na komputerach odsetek spadł, a na urządzeniach mobilnych nieco wzrósł.

W przypadku tagów `<div>` nie widać wyraźnej zmiany: 11,5% na komputerach i 10,6% na urządzeniach mobilnych. Tagi `<a>` także nie zmieniły się znacząco od zeszłego roku: 5,2% (komputery) i 4,9% (urządzenia mobilne).

## Wybór strony kanonicznej

Tagi `canonical` wskazują wyszukiwarkom, która wersja strony jest główna, gdy istnieją duplikaty lub prawie identyczne kopie. Bez nich roboty mogą rozdzielić sygnały rankingowe między kilka adresów, zmarnować budżet indeksowania i pokazać w wynikach wyszukiwania niewłaściwy URL. Dzięki nim cały autorytet i wszystkie preferencje indeksowania wskazują na jedną, ostateczną stronę.

Tagi `canonical` nie są dyrektywami, w przeciwieństwie do `meta` robots. To „silne wskazówki”, które przy poprawnym wdrożeniu dają wyszukiwarce dodatkowy sygnał i ograniczają problemy z pozycjami.

Odsetek stron z tagiem `canonical` znów wzrósł: z 65% w zeszłym roku zarówno na urządzeniach mobilnych, jak i na komputerach do 68% (komputery) i 67% (urządzenia mobilne) w 2025 r.

{{ figure_markup(
  image="canonical-usage.png",
  caption="Użycie tagu `canonical`",
  description="Wykres słupkowy pokazujący użycie tagu `canonical` na stronach na komputerach i na urządzeniach mobilnych. Na komputerach tag `canonical` występuje na 68% stron, a na urządzeniach mobilnych na 67%. Ponadto 7% stron na komputerach i 9% na urządzeniach mobilnych jest skanonizowanych, czyli inne strony wskazują je jako wersję kanoniczną.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=180455031&format=interactive",
  sheets_gid="574446946",
  sql_file="seo-stats-2025.sql"
  )
}}

Strona jest „skanonizowana”, gdy jej adres kanoniczny jest inny niż adres samej strony. Takich stron w tym roku również przybyło: z 6% (komputery) i 8% (urządzenia mobilne) w 2024 r. do 7% (komputery) i 9% (urządzenia mobilne) w 2025 r.

### Wdrażanie tagu `canonical`

Tagi `Canonical`, podobnie jak meta robots, można wdrożyć w odpowiedzi HTTP albo w sekcji `head` strony. Wybór metody może zależeć od platformy i wymagań, a każda z nich ma swoje zalety i wady.

Najczęściej stosuje się `Canonicals` w sekcji `head` strony (`rel="canonical"`), bo obsługuje je standardowo większość CMS-ów. Wskazują one adres kanoniczny strony.

Nagłówki HTTP z adresem kanonicznym działają tak samo, a do tego można ich używać przy innych typach plików, np. PDF-ach. Wdraża się je jednak rzadziej i wymagają większej wiedzy technicznej.

{{ figure_markup(
  image="canonical-implementation.png",
  caption="Wdrożenie tagu `canonical`",
  description="Wykres słupkowy z metodami wdrażania adresu kanonicznego w witrynach. Tagi `Canonical` w nagłówku HTTP występują w 0,58% witryn na komputerach i 0,50% na urządzeniach mobilnych. Tagi `Canonical` w surowym kodzie HTML występują w 64,40% witryn na komputerach i 64,27% na urządzeniach mobilnych. Tagi `Canonical` w wyrenderowanym kodzie występują w 66,01% witryn na komputerach i 66,11% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=580513321&format=interactive",
  sheets_gid="1477268458",
  sql_file="pages-canonical-stats-2025.sql"
  )
}}

Adres kanoniczny w nagłówku HTTP wciąż występuje bardzo rzadko w porównaniu z tagami `rel="canonical"`: w 2025 r. na 0,6% stron na komputerach i 0,5% na urządzeniach mobilnych. To tylko niewielki spadek w porównaniu z 2024 r., gdy było to 0,7% (komputery) i 0,6% (urządzenia mobilne).

### Tagi kanoniczne w surowym i wyrenderowanym HTML

Tagi `rel=canonical` w sekcji `head` strony mogą się pojawić w surowym kodzie HTML, w wyrenderowanym kodzie HTML albo w obu, zależnie od tego, jak zbudowano witrynę. Najpewniej jest jednak umieścić tag `canonical` w surowym kodzie HTML, żeby po renderowaniu się nie zmienił.

Na stronach opartych na JavaScripcie tag kanoniczny często jest dodawany albo zmieniany w przeglądarce, gdy strona skończy się renderować. Porównanie surowego i wyrenderowanego kodu pokazuje, że tylko w ok. 2% przypadków tagu kanonicznego brakuje w surowym HTML, a pojawia się on w wyrenderowanym DOM. Większość witryn umieszcza więc tag kanoniczny w surowym kodzie HTML i nie usuwa go przy renderowaniu.

W 2025 r. tag kanoniczny w surowym HTML występuje na 64,4% stron na komputerach i 64,27% na urządzeniach mobilnych, czyli tyle samo co w 2024 r. Odsetek stron z tagiem kanonicznym w wyrenderowanym kodzie wzrósł natomiast do 66% (komputery) i 66,1% (urządzenia mobilne) z 64% (komputery) i 65% (urządzenia mobilne) w zeszłym roku.

### Konflikty tagów kanonicznych

Renderowanie tagu kanonicznego w sekcji `head` za pomocą JavaScriptu może działać, ale zwiększa ryzyko błędów, dlatego statyczny tag ustawiany po stronie serwera jest zwykle bezpieczniejszy. Gdy tagi kanoniczne są ze sobą sprzeczne, tracą sens i mogą dawać nieoczekiwane efekty. Takich niezgodności jest o 0,1% mniej niż w 2024 r.: ich odsetek spadł z 0,8% (na komputerach i urządzeniach mobilnych) do 0,7% w tym roku.

{{ figure_markup(
  image="canonical-inconsistency.png",
  caption="Niespójności tagu `canonical`",
  description="Wykres słupkowy z problemami niespójności adresów kanonicznych w witrynach. Niezgodność tagów kanonicznych (Canonical Mismatch) występuje w 0,72% witryn na komputerach i 0,71% na urządzeniach mobilnych. Zmiana tagu kanonicznego po renderowaniu (Rendered Change Canonical) występuje w 2,71% witryn na komputerach i 3,02% na urządzeniach mobilnych. Zmiana adresu kanonicznego przez nagłówek HTTP (HTTP Header Changed Canonical) występuje w 0,25% witryn na komputerach i 0,21% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=284369724&format=interactive",
  sheets_gid="1477268458",
  sql_file="pages-canonical-stats-2025.sql"
  )
}}

## Wrażenia z korzystania ze strony

Wrażenia z korzystania ze strony (ang. <i lang="en">page experience</i>) opisują, jak użytkownicy naprawdę odbierają kontakt ze stroną, niezależnie od jej treści i pozycji w wynikach. Google wprowadził te sygnały do swoich systemów rankingowych w 2020 r. Mierzą one użyteczność, m.in. szybkość strony, dostosowanie do urządzeń mobilnych, stabilność wizualną i bezpieczeństwo. Od tego czasu Google włączył osobny system oceny wrażeń z korzystania ze strony do [głównych systemów rankingowych](https://developers.google.com/search/blog/2020/11/timing-for-page-experience), ale wskaźniki, na których się opierał, nadal wyznaczają dobre praktyki SEO i UX.

Dane z 2025 r. pokazują sieć dojrzałą technicznie, ale nierówną pod względem jakości doświadczenia użytkownika. HTTPS jest niemal powszechny, a dostosowanie do urządzeń mobilnych przestało być wyróżnikiem i stało się oczekiwaniem. Core Web Vitals (podstawowe wskaźniki internetowe) to dziś branżowy standard mierzenia rzeczywistej wydajności. Mimo tych postępów wciąż zdarzają się utrudnienia, od powolnego renderowania po nierówną reakcję na interakcje. Przypominają one właścicielom witryn, że o doświadczeniu użytkownika w równym stopniu decydują spójność i zgodność z wymaganiami.

### HTTPS

HTTPS wprowadzono, by zabezpieczyć wymianę danych między użytkownikami a witrynami i chronić informacje przed przechwyceniem lub zmianą. Później HTTPS stał się [oficjalnym sygnałem rankingowym](https://developers.google.com/search/blog/2014/08/https-as-ranking-signal) w algorytmie Google.

{{ figure_markup(
  image="https-usage.png",
  caption="Użycie HTTPS",
  description="Wykres słupkowy pokazujący użycie HTTPS na różnych typach stron. Strony główne korzystają z HTTPS w 84,6% witryn na komputerach i 86,6% na urządzeniach mobilnych. Podstrony korzystają z HTTPS w 92,4% witryn na komputerach i 93,4% na urządzeniach mobilnych. Wśród wszystkich stron z HTTPS korzysta 91,7% stron na komputerach i 91,5% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1953106420&format=interactive",
  sheets_gid="106300643",
  sql_file="lighthouse-seo-stats-2025.sql"
  )
}}

W 2025 r. z HTTPS korzysta 91,7% stron na komputerach i 91,5% na urządzeniach mobilnych, nieco więcej niż ok. 89% na wszystkich urządzeniach w 2024 r. Wzrost zwolnił, bo HTTPS stał się w praktyce domyślnym standardem w większości sieci. Pozostałą niewielką lukę tworzą starsze albo rzadko aktualizowane witryny, które jeszcze nie przeszły na HTTPS. Dlatego HTTPS jest dziś nie tyle wyróżnikiem, ile podstawowym oczekiwaniem użytkowników i wyszukiwarek.

Pełne, powszechne szyfrowanie nie jest jednak proste. [Raporty przejrzystości Google](https://transparencyreport.google.com/https/overview) wskazują na trwałe przeszkody. Niektóre kraje i organizacje blokują ruch HTTPS albo pogarszają jego jakość, a organizacje z ograniczonymi możliwościami technicznymi mogą odkładać wdrożenie na później. Nawet usługi Google mają z tym kłopot. Na przykład w Bloggerze zarządzanie certyfikatami dla domen należących do użytkowników bywa skomplikowane, gdy te domeny nie obsługują HTTPS natywnie. Te ograniczenia tłumaczą, dlaczego niewielka część witryn wciąż zostaje w tyle.

### Dostosowanie do urządzeń mobilnych

W 2023 r. Google zakończył przechodzenie na indeksowanie zorientowane na urządzenia mobilne (ang. <i lang="en">mobile-first indexing</i>), więc o pozycjach w wynikach decyduje teraz wersja mobilna witryny. Poniższe dane pokazują, jak powszechnie witryny wdrożyły w odpowiedzi praktyki projektowania przyjaznego urządzeniom mobilnym.

#### Tag meta `viewport`

Tag meta `viewport` określa, jak strona skaluje się i wyświetla na ekranach o różnych rozmiarach, dlatego jest podstawowym elementem projektowania responsywnego. Pojawił się wraz z popularnością przeglądania stron na telefonach i sprawia, że treść płynnie dopasowuje się do różnych urządzeń, a użytkownik nie musi powiększać strony ani przewijać jej w poziomie.

{{ figure_markup(
  image="meta-viewport-usage.png",
  caption="Użycie `meta viewport`",
  description="Wykres słupkowy pokazujący użycie tagu `meta viewport` w witrynach. Mediana odsetka stron z tagiem `meta viewport` wynosi 93,1% dla witryn na komputerach i 95,2% dla witryn na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1734425605&format=interactive",
  sheets_gid="106300643",
  sql_file="lighthouse-seo-stats-2025.sql"
  )
}}

Tag meta `viewport` jest niemal powszechny: występuje na 93,1% stron na komputerach i 95,2% na urządzeniach mobilnych. Zasady projektowania responsywnego są więc w nowoczesnych witrynach szeroko stosowane. Niewielka różnica między komputerami a urządzeniami mobilnymi oznacza, że programiści stosują jedno podejście responsywne na wszystkich urządzeniach, zamiast utrzymywać osobny kod dla wersji mobilnej i wersji na komputery. To oznaka pewnej dojrzałości praktyk projektowania przyjaznego urządzeniom mobilnym.

#### Użycie nagłówka `vary`

{{ figure_markup(
  image="vary-header-user.png",
  caption="Użycie nagłówka `Vary`",
  description="Wykres słupkowy pokazujący użycie nagłówka `Vary` w witrynach z podziałem na strony renderowane po stronie klienta i po stronie serwera. Nagłówka `Vary` nie ma (`FALSE`) na 99,3% stron renderowanych po stronie klienta i 99,8% stron renderowanych po stronie serwera, a występuje (`TRUE`) tylko na 0,2% stron renderowanych po stronie klienta i 0,7% stron renderowanych po stronie serwera.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=908000907&format=interactive",
  sheets_gid="713464186",
  sql_file="html-response-vary-header-used-2025.sql"
  )
}}

Kiedyś nagłówek `Vary: User-Agent header` był standardowym narzędziem dynamicznego wyświetlania, a dziś prawie zniknął. W 2025 r. ma go tylko ok. 1% stron, a niemal wszystkie witryny wybierają jedną wersję renderowania. Zbiega się to z upowszechnieniem tagu meta `viewport` (ponad 95%) i przejściem Google na indeksowanie zorientowane na urządzenia mobilne, przez co mniej witryn musi utrzymywać osobne wersje mobilne i na komputery. Sieć w dużej mierze przeszła na responsywne strony w jednej wersji.

### Czytelny rozmiar czcionki

Czytelność to jeden z podstawowych elementów wygody korzystania ze stron na telefonie. Użytkownik powinien swobodnie czytać treść bez powiększania i wysilania wzroku, czego wymagają też standardy dostępności. Według Wytycznych dla dostępności treści internetowych ([WCAG](https://www.w3.org/WAI/WCAG21/Understanding/resize-text.html#)) tekst główny powinien mieć co najmniej 16 px (1 rem) i dać się powiększyć do 200% bez psucia układu ani funkcji strony.

[Test czytelności czcionek](https://developer.chrome.com/docs/lighthouse/seo/font-size) w Lighthouse stosuje podobne kryterium i oznacza strony, na których mniej niż 60% widocznego tekstu ma rozmiar większy niż `12px`. W 2025 r. test przeszło 92% stron mobilnych, tyle samo co w 2024 r. To znak, że większość witryn spełnia dziś podstawowe standardy czytelności zarówno na stronach głównych, jak i na podstronach.

{{ figure_markup(
  image="legible-font-size-used-mobile.png",
  caption="Czytelny rozmiar czcionki (urządzenia mobilne)",
  description="Wykres słupkowy pokazujący, jak często strony mobilne mają czytelny rozmiar czcionki (16 px lub więcej). Czytelny rozmiar czcionki występuje na 92,07% stron głównych i 92,93% podstron.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1856892869&format=interactive",
  sheets_gid="106300643",
  sql_file="lighthouse-seo-stats-2025.sql"
  )
}}

### Core Web Vitals

Core Web Vitals mierzą, jak prawdziwi użytkownicy odbierają stronę. Dotyczą szybkości ładowania (Largest Contentful Paint, LCP), reakcji na interakcje (obecnie mierzonej wskaźnikiem Interaction to Next Paint, INP) i stabilności wizualnej (Cumulative Layout Shift, CLS).

{{ figure_markup(
  image="of-good-cwv-experiences-desktop.png",
  caption="Odsetek dobrych wyników Core Web Vitals (komputery)",
  description="Wykres liniowy pokazujący odsetek stron z dobrymi wynikami Core Web Vitals na komputerach od stycznia 2020 r. do czerwca 2025 r. W czerwcu 2025 r. dobry wynik Largest Contentful Paint (LCP) miało 74% stron, dobry wynik Cumulative Layout Shift (CLS) 72%, dobry wynik Interaction to Next Paint (INP) 97%, a dobry wynik Core Web Vitals ogółem 56%. Wyniki z czasem stale się poprawiały we wszystkich wskaźnikach poza FID, który utrzymywał się na stałym, wysokim poziomie, dopóki 12 marca 2024 r. nie zastąpił go wskaźnik Interaction to Next Paint (INP).",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1199819818&format=interactive",
  sheets_gid="1335667521",
  sql_file="core-web-vitals-2025.sql"
  )
}}

{{ figure_markup(
  image="percentage-of-good-cwv-experiences-mobile.png",
  caption="Odsetek dobrych wyników Core Web Vitals (urządzenia mobilne)",
  description="Wykres liniowy pokazujący odsetek stron z dobrymi wynikami Core Web Vitals na urządzeniach mobilnych od stycznia 2020 r. do czerwca 2025 r. W czerwcu 2025 r. dobry wynik Largest Contentful Paint (LCP) miało 62% stron, dobry wynik Cumulative Layout Shift (CLS) 81%, dobry wynik Interaction to Next Paint (INP) 77%, a dobry wynik Core Web Vitals ogółem 48%. Wyniki z czasem wyraźnie się poprawiły we wszystkich wskaźnikach, a FID przez cały ten okres utrzymywał się na stałym, wysokim poziomie, dopóki 12 marca 2024 r. nie zastąpił go wskaźnik Interaction to Next Paint (INP).",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1667754305&format=interactive",
  sheets_gid="1335667521",
  sql_file="core-web-vitals-2025.sql"
  )
}}

W 2025 r. wyniki Core Web Vitals w dużej mierze się ustabilizowały po kilku latach stałej poprawy rok do roku. Komputery nadal prowadzą: ok. 60% stron ma tam „dobry” wynik Core Web Vitals ogółem, a na urządzeniach mobilnych nieco ponad 50%. Różnica wynika z naturalnych przewag komputerów, takich jak szybszy sprzęt, lepsze łącza i mniej ograniczeń układu strony.

Na obu typach urządzeń najlepiej wypada CLS: test przechodzi ok. 75% stron. LCP wciąż jednak zostaje w tyle z wynikiem ok. 55–60% na urządzeniach mobilnych, co pokazuje, że szybkość ładowania pozostaje dziś najbardziej uporczywym problemem witryn w Core Web Vitals. Jak [pokazują badania](https://www.speedcurve.com/blog/psychology-site-speed/), wpływa to na zadowolenie użytkowników i może się odbijać na konwersjach, zwłaszcza gdy coraz więcej zależy od AI.

Widoczny od marca 2024 r. spadek jest najwyraźniejszy na urządzeniach mobilnych. To skutek tego, że Google <a hreflang="en" href="https://searchengineland.com/google-replace-fid-inp-core-web-vitals-414546#:~:text=On%20the%20left%2C%20long%20tasks,rankings%2C%E2%80%9D%20according%20to%20Splitt.">w marcu 2024 r. zastąpił First Input Delay (FID) wskaźnikiem Interaction to Next Paint (INP)</a>. INP pojawił się w narzędziach do pomiaru wydajności jeszcze przed tą zmianą i wprowadził ostrzejsze progi, które ujawniły problemy z reakcją na interakcje często pomijane przez FID. Ta stopniowa zmiana podniosła poprzeczkę dla „dobrego” doświadczenia użytkownika i tłumaczy spadek wyników w chwili, gdy zaczęła obowiązywać.

### Atrybut `loading` w obrazach

Atrybut `loading` mówi przeglądarce, kiedy pobrać i wyrenderować obraz. To wbudowana wskazówka wydajnościowa, która pomaga wyważyć szybkość i zużycie zasobów. Jego działanie określają dwie główne wartości:

- `lazy`: opóźnia ładowanie obrazów, aż znajdą się blisko widocznego obszaru ekranu. Zmniejsza to początkową wagę strony i poprawia odczuwalną wydajność.
- `eager`: pobiera obrazy od razu przy ładowaniu strony, dzięki czemu elementy widoczne bez przewijania, np. główne banery czy logo, pojawiają się natychmiast.

Ten atrybut pozwala programistom dopasować sposób ładowania do sytuacji: najważniejsze grafiki ładować od razu, a mniej ważne później, żeby skrócić czas ładowania i oszczędzać transfer.

{{ figure_markup(
  image="image-loading-properties.png",
  caption="Wartości atrybutu `loading` obrazów",
  description="Wykres słupkowy pokazujący użycie atrybutu loading obrazów w witrynach. Wartość `lazy` występuje w 68,1% obrazów na komputerach i 68,2% na urządzeniach mobilnych. Wartość `eager` występuje w 26,5% obrazów na komputerach i 26,6% na urządzeniach mobilnych. Wartość `auto` występuje w 5,1% obrazów na komputerach i 5,0% na urządzeniach mobilnych. Obrazy bez atrybutu loading to 0,1% zarówno na komputerach, jak i na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1802101112&format=interactive",
  sheets_gid="2043457799",
  sql_file="image-loading-property-usage-2025.sql"
  )
}}

W 2025 r. ok. 68% obrazów na komputerach i na urządzeniach mobilnych nie ma atrybutu loading, więc o sposobie ładowania decydują domyślne ustawienia przeglądarki. Ok. 26% korzysta z leniwego ładowania, a tylko 4–5% wprost ustawia ładowanie zachłanne (eager).

{{ figure_markup(
  image="home-page-image-loading-properties.png",
  caption="Wartości atrybutu `loading` obrazów na stronach głównych",
  description="Wykres słupkowy pokazujący użycie atrybutu `loading` obrazów na stronach głównych. Brak atrybutu (`missing`) dotyczy 66,97% obrazów na stronach głównych na komputerach i 66,67% na urządzeniach mobilnych. Wartość `lazy` występuje w 27,30% obrazów na stronach głównych na komputerach i 27,66% na urządzeniach mobilnych. Wartość `eager` występuje w 5,40% obrazów na stronach głównych na komputerach i 5,43% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=186621260&format=interactive",
  sheets_gid="2043457799",
  sql_file="image-loading-property-usage-2025.sql"
  )
}}

{{ figure_markup(
  image="inner-page-image-loading-properties.png",
  caption="Wartości atrybutu `loading` obrazów na podstronach",
  description="Wykres słupkowy pokazujący użycie atrybutu `loading` obrazów na podstronach. Obrazy bez atrybutu `loading` to 69,86% obrazów na podstronach na komputerach i 69,86% na urządzeniach mobilnych. Wartość `lazy` występuje w 25,34% obrazów na podstronach na komputerach i 25,34% na urządzeniach mobilnych. Wartość eager występuje w 4,60% obrazów na podstronach zarówno na komputerach, jak i na urządzeniach mobilnych. Wartość `auto` występuje w 0,10% obrazów na podstronach na komputerach i 0,10% na urządzeniach mobilnych. Obrazy z nieprawidłowym atrybutem `loading` to 0,06% na podstronach na komputerach i na urządzeniach mobilnych. Obrazy z pustym atrybutem `loading` to 0,04% na podstronach na komputerach i na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=132795067&format=interactive",
  sheets_gid="2043457799",
  sql_file="image-loading-property-usage-2025.sql"
  )
}}

Ten wzorzec powtarza się na różnych typach stron:

- Strony główne: 27,3% (komputery) i 27,7% (urządzenia mobilne) z leniwym ładowaniem
- Podstrony: 25,6% (komputery) i 25,3% (urządzenia mobilne) z leniwym ładowaniem

Przewaga obrazów bez atrybutu loading sugeruje, że leniwe ładowanie stosują głównie witryny nastawione na wydajność. Wiele innych witryn nie określa sposobu ładowania wprost. To zapewne witryny starsze albo oparte na systemach CMS. Przeglądarki niemal powszechnie obsługują `loading="lazy"` i projektowanie responsywne, więc większość obrazów mogłaby skorzystać z wyraźnie ustawionego leniwego ładowania, które poprawia odczuwalną wydajność i zmniejsza zużycie transferu.

### Ładowanie `lazy` i `eager` w ramkach iframe

{{ figure_markup(
  image="iframe-image-loading-properties.png",
  caption="Wartości atrybutu loading w ramkach `iframe`",
  description="Wykres słupkowy pokazujący, jak ramki `iframe` używają atrybutu loading. Ramki iframe bez atrybutu loading występują w 91,5% witryn na komputerach i 91,2% na urządzeniach mobilnych. Ramki z leniwym ładowaniem obok ramek bez atrybutu występują w 9,5% witryn na komputerach i 9,3% na urządzeniach mobilnych. Ramki z leniwym ładowaniem występują w 3,2% witryn na komputerach i 3,5% na urządzeniach mobilnych. Ramki z wartością auto obok ramek bez atrybutu występują w 0,9% witryn na komputerach i 0,8% na urządzeniach mobilnych. Ramki z ładowaniem zachłannym obok ramek bez atrybutu występują w 0,2% witryn na komputerach i 0,2% na urządzeniach mobilnych. Ramki z wartością auto występują w 0,1% witryn na komputerach i 0,1% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1842542140&format=interactive",
  sheets_gid="130917545",
  sql_file="iframe-loading-property-usage-2025.sql"
  )
}}

Samo dodanie `loading="lazy"` do ramki iframe opóźnia jej ładowanie do chwili, gdy znajdzie się blisko widocznego obszaru. Oszczędza to ok. 500 KB w przypadku [osadzonego filmu z YouTube’a](https://web.dev/articles/iframe-lazy-loading) albo [200 KB w przypadku widżetu Facebooka](https://web.dev/learn/performance/lazy-load-images-and-iframe-elements). Mimo to w 2025 r. atrybut loading w ramkach iframe wciąż jest rzadko używany: 91,5% stron na komputerach i 91,2% na urządzeniach mobilnych nie deklaruje go wcale. To tylko nieznaczny spadek z 92,8% (komputery) i 92,6% (urządzenia mobilne) w 2024 r.

Leniwe ładowanie ramek iframe ustawione wprost występuje na ok. 13% stron: 3,5% stron ma je we wszystkich ramkach, a 9,3% tylko w części ramek, obok ramek bez deklaracji. Często jest więc stosowane niekonsekwentnie. Tak jak w poprzednich latach ten wzorzec wynika zapewne z przewagi osadzonych elementów zewnętrznych, takich jak reklamy, filmy i panele analityczne, na które wydawcy mają ograniczony wpływ. Deklaracje `eager` praktycznie nie występują (0,2% na komputerach i na urządzeniach mobilnych), bo powtarzają tylko domyślne ustawienie przeglądarki. Choć leniwe ładowanie ramek iframe mogłoby wyraźnie poprawić wydajność, wciąż jest stosowane znacznie rzadziej niż leniwe ładowanie obrazów.

Ta niekonsekwencja wynika w dużej mierze z tego, że wśród ramek iframe dominują zewnętrzne elementy osadzone: reklamy, odtwarzacze wideo i panele analityczne. Kontroluje je ktoś inny, dlatego wydawcy mają ograniczone możliwości ustawienia sposobu ładowania czy dodania atrybutów. Często skrypty zewnętrzne wstawiają ramki iframe dynamicznie po załadowaniu strony, przez co roboty i audyty nie wykrywają ich atrybutów `loading`, nawet jeśli istnieją. Część pozornie „brakujących” atrybutów może zatem wynikać z ograniczeń pomiaru, a nie z rzeczywistych zaniedbań.

Ma to też związek z priorytetami programistów. Zespoły zwykle najpierw optymalizują wydajność własnych zasobów, czyli obrazów, skryptów i Core Web Vitals, a dopiero potem zajmują się ramkami iframe, które trudniej kontrolować i które dają mniejsze korzyści.

## SEO na stronie

W czasach, w których coraz więcej zależy od AI, struktura strony wciąż ma znaczenie. Tytuły, opisy meta (ang. <i lang="en">meta descriptions</i>) i nagłówki przekazują sens i intencję, a atrybuty multimediów zwiększają przejrzystość i dostępność. Dane z 2025 r. pokazują, że sposób używania tych elementów jest stabilny, a niewielkie przesunięcia to raczej drobne korekty niż duże zmiany.

### Metadane

{{ figure_markup(
  image="title-tag-and-meta-description.png",
  caption="Tag `title` i opis meta",
  description="Wykres słupkowy pokazujący obecność tagu title i opisu meta w witrynach. Tag title występuje na 98,6% stron na komputerach i 98,5% na urządzeniach mobilnych. Opis meta występuje na 67,7% stron na komputerach i 67,2% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=870468193&format=interactive",
  sheets_gid="574446946",
  sql_file="seo-stats-2025.sql"
  )
}}

Tag `title` pozostaje niemal powszechny. W 2025 r. ma go 98,62% stron na komputerach i 98,54% na urządzeniach mobilnych, nieco więcej niż w 2024 r., gdy było to 98,0% (komputery) i 98,2% (urządzenia mobilne). Ta stabilność pokazuje trwałe miejsce tego elementu w strategii SEO, mimo że wyszukiwarki często przepisują tytuły w wynikach. Wydawcy najwyraźniej wciąż traktują tagi title jako podstawę, niezależnie od tego, czy mają wpływ na to, co wyświetli się w wynikach.

Opisy meta zmieniały się inaczej. Najpierw ich odsetek spadł z 71% stron w 2022 r. do 66,7% (komputery) i 66,4% (urządzenia mobilne) w 2024 r., a w 2025 r. nieco wzrósł, do 67,7% (komputery) i 67,2% (urządzenia mobilne). Nie wrócił jeszcze do poziomu z 2022 r., ale tegoroczny wzrost sugeruje, że wydawcy wciąż uważają opisy meta za przydatne, bo pomagają podnieść współczynnik klikalności i zachować spójny przekaz na różnych platformach, choć Google może je przepisać.

### Długość elementu `title`

Tagi `title` to jeden z najczytelniejszych sygnałów tematu strony zarówno dla użytkowników, jak i dla algorytmów, ale ich skuteczność zależy częściowo od długości. Zbyt krótkim brakuje kontekstu, a zbyt długie mogą zostać ucięte w wynikach wyszukiwania. Dane z 2025 r. pokazują, że wydawcy wciąż trzymają się stabilnych wartości środkowych, a od 2024 r. niewiele się zmieniło.

{{ figure_markup(
  image="title-words-by-percentile.png",
  caption="Liczba słów w tytule według percentyla",
  description="Wykres słupkowy z rozkładem liczby słów w tagu `title` według percentyli. W 10. percentylu tagi `title` zawierają 3 słowa na komputerach i 4 słowa na urządzeniach mobilnych. W 25. percentylu zawierają 7 słów zarówno na komputerach, jak i na urządzeniach mobilnych. W 50. percentylu (medianie) zawierają 12 słów zarówno na komputerach, jak i na urządzeniach mobilnych. W 75. percentylu zawierają 18 słów zarówno na komputerach, jak i na urządzeniach mobilnych. W 90. percentylu zawierają 24 słowa na komputerach i 25 słów na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=737860354&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

Mediana długości tagu title to 12 słów zarówno na komputerach, jak i na urządzeniach mobilnych, tyle samo co przed rokiem. W 75. percentylu tytuły mają 18 słów, a w 90. percentylu 24 słowa na komputerach i 25 na urządzeniach mobilnych.

{{ figure_markup(
  image="title-characters-by-percentile.png",
  caption="Liczba znaków w tytule według percentyla",
  description="Wykres słupkowy z rozkładem liczby znaków w tagu `title` według percentyli. W 10. percentylu tagi `title` mają 28 znaków zarówno na komputerach, jak i na urządzeniach mobilnych. W 25. percentylu mają 46 znaków na komputerach i 47 na urządzeniach mobilnych. W 50. percentylu (medianie) mają 77 znaków na komputerach i 79 na urządzeniach mobilnych. W 75. percentylu mają 116 znaków na komputerach i 117 na urządzeniach mobilnych. W 90. percentylu mają 150 znaków na komputerach i 154 na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1675479095&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

Mediana długości tytułu wynosi 77 znaków na komputerach i 79 na urządzeniach mobilnych, prawie tyle samo co w 2024 r. W 75. percentylu długość rośnie do 116–117 znaków, a w 90. percentylu sięga 150–154 znaków.

To znacznie więcej niż często przywoływany „bezpieczny zakres” 50–60 znaków dla tytułów. Wydawcy najwyraźniej przedkładają pokrycie słów kluczowych i kontekst nad to, czy tytuł wyświetli się w całości.

To, że ten wzorzec utrzymał się od 2024 do 2025 r., może też wynikać z tego, że Google przepisuje tytuły. Skoro tytuły w wynikach wyszukiwania często się zmieniają, wydawcy mają mniej powodów, by dopasowywać je co do piksela do limitów wyświetlania.

### Długość opisu meta

{{ figure_markup(
  image="meta-description-words-by-percentile.png",
  caption="Liczba słów w opisie meta według percentyla",
  description="Wykres słupkowy z rozkładem liczby słów w opisie meta według percentyli. W 10. percentylu opisy meta zawierają 4 słowa zarówno na komputerach, jak i na urządzeniach mobilnych. W 25. percentylu opisy meta zawierają 18 słów na komputerach i 19 na urządzeniach mobilnych. W 50. percentylu (medianie) opisy meta zawierają 40 słów zarówno na komputerach, jak i na urządzeniach mobilnych. W 75. percentylu opisy meta zawierają 51 słów zarówno na komputerach, jak i na urządzeniach mobilnych. W 90. percentylu opisy meta zawierają 79 słów zarówno na komputerach, jak i na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=2126645889&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

{{ figure_markup(
  image="meta-description-chars-by-percentile.png",
  caption="Liczba znaków w opisie meta według percentyla",
  description="Wykres słupkowy z rozkładem liczby znaków w opisie meta według percentyli. W 10. percentylu opisy meta mają 69 znaków na komputerach i 70 na urządzeniach mobilnych. W 25. percentylu opisy meta mają 166 znaków na komputerach i 168 na urządzeniach mobilnych. W 50. percentylu (medianie) opisy meta mają 274 znaki zarówno na komputerach, jak i na urządzeniach mobilnych. W 75. percentylu opisy meta mają 329 znaków na komputerach i 330 na urządzeniach mobilnych. W 90. percentylu opisy meta mają 537 znaków na komputerach i 533 na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1000016762&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

Po gwałtownym wzroście w latach 2022–2024 rozkład w dużej mierze się ustabilizował. Tegoroczne dane pokazują:

- **Mediana (50. percentyl):** 40 słów i 274 znaki zarówno na komputerach, jak i na urządzeniach mobilnych. To tyle samo co w 2024 r., ale ponad dwa razy więcej niż mediana z 2022 r., czyli 19 słów i ok. 135 znaków.
- **10. percentyl:** 4 słowa i ok. 69–70 znaków, tyle samo co przed rokiem.
- **25. percentyl:** 18–19 słów i 166–168 znaków.
- **75. percentyl:** 51 słów i 329–330 znaków.
- **90. percentyl:** 79 słów i 533–537 znaków.

Ten rozkład potwierdza, że wydawcy ustalili wygodny zakres: opisy są na tyle długie, by coś przekazać, ale zwykle nie przekraczają ok. 80 słów albo ok. 540 znaków. Google często przepisuje fragmenty wyników, ale dobrze zbudowane opisy wciąż dają właścicielom witryn pewien wpływ na to, jak ich treści są prezentowane w innych miejscach.

W praktyce długość wyświetlanego fragmentu ogranicza szerokość w pikselach: ok. <a hreflang="en" href="https://ux.stackexchange.com/questions/125770/does-the-980px-screen-width-rule-still-stand">920–980 px</a> na komputerach i 680 px na urządzeniach mobilnych. Miejsce ucięcia zależy więc od szerokości znaków.

Jeśli ten wzorzec się utrzyma, dobrze zbudowane opisy meta przestaną być tylko tradycyjnym sygnałem dla wyników wyszukiwania. Będą też współdecydować o tym, czy AI w ogóle uwzględni stronę w streszczeniach albo cytatach.

### Nagłówki

Dobrze zbudowane nagłówki porządkują logiczny przebieg strony i prowadzą czytelników oraz roboty przez jej główne myśli, a nie tylko formatują tekst. Dane z 2025 r. pokazują stabilność wszystkich głównych tagów i tylko niewielkie zmiany w porównaniu z zeszłym rokiem.

{{ figure_markup(
  image="presence-of-heading-elements.png",
  caption="Obecność nagłówków",
  description="Wykres słupkowy pokazujący obecność nagłówków w witrynach. Nagłówki H1 występują na 71% stron na komputerach i 70% na urządzeniach mobilnych. Elementy H2 występują na 72% stron na komputerach i 71% na urządzeniach mobilnych. Elementy H3 występują na 60% stron na komputerach i 60% na urządzeniach mobilnych. Elementy H4 występują na 37% stron na komputerach i 36% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=2085727321&format=interactive",
  sheets_gid="574446946",
  sql_file="seo-stats-2025.sql"
  )
}}

- `<h1>`: występuje na 71% stron na komputerach i 70% na urządzeniach mobilnych. Nagłówek z treścią występuje nieco rzadziej, na 66% stron w obu przypadkach.
- `<h2>`: najczęstszy, występuje na 72% stron na komputerach i 71% na urządzeniach mobilnych, prawie zawsze z treścią.
- `<h3>`: występuje na 60% stron, a z treścią na 58%, tyle samo co w 2024 r.
- `<h4>`: występuje na 37% stron na komputerach i 36% na urządzeniach mobilnych, a z treścią na 35–36%.

Użycie nagłówków wyraźnie się ustabilizowało. W poprzednich latach `<h1>` przybywało, a `<h3>`/`<h4>` ubywało, ale 2025 r. potwierdza stały wzorzec.

{{ figure_markup(
  image="non-empty-heading-elements.png",
  caption="Niepuste nagłówki",
  description="Wykres słupkowy pokazujący niepuste nagłówki w witrynach. Niepuste elementy H1 występują na 66% stron na komputerach i na urządzeniach mobilnych. Niepuste elementy H2 występują na 71% stron na komputerach i 70% na urządzeniach mobilnych. Niepuste elementy H3 występują na 58% stron na komputerach i na urządzeniach mobilnych. Niepuste elementy H4 występują na 36% stron na komputerach i 35% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=813206574&format=interactive",
  sheets_gid="574446946",
  sql_file="seo-stats-2025.sql"
  )
}}

Szczególnie wymowne są dane o niepustych nagłówkach. Różnica między „obecnymi” a „niepustymi” to dziś zaledwie kilka punktów procentowych. W 2022 r. była większa: ok. 6% nagłówków `<h1>` na komputerach było pustych. Świadczy to o czystszym kodzie o lepszej strukturze semantycznej, w którym puste nagłówki są wyjątkiem, a nie regułą.

Lepsza struktura nagłówków ma znaczenie dla dostępności i SEO, ale wpisuje się też w szerszy trend: wydawcy dbają o przejrzystość stron z myślą o platformach AI. Przegląd od AI (ang. <i lang="en">AI Overviews</i>), narzędzia do streszczania i systemy cytowania coraz częściej opierają się na czytelnej hierarchii semantycznej, gdy wyodrębniają informacje i przypisują je źródłom. Dlatego dobrze zbudowane nagłówki pomagają w tym, by odpowiedzi AI wiernie oddawały myśli ze strony i przypisywały je właściwej witrynie.

Postęp ma jednak granice. `<h1>` występuje na 70% stron, ale niepusty jest tylko na 66%. Ta 4-procentowa różnica wskazuje na efekt sufitu, czyli naturalny górny limit, przez który odsetek raczej nie dojdzie do 100%. Niektóre projekty, np. aplikacje jednostronicowe albo minimalistyczne strony główne, celowo nie mają treściwego `<h1>`. To wybór projektowy, a nie błąd.

### Obrazy

Dane z 2025 r. o obrazach są w dużej mierze zgodne z poprzednimi latami, ale pokazują też, jak gwałtownie rośnie liczba obrazów w witrynach z górnej części rozkładu.

{{ figure_markup(
  image="home-page-images-per-device.png",
  caption="Liczba obrazów na stronie głównej według urządzenia",
  description="Wykres słupkowy z rozkładem liczby obrazów na stronach głównych według percentyli. W 10. percentylu strony główne mają 2 obrazy zarówno na komputerach, jak i na urządzeniach mobilnych. W 25. percentylu mają 8 obrazów zarówno na komputerach, jak i na urządzeniach mobilnych. W 50. percentylu mają 20 obrazów na komputerach i 19 na urządzeniach mobilnych. W 75. percentylu mają 44 obrazy na komputerach i 41 na urządzeniach mobilnych. W 90. percentylu mają 85 obrazów na komputerach i 80 na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1589362695&format=interactive",
  sheets_gid="1260634277",
  sql_file="image-alt-stats-2025.sql"
  )
}}

{{ figure_markup(
  image="images-per-page.png",
  caption="Liczba obrazów na stronie",
  description="Wykres słupkowy z rozkładem liczby obrazów na stronie według percentyli. W 10. percentylu strony mają 4 obrazy na komputerach i 3 na urządzeniach mobilnych. W 25. percentylu strony mają 16 obrazów na komputerach i 8 na urządzeniach mobilnych. W 50. percentylu (medianie) strony mają 39 obrazów na komputerach i 21 na urządzeniach mobilnych. W 75. percentylu strony mają 85 obrazów na komputerach i 52 na urządzeniach mobilnych. W 90. percentylu strony mają 165 obrazów na komputerach i 109 na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1981015938&format=interactive",
  sheets_gid="1260634277",
  sql_file="image-alt-stats-2025.sql"
  )
}}

- Mediana (50. percentyl): strony główne mają 20 obrazów na komputerach i 19 na urządzeniach mobilnych.
- W 75. percentylu liczba obrazów rośnie do 44 na komputerach i 41 na urządzeniach mobilnych.
- W 90. percentylu liczba obrazów rośnie jeszcze wyraźniej: do 85 na komputerach i 80 na urządzeniach mobilnych.

Dla porównania 25. percentyl to zaledwie 8 obrazów, co pokazuje, jak bardzo różnią się projekty stron głównych. W całym rozkładzie liczby dla komputerów i urządzeń mobilnych są jednak bardzo zbliżone. To sugeruje, że dzięki projektowaniu responsywnemu liczba obrazów na różnych urządzeniach pozostaje podobna.

#### Atrybuty `alt`

Atrybut `alt` ma podstawowe znaczenie dla dostępności i pomaga też w indeksowaniu obrazów w wyszukiwarkach. W tym roku widać stałą poprawę: ogólnie brakuje mniej atrybutów, ale warto odnotować niewielki wzrost liczby pustych wartości.

{{ figure_markup(
  image="percentage-of-image-alt-attributes-present.png",
  caption="Odsetek obrazów z atrybutem alt",
  description="Wykres słupkowy z rozkładem odsetka obrazów z atrybutem alt według percentyli. W 10. percentylu atrybut alt występuje w 0% obrazów zarówno na komputerach, jak i na urządzeniach mobilnych. W 25. percentylu atrybut alt występuje w 17% obrazów na komputerach i 16% na urządzeniach mobilnych. W 50. percentylu (medianie) atrybut alt występuje w 60% obrazów na komputerach i 60% na urządzeniach mobilnych. W 75. percentylu atrybut alt występuje w 93% obrazów na komputerach i 93% na urządzeniach mobilnych. W 90. percentylu atrybut alt występuje w 100% obrazów zarówno na komputerach, jak i na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=903246628&format=interactive",
  sheets_gid="1260634277",
  sql_file="image-alt-stats-2025.sql"
  )
}}

Mediana odsetka obrazów z atrybutem `alt` na stronach mobilnych wynosi 60%, wobec 58% w 2024 r. W 90. percentylu odsetek dochodzi do 100%, co pokazuje, że spora część wydawców konsekwentnie dodaje tekst alternatywny do wszystkich obrazów.

{{ figure_markup(
  image="percentage-of-image-with-blank-image-alt.png",
  caption="Odsetek obrazów z pustym atrybutem alt",
  description="Wykres słupkowy z rozkładem odsetka obrazów z pustym atrybutem alt według percentyli. W 10. i 25. percentylu pusty atrybut alt występuje w 0% obrazów zarówno na komputerach, jak i na urządzeniach mobilnych. W 50. percentylu (medianie) pusty atrybut alt występuje w 15,38% obrazów zarówno na komputerach, jak i na urządzeniach mobilnych. W 75. percentylu pusty atrybut alt występuje w 57% obrazów na komputerach i 58% na urządzeniach mobilnych. W 90. percentylu pusty atrybut alt występuje w 89% obrazów na komputerach i 90% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1901156374&format=interactive",
  sheets_gid="1260634277",
  sql_file="image-alt-stats-2025.sql"
  )
}}

Mediana odsetka obrazów z pustą wartością `alt` na stronach mobilnych wynosi 15%, tylko o punkt więcej niż 14% w 2024 r. W 75. percentylu pustych było 58%, a w 90. percentylu 90%. W obu przypadkach to również o punkt więcej niż przed rokiem. Wzrost jest niewielki, ale pokazuje, że nie każdy dodany atrybut zawiera sensowny opis.

{{ figure_markup(
  image="percentage-of-image-with-alt-image-missing.png",
  caption="Odsetek obrazów bez atrybutu alt",
  description="Wykres słupkowy z rozkładem odsetka obrazów bez atrybutu alt według percentyli. W 10. i 25. percentylu bez atrybutu alt jest 0% obrazów zarówno na komputerach, jak i na urządzeniach mobilnych. W 50. percentylu (medianie) bez atrybutu alt jest 15% obrazów zarówno na komputerach, jak i na urządzeniach mobilnych. W 75. percentylu bez atrybutu alt jest 57% obrazów na komputerach i 58% na urządzeniach mobilnych. W 90. percentylu bez atrybutu alt jest 89% obrazów na komputerach i 90% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=385799990&format=interactive",
  sheets_gid="1260634277",
  sql_file="image-alt-stats-2025.sql"
  )
}}

Typowa strona (mediana) znów nie ma brakujących atrybutów `alt`. Ten dobry trend trwa od 2022 r., gdy 12–13% stron nie miało ich wcale.

Szerszy trend to najwyraźniej przejście od „brakujących” do „pustych” atrybutów. Obrazy częściej mają atrybut, ale nie zawsze z opisową treścią. Pusty atrybut jest lepszy niż jego brak, ale niewiele daje czytnikom ekranu i wyszukiwarkom.

Pustych atrybutów przybywa powoli i stale, a nie gwałtownie, ale ten wzrost i tak pokazuje różnicę między techniczną zgodnością a rzeczywistą dostępnością. W 2025 r. strony główne mają od 8 do ponad 80 obrazów, więc przemyślany tekst alternatywny jest coraz ważniejszy. Sieć wyraźnie zmierza we właściwym kierunku, ale wyzwaniem jest to, by większe pokrycie atrybutami szło w parze z lepszą dostępnością i sensowniejszymi opisami.

### Wideo

{{ figure_markup(
  image="percentage-of-pages-with-video.png",
  caption="Odsetek stron z wideo",
  description="Wykres pokazujący odsetek stron z elementami wideo. Wideo występuje na 6,40% stron na komputerach i 5,68% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1648531612&format=interactive",
  sheets_gid="313625928",
  sql_file="pages-containing-a-video-element-2025.sql"
  )
}}

Wideo w sieci przybywa, ale powoli. W 2025 r. element wideo występował na 6,40% stron na komputerach i 5,68% na urządzeniach mobilnych, nieco więcej niż 5,87% (komputery) i 5,13% (urządzenia mobilne) w 2024 r. Strony na komputerach wciąż częściej zawierają wideo niż strony mobilne, a różnica jest taka sama jak przed rokiem.

Niewielki wzrost może wynikać z tego, że wideo kosztuje więcej niż obrazy, zarówno w produkcji, jak i we wdrożeniu. W dłuższej perspektywie trend pozostaje jednak wzrostowy. SEO staje się coraz bardziej całościowe, a marka wyrasta na jeden z najsilniejszych sygnałów w sieci, więc wideo zapewne zacznie odgrywać większą rolę w budowaniu autorytetu i widoczności w różnych kanałach.

Większym wyzwaniem jest optymalizacja. Wideo pojawia się coraz częściej, ale w 2024 r. tylko 0,9% stron miało znaczniki VideoObject, więc większość filmów nie może się pojawić w wynikach z elementami rozszerzonymi. Dopóki dane strukturalne się nie upowszechnią, duża część potencjału SEO wideo pozostanie niewykorzystana.

## Linki

Linki wciąż są ważnym sygnałem znaczenia strony. Czasy, gdy więcej linków po prostu oznaczało wyższe pozycje, w dużej mierze jednak minęły. Dziś sygnały z linków wewnętrznych i zewnętrznych są ważone razem z jakością treści, trafnością i doświadczeniem użytkownika.

Dane z 2025 r. pokazują, że praktyki linkowania dojrzały. Stabilne są wzorce opisowego tekstu linków, nawigacji wewnętrznej i odwołań zewnętrznych, a atrybuty takie jak rel, które określają relację z linkowaną stroną, są stosowane wybiórczo.

### Linki bez opisowego tekstu

W 2025 r. większość witryn nadal stosuje opisowy tekst linków zamiast ogólników w rodzaju „Kliknij tutaj” czy „Czytaj więcej”. Widać to w odsetku stron, które przechodzą test Lighthouse: pozostaje wysoki zarówno na stronach głównych, jak i na podstronach.

- 2024: test przeszło 84% stron głównych na komputerach i 91% na urządzeniach mobilnych, a podstrony wypadły lepiej: 86% (komputery) i 92% (urządzenia mobilne).
- 2025: wyniki stron głównych prawie się nie zmieniły, 84,64% (komputery) i 86,64% (urządzenia mobilne), ale podstrony poprawiły się do 92,42% (komputery) i 93,45% (urządzenia mobilne).

Różnica między stronami głównymi a podstronami utrzymuje się: podstrony mają stale wynik wyższy o ok. 6–9 punktów. To zapewne skutek tego, że strony główne częściej opierają się na ogólnej nawigacji i promocyjnych wezwaniach do działania (CTA), a podstrony na linkach w kontekście treści, które z natury są bardziej opisowe. Wyniki na różnych urządzeniach są zbliżone, co wskazuje, że projektowanie responsywne skutecznie utrzymuje standardy dostępności na wszystkich urządzeniach.

Praktyki opisowego linkowania wydają się dojrzałe, a zmiany rok do roku są niewielkie. Do poprawy zostaje czytelność linków na stronach głównych, gdzie ogólnikowe CTA wciąż są najczęstsze.

{{ figure_markup(
  image="pages-passing-links-have-descriptive-text.png",
  caption="Strony, które przechodzą test opisowego tekstu linków",
  description="Wykres słupkowy pokazujący odsetek stron z opisowym tekstem linków. Opisowy tekst linków występuje na 84,64% stron głównych na komputerach i 86,64% na urządzeniach mobilnych. Opisowy tekst linków występuje na 92,42% podstron na komputerach i 93,45% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=791832113&format=interactive",
  sheets_gid="106300643",
  sql_file="lighthouse-seo-stats-2025.sql"
  )
}}

### Linki wychodzące

W 2025 r. wzorce linków wychodzących są stabilne zarówno w linkowaniu wewnętrznym, jak i zewnętrznym. Przeważają linki wewnętrzne: mediana wynosi 43 linki do tej samej witryny na komputerach i 39 na urządzeniach mobilnych, a w 90. percentylu te liczby rosną do 174 i 161.

Ten gwałtowny wzrost w górnej części rozkładu może wynikać z tego, że większe lub bardziej złożone witryny pokazują rozbudowaną nawigację w megamenu i gęstych stopkach. Są to często serwisy informacyjne, sklepy internetowe albo portale korporacyjne. Strony na komputerach mają stale nieco więcej linków niż strony mobilne, bo programiści upraszczają menu na mniejszych ekranach, ale zostawiają najważniejsze ścieżki.

Linków zewnętrznych jest znacznie mniej. Mediana to zaledwie sześć linków wychodzących zarówno na komputerach, jak i na urządzeniach mobilnych, a nawet w 90. percentylu liczby doszły tylko do 25 i 24. To kontynuacja płaskiego trendu z 2024 r., który z kolei powtarzał wyniki z 2022 r.

Linków wewnętrznych z roku na rok przybywa, a z linkami zewnętrznymi witryny są ostrożne, zapewne dlatego, że wydawcy chcą zatrzymać użytkowników u siebie. Razem te dane wskazują na dojrzałą równowagę. Linkowanie wewnętrzne rośnie, bo wspiera nawigację i skanowanie, a zewnętrzne utrzymuje się na umiarkowanym poziomie.

{{ figure_markup(
  image="outgoing-links-to-the-same-site.png",
  caption="Linki wychodzące do tej samej witryny",
  description="Wykres słupkowy z rozkładem liczby linków wychodzących do tej samej witryny według percentyli. W 10. percentylu strony mają 7 linków wychodzących do tej samej witryny na komputerach i 6 na urządzeniach mobilnych. W 25. percentylu strony mają 19 takich linków na komputerach i 17 na urządzeniach mobilnych. W 50. percentylu strony mają 43 takie linki na komputerach i 39 na urządzeniach mobilnych. W 75. percentylu strony mają 89 takich linków na komputerach i 82 na urządzeniach mobilnych. W 90. percentylu strony mają 174 linki wychodzące na komputerach i 161 na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=977071429&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

{{ figure_markup(
  image="outgoing-links-to-external-sites.png",
  caption="Linki wychodzące do innych witryn",
  description="Wykres słupkowy z rozkładem liczby linków wychodzących do innych witryn według percentyli. W 10. percentylu strony mają 1 link wychodzący do innych witryn zarówno na komputerach, jak i na urządzeniach mobilnych. W 25. percentylu strony mają 3 linki wychodzące na komputerach i 2 na urządzeniach mobilnych. W 50. percentylu (medianie) strony mają 6 linków wychodzących zarówno na komputerach, jak i na urządzeniach mobilnych. W 75. percentylu strony mają 13 linków wychodzących na komputerach i 12 na urządzeniach mobilnych. W 90. percentylu strony mają 25 linków wychodzących na komputerach i 24 na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=209692578&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

### Atrybut `rel` w linkach

Atrybut `rel` miał pierwotnie opisywać linki dla wyszukiwarek, ale dziś najczęściej służy bezpieczeństwu. W 2025 r. noopener występuje na 40,9% stron, a noreferrer na 25%. Żaden z nich nie wpływa na pozycje, ale oba poprawiają kondycję witryny i chronią użytkowników: zapobiegają przejmowaniu kart i ukrywają dane o źródle odesłania. To tłumaczy, dlaczego są tak powszechne.

Wśród wartości związanych z wyszukiwarkami wciąż dominuje `nofollow` z wynikiem 32,3% stron, prawie takim samym jak w 2024 r. Bardziej szczegółowe atrybuty `sponsored` i `ugc` utknęły natomiast na poziomie 0,5% każdy. Mimo starań Google o upowszechnienie dokładniejszej klasyfikacji ich użycie się nie zmieniło, co sugeruje, że webmasterzy wciąż nie widzą sensu w wychodzeniu poza ogólny podział „`nofollow` albo zwykły link”.

Dane pokazują, że sposób używania atrybutów rel w dużej mierze się ustabilizował, a zmiany rok do roku są niewielkie. Najczęściej stosuje się wartości związane z bezpieczeństwem, wartości dla SEO utrzymują się na stałym poziomie, a eksperymentalne atrybuty nie zyskują popularności. Nawet przestarzałe atrybuty, takie jak dofollow i follow, wciąż występują na mniej niż 0,5% stron. To przypomnienie, że stare mity SEO wciąż żyją w niektórych zakątkach sieci, choć nie mają żadnego praktycznego znaczenia.

{{ figure_markup(
  image="anchor-rel-attribute-usage.png",
  caption="Użycie atrybutu `rel` w linkach",
  description="Wykres słupkowy pokazujący użycie atrybutu `rel` w linkach w witrynach. Wartość `noopener` występuje w 41,8% witryn na komputerach i 40,9% na urządzeniach mobilnych. Wartość `nofollow` występuje w 30,8% witryn na komputerach i 32,3% na urządzeniach mobilnych. Wartość `noreferrer` występuje w 25,5% witryn na komputerach i 25% na urządzeniach mobilnych. Wartość `ugc` występuje w 0,6% witryn na komputerach i 0,5% na urządzeniach mobilnych. Wartość `sponsored` występuje w 0,5% witryn na komputerach i 0,5% na urządzeniach mobilnych. Wartość `follow` występuje w 0,4% witryn na komputerach i 0,4% na urządzeniach mobilnych. Wartość `dofollow` występuje w 0,3% witryn na komputerach i 0,4% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=59900496&format=interactive",
  sheets_gid="359942313",
  sql_file="anchor-rel-attribute-usage-2025.sql"
  )
}}

## Liczba słów

Liczba słów od dawna budzi dyskusje w SEO i często służy za przybliżoną miarę jakości albo wyczerpania tematu. Mimo to nie ma zgody co do tego, jaka długość strony jest właściwa. W tej sekcji sprawdzamy rozkład liczby słów w surowym i wyrenderowanym kodzie stron.

### Liczba słów po wyrenderowaniu

Liczba słów po wyrenderowaniu to liczba widocznych słów na stronie po wykonaniu JavaScriptu.

#### Liczba słów po wyrenderowaniu na stronach głównych

{{ figure_markup(
  image="home-page-rendered-visible-words-by-percentile.png",
  caption="Widoczne słowa po wyrenderowaniu strony głównej według percentyla",
  description="Wykres słupkowy z rozkładem liczby widocznych słów po wyrenderowaniu stron głównych według percentyli. W 10. percentylu strony główne mają 75 widocznych słów po wyrenderowaniu na komputerach i 69 na urządzeniach mobilnych. W 25. percentylu strony główne mają 196 widocznych słów po wyrenderowaniu na komputerach i 177 na urządzeniach mobilnych. W 50. percentylu (medianie) strony główne mają 413 widocznych słów po wyrenderowaniu na komputerach i 378 na urządzeniach mobilnych. W 75. percentylu strony główne mają 760 widocznych słów po wyrenderowaniu na komputerach i 703 na urządzeniach mobilnych. W 90. percentylu strony główne mają 1295 widocznych słów po wyrenderowaniu na komputerach i 1191 na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=184044274&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

Mediana liczby słów na mobilnej stronie głównej wyniosła w 2025 r. 378, nieco więcej niż w 2024 r., gdy mediana wynosiła 364 słowa. Mediana liczby słów po wyrenderowaniu na stronach głównych na komputerach także nieco wzrosła rok do roku: w 2025 r. wyniosła 413 słów wobec 400 słów w 2024 r.
Liczba słów po wyrenderowaniu spadła od 2022 r. zarówno na urządzeniach mobilnych, jak i na komputerach. Mediana wynosiła wtedy 421 słów na komputerach i 366 słów na urządzeniach mobilnych. W 2025 r. wyniki na komputerach i urządzeniach mobilnych są nieco bliższe niż przed rokiem: różnica w liczbie słów na stronach głównych zmalała do zaledwie 35 słów, czyli o 1 mniej niż w raporcie z 2024 r., gdy wynosiła 36 słów. To wskazuje na pewną stałość rok do roku.

#### Liczba słów po wyrenderowaniu na podstronach

{{ figure_markup(
  image="inner-page-rendered-visible-words-by-percentile.png",
  caption="Widoczne słowa po wyrenderowaniu podstrony według percentyla",
  description="Wykres słupkowy z rozkładem liczby widocznych słów po wyrenderowaniu podstron według percentyli. W 10. percentylu podstrony mają 76 widocznych słów po wyrenderowaniu na komputerach i 64 na urządzeniach mobilnych. W 25. percentylu podstrony mają 161 widocznych słów po wyrenderowaniu na komputerach i 142 na urządzeniach mobilnych. W 50. percentylu (medianie) podstrony mają 339 widocznych słów po wyrenderowaniu na komputerach i 323 na urządzeniach mobilnych. W 75. percentylu podstrony mają 668 widocznych słów po wyrenderowaniu na komputerach i 675 na urządzeniach mobilnych. W 90. percentylu podstrony mają 1232 widoczne słowa po wyrenderowaniu na komputerach i 1313 na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=90196654&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

Podstrony zwykle mają mniej słów niż strony główne. W 2025 r. mediana dla podstron wyniosła 339 słów na komputerach i 323 słowa na urządzeniach mobilnych. To więcej niż w 2024 r., gdy mediana wynosiła 333 słowa na komputerach i 317 słów na urządzeniach mobilnych.

Percentyle pokazują tu, jak liczba słów na danej stronie wypada na tle wszystkich podstron w zbiorze danych. Na przykład 90. percentyl to strony, które mają więcej słów niż 90% wszystkich zbadanych stron. Co ciekawe, do 50. percentyla podstrony na komputerach mają zwykle więcej słów niż podstrony mobilne, ale w wyższych percentylach ta różnica maleje. W 90. percentylu podstrony mobilne mają wyraźnie więcej słów niż podstrony na komputerach. Na stronach głównych tego trendu nie widać: tam wersja na komputery zawsze ma więcej słów.

### Liczba słów w surowym HTML

Liczba słów w surowym HTML to łączna liczba słów w oryginalnym kodzie HTML wysłanym przez serwer, zanim wykona się JavaScript i zanim DOM lub CSSOM zostaną zmienione.

#### Liczba słów w surowym HTML na stronach głównych

{{ figure_markup(
  image="home-page-visible-raw-words-by-percentile.png",
  caption="Widoczne słowa w surowym HTML strony głównej według percentyla",
  description="Wykres słupkowy z rozkładem liczby widocznych słów w surowym HTML stron głównych według percentyli. W 10. percentylu strony główne mają 50 widocznych słów w surowym HTML na komputerach i 46 na urządzeniach mobilnych. W 25. percentylu strony główne mają 151 widocznych słów w surowym HTML na komputerach i 138 na urządzeniach mobilnych. W 50. percentylu (medianie) strony główne mają 340 widocznych słów w surowym HTML na komputerach i 316 na urządzeniach mobilnych. W 75. percentylu strony główne mają 634 widoczne słowa w surowym HTML na komputerach i 597 na urządzeniach mobilnych. W 90. percentylu strony główne mają 1083 widoczne słowa w surowym HTML na komputerach i 1026 na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=605750705&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

W 2025 r. mediana liczby słów w surowym HTML wynosi 340 słów na komputerach i 316 słów na urządzeniach mobilnych. To niewielki wzrost w porównaniu z 2024 r., gdy mediana wynosiła 330 słów na komputerach i 311 słów na urządzeniach mobilnych.

#### Liczba słów w surowym HTML na podstronach

{{ figure_markup(
  image="inner-page-visible-raw-words-by-percentile.png",
  caption="Widoczne słowa w surowym HTML podstrony według percentyla",
  description="Wykres słupkowy z rozkładem liczby widocznych słów w surowym HTML podstron według percentyli. W 10. percentylu podstrony mają 48 widocznych słów w surowym HTML na komputerach i 42 na urządzeniach mobilnych. W 25. percentylu podstrony mają 121 widocznych słów w surowym HTML na komputerach i 108 na urządzeniach mobilnych. W 50. percentylu (medianie) podstrony mają 280 widocznych słów w surowym HTML na komputerach i 271 na urządzeniach mobilnych. W 75. percentylu podstrony mają 587 widocznych słów w surowym HTML na komputerach i 604 na urządzeniach mobilnych. W 90. percentylu podstrony mają 1109 widocznych słów w surowym HTML na komputerach i 1204 na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=536665933&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

Na stronach głównych wersja mobilna w żadnym percentylu nie miała w surowym HTML więcej słów niż wersja na komputery. Na podstronach jest inaczej: od 75. percentyla w górę strony na komputerach mają mniej widocznych słów niż strony mobilne.

### Liczba słów po wyrenderowaniu a w surowym HTML

Na stronach głównych różnica między liczbą słów po wyrenderowaniu a w surowym HTML jest niewielka: mediana różnicy wynosi 18% na komputerach i 16% na urządzeniach mobilnych. Na urządzeniach mobilnych różnica wzrosła, bo w 2024 r. wynosiła tylko 14%.

We wszystkich percentylach strony główne w wersji na komputery mają większy odsetek słów widocznych po wyrenderowaniu niż strony mobilne. To zapewne skutek popularnych na telefonach układów, takich jak akordeony, które ukrywają treść, choć jest ona renderowana w DOM.

Największa różnica między urządzeniami mobilnymi a komputerami we wszystkich percentylach wynosi tylko 2%, a w niektórych niższych percentylach, np. w 10., liczba słów jest taka sama.

#### Liczba słów po wyrenderowaniu a w surowym HTML na stronach głównych

{{ figure_markup(
  image="home-page-rendered-vs-raw-diff-by-percentile.png",
  caption="Różnica między wyrenderowanym a surowym HTML strony głównej według percentyla",
  description="Wykres słupkowy z różnicą między liczbą słów po wyrenderowaniu a w surowym HTML na stronach głównych według percentyli, przedstawioną jako stosunek. W 10. percentylu stosunek liczby słów po wyrenderowaniu do liczby słów w surowym HTML wynosi 33% zarówno na komputerach, jak i na urządzeniach mobilnych. W 25. percentylu wynosi 23% na komputerach i 22% na urządzeniach mobilnych. W 50. percentylu (medianie) wynosi 18% na komputerach i 16% na urządzeniach mobilnych. W 75. percentylu wynosi 17% na komputerach i 15% na urządzeniach mobilnych. W 90. percentylu wynosi 16% na komputerach i 14% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1342963015&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

W 2025 r. widać wyraźny wzrost w 10. percentylu: 37% na komputerach i 34% na urządzeniach mobilnych wobec 28% na komputerach i 22% na urządzeniach mobilnych w 2024 r.

#### Liczba słów po wyrenderowaniu a w surowym HTML na podstronach

{{ figure_markup(
  image="inner-page-rendered-vs-raw-diff-by-percentile.png",
  caption="Różnica między wyrenderowanym a surowym HTML podstrony według percentyla",
  description="Wykres słupkowy z różnicą między liczbą słów po wyrenderowaniu a w surowym HTML na podstronach według percentyli, przedstawioną jako stosunek. W 10. percentylu stosunek liczby słów po wyrenderowaniu do liczby słów w surowym HTML wynosi 37% na komputerach i 34% na urządzeniach mobilnych. W 25. percentylu wynosi 25% na komputerach i 24% na urządzeniach mobilnych. W 50. percentylu (medianie) wynosi 17% na komputerach i 16% na urządzeniach mobilnych. W 75. percentylu wynosi 12% na komputerach i 11% na urządzeniach mobilnych. W 90. percentylu wynosi 10% na komputerach i 8% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=753836011&format=interactive",
  sheets_gid="371538594",
  sql_file="seo-stats-by-percentile-2025.sql"
  )
}}

Na podstronach różnica między liczbą słów po wyrenderowaniu a w surowym HTML jest największa w 10. percentylu. To zapewne skutek treści, które są w HTML, ale na mniejszych ekranach są ukryte, np. w akordeonach i zakładkach. W 25., 50. i 75. percentylu różnica między komputerami a urządzeniami mobilnymi maleje do zaledwie 1%, a w 90. percentylu wynosi 2%.

Wygląda na to, że im więcej słów, tym mniej strony polegają na renderowaniu po stronie klienta. Tak samo było w rozdziale z 2024 r.

## Dane strukturalne

Dane strukturalne nie są bezpośrednim czynnikiem rankingowym, ale wciąż wiele dają witrynom: pomagają wyszukiwarkom zrozumieć kontekst strony i umożliwiają wyniki z elementami rozszerzonymi na stronach wyników wyszukiwania (SERP).

Duże modele językowe coraz częściej korzystają z <a hreflang="en" href="https://insightland.org/blog/structured-data-ai-search/">danych strukturalnych</a>, żeby zrozumieć, czym jest strona, a nie tylko co jest na niej napisane. Microsoft potwierdził, że <a hreflang="en" href="http://schema.org">Bing korzysta ze znaczników schema.org</a>, by jego modele odróżniały artykuły eksperckie od produktów, recenzji i FAQ. Chodzi m.in. o Bing Chat i Copilota. Działanie <a hreflang="en" href="https://www.semrush.com/blog/how-can-schema-markup-specifically-enhance-llm-visibility/">Przeglądu od AI</a> w Google sugeruje podobną zależność, a roboty takie jak GPTBot w niektórych sytuacjach potrafią przetwarzać znaczniki schema osadzone bezpośrednio w HTML.

### Dane strukturalne na stronach głównych

{{ figure_markup(
  image="home-page-use-of-structured-data-by-format.png",
  caption="Formaty danych strukturalnych na stronach głównych",
  description="Wykres słupkowy pokazujący formaty danych strukturalnych na stronach głównych. Format JSON-LD występuje na 43% stron głównych na komputerach i 43% stron głównych na urządzeniach mobilnych. Format Microdata występuje na 17% stron głównych na komputerach i 16% na urządzeniach mobilnych. Format Microformats2 występuje na 0,14% stron głównych na komputerach i 0,17% na urządzeniach mobilnych. Format RDFa występuje na 1% stron głównych na komputerach i 1% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=98889259&format=interactive",
  sheets_gid="1715613851",
  sql_file="structured-data-formats-2025.sql"
  )
}}

W 2025 r. dane strukturalne występują łącznie na 50% stron zarówno na komputerach, jak i na urządzeniach mobilnych, wobec 48% stron głównych na komputerach i 49% stron głównych na urządzeniach mobilnych w 2024 r.

Większość witryn umieszcza dane strukturalne w surowym HTML, a tylko w 2% stron zeskanowanych w wersji mobilnej i na komputery dane strukturalne dodaje JavaScript. Ten odsetek nie zmienił się od 2024 r.

Google potrafi przetworzyć znaczniki schema dodane przez JavaScript, ale umieszczenie ich w początkowym HTML pozwala uniknąć opóźnień, problemów ze skanowaniem i złego doświadczenia użytkownika.

JSON-LD pozostaje zdecydowanie najpopularniejszym formatem na stronach głównych: ma go 43% zeskanowanych stron głównych zarówno na komputerach, jak i na urządzeniach mobilnych, wobec 41% (komputery) i 40% (urządzenia mobilne) w 2024 r.

Google zwykle [zaleca dane strukturalne w formacie JSON-LD](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), bo najłatwiej je wdrożyć i utrzymać, ale nadal potrafi skanować i rozumieć inne formaty, takie jak Microdata i RDFa. Użycie formatu Microdata nieco spadło: zarówno na komputerach, jak i na urządzeniach mobilnych o 1% w porównaniu z 2024 r.

### Dane strukturalne na podstronach

{{ figure_markup(
  image="inner-page-use-of-structured-data-by-format.png",
  caption="Formaty danych strukturalnych na podstronach",
  description="Wykres słupkowy pokazujący formaty danych strukturalnych na podstronach. Format JSON-LD występuje na 39% podstron na komputerach i 37% podstron na urządzeniach mobilnych. Format Microdata występuje na 19% podstron na komputerach i 19% na urządzeniach mobilnych. Format Microformats2 występuje na 0,2% podstron na komputerach i 0,2% na urządzeniach mobilnych. Format RDFa występuje na 2% podstron na komputerach i 2% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=518770957&format=interactive",
  sheets_gid="1715613851",
  sql_file="structured-data-formats-2025.sql"
  )
}}

Na podstronach widać niewielką różnicę: format Microdata występuje na 19% stron na urządzeniach mobilnych i na komputerach, a JSON-LD 39% na komputerach i 37% na urządzeniach mobilnych.

Może to wynikać z tego, że strony główne dostają najwięcej uwagi w SEO i częściej mają JSON-LD wdrożony bezpośrednio, ręcznie albo przez globalny szablon witryny, np. ze znacznikami Organization czy Website. Strony główne często mają pierwszeństwo przy wynikach z elementami rozszerzonymi i panelach wiedzy o marce, dlatego JSON-LD występuje na nich częściej i bardziej jednolicie na różnych urządzeniach.

Podstrony, np. strony produktów czy artykułów, często korzystają natomiast ze znaczników generowanych dynamicznie albo przez CMS, które mogą się różnić w szablonach na komputery i na urządzenia mobilne. Stąd niewielkie rozbieżności.

### Najpopularniejsze typy danych strukturalnych

{{ figure_markup(
  image="home-page-structured-data-use.png",
  caption="Typy danych strukturalnych na stronach głównych",
  description="Wykres słupkowy z najpopularniejszymi typami danych strukturalnych na stronach głównych. Typ schema.org/WebSite występuje na 37% stron głównych na komputerach i 36% na urządzeniach mobilnych. Typ schema.org/SearchAction występuje na 28% stron głównych na komputerach i 28% na urządzeniach mobilnych. Typ schema.org/Organization występuje na 26,74% stron głównych na komputerach i 26% na urządzeniach mobilnych. Typ schema.org/WebPage występuje na 25% stron głównych na komputerach i 25% na urządzeniach mobilnych. Typ schema.org/-UnknownType- występuje na 24% stron głównych na komputerach i 24% na urządzeniach mobilnych. Typ schema.org/ListItem występuje na 21% stron głównych na komputerach i 21% na urządzeniach mobilnych. Typ schema.org/BreadcrumbList występuje na 21% stron głównych na komputerach i 21% na urządzeniach mobilnych. Typ schema.org/ImageObject występuje na 21% stron głównych na komputerach i 21% na urządzeniach mobilnych. Typ schema.org/EntryPoint występuje na 17% stron głównych na komputerach i 17% na urządzeniach mobilnych. Typ schema.org/ReadAction występuje na 14% stron głównych na komputerach i 14% na urządzeniach mobilnych. Pozostałe typy Schema.org pokazuje wykres.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=2020786426&format=interactive",
  sheets_gid="943142477",
  sql_file="structured-data-schema-types-2025.sql",
  width=600,
  height=432
  )
}}

Dwa najpopularniejsze typy danych strukturalnych się nie zmieniły: WebSite i SearchAction prowadziły w 2022, 2024 i 2025 r. Te typy obsługiwały pole wyszukiwania w linkach do podstron w Google. Google przestał wyświetlać to pole w listopadzie 2024 r., ale nie trzeba było usuwać danych strukturalnych, na których się opierało.

Nieco zyskał na popularności typ Organization, który w danych z 2025 r. po raz pierwszy wyprzedził typ WebPage. Typu WebPage nie należy mylić z typem Web**Site**.

Najpopularniejszy ze wszystkich typ WebSite w 2025 r. nieco zyskał na urządzeniach mobilnych: występuje na 36% stron wobec 35% w 2024 r. i 30% w 2022 r. Użycie danych strukturalnych na urządzeniach mobilnych zmieniło się rok do roku tylko nieznacznie.

{{ figure_markup(
  image="inner-page-structured-data-use.png",
  caption="Typy danych strukturalnych na podstronach",
  description="Wykres słupkowy z najpopularniejszymi typami danych strukturalnych na podstronach. Typ schema.org/ListItem występuje na 29% podstron na komputerach i 27% na urządzeniach mobilnych. Typ schema.org/BreadcrumbList występuje na 28% podstron na komputerach i 27% na urządzeniach mobilnych. Typ schema.org/WebSite występuje na 26% podstron na komputerach i 25% na urządzeniach mobilnych. Typ schema.org/Organization występuje na 26% podstron na komputerach i 25% na urządzeniach mobilnych. Typ schema.org/-UnknownType- występuje na 26% podstron na komputerach i 25% na urządzeniach mobilnych. Typ schema.org/WebPage występuje na 25% podstron na komputerach i 24% na urządzeniach mobilnych. Typ schema.org/ImageObject występuje na 22% podstron na komputerach i 21% na urządzeniach mobilnych. Typ schema.org/SearchAction występuje na 17% podstron na komputerach i 16% na urządzeniach mobilnych. Typ schema.org/EntryPoint występuje na 15% podstron na komputerach i 14% na urządzeniach mobilnych. Typ schema.org/ReadAction występuje na 14% podstron na komputerach i 13% na urządzeniach mobilnych. Pozostałe typy Schema.org pokazuje wykres.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1147706334&format=interactive",
  sheets_gid="943142477",
  sql_file="structured-data-schema-types-2025.sql",
  width=600,
  height=432
  )
}}

Na podstronach najpopularniejszym typem danych strukturalnych pozostaje ListItem, choć jego użycie na urządzeniach mobilnych spadło z 30% w 2024 r. do 27% w 2025 r.

Ciekawe, że typ WebSite jest wciąż trzecim najpopularniejszym typem danych strukturalnych na podstronach, choć jest przeznaczony dla strony głównej, przynajmniej [według Google](https://developers.google.com/search/docs/appearance/structured-data/organization?_gl=1*jf94bx*_up*MQ..*_ga*OTY2MjgzMjIwLjE3NjIzMjkyODU.*_ga_SM8HXJ53K2*czE3NjIzMjkyODQkbzEkZzAkdDE3NjIzMjkzMDIkajQyJGwwJGgw#guidelines). Może to wynikać z tego, że wiele typów znaczników schema wstawiają szablony CMS, które powielają je na podstronach.

Więcej o użyciu znaczników schema piszemy w osobnym rozdziale [Dane strukturalne](./structured-data).

## AMP

Accelerated Mobile Pages (AMP) promowano kiedyś jako skrót do wydajności i widoczności, zwłaszcza w wyszukiwaniu mobilnym. Odkąd jednak Core Web Vitals dają bezpośrednie wskaźniki wydajności dla wszystkich stron, rola AMP wyraźnie zmalała. Dane z 2025 r. pokazują stale niski poziom użycia na stronach głównych i podstronach, poniżej 1%. To, co zostało, to niszowe albo dawne wdrożenia, a nie główny nurt.

### Użycie AMP na stronach głównych

{{ figure_markup(
  image="home-page-amp-markup-desktop-vs-mobile.png",
  caption="Znaczniki AMP na stronach głównych: komputery i urządzenia mobilne",
  description="Wykres słupkowy porównujący użycie znaczników AMP na stronach głównych na komputerach i na urządzeniach mobilnych. HTML AMP występuje na 0,03% stron głównych na komputerach i 0,2% na urządzeniach mobilnych. AMP Emoji występuje na 0,01% stron głównych na komputerach i 0,1% na urządzeniach mobilnych. AMP HTML lub Emoji występuje na 0,04% stron głównych na komputerach i 0,3% na urządzeniach mobilnych. Rel AMP występuje na 0,3% stron głównych na komputerach i 0,7% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1374602633&format=interactive",
  sheets_gid="792475547",
  sql_file="mark-up-stats-2025.sql"
  )
}}

Znaczniki AMP pozostały w 2025 r. skrajnie rzadkie, a na podstronach na wszystkich typach urządzeń występują tylko marginalnie. Najczęstszym sygnałem jest rel=amphtml, obecny na 0,8% stron na komputerach i 0,9% na urządzeniach mobilnych, a HTML AMP widać zaledwie na 0,1% stron mobilnych i praktycznie wcale na komputerach. Inne warianty, takie jak AMP Emoji czy AMP HTML + Emoji, prawie nie występują: ich odsetek wynosi 0,2% lub mniej.

W porównaniu z 2024 r. ogólny obraz to stagnacja. Niewielki wzrost z 2024 r. się nie utrzymał, a użycie wciąż wyraźnie nie dochodzi do 1%. Odejście od AMP po tym, jak Google zniósł wymóg AMP w karuzeli Najważniejsze artykuły, i upowszechnienie Core Web Vitals jako uniwersalnej miary wydajności w praktyce zepchnęły AMP na margines.

### Użycie AMP na stronach głównych i podstronach

{{ figure_markup(
  image="inner-page-amp-markup-desktop-vs-mobile.png",
  caption="Znaczniki AMP na podstronach: komputery i urządzenia mobilne",
  description="Wykres słupkowy porównujący użycie znaczników AMP na podstronach na komputerach i na urządzeniach mobilnych. HTML AMP występuje na 0,03% podstron na komputerach i 0,1% na urządzeniach mobilnych. AMP Emoji występuje na 0,01% podstron na komputerach i 0,02% na urządzeniach mobilnych. AMP HTML lub Emoji występuje na 0,04% podstron na komputerach i 0,2% na urządzeniach mobilnych. Rel AMP występuje na 0,8% podstron na komputerach i 0,9% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1159596578&format=interactive",
  sheets_gid="792475547",
  sql_file="mark-up-stats-2025.sql"
  )
}}

{{ figure_markup(
  image="amp-markup-home-vs-inner.png",
  caption="Znaczniki AMP: strony główne i podstrony",
  description="Wykres słupkowy porównujący użycie znaczników AMP na stronach głównych i na podstronach. HTML AMP występuje na 0,1% stron głównych i 0,1% podstron. AMP Emoji występuje na 0,03% stron głównych i 0,01% podstron. AMP HTML lub Emoji występuje na 0,3% stron głównych i 0,2% podstron. Rel AMP występuje na 1% stron głównych i 1,7% podstron.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1296281363&format=interactive",
  sheets_gid="792475547",
  sql_file="mark-up-stats-2025.sql"
  )
}}

W 2024 r. AMP występował nieco częściej na stronach głównych niż na podstronach. W 2025 r. jest odwrotnie: `rel=amphtml` występuje na 1,7% podstron i 1,0% stron głównych. W przypadku HTML AMP użycie rozkłada się teraz po równo: po 0,1%.

## Internacjonalizacja

Atrybut hreflang ma duże znaczenie dla witryn międzynarodowych i wielojęzycznych, bo pomaga wyszukiwarkom pokazać użytkownikom właściwą wersję językową lub regionalną strony. W 2025 r. hreflang występuje na ok. 20% stron. Witryny najczęściej wdrażają go najpierw na stronach głównych, gdzie kierowanie na różne rynki ma największy wpływ, a na podstronach pokrycie jest mniej konsekwentne. Wzrost jest stały, ale nierówny i dotyczy głównie kilku popularnych języków.

### Wdrażanie `hreflang`

Znaczniki hreflang ma dziś mniej więcej co piąta strona: 20,3% w surowym HTML na komputerach i 19,7% w surowym HTML na urządzeniach mobilnych, a po wyrenderowaniu nieco więcej, odpowiednio 20,8% i 20,2%. To w praktyce dwa razy więcej niż w zeszłym roku, gdy tagi hreflang miało tylko ok. 9–10% stron.

Hreflang w nagłówku HTTP prawie zniknął: korzysta z niego zaledwie 0,2% stron na komputerach i 0,1% na urządzeniach mobilnych. To zgodne z bardzo małym już udziałem z 2024 r. i potwierdza, że HTTPS stał się domyślny w prawie wszystkich witrynach międzynarodowych.

Wartości w surowym i wyrenderowanym kodzie różnią się o mniej niż 1%, co sugeruje, że większość witryn wdraża hreflang poprawnie technicznie, tak że znaczniki przetrwają renderowanie. To poprawa w porównaniu z 2024 r., gdy różnice były nieco większe.

{{ figure_markup(
  image="hreflang-implementation.png",
  caption="Wdrożenie `hreflang`",
  description="Wykres słupkowy z metodami wdrażania hreflang w witrynach. Tagi hreflang w HTML występują w 0,2% witryn na komputerach i 0,1% na urządzeniach mobilnych. Hreflang w nagłówku HTTP występuje w 20,3% witryn na komputerach i 19,7% na urządzeniach mobilnych. Hreflang w mapie witryny występuje w 20,8% witryn na komputerach i 20,2% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=1192602854&format=interactive",
  sheets_gid="574446946",
  sql_file="seo-stats-2025.sql"
  )
}}

### Użycie `hreflang` na stronach głównych

{{ figure_markup(
  image="hreflang-link-usage-home-page.png",
  caption="Użycie linków hreflang: strona główna",
  description="Wykres słupkowy pokazujący użycie linków hreflang na stronach głównych według kodu języka. Angielski (en) występuje na 7,8% stron na komputerach i 7,4% na urządzeniach mobilnych. x-default występuje na 7,2% stron na komputerach i 6,9% na urządzeniach mobilnych. Francuski (fr) występuje na 3,1% stron na komputerach i 3,2% na urządzeniach mobilnych. Niemiecki (de) występuje na 2,9% stron na komputerach i 3,1% na urządzeniach mobilnych. Hiszpański (es) występuje na 2,9% stron na komputerach i 3% na urządzeniach mobilnych. Włoski (it) występuje na 2,1% stron na komputerach i 2,4% na urządzeniach mobilnych. Angielski amerykański (en-us) występuje na 2,2% stron na komputerach i 1,9% na urządzeniach mobilnych. Rosyjski (ru) występuje na 1,7% stron na komputerach i 2,1% na urządzeniach mobilnych. Portugalski (pt) występuje na 1,3% stron na komputerach i 1,6% na urządzeniach mobilnych. Niderlandzki (nl) występuje na 1,4% stron na komputerach i 1,5% na urządzeniach mobilnych. Japoński (ja) występuje na 1,2% stron na komputerach i 1,5% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=247968429&format=interactive",
  sheets_gid="1800175141",
  sql_file="hreflang-link-tag-usage-2025.sql",
  width=600,
  height=515
  )
}}

Użycie `hreflang` na stronach głównych wciąż skupia się na kilku wartościach. Nadal dominuje angielski (`en`), obecny na 7,4% stron głównych na komputerach i 7,3% na urządzeniach mobilnych, a tuż za nim jest `x-default` z wynikiem 7,2% (komputery) i 6,9% (urządzenia mobilne).

Kolejną grupę tworzą francuski (3,2% na urządzeniach mobilnych), niemiecki (3,1%) i hiszpański (3,0%), a pozostałe, takie jak włoski, rosyjski, portugalski, niderlandzki i japoński, nie przekraczają 2,5%.

Ta koncentracja pokazuje, że choć `hreflang` występuje już łącznie na 20% stron, większość wdrożeń dotyczy niewielkiej grupy najczęściej obsługiwanych odbiorców.

W porównaniu z 2024 r., gdy `en` występował na 8% stron głównych zarówno na komputerach, jak i na urządzeniach mobilnych, dane z 2025 r. pokazują niewielki spadek. Użycie pozostałych języków pozostało stabilne, więc ogólny rozkład jest podobny jak przed rokiem.

### Użycie `hreflang` na podstronach

{{ figure_markup(
  image="hreflang-link-usage-inner-page.png",
  caption="Użycie linków hreflang: podstrona",
  description="Wykres słupkowy pokazujący użycie linków hreflang na podstronach według kodu języka. Angielski (en) występuje na 7,6% stron na komputerach i 6,8% na urządzeniach mobilnych. x-default występuje na 7,4% stron na komputerach i 6,8% na urządzeniach mobilnych. Francuski (fr) występuje na 3,2% stron na komputerach i 3,2% na urządzeniach mobilnych. Niemiecki (de) występuje na 3% stron na komputerach i 3,1% na urządzeniach mobilnych. Hiszpański (es) występuje na 2,9% stron na komputerach i 3% na urządzeniach mobilnych. Angielski amerykański (en-us) występuje na 2,3% stron na komputerach i 1,9% na urządzeniach mobilnych. Rosyjski (ru) występuje na 1,7% stron na komputerach i 2,1% na urządzeniach mobilnych. Portugalski (pt) występuje na 1,3% stron na komputerach i 1,7% na urządzeniach mobilnych. Niderlandzki (nl) występuje na 1,5% stron na komputerach i 1,5% na urządzeniach mobilnych. Japoński (ja) występuje na 1,3% stron na komputerach i 1,6% na urządzeniach mobilnych.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vQUdZ1uaX5U0oLrHlWn8iYc1dhPthw59zy20QFdsYCgky7zaesRm8ctLSxQ9zjlapXCjo6Xd29w_xmB/pubchart?oid=268209538&format=interactive",
  sheets_gid="1800175141",
  sql_file="hreflang-link-tag-usage-2025.sql",
  width=600,
  height=515
  )
}}

Na podstronach użycie hreflang odzwierciedla wzorzec ze stron głównych, ale na nieco niższym poziomie. Prowadzi angielski (en) z wynikiem 7,6% (komputery) i 6,9% (urządzenia mobilne), a tuż za nim jest x-default z wynikiem 7,4% (komputery) i 6,8% (urządzenia mobilne). Kolejną grupę znów tworzą francuski (3,2% podstron na urządzeniach mobilnych), niemiecki (3,1%) i hiszpański (3,0%), a wszystkie pozostałe języki nie przekraczają 2,5%.

W porównaniu z 2024 r., gdy na komputerach x-default i en zbliżały się do 8%, dane z 2025 r. sugerują niewielki spadek. Rozkład znów potwierdza, że hreflang częściej trafia na strony główne niż na podstrony. Bliskie wyniki francuskiego, niemieckiego i hiszpańskiego (3,0–3,2% podstron na urządzeniach mobilnych) pokazują, że poza angielskim wielojęzyczność w sieci napędzają głównie duże rynki europejskie.

## Podsumowanie

Wyszukiwanie AI zmienia sposób, w jaki odkrywamy treści, więc podstawy sieci liczą się bardziej niż kiedykolwiek. Na szczęście dane wskazują, że te podstawy trzymają się mocno.

Ze skanowaniem i indeksowaniem jest dobrze: większość witryn udostępnia poprawne pliki `robots.txt` i tagi `canonical`, a jakość znaczników z roku na rok się poprawia. Zmienia się też rola samego `robots.txt`: z bramki kontrolującej dostęp staje się deklaracją zamiarów co do wykorzystania treści. Miliony plików wprost odnoszą się dziś do robotów AI, takich jak `gptbot` i `claudebot`. Razem z częstym użyciem `meta` robots i stabilnymi sygnałami kanonicznymi te techniczne filary dają solidną podstawę zarówno ludziom, jak i maszynowym systemom wyszukiwania.

Poza sygnałami dostępu optymizm budzą też środkowe warstwy sieci, które pozostają stabilne: wrażenia z korzystania ze strony, wydajność i struktura stron. Z HTTPS korzysta już ponad 91% stron, wyniki Core Web Vitals ustabilizowały się na historycznie wysokim poziomie, a metadane na stronach, takie jak tytuły, opisy i nagłówki, są coraz częściej optymalizowane zarówno pod wyszukiwarki, jak i pod indeksowanie przez AI. Dane strukturalne występują już na 50% stron, a większość wdrożeń jest osadzona bezpośrednio w HTML. Dzięki temu roboty i modele szybciej i trafniej interpretują strony.

`llms.txt` to najnowszy eksperyment sieci z bezpośrednim zwracaniem się do systemów AI. Zachęca właścicieli witryn do przemyślenia, jak AI szereguje, czyta i ponownie wykorzystuje treści. Wciąż ma go tylko ok. 2% witryn, zwykle dzięki wtyczkom CMS, a nie przemyślanej strategii, ale samo istnienie tego pliku świadczy o zmianie myślenia. Czy `llms.txt` stanie się standardem, czy przypisem, to jedno z głównych pytań na 2026 r.

Duża część tego postępu to zasługa systemów CMS, które domyślnie wdrażają dobre praktyki i po cichu podnoszą techniczny poziom całej sieci. Ogólny kierunek rozwoju technicznego SEO budzi optymizm: sieć jest dziś na ogół spójniejsza, łatwiejsza do skanowania i lepiej opisana semantycznie niż rok temu.

Specjaliści SEO od lat wiedzą, że liczą się podstawy: dane strukturalne, metadane i przejrzysta architektura. Ciągłe zmiany algorytmów sprawiały jednak, że wydawały się mniej ważne niż taktyki dające szybkie efekty. Teraz duże modele językowe coraz częściej opierają się na uporządkowanych i dobrze opisanych danych, gdy interpretują i cytują treści, więc te same podstawy znów zyskują na znaczeniu. Podstawy nigdy się nie zdezaktualizowały i raczej szybko się nie zdezaktualizują.
