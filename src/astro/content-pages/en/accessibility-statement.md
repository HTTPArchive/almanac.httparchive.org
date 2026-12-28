---
lang: en
title: Accessibility Statement | The Web Almanac by HTTP Archive
description: Describes the accessibility goals of the Web Almanac
twitter_image_alt: Web Almanac Accessibility Statement
tocHtml: |-
  <ul>
          <li><a href="#overview">Overview</a></li>
          <li><a href="#measures">Measures to support accessibility</a></li>
          <li><a href="#conformance-status">Conformance status</a></li>
          <li><a href="#external-content">External content</a></li>
          <li><a href="#compatibility">Compatibility with browsers and assistive technology</a></li>
          <li><a href="#technical-specifications">Technical Specifications</a></li>
          <li><a href="#assessment-approach">Assessment Approach</a></li>
          <li><a href="#feedback">Feedback</a></li>
        </ul>
---

<h1 class="title title-lg">Accessibility Statement</h1>
      <section>
        <h2 id="overview"><a href="#overview" class="anchor-link">Overview</a></h2>

        <p>
          The Web Almanac is committed to ensuring digital accessibility for all people. We are continually improving the user experience for everyone and applying the relevant accessibility standards.
        </p>
        <p>
          This statement was last reviewed on <time datetime="2021-12-01">1st December 2021</time>.
        </p>
      </section>

      <section>
        <h2 id="measures"><a href="#measures" class="anchor-link">Measures to support accessibility</a></h2>

        <p>
          The Web Almanac takes the following measures to ensure accessibility of this website:
        </p>
        <ul>
          <li>Include accessibility as part of the development of this website.</li>
          <li>Review the accessibility using whatever tools are available.</li>
          <li>Be transparent about accessibility issues <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues?utf8=%E2%9C%93&q=label%3AAccessibility+">on our GitHub pages</a>.</li>
          <li>Address accessibility issues raised in a timely manner.</li>
          <li>Publish, and keep up to date, this accessibility statement.</li>
        </ul>
      </section>

      <section>
        <h2 id="conformance-status"><a href="#conformance-status" class="anchor-link">Conformance status</a></h2>

        <p>
          The <a hreflang="en" href="https://www.w3.org/WAI/standards-guidelines/wcag/">Web Content Accessibility Guidelines (WCAG)</a> defines requirements for designers and developers to improve accessibility for people with disabilities. It defines three levels of conformance: Level A, Level AA, and Level AAA. The Web Almanac is partially conformant with <a hreflang="en" href="https://www.w3.org/TR/WCAG21/">WCAG 2.1</a> level AAA. Partially conformant means that some parts of the content do not fully conform to the accessibility standard.
        </p>

        <p>
          We consider ourselves partially conformant because we have not completed a full, externally verified, audit of the website, nor had the website reviewed by screen reader users so cannot be confident of our current status. We have audited all the pages on the website using a number of tools, including the <a hreflang="en" href="https://wave.webaim.org/">WAVE Accessibility Tool</a>, the <a hreflang="en" href="https://hacks.mozilla.org/2019/10/auditing-for-accessibility-problems-with-firefox-developer-tools/">Firefox Accessibility Inspector</a> and the <a hreflang="en" href="https://chrome.google.com/webstore/detail/axe-web-accessibility-tes/lhdoppojpmngadmnindnejefpokejbdd" rel="nofollow">AXE Chrome plugin</a>.
        </p>

        <p>
          The Web Almanac&#8217;s purpose is to provide detailed information about the status of the web. While we aim to ensure all content is easily read even by non-experts, the nature of the material may mean there may be a level of expertise and technology understanding needed to understand some chapters and some metrics, which may not meet the <a hreflang="en" href="https://www.w3.org/WAI/WCAG21/quickref/#reading-level">WCAG 2.1 level AAA reading level guidelines</a>.
        </p>

        <p>
          We also use Google Sheets for some interactive visualizations, which may also not be conformant to WCAG accessibility standards. These are loaded via <code>iframes</code> and we do provide images to for all our figures, and only display interactive visualizations when the client software supports this. If using a web browser and you do not wish to view the interactive visualizations, then the images can be enforce by adding a <code>?print</code> query param to any of the chapters, <a href="./2020/accessibility?print">view the Accessibility chapter in print mode</a> for one such example. We can look to make this functionality easier to activate if necessary, but all visualizations have detailed text descriptions, so we do not believe this is necessary. Please <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues">let us know</a> if we are incorrect about this.
        </p>

        <p>
          We recognize that some of the color choices for our visualizations do not meet WCAG color contrast requirements. We make a conscious effort to use the more contrasting colors and labels to reduce the impact of this. We hope the detailed descriptions, as well as access to the underlying data itself can help with this issue. We aim to improve the accessibility of our visualization color schemes in future years.
        </p>

        <p>
          In some chapters, we also include other content on the site, not created by ourselves, including YouTube videos, PDF links or links to other articles, which do not meet the strict criteria required of WCAG 2.1 level AAA. See note below on external content.
        </p>

        <p>
          The <a href="/static/pdfs/web_almanac_2025_en.pdf">PDF version of the Web Almanac</a> follows PDF accessibility best practices and meets the <a href="https://en.wikipedia.org/wiki/PDF/UA">PDF/UA-1</a> standard.
        </p>

        <h2 id="external-content"><a href="#external-content" class="anchor-link">External content</a></h2>

        <p>
          Many chapters link to other content (videos, PDFs, articles) which are not under our control and which may not meet the high levels of conformance that we have achieved. Where possible, we will provide links to articles in the same language as the page being viewed, but this is not always possible.
        </p>

        <h2 id="compatibility"><a href="#compatibility" class="anchor-link">Compatibility with browsers and assistive technology</a></h2>

        <p>
          The Web Almanac is designed to be compatible with as many browsers and assistive technologies as possible. The website has been built in a progressive manner, and is fully functionality even without supporting all the modern browser features we use, but you may notice a deterioration in visuals, and lack of some functionality (interactive visuals, comment counts etc.) when not using a modern browser such as a recent version of Chrome, Safari, Firefox or Edge.
        </p>

        <p>
          At this time, we have not completed testing in assistive technology hardware or software but have used tools, as mentioned above, to attempt to address any issues in these devices.
        </p>
      </section>

      <section>
        <h2 id="technical-specifications"><a href="#technical-specifications" class="anchor-link">Technical Specifications</a></h2>

        <p>
          The website is built on well structured, semantic HTML (including <a hreflang="en" href="https://www.w3.org/WAI/standards-guidelines/aria/">WAI-ARIA</a> where appropriate), enhanced with CSS for styling and limited JavaScript for some interactive components. The website makes use of modern development practices such as CSS Grid, Fetch, and WOFF2 Fonts, which are not supported in older browsers such as IE 11. The website is still fully functional in those browsers but may not be as visually appealing. No extra plugins or libraries should be required to view the website.
        </p>
        <p>
          The Web Almanac PDF follows the same accessibility standards as the website and additionally, is structurally tagged to aid accessibility.
        </p>
      </section>

      <section>
        <h2 id="assessment-approach"><a href="#assessment-approach" class="anchor-link">Assessment Approach</a></h2>

        <p>
          Self-evaluation: the content was evaluated by the Web Almanac team using their own expertise and a number of tools including the <a hreflang="en" href="https://wave.webaim.org/">WAVE Accessibility Tool</a>, the <a hreflang="en" href="https://hacks.mozilla.org/2019/10/auditing-for-accessibility-problems-with-firefox-developer-tools/">Firefox Accessibility Inspector</a> and the <a hreflang="en" href="https://chrome.google.com/webstore/detail/axe-web-accessibility-tes/lhdoppojpmngadmnindnejefpokejbdd" rel="nofollow">AXE Chrome plugin</a>. The Web Almanac PDF was tested with an Accessibility Scan in Acrobat Reader Pro DC.
        </p>
      </section>

      <section>
        <h2 id="feedback"><a href="#feedback" class="anchor-link">Feedback</a></h2>

        <p>
          We welcome feedback on the accessibility of this website. The best ways to reach us would be to <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues">raise an issue on GitHub</a> or email us at <a href="mailto:team@httparchive.org">team@httparchive.org</a>. We would also welcome pull requests for those that wish to contribute directly. The Web Almanac is a community based project, managed by volunteers, and so we cannot guarantee a time frame for responding to feedback but will respond as soon as possible.
        </p>
      </section>
