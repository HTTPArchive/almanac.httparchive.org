---
lang: nl
year: "2020"
title: Methodologie | De Web Almanac door HTTP Archive
description: "Beschrijft hoe de Web Almanac van 2020 is samengesteld: de gebruikte datasets en hulpmiddelen en hoe het project is uitgevoerd."
twitter_image_alt: 2020 Web Almanac methodologie
tocHtml: |-
  <ul>
          <li><a href="#overview">Overzicht</a></li>
          <li><a href="#dataset">Over de dataset</a>
            <ul>
              <li><a href="#websites">Websites</a></li>
              <li><a href="#metrics">Metrische gegevens</a></li>
            </ul>
          </li>
          <li><a href="#tools">Hulpmiddelen</a>
            <ul>
              <li><a href="#webpagetest" lang="en">WebPageTest</a></li>
              <li><a href="#lighthouse" lang="en">Lighthouse</a></li>
              <li><a href="#wappalyzer" lang="en">Wappalyzer</a></li>
              <li><a href="#chrome-ux-report" lang="en">Chrome UX Report</a></li>
              <li><a href="#third-party-web" lang="en">Third Party Web</a></li>
              <li><a href="#rework-css" lang="en">Rework CSS</a>
                <ul>
                  <li><a href="#rework-utils" lang="en">Rework Utils</a></li>
                </ul>
              </li>
              <li><a href="#parsel">Parsel</a></li>
            </ul>
          </li>
          <li><a href="#process">Analytisch proces</a>
            <ul>
              <li><a href="#planning">Planning</a></li>
              <li><a href="#analysis">Analyse</a></li>
              <li><a href="#interpretation">Interpretatie</a></li>
            </ul>
          </li>
          <li><a href="#looking-ahead">Vooruit kijkend</a></li>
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
        <h2 id="overview"><a href="#overview" class="anchor-link">Overzicht</a></h2>

        <p>
          De Web Almanac is een project georganiseerd door <a hreflang="en" href="https://httparchive.org">HTTP Archive</a>. HTTP Archive is in 2010 opgericht door Steve Souders met de missie om bij te houden hoe het web is opgebouwd. Het evalueert maandelijks de samenstelling van miljoenen webpagina's en stelt zijn terabytes aan metadata beschikbaar voor analyse op <a hreflang="en" href="https://httparchive.org/faq#how-do-i-use-bigquery-to-write-custom-queries-over-the-data">BigQuery</a>.
        </p>

        <p>
          De missie van de Web Almanac is om een jaarlijkse opslagplaats te worden van publieke kennis over de staat van het web. Ons doel is om het datawarehouse van HTTP Archive nog toegankelijker te maken voor de webgemeenschap door vakexperts te laten voorzien van gecontextualiseerde inzichten.
        </p>

        <p>
          De 2020-editie van de Web Almanac is onderverdeeld in vier delen: inhoud, ervaring, publicatie en distributie. Binnen elk deel verkennen verschillende hoofdstukken hun overkoepelende thema vanuit verschillende invalshoeken. Deel II verkent bijvoorbeeld verschillende invalshoeken van de gebruikerservaring in onder meer de hoofdstukken Prestaties, Beveiliging en Toegankelijkheid.
        </p>
    </section>

    <section>
        <h2 id="dataset"><a href="#dataset" class="anchor-link">Over de dataset</a></h2>

        <p>
          De HTTP Archive-dataset wordt maandelijks continu bijgewerkt met nieuwe gegevens. Voor de 2020-editie van de Web Almanac zijn, tenzij anders vermeld in het hoofdstuk, alle statistieken afkomstig van de crawl van augustus 2020. Deze resultaten zijn <a hreflang="en" href="https://github.com/HTTPArchive/httparchive.org/blob/main/docs/gettingstarted_bigquery.md">openbaar doorzoekbaar</a> op BigQuery in tabellen met het voorvoegsel <code>2020_08_01</code>.
        </p>

        <p>
          Alle statistieken die in de Web Almanac worden gepresenteerd, zijn openbaar reproduceerbaar met behulp van de dataset op BigQuery. U kunt door de zoekopdrachten bladeren die door alle hoofdstukken worden gebruikt in onze <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2020">GitHub-repository</a>.
        </p>

        <aside class="note">
          Houd er rekening mee dat sommige van deze zoekopdrachten vrij groot zijn en <a hreflang="en" href="https://cloud.google.com/bigquery/pricing">duur</a> kunnen zijn om zelf uit te voeren, aangezien BigQuery wordt gefactureerd per terabyte. Raadpleeg, voor hulp bij het beheersen van uw uitgaven, Tim Kadlec&#8217;s bericht <a hreflang="en" href="https://timkadlec.com/remembers/2019-12-10-using-bigquery-without-breaking-the-bank/">BigQuery gebruiken zonder de bank te breken</a>.
        </aside>

        <p>
          Zie bijvoorbeeld <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/blob/main/sql/2019/javascript/01_01b.sql">01_01b.sql</a> voor meer informatie over het gemiddelde aantal bytes van JavaScript per desktop- en mobiele pagina:
        </p>

        <div class="code-block floating-card">
          
          
          <pre role="region" aria-label="01_01b.sql" tabindex="0"><code class="sql language-sql"><span class="comment">#standardSQL</span>
