---
lang: fr
year: "2020"
title: Méthodologie | Web Almanac par HTTP Archive
description: "Décrit comment le Web Almanac 2020 a été conçu : Les ensembles de données et outils utilisés et la façon dont le projet a été exécuté."
twitter_image_alt: Méthodologie du Web Almanac 2020
tocHtml: |-
  <ul>
          <li><a href="#overview">Vue d’ensemble</a></li>
          <li><a href="#dataset">À propos du jeu de données</a>
            <ul>
              <li><a href="#websites">Sites Web</a></li>
              <li><a href="#metrics">Indicateurs</a></li>
            </ul>
          </li>
          <li><a href="#tools">Outils</a>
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
              <li><a href="#parsel" lang="en">Parsel</a></li>
            </ul>
          </li>
          <li><a href="#process">Processus analytique</a>
            <ul>
              <li><a href="#planning">Planification</a></li>
              <li><a href="#analysis">Analyse</a></li>
              <li><a href="#interpretation">Interprétation</a></li>
            </ul>
          </li>
          <li><a href="#looking-ahead">Perspectives</a></li>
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
        <h2 id="overview"><a href="#overview" class="anchor-link">Vue d’ensemble</a></h2>

        <p>
          Le Web Almanac est un projet élaboré par <a hreflang="en" href="https://httparchive.org" lang="en">HTTP Archive</a>. HTTP Archive a été lancé en 2010 par Steve Souders avec pour mission d’étudier la manière dont le web est construit. Il évalue la composition de millions de pages Web sur une base mensuelle et met à disposition ses téraoctets de métadonnées pour analyse sur <a hreflang="en" href="https://httparchive.org/faq#how-do-i-use-bigquery-to-write-custom-queries-over-the-data">BigQuery</a>.
        </p>

        <p>
          La mission du Web Almanac est de devenir un répertoire annuel des savoirs publics concernant l’état du web. Notre objectif est de rendre les données de HTTP Archive encore plus accessibles à la communauté du web en demandant à des experts de fournir des explications contextualisées.
        </p>

        <p>
          L’édition 2020 du Web Almanac est divisée en quatre parties&nbsp;: le contenu, l’expérience, la publication et la distribution. Dans chaque partie, plusieurs chapitres explorent leur thème principal sous différents angles. Par exemple, la partie II explore différents angles de l’expérience utilisateur dans les chapitres Performance, Sécurité et Accessibilité, entre autres.
        </p>
    </section>

    <section>
        <h2 id="dataset"><a href="#dataset" class="anchor-link">À propos du jeu de données</a></h2>

        <p>
          Le jeu de données HTTP Archive est continuellement mis à jour avec de nouvelles données mensuelles. Pour l’édition 2020 du Web Almanac, sauf indication contraire dans le chapitre, tous les paramètres ont été obtenus à partir de l’index de août 2020. Ces résultats sont <a hreflang="en" href="https://github.com/HTTPArchive/httparchive.org/blob/main/docs/gettingstarted_bigquery.md">publiquement requêtables</a> sur BigQuery dans des tables préfixées par <code>2020_08_01</code>.
        </p>

        <p>
          Toutes les statistiques présentées dans le Web Almanac sont reproductibles publiquement à l’aide de l’ensemble de données sur BigQuery. Vous pouvez parcourir les requêtes utilisées par tous les chapitres dans notre <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2020">dépôt GitHub</a>.
        </p>

        <aside class="note">
          Veuillez noter que certaines de ces requêtes sont assez volumineuses et peuvent être <a hreflang="en" href="https://cloud.google.com/bigquery/pricing">coûteuses</a> à exécuter par vous-même, dans la mesure où BigQuery facture au téraoctet. Pour vous aider à contrôler vos dépenses, consultez l’article de blog de Tim Kadlec <a hreflang="en" href="https://timkadlec.com/remembers/2019-12-10-using-bigquery-without-breaking-the-bank/">Utiliser BigQuery sans faire sauter la banque (en anglais)</a>.
        </aside>

        <p>
          Par exemple, pour obtenir le nombre médian d’octets de JavaScript servis sur les pages pour ordinateurs de bureau et périphériques mobiles, regardez <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/blob/main/sql/2019/javascript/01_01b.sql">01_01b.sql</a>:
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
          Ces résultats statistiques peuvent être consultés publiquement dans des feuilles de calcul propres à chaque chapitre, par exemple voici <a href="https://docs.google.com/spreadsheets/d/1kBTglETN_V9UjKqK_EFmFjRexJnQOmLLr-I2Tkotvic/edit?usp=sharing">les résultats pour JavaScript</a>.  Faites défiler le texte jusqu’au bas de chaque chapitre pour obtenir des liens vers les requêtes, les résultats et les commentaires des lecteurs et lectrices.
        </p>
    </section>

    <section>
        <h3 id="websites"><a href="#websites" class="anchor-link">Sites Web</a></h3>

        <p>
          Il y a 7&nbsp;546&nbsp;709 sites Web dans l’ensemble de données. Parmi ceux-ci, 6&nbsp;347&nbsp;919 sont des sites Web mobiles et 5&nbsp;593&nbsp;642 sont des sites Web destinés aux ordinateurs de bureau. La plupart des sites Web sont inclus dans les deux sous-ensembles à la fois.
        </p>

        <p>
          HTTP Archive puise les URLs à tester dans le <a href="#chrome-ux-report" lang="en">Chrome UX Report</a>. Chrome UX Report est un jeu de données public appartenant à Google qui regroupe des informations sur l’expérience des utilisateurs et utilisatrices de Chrome lors de leurs visites sur des millions de sites Web. Il nous fournit une liste de sites Web qui sont à jour et qui reflètent l’utilisation du Web dans le monde réel. Le jeu de données du Chrome UX Report comprend une dimension relative au type de matériel utilisé, que nous exploitons pour savoir si les sites sont consultés sur ordinateurs de bureau ou périphériques mobiles.
        </p>

        <p>
          Le parcours de ces sites, réalisé par HTTP Archive en août 2020 et utilisé par le Web Almanac, a utilisé la dernière version disponible du Chrome UX Report pour sa liste de sites Web. Cet ensemble de données &laquo;&nbsp;202006&nbsp;&raquo; a été publié le 14 juillet 2020 et reflète les sites Web visités par les utilisateurs de Chrome pendant le mois de mai.
        </p>

        <p>
          Il y a eu une croissance de 20 à 30&nbsp;% des sites web analysés par rapport au <a href="../2019/methodology#websites">nombre de sites analysés pour le Web Almanac 2019</a>. Cette augmentation a été analysée par <a href="/fr/2020/contributors#paulcalvano">Paul Calvano</a> dans son article <a hreflang="en" href="https://paulcalvano.com/2020-09-29-growth-of-the-web-in-2020/" lang="en">Growth of the Web in 2020</a>.
        </p>

        <p>
          Ses ressources étant limitées, HTTP Archive ne peut tester qu’une seule page de chaque site Web dans le rapport Chrome UX. Pour cette raison,  seules les pages d’accueil sont incluses. Attention, cela introduit un biais dans les résultats car une page d’accueil n’est pas nécessairement représentative de l’ensemble du site.
        </p>

        <p>
          HTTP Archive est également considéré comme un outil de test synthétique, ce qui signifie qu’il teste les sites Web à partir d’un centre de données et ne collecte pas de données à partir d’expériences utilisateur réelles. C’est pourquoi toutes les pages d’accueil du site Web sont testées avec un cache vide, à l’état déconnecté, ce qui peut ne pas refléter la façon dont les réels utilisateurs et utilisatrices y auraient accès.
        </p>
    </section>

    <section>
      <h3 id="metrics"><a href="#metrics" class="anchor-link">Indicateurs</a></h3>

      <p>
        HTTP Archive collecte des milliers d’indicateurs reflétant la manière dont le web est construit. Cette collecte inclut des mesures de base comme le nombre d’octets par page, si la page a été chargée en HTTPS ou non, et des en-têtes de requête et de réponse individuels. La majorité de ces indicateurs est fournie par <a href="#webpagetest" lang="en">WebPageTest</a>, qui sert de test pour chaque site Web.
      </p>

      <p>
        D’autres outils de test sont utilisés pour fournir des indicateurs avancés sur la page. Par exemple, <a href="#lighthouse" lang="en">Lighthouse</a>  est utilisé pour exécuter des audits sur la page afin d’analyser sa qualité dans des domaines comme l’accessibilité et le référencement. La section <a href="#tools">Outils</a> ci-dessous décrit plus en détail chacun de ces outils.
      </p>

      <p>
        Pour contourner certaines des limites inhérentes à un jeu de données issus de tests synthétiques, le Web Almanac utilise également le  <a href="#chrome-ux-report" lang="en">Chrome UX Report</a> afin de récupérer des indicateurs relatifs à l’expérience utilisateur, notamment dans le domaine des performances Web.
      </p>

      <p>
        Certaines informations restent totalement inaccessibles. Par exemple,  nous ne sommes pas toujours en mesure de détecter les outils utilisés pour construire un site Web. Si un site Web est construit à l’aide de l’application create-react, nous pourrons dire qu’il utilise le framework React, mais pas nécessairement que cet outil de construction particulier a été utilisé. À moins que ces outils ne laissent des empreintes digitales détectables dans le code du site Web, nous ne pouvons pas mesurer leur utilisation.
      </p>

      <p>
        Pour d’autres paramètres, la mesure n’est pas impossible mais elle est difficile à mesurer ou peu fiable. Par exemple, certains aspects de la conception Web sont intrinsèquement visuels et peuvent être difficiles à quantifier, comme le fait qu’une page ait une pop-in intrusive.
      </p>
    </section>

    <section>
      <h2 id="tools"><a href="#tools" lang="en" class="anchor-link">Outils</a></h2>

      <p>
        Le Web Almanac est rendu possible grâce aux outils open source suivants.
      </p>
    </section>

    <section>
      <h3 id="webpagetest"><a href="#webpagetest" lang="en" class="anchor-link">WebPageTest</a></h3>

      <p>
        <a hreflang="en" href="https://www.webpagetest.org/" lang="en">WebPageTest</a> est un outil de test de performance Web incontournable et l’épine dorsale de HTTP Archive. Nous utilisons une <a hreflang="en" href="https://docs.webpagetest.org/private-instances/">instance privée</a> de WebPageTest avec des agents de test privés, c’est-à-dire de vrais navigateurs testant chaque page web. Les sites pour ordinateurs de bureau et périphériques mobiles sont testés avec différentes configurations&nbsp;:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
              <th>Config</th>
              <th>Bureau</th>
              <th>Mobile</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Matériel</td>
            <td>Linux VM</td>
            <td>Moto G4 Émulé</td>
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
            <td>Emplacement</td>
            <td>
              Redwood City, Californie, États-Unis<br>
              The Dalles, Oregon, États-Unis
            </td>
            <td>
              Redwood City, Californie, États-Unis<br>
              The Dalles, Oregon, États-Unis
            </td>
          </tr>

          <tr>
            <td>Connexion</td>
            <td>Cable (5/1&nbsp;Mbps 28&nbsp;ms de latence)</td>
            <td>3G (1.600/0.768&nbsp;Mbps 300&nbsp;ms de latence)</td>
          </tr>

          <tr>
            <td>Viewport</td>
            <td>1024&nbsp;×&nbsp;768&nbsp;px</td>
            <td>512&nbsp;×&nbsp;360&nbsp;px</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        Les sites Web pour ordinateurs de bureau sont exécutés à partir d’un environnement de bureau Chrome sur une VM Linux. La vitesse du réseau est équivalente à celle d’une connexion par câble.
      </p>

      <p>
        Les sites Web mobiles sont visités à partir d’un environnement Chrome mobile sur un appareil Moto G4 émulé avec une vitesse réseau équivalente à une connexion 3G. Notez que le User Agent mobile émulé s’identifie comme étant Chrome 65 mais est en réalité, Chrome 84.
      </p>

      <p>
        Les tests sont effectués depuis deux localisations américaines&nbsp;: en Californie et en Oregon. HTTP Archive maintient l’ensemble des matériels servant aux tests au sein du centre de données <a hreflang="en" href="https://archive.org" lang="en">Internet Archive</a> situé en Californie. Si nécessaire des périphériques de test supplémentaires sont ajoutés depuis <a hreflang="en" href="https://cloud.google.com/compute/docs/regions-zones/#locations" lang="en">Google Cloud Platform</a>, emplacement us-west-1, en Oregon.
      </p>

      <p>
        L’instance privée de WebPageTest de HTTP Archive est synchronisée avec la dernière version publique et complétée par des <a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">indicateurs personnalisés</a>. Ils sont collectés par des portions de JavaScript qui sont évaluées et exécutées sur chaque site web à la fin du test. Grâce aux <a hreflang="en" href="https://github.com/HTTPArchive/legacy.httparchive.org/commits/master/custom_metrics">contributions</a> de nombreux analystes de données, notamment les <a hreflang="en" href="https://github.com/HTTPArchive/legacy.httparchive.org/pulls?q=is%3Apr+author%3ATiggerito+sort%3Acreated-asc">efforts herculéens</a> de <a href="/fr/2020/contributors#Tiggerito" lang="en">Tony McCreath</a>, l’édition 2020 du Web Almanac a considérablement élargi les capacités de l’infrastructure de test de HTTP Archive avec plus de 3000 nouvelles lignes de code.
      </p>

      <p>
        Les résultats de chaque test sont disponibles sous la forme d’un <a href="https://fr.wikipedia.org/wiki/Format_HTTP_Archive">fichier HAR</a>, un fichier d’archive au format JSON contenant les métadonnées de la page Web.
      </p>
    </section>

    <section>
      <h3 id="lighthouse"><a href="#lighthouse" lang="en" class="anchor-link">Lighthouse</a></h3>

      <p>
        <a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/" lang="en">Lighthouse</a> est un outil automatisé d’assurance qualité des sites Web construit par Google. Il vérifie les pages Web pour s’assurer qu’elles ne contiennent pas de mauvaises pratiques impactant l’expérience utilisateur comme des images non optimisées et du contenu inaccessible.
      </p>

      <p>
        HTTP Archive utilise la dernière version de Lighthouse pour toutes ses pages Web mobiles –&nbsp;pas pour les pages sur ordinateurs de bureau pour limiter la consommation de ressources. À partir de l’exploration de août 2020, HTTP Archive a utilisé la version <a hreflang="en" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v6.2.0">6.2.0</a> de Lighthouse.
      </p>

      <p>
        Lighthouse exécute son test au sein de <a href="#webpagetest" lang="en">WebPageTest</a>, mais il utilise son propre profil de configuration&nbsp;:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
            <th>Config</th>
            <th>Valeur</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ralentissement CPU</td>
            <td>1x</td>
          </tr>
          <tr>
            <td>Débit descendant</td>
            <td>1,6&nbsp;Mbps</td>
          </tr>
          <tr>
            <td>Débit montant</td>
            <td>0,768&nbsp;Mbps</td>
          </tr>
          <tr>
            <td>Latence</td>
            <td>150&nbsp;ms</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        Pour plus d’informations sur Lighthouse et les audits disponibles dans HTTP Archive, reportez-vous à la section <a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/">documentation de Lighthouse relative au développement</a>.
      </p>
    </section>

    <section>
      <h3 id="wappalyzer"><a href="#wappalyzer" lang="en" class="anchor-link">Wappalyzer</a></h3>

      <p>
        <a hreflang="en" href="https://www.wappalyzer.com/">Wappalyzer</a> est un outil de détection des technologies utilisées dans les pages Web. Il y a <a hreflang="en" href="https://www.wappalyzer.com/technologies">64 catégories</a> de technologies testées, allant des frameworks JavaScript, aux plates-formes CMS, en passant par les mineurs de cryptomonnaie. Plus de 1&nbsp;400 technologies sont prises en charge.
      </p>

      <p>
        HTTP Archive la dernière version de Wappalyzer sur toutes les pages. En août 2020, Web Almanac utilisait la <a hreflang="en" href="https://github.com/AliasIO/Wappalyzer/releases/tag/v6.2.0">version 6.2.0</a> de Wappalyzer.
      </p>

      <p>
        Wappalyzer fournit des informations que vous retrouverez dans de nombreux chapitres analysant la popularité des outils de développement comme WordPress, Bootstrap, et jQuery. Par exemple, les chapitres <a href="/fr/2020/ecommerce">E-commerce</a> et <a href="/fr/2020/cms">CMS</a> s’appuient fortement sur les catégories de technologies <a hreflang="en" href="https://www.wappalyzer.com/categories/ecommerce">E-commerce</a> et <a hreflang="en" href="https://www.wappalyzer.com/categories/cms">CMS</a> détectées par Wappalyzer.
      </p>

      <p>
        Tous les outils de détection, y compris le Wappalyzer, ont leurs inconvénients. La validité de leurs résultats dépendra toujours de la précision de leurs mécanismes de détection. Le Web Almanac ajoutera une note dans chaque chapitre où le Wappalyzer est utilisé mais son analyse peut ne pas être précise pour une raison spécifique.
      </p>
    </section>

    <section>
      <h3 id="chrome-ux-report"><a href="#chrome-ux-report" lang="en" class="anchor-link">Chrome UX Report</a></h3>

      <p>
        Le <a hreflang="en" href="https://developers.google.com/web/tools/chrome-user-experience-report" lang="en">Chrome UX Report</a> est un jeu de données publiques sur les expériences réelles des utilisateurs de Chrome. Les expériences sont regroupées selon l’origine des sites Web, par exemple <code>https://www.example.com</code>. Le jeu de données permet d’accéder à la distribution des expériences utilisateur relatives au rendu, au chargement, aux interactions et la stabilité de la disposition des éléments dans la page. En plus du regroupement par mois, les expériences peuvent également être découpées par dimensions comme la géographie du pays, le type de matériel (ordinateur de bureau, téléphone, tablette) et le type de connexion utilisé (4G, 3G, etc.).
      </p>

      <p>
        Les indicateurs Web Almanac qui font référence à des données d’expérience utilisateur réelles sont tirés du rapport Chrome UX Report, plus précisément du jeu de données août 2020 (202008).
      </p>

      <p>
        Pour en savoir plus sur l’ensemble de données, consultez le guide <a hreflang="en" href="https://web.dev/chrome-ux-report-bigquery" lang="en">Using the Chrome UX Report on BigQuery</a> sur <a hreflang="en" href="https://web.dev/">web.dev</a>.
      </p>
    </section>

    <section>
      <h3 id="third-party-web"><a href="#third-party-web" lang="en" class="anchor-link">Third Party Web</a></h3>

      <p>
        <a hreflang="en" href="https://www.thirdpartyweb.today/">Third Party Web</a> est un projet de recherche de <a href="/fr/2020/contributors#patrickhulce" lang="en">Patrick Hulce</a>, auteur du chapitre sur les <a href="/fr/2020/third-parties">Tierces Parties</a>, qui utilise les données de HTTP Archive et Lighthouse pour identifier et analyser l’impact des ressources tierces sur le Web.
      </p>

      <p>
        Un domaine est considéré comme un tiers s’il apparait sur au moins 50 pages différentes. Le projet regroupe également les fournisseurs de ressources tierces en fonction de leurs services respectifs dans des catégories telles que la publicité, la télémétrie et les réseaux sociaux.
      </p>

      <p>
        Plusieurs chapitres du Web Almanac utilisent les domaines et les catégories de ce jeu de données pour comprendre l’impact des ressources tierces.
      </p>
    </section>

    <section>
      <h3 id="rework-css"><a href="#rework-css" class="anchor-link">Rework CSS</a></h3>

      <p>
        <a hreflang="en" href="https://github.com/reworkcss/css">Rework CSS</a> est un analyseur CSS basé sur JavaScript. Il prend en entrées des feuilles de style entières et produit un objet JSON identifiant chaque règle de style, sélecteur, directive et valeur.
      </p>

      <p>
        Cet outil dédié à l’analyse CSS a amélioré de manière significative la précision de beaucoup d’indicateurs dans le chapitre <a href="/fr/2020/css">CSS</a>. Pour rendre l’analyse possible, toutes les feuilles de style externes et les styles en ligne ont été parcourus et analysés. Voir <a hreflang="en" href="https://discuss.httparchive.org/t/analyzing-stylesheets-with-a-js-based-parser/1683">ce fil de discussion</a> pour plus d’informations sur la façon dont il a été intégré avec l’ensemble de données HTTP Archive sur BigQuery.
      </p>
    </section>

    <section>
      <h4 id="rework-utils"><a href="#rework-utils" class="anchor-link">Rework Utils</a></h4>

      <p>
        Le chapitre <a href="/fr/2020/css">CSS</a>, dirigé cette année par <a href="/fr/2020/contributors#LeaVerou">Lea Verou</a>, a examiné de manière beaucoup plus détaillée l’état du CSS, réparti sur <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2020/css">100+ requêtes</a>. Pour mettre les choses en perspective, cela représente 2,5 fois plus de requêtes qu’en 2019. Pour rendre cette échelle d’analyse réalisable, Lea a ouvert les sources des <a hreflang="en" href="https://github.com/LeaVerou/rework-utils" lang="en">Rework Utils</a>. Ces utilitaires élèvent les données JSON de Rework à un niveau supérieur en fournissant des scripts utiles pour extraire plus facilement des informations CSS. La plupart des statistiques que vous voyez dans le chapitre CSS sont alimentées par ces scripts.
      </p>
    </section>

    <section>
        <h4 id="parsel"><a href="#parsel" lang="en" class="anchor-link">Parsel</a></h4>

        <p>
            <a hreflang="en" href="https://projects.verou.me/parsel/" lang="en">Parsel</a> est un analyseur de sélecteur CSS et un calculateur de spécificité, écrit à l’origine par la responsable du chapitre <a href="/fr/2020/css">CSS</a>, <a href="/fr/2020/contributors#LeaVerou" lang="en">Lea Verou</a>, et dont elle a ouvert le code source dans une bibliothèque distincte. Il est largement utilisé pour tous les indicateurs du CSS qui concernent les sélecteurs et la spécificité.
        </p>
    </section>

    <section>
      <h2 id="process"><a href="#process" class="anchor-link">Processus analytique</a></h2>

      <p>
        La planification et l’exécution du Web Almanac ont pris environ un an, avec la coordination de plus d’une centaine de <a href="/fr/2020/contributors">contributeurs et contributrices</a> de la communauté Web. Cette section décrit pourquoi nous avons choisi les chapitres que vous voyez dans le Web Almanac, comment leurs mesures ont été interrogées et comment elles ont été interprétées.
      </p>
    </section>

    <section>
      <h3 id="planning"><a href="#planning" class="anchor-link">Planification</a></h3>

      <p>
        Le Web Almanach 2020 a été lancé en <a href="https://x.com/rick_viscomi/status/1273135952848977920">juin 2020</a>, un peu plus tard qu’en 2019 en raison des troubles liés au COVID-19 et des manifestations en faveur de la justice sociale. Ces événements et d’autres de 2020 ont été sous-jacents tout au long du processus de production et ont mis beaucoup de pression supplémentaire sur nos contributeurs et contributrices, au-delà du stress d’un projet aussi effréné que celui-ci.
      </p>

      <p>
        Comme nous l’avons <a href="../2019/methodology#brainstorming">déclaré dans la Méthodologie de l’année dernière</a>&nbsp;:
      </p>

      <blockquote>
        L’un des objectifs explicites des prochaines éditions du Web Almanac est d’encourager encore plus l’inclusion de voix sous-représentées et hétérogènes comme auteurs, autrices, relecteurs et relectrices.
      </blockquote>

      <p>
        Dans cette optique, nous avons apporté cette année des changements structurels à la manière dont nous recherchons et sélectionnons les auteurs et autrices&nbsp;:
      </p>

      <ul>
        <li>
          Les auteurs et autrices précédentes ont été spécifiquement dissuadés d’écrire à nouveau afin de faire place à des perspectives différentes.
        </li>
        <li>
          Il a été demandé à tous ceux qui soutiennent les auteurs de 2020 d’être particulièrement attentifs à ne pas nommer des personnes qui se ressemblent toutes ou qui pensent de la même façon.
        </li>
        <li>
          De nombreux auteurs de 2019 étaient des personnes employées de Google et cette année, nous avons essayé d’obtenir un meilleur équilibre des perspectives de la communauté du web au sens large. Nous pensons que les voix dans le Web Almanac doivent être le reflet de la communauté elle-même, et non pas être biaisées vers une entreprise spécifique pour éviter de créer des chambres d’écho.
        </li>
        <li>
          Les responsables du projet ont examiné toutes les nominations d’auteurs et d’autrices et se sont efforcés de sélectionner des personnes qui apportent de nouvelles perspectives et amplifient les voix des groupes sous-représentés dans la communauté.
        </li>
      </ul>

      <p>
        Nous espérons réitérer ce processus à l’avenir afin de garantir que le Web Almanac soit un projet plus diversifié et inclusif avec des contributeurs et contributrices de tous horizons.
      </p>

      <p>
        Enfin, en juillet 2020, après des cycles de brainstorming et de nominations, 22 chapitres ont été consolidés et nous avons formé des équipes chargées de la rédaction, de la révision et de l’analyse du contenu de chaque chapitre.
      </p>
    </section>

    <section>
      <h3 id="analysis"><a href="#analysis" class="anchor-link">Analyse</a></h3>

      <p>
        En juillet et août 2020, ayant une liste bien établie de mesures et de chapitres, les analystes de données ont trié les mesures pour en déterminer la faisabilité. Dans certains cas, nous avons créé des <a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">mesures personnalisées</a> pour combler les lacunes de nos capacités analytiques.
      </p>

      <p>
        Tout au long du mois d’août 2020, le pipeline de données HTTP Archive a parcouru plusieurs millions de sites web, rassemblant les métadonnées à utiliser dans le Web Almanac.
      </p>

      <p>
        Les analystes de données ont commencé à rédiger des requêtes pour extraire les résultats de chaque mesure. Au total, des centaines de requêtes ont été écrites à la main&nbsp;! Vous pouvez parcourir toutes les requêtes par chapitre et année dans le <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2020">dépôt des requêtes</a> sur GitHub.
      </p>
    </section>

    <section>
      <h3 id="interpretation"><a href="#interpretation" class="anchor-link">Interprétation</a></h3>

      <p>
        Les auteurs et autrices ont travaillé avec les analystes pour interpréter correctement les résultats et tirer les conclusions appropriées. Au fur et à mesure que ces personnes ont rédigé leurs chapitres respectifs, elles ont puisé dans ces statistiques pour étayer leur analyse de l’état du Web. Leurs confrères et consœurs chargés de la relecture ont travaillé avec elles pour s’assurer de l’exactitude technique de leur analyse.
      </p>

      <p>
        Pour rendre les résultats plus facilement compréhensibles, l’équipe de développement Web et les analystes ont créé des visualisations de données à intégrer dans chaque chapitre. Certaines visualisations sont simplifiées pour faciliter la compréhension des conclusions. Par exemple, plutôt que de montrer un histogramme complet d’une distribution, seule une poignée de percentiles sont affichés. Sauf indication contraire, toutes les distributions sont résumées à l’aide de percentiles, surtout les médianes (50e percentile), et non les moyennes.
      </p>

      <p>
        Enfin, l’équipe de rédaction a revu les chapitres pour corriger de simples erreurs grammaticales et assurer l’uniformité de l’expérience de lecture.
      </p>
    </section>

    <section>
      <h2 id="looking-ahead"><a href="#looking-ahead" class="anchor-link">Perspectives</a></h2>

      <p>
        L’édition 2020 du Web Almanac est la deuxième de ce que nous espérons poursuivre comme une tradition annuelle dans la communauté du web d’introspection et d’engagement pour un changement positif. Pour en arriver là, un effort monumental a été fourni par de nombreux et dévoués <a href="/fr/2020/contributors">contributeurs et contributrices</a> et nous espérons pouvoir grandement tirer parti de ce travail pour faciliter les éditions futures.
      </p>

      <p>
        Si vous souhaitez contribuer à l’édition 2021 du Web Almanac, n’hésitez pas à nous le dire via <a hreflang="en" href="https://forms.gle/VRBFegGAP7d99Bhp7">ce formulaire</a>. Travaillons ensemble pour observer l’état du web&nbsp;!
      </p>
    </section>
