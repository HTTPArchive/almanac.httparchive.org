---
lang: de
year: "2025"
title: Methodik | Der Web Almanac von HTTP Archive
description: "Beschreibt, wie der Web Almanac 2025 zusammengestellt wurde: die verwendeten Datensätze und Tools sowie den Ablauf des Projekts."
twitter_image_alt: Methodik des Web Almanac 2025
accessibilityResultsSheet: https://docs.google.com/spreadsheets/d/13sY_wmYODArxo-hH5cSuRAbvtLdGI3x5Xc9qUyqP8as
numWebsites: 16.213.084
numMobileWebsites: 15.426.398
numDesktopWebsites: 12.155.374
edition: sechste
callForContributorsLink: https://github.com/HTTPArchive/almanac.httparchive.org/discussions/4062
kickOffMonth: April 2025
preparingMonths: Mai und Juni 2025
cruxReleaseDate: 11. Juli 2025
cruxDataMonth: Juni
desktopUserAgent: Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36 PTST/250604.160032
mobileUserAgent: Mozilla/5.0 (Linux; Android 8.1.0; Moto G (4)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Mobile Safari/537.36 PTST/250604.160032
desktopConnectionSpeed: Kabel (5/1 Mbps 25ms RTT)
desktopViewport: 1920 x 1080px
desktopDpr: 1x
desktopCPUSlowdown: <em>Entfällt</em>
mobileConnectionSpeed: 4G (9 Mbps 170ms RTT)
mobileViewport: 512 x 360px
mobileDpr: 3x
mobileCPUSlowdown: 8x
lighthouseVersion: 12.8.0
lighthouseDesktopCPUSlowDown: <em>Entfällt</em>
lighthouseDesktopDownloadThroughout: 10,0 Mbps
lighthouseDesktopUploadThroughout: 10,0 Mbps
lighthouseDesktopRTT: 40 ms
lighthouseMobileCPUSlowDown: 1x/4x
lighthouseMobileDownloadThroughout: 1,6 Mbps
lighthouseMobileUploadThroughout: 0,75 Mbps
lighthouseMobileRTT: 150 ms
wappalyzerCategories: "108"
wappalyzerTechnologies: "3.984"
tocHtml: |-
  <ul>
          <li><a href="#overview">Überblick</a></li>
          <li><a href="#dataset">Über den Datensatz</a>
            <ul>
              <li><a href="#websites">Websites</a></li>
              <li><a href="#metrics">Metriken</a></li>
            </ul>
          </li>
          <li><a href="#tools">Tools</a>
            <ul>
              <li><a href="#webpagetest">WebPageTest</a></li>
              <li><a href="#lighthouse">Lighthouse</a></li>
              <li><a href="#wappalyzer">Wappalyzer</a></li>
              <li><a href="#chrome-ux-report">Chrome UX Report</a></li>
              <li><a href="#blink-features">Blink Features</a></li>
              <li><a href="#third-party-web">Third Party Web</a></li>
              <li><a href="#rework-css">Rework CSS</a>
                <ul>
                  <li><a href="#rework-utils">Rework Utils</a></li>
                </ul>
              </li>
              <li><a href="#parsel">Parsel</a></li>
            </ul>
          </li>
          <li><a href="#process">Analyseprozess</a>
            <ul>
              <li><a href="#planning">Planung</a></li>
              <li><a href="#analysis">Analyse</a></li>
              <li><a href="#interpretation">Interpretation</a></li>
            </ul>
          </li>
          <li><a href="#looking-ahead">Ausblick</a></li>
        </ul>
---

<section>
      <!-- Show large image for large screens and high density screens and use webp when supported -->
      <picture>
          <source media="(min-width: 327px)" type="image/webp" srcset="/static/images/methodology-banner.webp">
          <source media="(min-width: 327px)" type="image/jpeg" srcset="/static/images/methodology-banner.png">
          <source type="image/webp" srcset="/static/images/methodology-banner.webp 2x">
          <source type="image/jpeg" srcset="/static/images/methodology-banner.png 2x">
          <source type="image/webp" srcset="/static/images/methodology-banner-sm.webp">
          <source type="image/jpeg" srcset="/static/images/methodology-banner-sm.png">
          <img src="/static/images/methodology-banner.png" class="content-banner" alt="" width="1200" height="984" fetchpriority="high">
        </picture>
        <h2 id="overview"><a href="#overview" class="anchor-link">Überblick</a></h2>

        <p>
          Der Web Almanac ist ein Projekt, das vom <a hreflang="en" href="https://httparchive.org">HTTP Archive</a> organisiert wird. Das HTTP Archive wurde 2010 von Steve Souders mit der Mission gegründet, die Entwicklung des Webs nachzuverfolgen. Es untersucht monatlich die Zusammensetzung von Millionen von Webseiten und stellt Terabytes an Metadaten zur Analyse auf <a hreflang="en" href="https://httparchive.org/faq#how-do-i-use-bigquery-to-write-custom-queries-over-the-data">BigQuery</a> zur Verfügung.
        </p>

        <p>
          Die Mission des Web Almanac ist es, ein jährliches öffentliches Wissensarchiv über den Stand des Webs zu werden. Unser Ziel ist es, das Data Warehouse des HTTP Archive der Web-Community noch zugänglicher zu machen, indem Fachexperten kontextualisierte Einblicke liefern.
        </p>

        <p>
          Die Ausgabe 2025 des Web Almanac gliedert sich in vier Teile: Content, Experience, Publishing und Distribution. Innerhalb jedes Teils beleuchten mehrere Kapitel das übergeordnete Thema aus unterschiedlichen Blickwinkeln. Teil II etwa untersucht verschiedene Aspekte der Nutzererfahrung in Kapiteln wie Performance, Sicherheit und Barrierefreiheit.
        </p>
    </section>

    <section>
        <h2 id="dataset"><a href="#dataset" class="anchor-link">Über den Datensatz</a></h2>

        <p>
          Der HTTP-Archive-Datensatz wird monatlich mit neuen Daten fortlaufend aktualisiert. Für die Ausgabe 2025 des Web Almanac stammen alle Metriken, sofern im jeweiligen Kapitel nicht anders angegeben, aus dem Crawl Juli 2025. Diese Ergebnisse sind <a hreflang="en" href="https://har.fyi/guides/getting-started/">öffentlich abfragbar</a> auf BigQuery in den Tabellen unter <code>`httparchive.crawl.*`</code> für <code>date = '2025-07-01'</code>.
        </p>

        <p>
          Alle im Web Almanac vorgestellten Metriken lassen sich mithilfe des Datensatzes auf BigQuery öffentlich nachvollziehen. Die von allen Kapiteln verwendeten Abfragen können in unserem <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2025">GitHub-Repository</a> eingesehen werden.
        </p>

        <aside class="note">
          <strong>Bitte beachten Sie, dass einige dieser Abfragen recht umfangreich sind und es <a hreflang="en" href="https://cloud.google.com/bigquery/pricing">kostspielig</a> sein kann, sie selbst auszuführen. Hinweise zur Kostenkontrolle finden Sie in unserem Leitfaden <a hreflang="en" href="https://har.fyi/guides/minimizing-costs/">Minimizing query costs</a>.</strong>
        </aside>

        <p>
          Um beispielsweise die Anzahl der Seiten mit barrierefreiem Farbkontrast zu ermitteln, siehe <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/blob/main/sql/2025/accessibility/color_contrast.sql">color_contrast.sql</a>:
        </p>

        <div class="code-block floating-card">
          
          
          <pre role="region" aria-label="color-contrast.sql" tabindex="0"><code class="sql language-sql"><span class="keyword">SELECT</span>
  client,
  is_root_page,
  <span class="function call">COUNTIF</span>(color_contrast_score <span class="keyword">IS</span> <span class="keyword">NOT</span> <span class="keyword">NULL</span>) <span class="keyword">AS</span> total_applicable,
  <span class="function call">COUNTIF</span>(<span class="function call">CAST</span>(color_contrast_score <span class="keyword">AS</span> <span class="keyword">NUMERIC</span>) <span class="keyword operator">=</span> <span class="constant numeric">1</span>) <span class="keyword">AS</span> total_good_contrast,
  <span class="function call">COUNTIF</span>(<span class="function call">CAST</span>(color_contrast_score <span class="keyword">AS</span> <span class="keyword">NUMERIC</span>) <span class="keyword operator">=</span> <span class="constant numeric">1</span>) / <span class="function call">COUNTIF</span>(color_contrast_score <span class="keyword">IS</span> <span class="keyword">NOT</span> <span class="keyword">NULL</span>) <span class="keyword">AS</span> perc_good_contrast
<span class="keyword">FROM</span> (
  <span class="keyword">SELECT</span>
    client,
    is_root_page,
    <span class="keyword">date</span>,
    <span class="function call">JSON_VALUE</span>(lighthouse.audits.<span class="string">`color-contrast`</span>.score) <span class="keyword">AS</span> color_contrast_score
  <span class="keyword">FROM</span>
    <span class="string">`httparchive.crawl.pages`</span>
  <span class="keyword">WHERE</span>
    <span class="keyword">date</span> <span class="keyword operator">=</span> <span class="string">'2025-07-01'</span>
)
<span class="keyword">GROUP</span> <span class="keyword">BY</span>
  client,
  is_root_page,
  <span class="keyword">date</span>
<span class="keyword">ORDER</span> <span class="keyword">BY</span>
  client,
  is_root_page;</code></pre>
        </div>

        <p>
          Die Ergebnisse zu jeder Metrik sind öffentlich in kapitelspezifischen Tabellen einsehbar, zum Beispiel <a href="https://docs.google.com/spreadsheets/d/13sY_wmYODArxo-hH5cSuRAbvtLdGI3x5Xc9qUyqP8as">Accessibility-Ergebnisse</a>. Links zu den Rohdaten und Abfragen finden sich am Ende jedes Kapitels. Metrikspezifische Ergebnisse und Abfragen sind zudem direkt bei jeder Abbildung verlinkt.
        </p>
    </section>

    <section>
        <h3 id="websites"><a href="#websites" class="anchor-link">Websites</a></h3>
        <p>
          Der Datensatz umfasst 16.213.084 Websites. Davon sind 15.426.398 mobile Websites und 12.155.374 Desktop-Websites. Die meisten Websites sind sowohl in der mobilen als auch in der Desktop-Teilmenge enthalten.
        </p>

        <p>
          Das HTTP Archive bezieht die URLs seiner Websites aus dem <a href="#chrome-ux-report">Chrome UX Report</a>. Der Chrome UX Report ist ein öffentlicher Datensatz von Google, der Nutzererfahrungen über Millionen von Websites aggregiert, die aktiv von Chrome-Nutzern besucht werden. Dies liefert uns eine aktuelle Liste von Websites, die die reale Webnutzung widerspiegelt. Der Chrome-UX-Report-Datensatz enthält eine Dimension für den Formfaktor, mit der wir alle über Desktop- oder mobile Geräte aufgerufenen Websites ermitteln.
        </p>

        <p>
          Der Juli 2025-Crawl des HTTP Archive, der für den Web Almanac verwendet wurde, nutzte die zuletzt verfügbare Chrome-UX-Report-Version für seine Website-Liste. Der Datensatz 202507 wurde am 11. Juli 2025 veröffentlicht und erfasst Websites, die Chrome-Nutzer im Monat Juni besucht haben.
        </p>

        <p>
          Aufgrund begrenzter Ressourcen konnte das HTTP Archive früher nur zwei Seiten pro Website aus dem Chrome UX Report testen. Dies führt zu einer gewissen Verzerrung der Ergebnisse, da eine Startseite nicht zwangsläufig repräsentativ für die gesamte Website ist. In den letzten Jahren haben wir <a hreflang="en" href="https://discuss.httparchive.org/t/improving-the-http-archive-pipeline-and-dataset-by-10x/2372">weitere Unterseiten</a> einbezogen, und viele Kapitel nutzen diese neuen Daten. Einige Kapitel verwendeten jedoch nur die Startseiten.
        </p>

        <p>
          Das HTTP Archive gilt außerdem als Labor-Testtool, das heißt, es testet Websites von einem Rechenzentrum aus und sammelt keine Daten aus realen Nutzererfahrungen. Alle Seiten werden mit leerem Cache im ausgeloggten Zustand getestet, was möglicherweise nicht widerspiegelt, wie echte Nutzer auf sie zugreifen.
        </p>
    </section>

    <section>
      <h3 id="metrics"><a href="#metrics" class="anchor-link">Metriken</a></h3>

      <p>
        Das HTTP Archive erfasst Tausende von Metriken darüber, wie das Web aufgebaut ist. Dazu gehören einfache Metriken wie die Anzahl der Bytes pro Seite, ob die Seite über HTTPS geladen wurde, sowie einzelne Anfrage- und Antwort-Header. Der Großteil dieser Metriken wird von <a href="#webpagetest">WebPageTest</a> bereitgestellt, das als Test-Runner für jede Website fungiert.
      </p>

      <p>
        Weitere Testtools liefern erweiterte Metriken über die Seite. <a href="#lighthouse">Lighthouse</a> etwa führt Audits an der Seite durch, um deren Qualität in Bereichen wie Barrierefreiheit und SEO zu analysieren. Der Abschnitt <a href="#tools">Tools</a> weiter unten geht näher auf diese Tools ein.
      </p>

      <p>
        Um einige der inhärenten Einschränkungen eines Labordatensatzes zu umgehen, nutzt der Web Almanac auch den <a href="#chrome-ux-report">Chrome UX Report</a> für Metriken zu Nutzererfahrungen, insbesondere im Bereich der Web-Performance.
      </p>

      <p>
        Manche Metriken sind schlichtweg nicht erfassbar. Wir können beispielsweise nicht unbedingt feststellen, mit welchen Tools eine Website gebaut wurde. Wird eine Website mit create-react-app erstellt, können wir zwar erkennen, dass das React-Framework verwendet wird, nicht aber unbedingt, welches Build-Tool zum Einsatz kam. Sofern diese Tools keine erkennbaren Spuren im Code der Website hinterlassen, können wir ihre Nutzung nicht messen.
      </p>

      <p>
        Andere Metriken sind nicht unbedingt unmöglich zu messen, aber schwierig oder unzuverlässig. Aspekte des Webdesigns sind beispielsweise von Natur aus visuell und lassen sich schwer quantifizieren, etwa ob eine Seite ein aufdringliches Modal-Dialogfenster enthält.
      </p>
    </section>

    <section>
      <h2 id="tools"><a href="#tools" class="anchor-link">Tools</a></h2>

      <p>
        Der Web Almanac wird durch die folgenden Open-Source-Tools ermöglicht.
      </p>
    </section>

    <section>
      <h3 id="webpagetest"><a href="#webpagetest" class="anchor-link">WebPageTest</a></h3>

      <p>
        <a hreflang="en" href="https://www.webpagetest.org/">WebPageTest</a> ist ein bekanntes Tool zum Testen der Web-Performance und das Rückgrat des HTTP Archive. Wir nutzen eine <a hreflang="en" href="https://docs.webpagetest.org/private-instances/">private Instanz</a> von WebPageTest mit privaten Test-Agenten, also den tatsächlichen Browsern, die jede Webseite testen. Desktop- und mobile Websites werden unter unterschiedlichen Konfigurationen getestet:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
              <th>Konfiguration</th>
              <th>Desktop</th>
              <th>Mobil</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Gerät</td>
            <td>Linux-VM</td>
            <td>Emuliertes Moto G4</td>
          </tr>
          <tr>
            <td>User Agent</td>
            <td>
              Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36 PTST/250604.160032
            </td>
            <td>
              Mozilla/5.0 (Linux; Android 8.1.0; Moto G (4)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Mobile Safari/537.36 PTST/250604.160032
            </td>
          </tr>

          <tr>
            <td>Standort</td>
            <td>
              Google-Cloud-Standorte, USA
            </td>
            <td>
              Google-Cloud-Standorte, USA
            </td>
          </tr>

          <tr>
            <td>Verbindung</td>
            <td>Kabel (5/1 Mbps 25ms RTT)</td>
            <td>4G (9 Mbps 170ms RTT)</td>
          </tr>

          <tr>
            <td>CPU-Drosselung</td>
            <td><em>Entfällt</em></td>
            <td>8x</td>
          </tr>

          <tr>
            <td>Viewport</td>
            <td>1920 x 1080px</td>
            <td>512 x 360px</td>
          </tr>

          <tr>
            <td>DPR</td>
            <td>1x</td>
            <td>3x</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        Desktop-Websites werden in einer Desktop-Chrome-Umgebung auf einer Linux-VM ausgeführt. Die Netzwerkgeschwindigkeit entspricht einer Kabelverbindung.
      </p>

      <p>
        Mobile Websites werden in einer mobilen Chrome-Umgebung auf einem emulierten Moto-G4-Gerät mit einer Netzwerkgeschwindigkeit entsprechend einer 4G-Verbindung ausgeführt.
      </p>

      <p>
        Die Test-Agenten laufen von verschiedenen <a hreflang="en" href="https://cloud.google.com/compute/docs/regions-zones/#locations">Google-Cloud-Platform-Standorten</a> in den USA aus.
      </p>

      <p>
        Die private WebPageTest-Instanz des HTTP Archive wird mit der aktuellen öffentlichen Version synchron gehalten und um <a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">benutzerdefinierte Metriken</a> ergänzt – kleine JavaScript-Snippets, die am Ende jedes Tests auf jeder Website ausgeführt werden.
      </p>

      <p>
        Die Ergebnisse jedes Tests werden als <a href="https://en.wikipedia.org/wiki/HAR_(file_format)">HAR-Datei</a> bereitgestellt, einer JSON-formatierten Archivdatei mit Metadaten zur Webseite, die wir anschließend in BigQuery speichern.
      </p>
    </section>

    <section>
      <h3 id="lighthouse"><a href="#lighthouse" class="anchor-link">Lighthouse</a></h3>

      <p>
        <a hreflang="en" href="https://developer.chrome.com/docs/lighthouse/overview">Lighthouse</a> ist ein automatisiertes Tool von Google zur Qualitätssicherung von Websites. Es prüft Webseiten, um sicherzustellen, dass sie keine Antipatterns bei der Nutzererfahrung enthalten, wie etwa unoptimierte Bilder oder nicht barrierefreie Inhalte.
      </p>

      <p>
        Das HTTP Archive führt für alle Seiten die jeweils aktuellste Version von Lighthouse aus. Im Juli 2025-Crawl verwendete das HTTP Archive die Version <a hreflang="en" href="https://github.com/GoogleChrome/lighthouse/releases/tag/12.8.0">12.8.0</a> von Lighthouse.
      </p>

      <p>
        Lighthouse wird als eigenständiger Test innerhalb von <a href="#webpagetest">WebPageTest</a> ausgeführt, verfügt jedoch über ein eigenes Konfigurationsprofil:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
            <th>Konfiguration</th>
            <th>Desktop</th>
            <th>Mobil</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>CPU-Drosselung</td>
            <td><em>Entfällt</em></td>
            <td>1x/4x</td>
          </tr>
          <tr>
            <td>Download-Durchsatz</td>
            <td>10,0 Mbps</td>
            <td>1,6 Mbps</td>
          </tr>
          <tr>
            <td>Upload-Durchsatz</td>
            <td>10,0 Mbps</td>
            <td>0,75 Mbps</td>
          </tr>
          <tr>
            <td>RTT</td>
            <td>40 ms</td>
            <td>150 ms</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        Weitere Informationen zu Lighthouse und den im HTTP Archive verfügbaren Audits finden Sie in der <a hreflang="en" href="https://developer.chrome.com/docs/lighthouse/overview">Lighthouse-Entwicklerdokumentation</a>.
      </p>
    </section>

    <section>
      <h3 id="wappalyzer"><a href="#wappalyzer" class="anchor-link">Wappalyzer</a></h3>

      <p>
        <a hreflang="en" href="https://github.com/HTTPArchive/wappalyzer">Wappalyzer</a> ist ein Tool zur Erkennung von Technologien, die auf Webseiten eingesetzt werden. Es werden <a hreflang="en" href="https://github.com/HTTPArchive/wappalyzer/blob/main/src/categories.json">108 Kategorien</a> von Technologien geprüft, die von JavaScript-Frameworks über CMS-Plattformen bis hin zu Krypto-Minern reichen. Es werden über 3.984 Technologien unterstützt.
      </p>

      <p>
        Das HTTP Archive nutzt seinen Fork der letzten Open-Source-Version von Wappalyzer (v6.10.65), ergänzt um einige zusätzliche Erkennungen.
      </p>

      <p>
        Wappalyzer bildet die Grundlage für viele Kapitel, die die Popularität von Entwickler-Tools wie WordPress, Bootstrap und jQuery analysieren. Das Kapitel <a href="/de/2025/cms">CMS</a> etwa stützt sich stark auf die entsprechende <a hreflang="en" href="https://www.wappalyzer.com/categories/cms">CMS</a>-Kategorie der von Wappalyzer erkannten Technologien.
      </p>

      <p>
        Alle Erkennungstools, einschließlich Wappalyzer, haben ihre Grenzen. Die Aussagekraft ihrer Ergebnisse hängt stets von der Genauigkeit ihrer Erkennungsmechanismen ab. Der Web Almanac fügt in jedem Kapitel, in dem Wappalyzer verwendet wird und dessen Analyse aus einem bestimmten Grund möglicherweise ungenau ist, einen entsprechenden Hinweis hinzu.
      </p>
    </section>

    <section>
      <h3 id="chrome-ux-report"><a href="#chrome-ux-report" class="anchor-link">Chrome UX Report</a></h3>

      <p>
        Der <a hreflang="en" href="https://developer.chrome.com/docs/crux">Chrome UX Report</a> ist ein öffentlicher Datensatz zu realen Chrome-Nutzererfahrungen. Erfahrungen werden nach dem Ursprung der Website gruppiert, zum Beispiel <code>https://www.example.com</code>. Der Datensatz enthält Verteilungen von UX-Metriken wie Paint, Load, Interaktion und Layout-Stabilität. Neben der Gruppierung nach Monat können Erfahrungen auch nach Dimensionen wie geografischer Lage auf Länderebene, Formfaktor (Desktop, Smartphone, Tablet) und effektivem Verbindungstyp (4G, 3G usw.) aufgeschlüsselt werden.
      </p>

      <p>
        Der Chrome-UX-Report-Datensatz enthält relative <a href="https://developer.chrome.com/blog/crux-rank-magnitude">Website-Ranking-Daten</a>. Diese werden als <em>Rangordnungen</em> (rank magnitudes) bezeichnet, da Websites – im Gegensatz zu feingranularen Rängen wie der #1 oder #116 populärsten Website – in Rangbereiche von den Top 1.000, Top 10.000 bis hin zu den Top 10 Millionen eingeteilt werden. Jede Website wird nach der Anzahl der <a href="https://developer.chrome.com/docs/crux/methodology#eligibility">berücksichtigungsfähigen</a> Seitenaufrufe über alle ihre Seiten hinweg eingestuft. Der diesjährige Web Almanac nutzt diese neuen Daten intensiv, um Unterschiede im Aufbau des Webs je nach Beliebtheit der Website zu untersuchen.
      </p>

      <p>
        Für Metriken des Web Almanac, die sich auf reale Nutzererfahrungsdaten aus dem Chrome UX Report beziehen, wird der Datensatz Juli 2025 (202507) verwendet.
      </p>

      <p>
        Mehr über den Datensatz erfahren Sie im Leitfaden <a hreflang="en" href="https://developer.chrome.com/docs/crux/guides/bigquery">Using the Chrome UX Report on BigQuery</a> auf <a hreflang="en" href="https://developer.chrome.com">developer.chrome.com</a>.
      </p>
    </section>

    <section>
      <h3 id="blink-features"><a href="#blink-features" class="anchor-link">Blink Features</a></h3>

      <p>
        <a href="https://chromium.googlesource.com/chromium/src/+/HEAD/docs/use_counter_wiki.md">Blink Features</a> sind Indikatoren, die von Chrome gesetzt werden, sobald die Nutzung eines bestimmten Web-Plattform-Features erkannt wird.
      </p>

      <p>
        Wir nutzen Blink Features, um eine andere Perspektive auf die Verbreitung von Features zu gewinnen. Diese Daten sind besonders hilfreich, um zwischen Features zu unterscheiden, die auf einer Seite implementiert sind, und solchen, die tatsächlich genutzt werden.
      </p>

      <p>
        Blink Features werden von <a href="#webpagetest">WebPageTest</a> im Rahmen unserer regulären Tests erfasst.
      </p>
    </section>

    <section>
      <h3 id="third-party-web"><a href="#third-party-web" class="anchor-link">Third Party Web</a></h3>

      <p>
        <a hreflang="en" href="https://www.thirdpartyweb.today/">Third Party Web</a> ist ein Forschungsprojekt von <a href="/de/2025/contributors#patrickhulce">Patrick Hulce</a>, dem Autor des Kapitels <a href="/de/2025/third-parties">Third Parties 2019</a>, das Daten aus HTTP Archive und Lighthouse nutzt, um die Auswirkungen von Drittanbieter-Ressourcen auf das Web zu identifizieren und zu analysieren.
      </p>

      <p>
        Domains gelten als Drittanbieter, wenn sie auf mindestens 50 einzelnen Seiten auftauchen. Das Projekt gruppiert Anbieter zudem nach ihren jeweiligen Diensten in Kategorien wie Werbung, Analyse und Soziales.
      </p>

      <p>
        Mehrere Kapitel des Web Almanac nutzen die Domains und Kategorien dieses Datensatzes, um die Auswirkungen von Drittanbietern zu verstehen.
      </p>
    </section>

    <section>
      <h3 id="rework-css"><a href="#rework-css" class="anchor-link">Rework CSS</a></h3>

      <p>
        <a hreflang="en" href="https://github.com/reworkcss/css">Rework CSS</a> ist ein JavaScript-basierter CSS-Parser. Er nimmt komplette Stylesheets entgegen und erzeugt ein JSON-kodiertes Objekt, das jede einzelne Stilregel, jeden Selektor, jede Direktive und jeden Wert unterscheidet. Weitere Informationen dazu, wie er in den HTTP-Archive-Datensatz auf BigQuery integriert wurde, finden Sie in <a hreflang="en" href="https://discuss.httparchive.org/t/analyzing-stylesheets-with-a-js-based-parser/1683">diesem Thread</a>.
      </p>
    </section>

    <section>
        <h4 id="parsel"><a href="#parsel" class="anchor-link">Parsel</a></h4>

        <p>
            <a hreflang="en" href="https://projects.verou.me/parsel/">Parsel</a> ist ein CSS-Selektor-Parser und Spezifitätsrechner, der ursprünglich von <a href="/de/2025/contributors#LeaVerou">Lea Verou</a>, der Leiterin des Kapitels <a href="/de/2025/css">CSS 2020</a>, geschrieben und als eigenständige Bibliothek quelloffen veröffentlicht wurde. Er wird umfangreich in allen CSS-Metriken eingesetzt, die sich auf Selektoren und Spezifität beziehen.
        </p>
    </section>

    <section>
      <h2 id="process"><a href="#process" class="anchor-link">Analyseprozess</a></h2>

      <p>
        Die Planung und Umsetzung des Web Almanac dauerte etwa ein Jahr und erforderte die Koordination von mehr als hundert <a href="/de/2025/contributors">Mitwirkenden</a> aus der Web-Community. Dieser Abschnitt beschreibt, warum wir uns für die im Web Almanac gezeigten Kapitel entschieden haben, wie ihre Metriken abgefragt wurden und wie sie interpretiert wurden.
      </p>
    </section>

    <section>
      <h3 id="planning"><a href="#planning" class="anchor-link">Planung</a></h3>

      <p>
        Der Web Almanac 2025 startete im April 2025 mit einem <a href="https://github.com/HTTPArchive/almanac.httparchive.org/discussions/4062">Aufruf zur Mitwirkung</a>. Wir sind mit denselben Kapiteln wie in den Vorjahren gestartet, und die Community schlug weitere Themen vor, von denen eines dieses Jahr zu einem neuen Kapitel wurde: <a href="/de/2025/generative-ai">Generative KI</a>.
      </p>

      <p>
        Wie wir es <a href="../2019/methodology#brainstorming">bereits in der Methodik des ersten Jahres formuliert haben</a>:
      </p>

      <blockquote>
        Ein erklärtes Ziel für künftige Ausgaben des Web Almanac ist es, die Einbeziehung unterrepräsentierter und heterogener Stimmen als Autoren und Peer-Reviewer weiter zu fördern.
      </blockquote>

      <p>
        Zu diesem Zweck haben wir dieses Jahr unseren <a href="https://github.com/HTTPArchive/almanac.httparchive.org/discussions/2165">Auswahlprozess für Autoren mit folgenden Grundsätzen fortgeführt</a>:
      </p>

      <ul>
        <li>
          Neue Autoren wurden gezielt ermutigt, um Raum für unterschiedliche Perspektiven zu schaffen.
        </li>
        <li>
          Die Projektleitung prüfte alle Nominierungen von Autoren und bemühte sich, Autoren auszuwählen, die neue Perspektiven einbringen und die Stimmen unterrepräsentierter Gruppen in der Community stärken.
        </li>
      </ul>

      <p>
        Wir hoffen, diesen Prozess in Zukunft weiter zu verbessern, um sicherzustellen, dass der Web Almanac ein vielfältigeres und inklusiveres Projekt mit Mitwirkenden aus allen Hintergründen ist.
      </p>
    </section>

    <section>
      <h3 id="analysis"><a href="#analysis" class="anchor-link">Analyse</a></h3>

      <p>
        Im Zeitraum Mai und Juni 2025 arbeiteten Datenanalysten mit Autoren und Peer-Reviewern zusammen, um eine Liste der Metriken zu erstellen, die für jedes Kapitel abgefragt werden mussten. In manchen Fällen wurden <a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">benutzerdefinierte Metriken</a> erstellt, um Lücken in unseren Analysemöglichkeiten zu schließen.
      </p>

      <p>
        Im Verlauf von Juli 2025 durchsuchte die Datenpipeline des HTTP Archive mehrere Millionen Websites und sammelte die Metadaten, die im Web Almanac verwendet werden sollten. Diese Ergebnisse wurden nachbearbeitet und in <a href="https://console.cloud.google.com/bigquery?p=httparchive&d=almanac&page=dataset">BigQuery</a> gespeichert.
      </p>

      <p>
        Da es sich um unser sechste Ausgabe handelt, konnten wir die von früheren Analysten geschriebenen Abfragen aktualisieren und wiederverwenden, mussten sie jedoch <a href="https://har.fyi/guides/migrating-to-crawl-dataset/">für einen neuen, effizienteren Datensatz umschreiben</a>, auf den das HTTP Archive dieses Jahr umgestellt hat. Zusätzlich mussten viele neue Metriken von Grund auf neu geschrieben werden. Alle Abfragen nach Jahr und Kapitel können Sie in unserem quelloffenen <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2025">Abfrage-Repository</a> auf GitHub einsehen.
      </p>
    </section>

    <section>
      <h3 id="interpretation"><a href="#interpretation" class="anchor-link">Interpretation</a></h3>

      <p>
        Autoren arbeiteten mit Analysten zusammen, um die Ergebnisse korrekt zu interpretieren und angemessene Schlussfolgerungen zu ziehen. Beim Verfassen ihrer jeweiligen Kapitel stützten sie sich auf diese Statistiken, um ihre Sicht auf den Stand des Webs zu untermauern. Peer-Reviewer arbeiteten mit den Autoren zusammen, um die fachliche Korrektheit ihrer Analyse sicherzustellen.
      </p>

      <p>
        Um die Ergebnisse für die Leser leichter verständlich zu machen, erstellten Webentwickler und Analysten Datenvisualisierungen zur Einbettung in die Kapitel. Manche Visualisierungen wurden vereinfacht, um die Aussagen klarer darzustellen. Anstatt beispielsweise eine vollständige Verteilung zu zeigen, wird oft nur eine Handvoll Perzentile dargestellt. Sofern nicht anders angegeben, werden alle Verteilungen anhand von Perzentilen zusammengefasst, insbesondere dem Median (dem 50. Perzentil), und nicht anhand von Durchschnittswerten.
      </p>

      <p>
        Abschließend überarbeiteten Redakteure die Kapitel, um einfache grammatikalische Fehler zu beheben und eine einheitliche Leseerfahrung sicherzustellen.
      </p>
    </section>

    <section>
      <h2 id="looking-ahead"><a href="#looking-ahead" class="anchor-link">Ausblick</a></h2>

      <p>
        Die Ausgabe 2025 des Web Almanac ist die sechste in einer weitgehend jährlichen Tradition (mit einer Pause im Jahr 2023) der Web-Community, sich selbst zu reflektieren und sich zu positivem Wandel zu bekennen. Bis hierhin zu kommen, war eine gewaltige Kraftanstrengung, die zahlreichen engagierten <a href="/de/2025/contributors">Mitwirkenden</a> zu verdanken ist, und wir hoffen, so viel wie möglich von dieser Arbeit nutzen zu können, um künftige Ausgaben noch effizienter zu gestalten.
      </p>
    </section>