<span class="comment"># 01_01b: Distribution of JS bytes by client</span>
<span class="keyword">SELECT</span>
  percentile,
  _TABLE_SUFFIX <span class="keyword">AS</span> client,
  <span class="function call">APPROX_QUANTILES</span>(<span class="function call">ROUND</span>(bytesJs / <span class="constant numeric">1024</span>, <span class="constant numeric">2</span>), <span class="constant numeric">1000</span>)[<span class="function call">OFFSET</span>(percentile <span class="keyword operator">*</span> <span class="constant numeric">10</span>)] <span class="keyword">AS</span> js_kbytes
<span class="keyword">FROM</span>
  <span class="string">`httparchive.summary_pages.2019_07_01_*`</span>,
  <span class="function call">UNNEST</span>([<span class="constant numeric">10</span>, <span class="constant numeric">25</span>, <span class="constant numeric">50</span>, <span class="constant numeric">75</span>, <span class="constant numeric">90</span>]) <span class="keyword">AS</span> percentile
<span class="keyword">GROUP</span> <span class="keyword">BY</span>
  percentile,
  client
<span class="keyword">ORDER</span> <span class="keyword">BY</span>
  percentile,
  client</code></pre>
        </div>

        <p>
          Resultaten voor elke statistiek zijn openbaar zichtbaar in hoofdstukspecifieke spreadsheets, bijvoorbeeld <a href="https://docs.google.com/spreadsheets/d/1kBTglETN_V9UjKqK_EFmFjRexJnQOmLLr-I2Tkotvic/edit?usp=sharing">JavaScript-resultaten</a>. Scroll naar de onderkant van elk hoofdstuk voor links naar vragen, resultaten en opmerkingen van lezers.
        </p>
    </section>

    <section>
        <h3 id="websites"><a href="#websites" class="anchor-link">Websites</a></h3>

        <p>
          Er zijn 7.546.709 websites in de dataset. Daaronder zijn 6.347.919 mobiele websites en 5.593.642 desktopwebsites. De meeste websites zijn opgenomen in zowel de mobiele als de desktop-subset.
        </p>

        <p>
          HTTP Archive haalt de URL's voor zijn websites uit het <a href="#chrome-ux-report">Chrome UX Report</a>. Het Chrome UX Report is een openbare dataset van Google die gebruikerservaringen verzamelt op miljoenen websites die actief worden bezocht door Chrome-gebruikers. Dit geeft ons een lijst met websites die actueel zijn en een weerspiegeling van het echte webgebruik. De dataset van het Chrome UX Report bevat een vormfactordimensie, die we gebruiken om alle websites toegankelijk te maken voor desktop- of mobiele gebruikers.
        </p>

        <p>
          De HTTP Archive crawl van augustus 2020 die door de Web Almanac werd gebruikt, gebruikte de meest recent beschikbare Chrome UX Report-release voor de lijst met websites. De dataset 202006 werd uitgebracht op 14 juli 2020 en legt websites vast die in de maand juni door Chrome-gebruikers zijn bezocht.
        </p>

        <p>
          Er was een groei van 20-30% in het aantal geanalyseerde websites in vergelijking met die in de <a href="../2019/methodology#websites">2019 Web Almanac</a>. Deze toename is geanalyseerd door <a href="/nl/2020/contributors#paulcalvano">Paul Calvano</a> in zijn <a hreflang="en" href="https://paulcalvano.com/2020-09-29-growth-of-the-web-in-2020/">Groei van het web in 2020</a> post.
        </p>

        <p>
          Vanwege beperkte bronnen kan het HTTP Archive slechts één pagina van elke website in het Chrome UX Report testen. Om dit te verzoenen, zijn alleen de startpagina's opgenomen. Houd er rekening mee dat dit enige vertekening in de resultaten zal introduceren, omdat een startpagina niet noodzakelijk representatief is voor de hele website.
        </p>

        <p>
          HTTP Archive wordt ook beschouwd als een testhulpmiddel voor laboratoria, wat betekent dat het websites test vanuit een datacenter en geen gegevens verzamelt van echte gebruikerservaringen. Alle pagina's worden getest met een lege cache wanneer ze zijn uitgelogd, wat mogelijk niet aangeeft hoe echte gebruikers er toegang toe zouden hebben.
        </p>
    </section>

    <section>
      <h3 id="metrics"><a href="#metrics" class="anchor-link">Metrische gegevens</a></h3>

      <p>
        HTTP Archive verzamelt duizenden statistieken over hoe het web is opgebouwd. Het bevat basisstatistieken zoals het aantal bytes per pagina, of de pagina is geladen via HTTPS en individuele verzoek- en antwoordheaders. De meeste van deze statistieken worden geleverd door <a href="#webpagetest">WebPageTest</a>, die fungeert als testrunner voor elke website.
      </p>

      <p>
        Andere test hulpmiddelen worden gebruikt om meer geavanceerde statistieken over de pagina te bieden. <a href="#lighthouse">Lighthouse</a> wordt bijvoorbeeld gebruikt om audits uit te voeren op de pagina om de kwaliteit ervan te analyseren op gebieden als toegankelijkheid en SEO. De sectie <a href="#tools">Hulpmiddelen</a> hieronder gaat dieper in op elk van deze hulpmiddelen.
      </p>

      <p>
        Om enkele van de inherente beperkingen van een labgegevensset te omzeilen, maakt de Web Almanac ook gebruik van het <a href="#chrome-ux-report">Chrome UX Report</a> voor meetgegevens over gebruikerservaringen, vooral in het gebied van webprestaties.
      </p>

      <p>
        Sommige statistieken zijn volledig buiten bereik. We hebben bijvoorbeeld niet per se de mogelijkheid om de hulpmiddelen te detecteren die worden gebruikt om een website te bouwen. Als een website is gebouwd met de create-react-app, kunnen we zien dat deze het React-framework gebruikt, maar niet noodzakelijkerwijs dat een bepaalde bouw-hulpmiddel wordt gebruikt. Tenzij deze Hulpmiddelen detecteerbare vingerafdrukken achterlaten in de code van de website, kunnen we het gebruik ervan niet meten.
      </p>

      <p>
        Andere statistieken zijn niet per se onmogelijk te meten, maar zijn uitdagend of onbetrouwbaar. Aspecten van webdesign zijn bijvoorbeeld inherent visueel en kunnen moeilijk te kwantificeren zijn, bijvoorbeeld of een pagina een opdringerig modaal dialoogvenster heeft.
      </p>
    </section>

    <section>
      <h2 id="tools"><a href="#tools" class="anchor-link">Hulpmiddelen</a></h2>

      <p>
        De Web Almanac wordt mogelijk gemaakt met behulp van de volgende open source hulpmiddelen.
      </p>
    </section>

    <section>
      <h3 id="webpagetest"><a href="#webpagetest" class="anchor-link" lang="en">WebPageTest</a></h3>

      <p>
        <a hreflang="en" href="https://www.webpagetest.org/" lang="en">WebPageTest</a> is een prominente hulpmiddel voor het testen van webprestaties en de ruggengraat van HTTP Archive. We gebruiken een <a hreflang="en" href="https://docs.webpagetest.org/private-instances/">privé-instantie</a> van WebPageTest met privétest agenten, de daadwerkelijke browsers die elke webpagina testen. Desktop- en mobiele websites worden getest onder verschillende configuraties:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
              <th>Config</th>
              <th>Desktop</th>
              <th>Mobiel</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Apparaat</td>
            <td>Linux-VM</td>
            <td>Geëmuleerde Moto G4</td>
          </tr>

          <tr>
            <td>User Agent</td>
            <td>
              Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.105 Safari/537.36 PTST/200805.230825
            </td>
            <td>
              Mozilla/5.0 (Linux; Android 6.0.1; Moto G (4) Build/MPJ24.139-64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/65.0.3325.146 Mobile Safari/537.36 PTST/200815.130813
            </td>
          </tr>

          <tr>
            <td>Locatie</td>
            <td>
              Redwood City, Californië, VS<br>
              The Dalles, Oregon, VS
            </td>
            <td>
              Redwood City, Californië, VS<br>
              The Dalles, Oregon, VS
            </td>
          </tr>

          <tr>
            <td>Verbinding</td>
            <td>Kabel (5/1 Mbps 28 ms RTT)</td>
            <td>3G (1.600/0.768 Mbps 300 ms RTT)</td>
          </tr>

          <tr>
            <td>Viewport</td>
            <td>1024 x 768 px</td>
            <td>512 x 360 px</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        Desktopwebsites worden uitgevoerd vanuit een Chrome-desktopomgeving op een Linux-VM. De netwerksnelheid is gelijk aan een kabelverbinding.
      </p>

      <p>
        Mobiele websites worden uitgevoerd vanuit een mobiele Chrome-omgeving op een geëmuleerd Moto G4-apparaat met een netwerksnelheid die gelijk is aan een 3G-verbinding. Merk op dat de geëmuleerde mobiele User Agent zichzelf identificeert als Chrome 65, maar eigenlijk Chrome 84 onder de motorkap is.
      </p>

      <p>
        Er zijn twee locaties van waaruit tests worden uitgevoerd: Californië en Oregon, VS. HTTP Archive onderhoudt zijn eigen testagent hardware in het <a hreflang="en" href="https://archive.org">Internet Archive</a> datacenter in Californië. Er zijn aanvullende testagenten toegevoegd op de us-west-1-locatie van <a hreflang="en" href="https://cloud.google.com/compute/docs/regions-zones/#locations">Google Cloud Platform</a> in Oregon indien nodig.
      </p>

      <p>
        Het privé-exemplaar van WebPageTest van HTTP Archive wordt gesynchroniseerd met de laatste openbare versie en aangevuld met <a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">aangepaste statistieken</a>. Dit zijn fragmenten van JavaScript die aan het einde van de test op elke website worden geëvalueerd. Dankzij de <a hreflang="en" href="https://github.com/HTTPArchive/legacy.httparchive.org/commits/master/custom_metrics">bijdragen</a> van veel data-analisten, vooral de <a hreflang="en" href="https://github.com/HTTPArchive/legacy.httparchive.org/pulls?q=is%3Apr+author%3ATiggerito+sort%3Acreated-asc">enorme inspanningen</a> van <a href="/nl/2020/contributors#Tiggerito">Tony McCreath</a>, heeft de 2020-editie van de Web Almanac de mogelijkheden van de testinfrastructuur van HTTP Archive aanzienlijk uitgebreid met meer dan 3.000 regels nieuwe code.
      </p>

      <p>
        De resultaten van elke test worden beschikbaar gesteld als een <a href="https://en.wikipedia.org/wiki/HAR_(file_format)">HAR-bestand</a>, een JSON-geformatteerd archiefbestand met metadata over de webpagina.
      </p>
    </section>

    <section>
      <h3 id="lighthouse"><a href="#lighthouse" class="anchor-link" lang="en">Lighthouse</a></h3>

      <p>
        <a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/" lang="en">Lighthouse</a> is een geautomatiseerd hulpprogramma voor websitekwaliteitsborging, ontwikkeld door Google. Het controleert webpagina's om ervoor te zorgen dat ze geen antipatronen van gebruikerservaringen bevatten, zoals niet-geoptimaliseerde afbeeldingen en ontoegankelijke inhoud.
      </p>

      <p>
        HTTP Archive voert de nieuwste versie van Lighthouse uit voor al zijn mobiele webpagina's -- desktoppagina's zijn niet opgenomen vanwege beperkte bronnen. Vanaf de crawl van augustus 2020 gebruikte HTTP Archive de <a hreflang="en" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v6.2.0">6.2.0</a> versie van Lighthouse.
      </p>

      <p>
        <span lang="en">Lighthouse</span> wordt uitgevoerd als zijn eigen afzonderlijke test vanuit <a href="#webpagetest" lang="en">WebPageTest</a>, maar het heeft zijn eigen configuratieprofiel:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
            <th>Config</th>
            <th>Waarde</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>CPU-vertraging</td>
            <td>1x/4x</td>
          </tr>
          <tr>
            <td>Download doorvoer</td>
            <td>1,6 Mbps</td>
          </tr>
          <tr>
            <td>Upload doorvoer</td>
            <td>0,768 Mbps</td>
          </tr>
          <tr>
            <td>RTT</td>
            <td>150 ms</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        Raadpleeg de <a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/">Lighthouse-documentatie voor ontwikkelaars</a> voor meer informatie over Lighthouse en de audits die beschikbaar zijn in HTTP Archive.
      </p>
    </section>

    <section>
      <h3 id="wappalyzer"><a href="#wappalyzer" class="anchor-link" lang="en">Wappalyzer</a></h3>

      <p>
        <a hreflang="en" href="https://www.wappalyzer.com/" lang="en">Wappalyzer</a> is een hulpmiddel voor het detecteren van technologieën die door webpagina's worden gebruikt. Er zijn <a hreflang="en" href="https://www.wappalyzer.com/technologies">64 categorieën</a> geteste technologieën, variërend van JavaScript-frameworks tot CMS-platforms en zelfs cryptocurrency-mijnwerkers. Er zijn meer dan 1.400 ondersteunde technologieën.
      </p>

      <p>
        HTTP Archive voert de nieuwste versie van Wappalyzer uit voor alle webpagina's. Vanaf augustus 2020 gebruikte de Web Almanac de <a hreflang="en" href="https://github.com/AliasIO/Wappalyzer/releases/tag/v6.2.0">6.2.0 versie</a> van Wappalyzer.
      </p>

      <p>
        Wappalyzer ondersteunt veel hoofdstukken die de populariteit van ontwikkelaarshulpmiddelen zoals WordPress, Bootstrap en jQuery analyseren. Bijvoorbeeld de <a href="/nl/2020/ecommerce">e-commerce</a> en <a href = " ">CMS</a> -hoofdstukken zijn sterk afhankelijk van de respectievelijke <a hreflang="en" href="https://www.wappalyzer.com/categories/ecommerce">E-commerce</a> en <a hreflang="en" href="https://www.wappalyzer.com/categories/cms">CMS</a> technologieën die zijn gedetecteerd door Wappalyzer.
      </p>

      <p>
        Alle detectiethulpmiddelen, inclusief Wappalyzer, hebben hun beperkingen. De validiteit van hun resultaten hangt altijd af van hoe nauwkeurig hun detectiemechanismen zijn. De Web Almanac voegt een opmerking toe aan elk hoofdstuk waarin Wappalyzer wordt gebruikt, maar de analyse is mogelijk niet nauwkeurig vanwege een specifieke reden.
      </p>
    </section>

    <section>
      <h3 id="chrome-ux-report"><a href="#chrome-ux-report" class="anchor-link">Chrome UX Report</a></h3>

      <p>
        Het <a hreflang="en" href="https://developers.google.com/web/tools/chrome-user-experience-report">Chrome UX Report</a> is een openbare dataset met echte Chrome-gebruikerservaringen. Ervaringen zijn gegroepeerd op basis van de oorsprong van websites, bijvoorbeeld <code>https://www.example.com</code>. De dataset bevat distributies van UX-statistieken zoals verf, belasting, interactie en lay-outstabiliteit. Naast groepering per maand, kunnen ervaringen ook worden opgesplitst in dimensies zoals geografie op landniveau, vormfactor (desktop, telefoon, tablet) en effectief verbindingstype (4G, 3G, enz.).
      </p>

      <p>
        Voor Web Almanac statistieken die verwijzen naar gegevens over de echte gebruikerservaring uit het Chrome UX Report, wordt de gegevensset van augustus 2020 (202008) gebruikt.
      </p>

      <p>
        U kunt meer informatie over de dataset vinden in de handleiding <a hreflang="en" href="https://web.dev/chrome-ux-report-bigquery">Het Chrome UX Report op BigQuery gebruiken</a> op <a hreflang="en" href="https://web.dev/">web.dev</a>.
      </p>
    </section>

    <section>
      <h3 id="third-party-web"><a href="#third-party-web" class="anchor-link" lang="en">Third Party Web</a></h3>

      <p>
        <a hreflang="en" href="https://www.thirdpartyweb.today/">Third Party Web</a> is een onderzoeksproject van <a href="/nl/2020/contributors#patrickhulce">Patrick Hulce</a>, auteur van het <a href ="/nl/2020/third-parties">Hoofdstuk Derden van 2019</a>, dat HTTP Archive- en Lighthouse-gegevens gebruikt om de impact van bronnen van derden op internet te identificeren en te analyseren.
      </p>

      <p>
        Domeinen worden als provider van derden beschouwd als ze op ten minste 50 unieke pagina's voorkomen. Het project groepeert providers ook op basis van hun respectieve diensten in categorieën zoals advertenties, analyse en sociaal.
      </p>

      <p>
        Verschillende hoofdstukken in de Web Almanac gebruiken de domeinen en categorieën uit deze dataset om de impact van derden te begrijpen.
      </p>
    </section>

    <section>
      <h3 id="rework-css"><a href="#rework-css" class="anchor-link" lang="en">Rework CSS</a></h3>

      <p>
        <a hreflang="en" href="https://github.com/reworkcss/css" lang="en">Rework CSS</a> is een op JavaScript gebaseerde CSS-parser. Het neemt volledige stylesheets en produceert een JSON-gecodeerd object dat elke individuele stijlregel, selector, richtlijn en waarde onderscheidt.
      </p>

      <p>
        Deze speciale hulpmiddel heeft de nauwkeurigheid van veel van de statistieken in de <a href="/nl/2020/css">CSS</a> hoofdstuk aanzienlijk verbeterd. CSS in alle externe stylesheets en inline stijlblokken voor elke pagina werden geparseerd en opgevraagd om de analyse mogelijk te maken. Zie <a hreflang="en" href="https://discuss.httparchive.org/t/analyzing-stylesheets-with-a-js-based-parser/1683">deze thread</a> voor meer informatie over hoe deze is geïntegreerd met de HTTP Archive-dataset op BigQuery.
      </p>
    </section>

    <section>
      <h4 id="rework-utils"><a href="#rework-utils" class="anchor-link" lang="en">Rework Utils</a></h4>

      <p>
        Het <a href="/nl/2020/css">CSS</a> hoofdstuk van dit jaar geleid door <a href="">Lea Verou</a> heeft de status van CSS aanzienlijk gedetailleerder bekeken, verspreid over <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2020/css">100+ vragen</a>. Voor het perspectief zijn dat 2,5x meer zoekopdrachten dan in 2019. Om deze analyseschaal haalbaar te maken, heeft Lea de <a hreflang="en" href="https://github.com/LeaVerou/rework-utils" lang="en">Rework Utils</a> open source gemaakt. Deze hulpprogramma's brengen de JSON-gegevens van Rework naar een hoger niveau door handige scripts te bieden om gemakkelijker CSS-inzichten te extraheren. De meeste statistieken die u in het CSS-hoofdstuk ziet, worden mogelijk gemaakt door deze scripts.
      </p>
    </section>

    <section>
        <h4 id="parsel"><a href="#parsel" class="anchor-link">Parsel</a></h4>

        <p>
          <a hreflang="en" href="https://projects.verou.me/parsel/">Parsel</a> is een CSS-selectorparser en specificiteitscalculator, oorspronkelijk geschreven door <a href=" ">CSS</a> hoofdstukleidster <a href=" ">Lea Verou</a> en open source als een aparte bibliotheek. Het wordt uitgebreid gebruikt in alle CSS-statistieken die betrekking hebben op selectors en specificiteit.
        </p>
    </section>

    <section>
      <h2 id="process"><a href="#process" class="anchor-link">Analytisch proces</a></h2>

      <p>
        Het kostte ongeveer een jaar om de Web Almanac te plannen en uit te voeren met de coördinatie van meer dan honderd <a href="/nl/2020/contributors">bijdragers</a> van de webgemeenschap. In dit gedeelte wordt beschreven waarom we de hoofdstukken hebben gekozen die u in de Web Almanac ziet, hoe hun statistieken werden opgevraagd en hoe ze werden geïnterpreteerd.
      </p>
    </section>

    <section>
      <h3 id="planning"><a href="#planning" class="anchor-link">Planning</a></h3>

      <p>
        De 2020 Web Almanac ging van start in <a href="https://x.com/rick_viscomi/status/1273135952848977920">juni 2020</a>, later dan de tijdlijn van 2019 vanwege de onrust met betrekking tot COVID-19 en de protesten tegen sociale rechtvaardigheid. Deze en andere gebeurtenissen van 2020 waren een onderstroom tijdens het hele productieproces en legden veel extra druk op onze bijdragers naast de stress van een snel project als dit.
      </p>

      <p>
        Zoals we <a href="../2019/methodology#brainstorming">verklaard hebben in de methodologie van vorig jaar</a>:
      </p>

      <blockquote>
        Een expliciet doel voor toekomstige edities van de Web Almanac is om nog meer ondervertegenwoordigde en heterogene stemmen als auteurs en collega-recensenten aan te moedigen.
      </blockquote>

      <p>
        Daartoe hebben we dit jaar systematische wijzigingen aangebracht in de manier waarop we auteurs zoeken en selecteren:
      </p>

      <ul>
        <li>
          Eerdere auteurs werden specifiek ontmoedigd om opnieuw te schrijven om ruimte te maken voor verschillende perspectieven.
        </li>
        <li>
          Iedereen die de auteurs van 2020 onderschrijft, werd gevraagd om vooral bewust geen mensen te nomineren die er allemaal hetzelfde uitzien of denken.
        </li>
        <li>
          Veel auteurs van 2019 waren Google-medewerkers en dit jaar hebben we geprobeerd een beter evenwicht te vinden tussen de perspectieven van de bredere webgemeenschap. Wij zijn van mening dat de stemmen in de Web Almanac een weerspiegeling moeten zijn van de gemeenschap zelf, en niet scheef moeten trekken naar een specifiek bedrijf om te voorkomen dat er echokamers ontstaan.
        </li>
        <li>
          De projectleiders hebben alle nominaties voor auteurs beoordeeld en hebben zich ingespannen om auteurs te selecteren die nieuwe perspectieven inbrengen en de stemmen van ondervertegenwoordigde groepen in de gemeenschap versterken.
        </li>
      </ul>

      <p>
        We hopen dit proces in de toekomst te herhalen om ervoor te zorgen dat de Web Almanac een meer divers en inclusief project wordt met bijdragers van alle achtergronden.
      </p>

      <p>
        Eindelijk, in juli 2020, na brainstormrondes en nominaties, werden 22 hoofdstukken gestold en vormden we inhoudteams voor elk hoofdstuk dat was belast met het schrijven, beoordelen en analyseren.
      </p>
    </section>

    <section>
      <h3 id="analysis"><a href="#analysis" class="anchor-link">Analyse</a></h3>

      <p>
        In juli en augustus 2020, met de stabiele lijst van statistieken en hoofdstukken, hebben data-analisten de statistieken getoetst op haalbaarheid. In sommige gevallen zijn <a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">aangepaste statistieken</a> gemaakt om hiaten in onze analytische mogelijkheden op te vullen.
      </p>

      <p>
        In augustus 2020 heeft de datapijplijn van HTTP Archive enkele miljoenen websites doorzocht en de metadata verzameld voor gebruik in de Web Almanac.
      </p>

      <p>
        De data-analisten begonnen met het schrijven van queries om de resultaten voor elke statistiek te extraheren. In totaal zijn honderden vragen met de hand geschreven! U kunt door alle zoekopdrachten op jaar en hoofdstuk bladeren in onze open source <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2020" lang="en">query-repository</a> op GitHub.
      </p>
    </section>

    <section>
      <h3 id="interpretation"><a href="#interpretation" class="anchor-link">Interpretatie</a></h3>

      <p>
        Auteurs werkten met analisten om de resultaten correct te interpreteren en passende conclusies te trekken. Terwijl auteurs hun respectievelijke hoofdstukken schreven, putten ze uit deze statistieken om hun framing van de staat van het web te ondersteunen. Collega-recensenten werkten met auteurs om de technische correctheid van hun analyse te waarborgen.
      </p>

      <p>
        Om de resultaten begrijpelijker te maken voor lezers, hebben webontwikkelaars en analisten datavisualisaties gemaakt om in het hoofdstuk in te bedden. Sommige visualisaties zijn vereenvoudigd om de punten duidelijker te maken. In plaats van een volledige verdeling te laten zien, worden er bijvoorbeeld slechts een handvol percentielen weergegeven. Tenzij anders vermeld, worden alle verdelingen samengevat met behulp van percentielen, vooral medianen (het 50e percentiel), en geen gemiddelden.
      </p>

      <p>
        Ten slotte hebben redacteuren de hoofdstukken herzien om eenvoudige grammaticale fouten op te lossen en voor consistentie in de leeservaring te zorgen.
      </p>
    </section>

    <section>
      <h2 id="looking-ahead"><a href="#looking-ahead" class="anchor-link">Vooruit kijkend</a></h2>

      <p>
        De 2020-editie van de Web Almanac is de tweede in wat we hopen voort te zetten als een jaarlijkse traditie in de webgemeenschap van introspectie en een toewijding aan positieve verandering. Het is een enorme inspanning geweest om dit punt te bereiken dankzij vele toegewijde <a href="/nl/2020/contributors">bijdragers</a> en we hopen zoveel mogelijk te gebruiken van dit werk om toekomstige edities nog meer gestroomlijnd te maken.
      </p>

      <p>
        Als u geïnteresseerd bent om bij te dragen aan de 2021-editie van de Web Almanac, vul dan ons <a hreflang="en" href="https://forms.gle/VRBFegGAP7d99Bhp7">interesseformulier</a> in. Laten we samenwerken om de staat van het internet bij te houden!
      </p>
    </section>
