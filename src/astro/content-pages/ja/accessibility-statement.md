---
lang: ja
title: アクセシビリティに関する声明 | HTTP ArchiveによるWeb Almanac
description: Web Almanacのアクセシビリティの目標について説明します。
twitter_image_alt: Web Almanacのアクセシビリティに関する声明
tocHtml: |-
  <ul>
          <li><a href="#overview">概要</a></li>
          <li><a href="#measures">アクセシビリティへの対応策</a></li>
          <li><a href="#conformance-status">適合状況</a></li>
          <li><a href="#external-content">外部コンテンツ</a></li>
          <li><a href="#compatibility">ブラウザや支援技術との互換性</a></li>
          <li><a href="#technical-specifications">技術仕様</a></li>
          <li><a href="#assessment-approach">評価アプローチ</a></li>
          <li><a href="#feedback">フィードバック</a></li>
        </ul>
---

<h1 class="title title-lg">アクセシビリティに関する声明</h1>
      <section>
        <h2 id="overview"><a href="#overview" class="anchor-link">概要</a></h2>

        <p>
          Web Almanacは、すべての人にデジタル・アクセシビリティを確保することをお約束します。私達は、すべての方のユーザー体験を継続的に改善し、関連するアクセシビリティ基準を適用しています。
        </p>
        <p>
          この声明の最終レビューは、<time datetime="2021-12-01">2021年12月1日</time>に行われました。
        </p>
      </section>

      <section>
        <h2 id="measures"><a href="#measures" class="anchor-link">アクセシビリティへの対応策</a></h2>

        <p>
          Web Almanacでは、当サイトのアクセシビリティを確保するために、以下のような対策を講じています。
        </p>
        <ul>
          <li>このウェブサイトの開発の一環として、アクセシビリティを考慮してください。</li>
          <li>使えるツールがあれば何でもいいので、アクセシビリティの見直しをしましょう。</li>
          <li>アクセシビリティの問題について透明性を保つ<a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues?utf8=%E2%9C%93&q=label%3AAccessibility+">GitHubのページ</a> 。</li>
          <li>提起されたアクセシビリティの問題にタイムリーに対応します。</li>
          <li>このアクセシビリティ・ステートメントを公開し、最新の状態に保つ。</li>
        </ul>
      </section>

      <section>
        <h2 id="conformance-status"><a href="#conformance-status" class="anchor-link">適合状況</a></h2>

        <p>
          <a hreflang="en" href="https://www.w3.org/WAI/standards-guidelines/wcag/">ウェブコンテンツアクセシビリティガイドライン(WCAG)</a>は、障害者のアクセシビリティを向上させるためのデザイナーや開発者の要件を定義しています。これは、3つのレベルの適合性を定義しています。レベルA、レベルAA、およびレベルAAAです。Web Almanacは、<a hreflang="en" href="https://www.w3.org/TR/WCAG21/">WCAG 2.1</a>レベルAAAに部分的に準拠しています。部分的に適合しているとは、コンテンツの一部がアクセシビリティ基準に完全に適合していないことを意味します。
        </p>

        <p>
          私達は、ウェブサイトの完全な外部検証による監査を完了しておらず、また、スクリーンリーダーのユーザーによるレビューも受けていないので現在の状況に自信が持てないため、部分的に適合していると考えています。<a hreflang="en" href="https://wave.webaim.org/">WAVEアクセシビリティツール</a>、<a hreflang="en" href="https://hacks.mozilla.org/2019/10/auditing-for-accessibility-problems-with-firefox-developer-tools/">Firefoxアクセシビリティインスペクター</a>、<a hreflang="en" href="https://chrome.google.com/webstore/detail/axe-web-accessibility-tes/lhdoppojpmngadmnindnejefpokejbdd" rel="nofollow">AXE Chromeプラグイン</a>など、多くのツールを使用してウェブサイトの全ページを監査しています。
        </p>

        <p>
          Web Almanacの目的は、ウェブの状況に関する詳細な情報を提供することです。すべてのコンテンツが専門家でなくても読みやすいものであることを目指していますが、素材の性質上、一部の章や一部の指標を理解するのに必要な専門知識や技術的な理解度が、<a hreflang="en" href="https://www.w3.org/WAI/WCAG21/quickref/#reading-level">WCAG 2.1レベルAAA読解レベルガイドライン</a>を満たしていない可能性があることを意味します。
        </p>

        <p>
          また、一部のインタラクティブな視覚化にはGoogleシートを使用していますが、これもWCAGアクセシビリティ基準に準拠していない可能性があります。これらは<code>iframes</code>を介して読み込まれ、すべての図形に画像を提供していて、クライアントソフトウェアがこれをサポートしている場合のみ、インタラクティブな視覚化を表示します。ブラウザーを使用していて、インタラクティブな視覚化を表示したくない場合、章のいずれかに<code>?print</code>クエリパラメータを追加することで、<a href="./2020/accessibility?print">アクセシビリティの印刷モードで表示</a>できます。必要に応じて、この機能をより簡単に有効化できるようにすることもできますが、すべての視覚化には詳細なテキスト記述があるので、これは必要ないと考えています。<a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues">間違っていたらお知らせください</a>。
        </p>

        <p>
          私たちは、ビジュアライゼーションのための色の選択の中には、WCAGのカラーコントラスト要件を満たしていないものがあることを認識しています。私たちは、この影響を軽減するために、よりコントラストの高い色やラベルを使用するよう意識的に努力しています。また、詳細な説明や、基礎となるデータ自体へのアクセスが、この問題の解決に役立つことを願っています。今後は、可視化されたデータのカラースキームのアクセシビリティを向上させることを目指します。
        </p>

        <p>
          また、一部の章では、YouTubeの動画やPDFリンク、他の記事へのリンクなど、WCAG 2.1レベルAAAで要求される厳しい基準を満たさない、自分たちで作成したもの以外のコンテンツをサイト上に掲載しています。外部コンテンツについては、以下の注意事項を参照してください。
        </p>

        <p>
          <a href="/static/pdfs/web_almanac_2025_ja.pdf">Web AlmanacのPDF版</a>はPDFアクセシビリティのベストプラクティスに準拠し、<a href="https://en.wikipedia.org/wiki/PDF/UA">PDF/UA-1</a>規格に準拠しています。
        </p>

        <h2 id="external-content"><a href="#external-content" class="anchor-link">外部コンテンツ</a></h2>

        <p>
          多くの章では、私たちの管理下になく、私たちが達成した高いレベルの適合性を満たしていない他のコンテンツ（動画、PDF、記事）にリンクしています。可能であれば、閲覧されているページと同じ言語で記事へのリンクを提供しますが、常に可能とは限りません。
        </p>

        <h2 id="compatibility"><a href="#compatibility" class="anchor-link">ブラウザや支援技術との互換性</a></h2>

        <p>
          Web Almanacは、可能な限り多くのブラウザや支援技術と互換性があるように設計されています。このウェブサイトは進歩的な方法で構築されており、私たちが使用しているすべての最新のブラウザ機能をサポートしていなくても十分な機能を備えていますが、Chrome、Safari、Firefox、Edgeなどの最新バージョンのブラウザを使用していない場合、ビジュアルの劣化や一部の機能（インタラクティブなビジュアル、コメント数など）の不足に気づくことがあります。
        </p>

        <p>
          現時点では、支援技術のハードウェアやソフトウェアのテストは完了していませんが、上述のようなツールを使用して、これらのデバイスの問題に対処しようとしています。
        </p>
      </section>

      <section>
        <h2 id="technical-specifications"><a href="#technical-specifications" class="anchor-link">技術仕様</a></h2>

        <p>
          このウェブサイトは、<a hreflang="en" href="https://www.w3.org/WAI/standards-guidelines/aria/">WAI-ARIA</a>を含む、よく構造化されたセマンティックなHTMLに基づいて構築されており、スタイリングにはCSSを使用し、一部のインタラクティブなコンポーネントには限定的なJavaScriptを使用しています。このウェブサイトは、IE 11などの古いブラウザではサポートされていないCSS Grid、Fetch、WOFF2フォントなどの最新の開発手法を利用しています。ウェブサイトはこれらのブラウザではまだ完全に機能していますが、視覚的に魅力的ではないかもしれません。ウェブサイトを表示するために余分なプラグインやライブラリは必要ありません。
        </p>
        <p>
          Web Almanac PDFは、Webサイトと同じアクセシビリティ基準に準拠しており、さらにアクセシビリティを支援するために構造的にタグ付けされています。
        </p>
      </section>

      <section>
        <h2 id="assessment-approach"><a href="#assessment-approach" class="anchor-link">評価アプローチ</a></h2>

        <p>
          自己評価：コンテンツの評価は、Web Almanacチームが独自の専門知識と、<a hreflang="en" href="https://wave.webaim.org/">WAVEアクセシビリティツール</a>、<a hreflang="en" href="https://hacks.mozilla.org/2019/10/auditing-for-accessibility-problems-with-firefox-developer-tools/">Firefoxアクセシビリティインスペクター</a>、<a hreflang="en" href="https://chrome.google.com/webstore/detail/axe-web-accessibility-tes/lhdoppojpmngadmnindnejefpokejbdd" rel="nofollow">AXE Chromeプラグイン</a>などの多くのツールを使用して行いました。Web Almanac PDFは、Acrobat Reader Pro DCのアクセシビリティ・スキャンでテストされました。
        </p>
      </section>

      <section>
        <h2 id="feedback"><a href="#feedback" class="anchor-link">フィードバック</a></h2>

        <p>
          このウェブサイトのアクセシビリティに関するフィードバックを歓迎します。<a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues">GitHub</a>で問題を提起するか、<a href="mailto:team@httparchive.org">team@httparchive.org</a>までメールでお問い合わせください。また、直接貢献したい方のプルリクエストも歓迎します。Web Almanacはボランティアによって運営されているコミュニティベースのプロジェクトであるため、フィードバックへの回答の期限を保証するものではありませんが、可能な限り速やかに対応します。
        </p>
      </section>
