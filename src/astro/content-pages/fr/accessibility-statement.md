---
lang: fr
title: Déclaration d’accessibilité | Web Almanac par HTTP Archive
description: Décrit les objectifs d’accessibilité du Web Almanac
twitter_image_alt: Déclaration d’accessibilité du Web Almanac
tocHtml: |-
  <ul>
          <li><a href="#apercu">Aperçu</a></li>
          <li><a href="#mesures">Mesures pour assurer l’accessibilité de ce site</a></li>
          <li><a href="#statut-conformite">Statut de conformité</a></li>
          <li><a href="#contenu-externe">Contenu externe</a></li>
          <li><a href="#compatibilite">Compatibilité avec les navigateurs et les technologies d’assistance</a></li>
          <li><a href="#specifications-techniques">Spécifications techniques</a></li>
          <li><a href="#approche-evaluation">Approche d’évaluation</a></li>
          <li><a href="#retour-information">Retour d’information</a></li>
        </ul>
---

<h1 class="title title-lg">Déclaration d’accessibilité</h1>
      <section>
        <h2 id="apercu"><a href="#apercu" class="anchor-link">Aperçu</a></h2>

        <p>
          Le Web Almanac s’engage à assurer l’accessibilité numérique pour tous et toutes. Nous améliorons continuellement l’expérience des personnes et appliquons les normes d’accessibilité pertinentes.
        </p>
        <p>
          Cette déclaration a été révisée pour la dernière fois le <time datetime="2020-06-02">2 Juin 2020</time>.
        </p>
      </section>

      <section>
        <h2 id="mesures"><a href="#mesures" class="anchor-link">Mesures pour assurer l’accessibilité de ce site</a></h2>

        <p>
          Le Web Almanac prend les mesures suivantes pour assurer l’accessibilité de ce site Web&nbsp;:
        </p>
        <ul>
          <li>Inclure l’accessibilité dans le cadre du développement de ce site Web.</li>
          <li>Vérifier l’accessibilité à l’aide des outils disponibles.</li>
          <li>Être transparent sur les problèmes d’accessibilité <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues?utf8=%E2%9C%93&q=label%3AAccessibility+">sur notre dépôt Github</a>.</li>
          <li>Résoudre les problèmes d’accessibilité soulevés en temps opportun.</li>
          <li>Publier et tenir à jour cette déclaration d’accessibilité.</li>
        </ul>
      </section>

      <section>
        <h2 id="statut-conformite"><a href="#statut-conformite" class="anchor-link">Statut de conformité</a></h2>

        <p>
          Les <a hreflang="en" href="https://www.w3.org/WAI/standards-guidelines/wcag/">directives pour l’accessibilité du contenu Web (WCAG)</a> définissent les exigences pour les concepteurs et les développeurs afin d’améliorer l’accessibilité pour les personnes handicapées. Il définit trois niveaux de conformité&nbsp;: niveau A, niveau AA et niveau AAA. Le Web Almanac est partiellement conforme au niveau AAA des <a hreflang="en" href="https://www.w3.org/TR/WCAG21/">WCAG 2.1</a>. Partiellement conforme signifie que certaines parties du contenu ne sont pas entièrement conformes à la norme d’accessibilité.
        </p>

        <p>
          Nous nous considérons partiellement conformes parce que nous n’avons pas effectué un audit complet et vérifié de l’extérieur du site Web. Le site Web n’a pas non plus été examiné par des personnes utilisatrices de lecteurs d’écran, nous ne pouvons donc pas être sûrs de notre état actuel. Nous avons audité toutes les pages du site Web à l’aide d’un certain nombre d’outils, notamment <a hreflang="en" href="https://wave.webaim.org/">l’outil d’accessibilité WAVE</a>, <a hreflang="en" href="https://hacks.mozilla.org/2019/10/auditing-for-accessibility-problems-with-firefox-developer-tools/">l’inspecteur d’accessibilité Firefox</a> et le <a hreflang="en" href="https://chrome.google.com/webstore/detail/axe-web-accessibility-tes/lhdoppojpmngadmnindnejefpokejbdd" rel="nofollow">plugin AX Chrome</a>.
        </p>

        <p>
          Le but de l’Almanac Web est de fournir des informations détaillées sur l’état du Web. Bien que nous cherchions à nous assurer que tout le contenu est facilement lisible, même par des personnes non-expertes, la nature du matériel peut signifier qu’il peut y avoir un niveau d’expertise et de compréhension technologique nécessaire pour comprendre certains chapitres et certaines mesures, qui peuvent ne pas répondre au <a hreflang="en" href="https://www.w3.org/WAI/WCAG21/quickref/#reading-level">niveau WCAG 2.1. des directives de niveau de lecture AAA</a>.
        </p>

        <p>
          Nous utilisons également Google Sheets pour certaines visualisations interactives, qui peuvent également ne pas être conformes aux normes d’accessibilité WCAG. Celles-ci sont chargées via des <code>iframes</code>, nous fournissons des images pour toutes nos illustrations et affichons uniquement des visualisations interactives lorsque le logiciel client le prend en charge. Si vous utilisez un navigateur Web et que vous ne souhaitez pas afficher les visualisations interactives, les images peuvent être appliquées en ajoutant un paramètre <code>?print</code> pour tous les chapitres, <a href="./2020/accessibility?print">consultez le chapitre Accessibilité en version imprimable</a> pour un exemple de ce type. Nous pouvons chercher à rendre cette fonctionnalité plus facile à activer si nécessaire, mais toutes les visualisations ont des descriptions textuelles détaillées, nous ne pensons donc pas que cela soit nécessaire. Si vous pensez que c’est une erreur, <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues">n'hésitez pas à nous le dire</a>.
        </p>

        

        <p>
          Dans certains chapitres, nous incluons également d’autres contenus sur le site, non créés par nous-mêmes, y compris des vidéos YouTube, des liens PDF ou des liens vers d’autres articles, qui ne répondent pas aux critères stricts exigés par les WCAG 2.1 niveau AAA. Voir la note ci-dessous sur le contenu externe.
        </p>

        <p>
          La <a href="/static/pdfs/web_almanac_2025_fr.pdf">version PDF du Web Almanac</a> suit les meilleures pratiques d’accessibilité PDF et répond au standard <a href="https://en.wikipedia.org/wiki/PDF/UA">PDF/UA-1</a>.
        </p>

        <h2 id="contenu-externe"><a href="#contenu-externe" class="anchor-link">Contenu externe</a></h2>

        <p>
          De nombreux chapitres renvoient à d’autres contenus (vidéos, PDF, articles) qui ne sont pas sous notre contrôle, et qui peuvent ne pas répondre aux niveaux élevés de conformité que nous avons atteints. Dans la mesure du possible, nous fournirons des liens vers des articles dans la même langue que la page consultée, mais ce n’est pas toujours possible.
        </p>

        <h2 id="compatibilite"><a href="#compatibilite" class="anchor-link">Compatibilité avec les navigateurs et les technologies d’assistance</a></h2>

        <p>
          Le Web Almanac est conçu pour être compatible avec autant de navigateurs et de technologies d’assistance que possible. Le site Web a été construit de manière progressive et est pleinement fonctionnel même sans prendre en charge toutes les fonctionnalités de navigateur modernes que nous utilisons, mais vous pouvez remarquer une détérioration des visuels et un manque de fonctionnalités (visuels interactifs, nombre de commentaires, etc.) lorsque vous n’utilisez un navigateur moderne tel qu’une version récente de Chrome, Safari, Firefox ou Edge.
        </p>

        <p>
          Pour le moment, nous n’avons pas terminé les tests du matériel ou des logiciels de technologie d’assistance, mais nous avons utilisé des outils, comme mentionné ci-dessus, pour tenter de résoudre les problèmes de ces appareils.
        </p>
      </section>

      <section>
        <h2 id="specifications-techniques"><a href="#specifications-techniques" class="anchor-link">Spécifications techniques</a></h2>

        <p>
          Le site Web est construit sur du HTML sémantique bien structuré (y compris <a hreflang="en" href="https://www.w3.org/WAI/standards-guidelines/aria/">WAI-ARIA</a> le cas échéant), amélioré avec CSS pour le style et JavaScript limité pour certains composants interactifs. Le site Web utilise des pratiques de développement modernes telles que les polices CSS Grid, Fetch et WOFF2, qui ne sont pas prises en charge dans les navigateurs plus anciens tels que IE 11. Le site Web est toujours entièrement fonctionnel dans ces navigateurs mais peut ne pas être aussi attrayant visuellement. Aucun plug-in ou bibliothèque supplémentaire ne devrait être nécessaire pour afficher le site Web.
        </p>
        <p>
          Le Web Almanac PDF suit les mêmes normes d’accessibilité que le site Web et, en outre, est structurellement étiqueté pour faciliter l’accessibilité.
        </p>
      </section>

      <section>
        <h2 id="approche-evaluation"><a href="#approche-evaluation" class="anchor-link">Approche d’évaluation</a></h2>

        <p>
          Auto-évaluation&nbsp;: le contenu a été évalué par l’équipe Web Almanac en utilisant sa propre expertise et un certain nombre d’outils dont <a hreflang="en" href="https://wave.webaim.org/">l’outil d’accessibilité WAVE</a>, le <a hreflang="en" href="https://hacks.mozilla.org/2019/10/auditing-for-accessibility-problems-with-firefox-developer-tools/">l’inspecteur d’accessibilité Firefox</a> et le <a hreflang="en" href="https://chrome.google.com/webstore/detail/axe-web-accessibility-tes/lhdoppojpmngadmnindnejefpokejbdd" rel="nofollow">plugin AX Chrome</a>. Le Web Almanac PDF a été testé avec une analyse d’accessibilité dans Acrobat Reader Pro DC.
        </p>
      </section>

      <section>
        <h2 id="retour-information"><a href="#retour-information" class="anchor-link">Retour d’information</a></h2>

        <p>
          Vos commentaires sur l’accessibilité de ce site Web nous intéressent. La meilleure façon de nous joindre serait <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues">d’ouvrir un ticket sur Github</a> ou de nous envoyer un courriel à <a href="mailto:team@httparchive.org">team@httparchive.org</a>. Vous souhaitez contribuer directement&nbsp;? N’hésitez pas à proposer vos <span lang="en">Pull Requests</span>, elles seront les bienvenues. Le Web Almanac est un projet communautaire, géré par des bénévoles, et nous ne pouvons donc pas garantir un délai pour répondre aux commentaires, mais nous y répondrons dès que possible.
        </p>
      </section>
