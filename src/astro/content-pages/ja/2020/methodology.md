---
lang: ja
year: "2020"
title: 方法論 | HTTP ArchiveによるWeb Almanac
description: 2020年版Web Almanacがどのようにまとめられたかを説明します。使用したデータセットとツール、およびプロジェクトがどのように実行されたかについても説明します。
twitter_image_alt: 2020 Web Almanac方法論
tocHtml: |-
  <ul>
          <li><a href="#overview">概要</a></li>
          <li><a href="#dataset">データセットについて</a>
            <ul>
              <li><a href="#websites">ウェブサイト</a></li>
              <li><a href="#metrics">メトリクス</a></li>
            </ul>
          </li>
          <li><a href="#tools">ツール</a>
            <ul>
              <li><a href="#webpagetest">WebPageTest</a></li>
              <li><a href="#lighthouse">Lighthouse</a></li>
              <li><a href="#wappalyzer">Wappalyzer</a></li>
              <li><a href="#chrome-ux-report">Chrome UXレポート</a></li>
              <li><a href="#third-party-web">サードパーティーウェブ</a></li>
              <li><a href="#rework-css">Rework CSS</a>
                <ul>
                  <li><a href="#rework-utils">Rework Utils</a></li>
                </ul>
              </li>
              <li><a href="#parsel">Parsel</a></li>
            </ul>
          </li>
          <li><a href="#process">分析プロセス</a>
            <ul>
              <li><a href="#planning">計画</a></li>
              <li><a href="#analysis">分析</a></li>
              <li><a href="#interpretation">解釈</a></li>
            </ul>
          </li>
          <li><a href="#looking-ahead">将来を見据えて</a></li>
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
        <h2 id="overview"><a href="#overview" class="anchor-link">概要</a></h2>

        <p>
          Web Almanacは、<a hreflang="en" href="https://httparchive.org">HTTP Archive</a>によって組織されたプロジェクトです。HTTP Archiveは、ウェブがどのように構築されているかを追跡することを使命として、2010年に Steve Souders によって開始されました。何百万ものウェブページの構成を毎月評価し、そのテラバイトのメタデータを<a hreflang="en" href="https://httparchive.org/faq#how-do-i-use-bigquery-to-write-custom-queries-over-the-data">BigQuery</a>で分析できるようにしています。
        </p>

        <p>
          Web Almanacの使命は、ウェブの状態に関する一般的な知識の年次リポジトリになることです。私たちの目標は、主題の専門家が文脈に沿った洞察を提供することで、HTTP Archiveのデータウェアハウスをウェブコミュニティがさらに利用しやすいものにすることです。
        </p>

        <p>
          Web Almanacの2020年版は、ページコンテンツ、体験、公開、配信の4つの部に分かれています。各部の、いくつかの章では、その全体的なテーマをさまざまな角度から探求しています。例えば、部IIではユーザー体験を、パフォーマンスやセキュリティ、アクセシビリティの各章で、さまざまな角度から探求しています。
        </p>
    </section>

    <section>
        <h2 id="dataset"><a href="#dataset" class="anchor-link">データセットについて</a></h2>

        <p>
          HTTP Archiveデータセットは、毎月新しいデータで継続的に更新されています。Web Almanacの2020年版については、この章で特に断りのない限り、すべてのメトリクスは2020年8月のクロールからソースを得ています。これらの結果は、BigQuery上で接頭語のテーブル<code>2020_08_01</code>で<a hreflang="en" href="https://github.com/HTTPArchive/httparchive.org/blob/main/docs/gettingstarted_bigquery.md">公開</a>できます。
        </p>

        <p>
          Web Almanacで紹介されているすべてのメトリクスは、BigQuery上のデータセットを使用して一般に再現可能です。すべての章で使用されているクエリは、<a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2020">GitHubリポジトリ</a>で閲覧できます。
        </p>

        <aside class="note">
          BigQueryはテラバイト単位で課金されるため、これらのクエリの中には非常に大規模なものもあり、自分で実行するには<a hreflang="en" href="https://cloud.google.com/bigquery/pricing">費用がかかる</a>可能性があることに注意してください。支出のコントロールについては、Tim Kadlec氏の投稿<a hreflang="en" href="https://timkadlec.com/remembers/2019-12-10-using-bigquery-without-breaking-the-bank/">Using BigQuery Without Breaking the Bank</a>を参照してください。
        </aside>

        <p>
          例えば、デスクトップページとモバイルページあたりのJavaScriptのバイト数の中央値を把握するには、<a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/blob/main/sql/2019/javascript/01_01b.sql">01_01b.sql</a>を参照してください。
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
          各指標の結果は、<a href="https://docs.google.com/spreadsheets/d/1kBTglETN_V9UjKqK_EFmFjRexJnQOmLLr-I2Tkotvic/edit?usp=sharing">JavaScriptの結果</a>のように、章ごとのスプレッドシートで公開されています。各章の下までスクロールすると、クエリ、結果、読者からのコメントへのリンクが表示されます。
        </p>
    </section>

    <section>
        <h3 id="websites"><a href="#websites" class="anchor-link">ウェブサイト</a></h3>

        <p>
          データセットには7,546,709件のウェブサイトが含まれている。そのうち、6,347,919件がモバイルサイト、5,593,642件がデスクトップサイトである。ほとんどのウェブサイトがモバイルとデスクトップの両方のサブセットに含まれている。
        </p>

        <p>
          HTTP Archiveは、<a href="#chrome-ux-report">Chrome UXレポート</a> からウェブサイトのURLを取得しています。Chrome UXレポートはGoogleが公開しているデータセットで、Chromeユーザーが積極的に訪問している数百万のウェブサイトのユーザー体験を集計しています。これにより、実際のウェブ利用状況を反映した最新のウェブサイトのリストが得られます。Chrome UXレポートデータセットにはフォーム ファクター ディメンションが含まれており、デスクトップ ユーザーやモバイル ユーザーがアクセスしたすべてのWebサイトを取得するために使用します。
        </p>

        <p>
          Web Almanacが使用した2020年8月のHTTPアーカイブのクロールでは、Webサイトのリストに、最新のChrome UXレポートのリリースを使用しました。202006データセットは2020年7月14日にリリースされたもので、6月中にChromeユーザーが訪問したウェブサイトをキャプチャしています。
        </p>

        <p>
          分析したウェブサイトの数は、<a href="../2019/methodology#websites">2019 Web Almanac</a>に掲載されているウェブサイトと比較して、20～30%の増加が見られました。この増加は、<a href="/ja/2020/contributors#paulcalvano">Paul Calvano</a>が、<a hreflang="en" href="https://paulcalvano.com/2020-09-29-growth-of-the-web-in-2020/">Growth of the Web in 2020</a>の投稿で分析しています。
        </p>

        <p>
          リソースの制限のため、HTTP Archiveでは、Chrome UXレポートで各ウェブサイトの1ページしかテストできません。これを調整するために、ホームページのみが含まれています。ホームページは必ずしもウェブサイト全体を代表するものではないため、結果に多少の偏りが生じることに注意してください。
        </p>

        <p>
          HTTP Archiveは、データセンターからウェブサイトをテストし、実際のユーザー体験からデータを収集しないという意味で、ラボテストツールとも考えられています。そのため、すべてのページはログアウト状態で空のキャッシュを使ってテストされており、実際のユーザーがどのようにアクセスするかを反映していない可能性があります。
        </p>
    </section>

    <section>
      <h3 id="metrics"><a href="#metrics" class="anchor-link">メトリクス</a></h3>

      <p>
        HTTP Archiveは、Webがどのように構築されているかについて数千のメトリクスを収集します。これには、ページあたりのバイト数、ページがHTTPSで読み込まれたかどうか、個々のリクエストヘッダーとレスポンスヘッダーなどの基本的なメトリクスが含まれています。これらのメトリクスの大部分は、<a href="#webpagetest">WebPageTest</a> によって提供されており、各ウェブサイトのテストランナーとして機能します。
      </p>

      <p>
        他のテストツールは、ページに関するより高度なメトリクスを提供するために使用されます。例えば、<a href="#lighthouse">Lighthouse</a>は、アクセシビリティやSEOなどの分野でページの品質を分析するため、ページに対する監査を実行するために使用されます。以下の<a href="#tools">ツール</a>のセクションでは、これらのツールについて詳しく説明しています。
      </p>

      <p>
        研究室のデータセットに固有の制限を回避するために、Web Almanacでは、<a href="#chrome-ux-report">Chrome UXレポート</a>を利用して、特にウェブパフォーマンスの分野でのユーザー体験に関するメトリクスを提供しています。
      </p>

      <p>
        メトリクスの中には、完全に手の届かないものもあります。例えば、ウェブサイトの構築に使用されたツールを検出できるとは限りません。ウェブサイトがcreat-react-appを使って構築されている場合、Reactフレームワークを使っていることはわかりますが、特定のビルドツールが使われているとは限りません。これらのツールがウェブサイトのコードに検出可能な指紋を残さない限り、その使用状況を測定することはできません。
      </p>

      <p>
        その他のメトリクスは、必ずしも測定が不可能ではないかもしれませんが、測定が困難であったり、信頼性が低いものもあります。例えば、Webデザインの側面は本質的に視覚的であり、ページに押し付けがましいモーダルダイアログがあるかどうかなど、定量化するのは難しいかもしれません。
      </p>
    </section>

    <section>
      <h2 id="tools"><a href="#tools" class="anchor-link">ツール</a></h2>

      <p>
        Web Almanacは、以下のオープンソース・ツールの助けを借りて実現しています。
      </p>
    </section>

    <section>
      <h3 id="webpagetest"><a href="#webpagetest" class="anchor-link">WebPageTest</a></h3>

      <p>
        <a hreflang="en" href="https://www.webpagetest.org/">WebPageTest</a>は、著名なウェブパフォーマンステストツールであり、HTTP Archiveのバックボーンです。WebPageTestは<a hreflang="en" href="https://docs.webpagetest.org/private-instances/">プライベートインスタンス</a>とプライベートテストエージェントを使用しており、これは各Webページをテストする実際のブラウザです。デスクトップとモバイルのウェブサイトは、異なる構成でテストされます。
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
              <th>設定</th>
              <th>デスクトップ</th>
              <th>モバイル</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>デバイス</td>
            <td>Linux VM</td>
            <td>Emulated Moto G4</td>
          </tr>

          <tr>
            <td>ユーザーエージェント</td>
            <td>
              Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.105 Safari/537.36 PTST/200805.230825
            </td>
            <td>
              Mozilla/5.0 (Linux; Android 6.0.1; Moto G (4) Build/MPJ24.139-64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/65.0.3325.146 Mobile Safari/537.36 PTST/200815.130813
            </td>
          </tr>

          <tr>
            <td>場所</td>
            <td>
              アメリカのカリフォルニア州レッドウッドシティ<br>
              アメリカのオレゴン州ダレス
            </td>
            <td>
              Redwood City, California, USA<br>
              The Dalles, Oregon, USA
            </td>
          </tr>

          <tr>
            <td>接続方法</td>
            <td>ケーブル(5/1 Mbps 28ms RTT)</td>
            <td>3G (1.600/0.768 Mbps 300ms RTT)</td>
          </tr>

          <tr>
            <td>ビューポート</td>
            <td>1024 x 768px</td>
            <td>512 x 360px</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        デスクトップのWebサイトは、Linux VM上のデスクトップChrome環境内から実行されます。ネットワーク速度はケーブル接続と同等です。
      </p>

      <p>
        モバイルWebサイトは、3G接続と同等のネットワーク速度を持つエミュレートされたMoto G4デバイス上のモバイルChrome環境から実行されます。エミュレートされたモバイルユーザーエージェントはChrome65と自称していますが、実際は Chrome84であることに注意してください。
      </p>

      <p>
        テストが実行される場所は2つあります。カリフォルニア州とオレゴン州です。HTTP Archiveは、カリフォルニア州にある<a hreflang="en" href="https://archive.org">Internet Archive</a>のデータセンターにある独自のテストエージェントハードウェアを維持しています。オレゴン州にある<a hreflang="en" href="https://cloud.google.com/compute/docs/regions-zones/#locations">Google Cloud Platform</a> のus-west-1にあるテストエージェントは、必要に応じて追加されています。
      </p>

      <p>
        HTTP ArchiveのWebPageTestのプライベートインスタンスは、最新のパブリックバージョンと同期して維持され、<a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">カスタムメトリクス</a>で強化されています。これらは、テストの最後に各ウェブサイトで評価されるJavaScriptのスニペットです。多くのデータアナリストの<a hreflang="en" href="https://github.com/HTTPArchive/legacy.httparchive.org/commits/master/custom_metrics">貢献</a>に感謝します、特に<a hreflang="en" href="https://github.com/HTTPArchive/legacy.httparchive.org/pulls?q=is%3Apr+author%3ATiggerito+sort%3Acreated-asc">献身的な努力</a>をした<a href="/ja/2020/contributors#Tiggerito">Tony McCreathのおかげで</a>、Web Almanacの2020年版では、HTTPアーカイブのテストインフラストラクチャの機能が3,000行以上の新しいコードで大幅に拡張されました。
      </p>

      <p>
        各テストの結果は、<a href="https://en.wikipedia.org/wiki/HAR_(file_format)">HARファイル</a>として公開され、ウェブページに関するメタデータを含むJSON形式のアーカイブファイルです。
      </p>
    </section>

    <section>
      <h3 id="lighthouse"><a href="#lighthouse" class="anchor-link">Lighthouse</a></h3>

      <p>
        <a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/">Lighthouse</a>は、Googleが構築した自動化されたウェブサイト品質保証ツールです。最適化されていない画像やアクセスできないコンテンツなどのユーザー体験のアンチパターンが含まれていないことを確認するためにウェブページを監査します。
      </p>

      <p>
        HTTP Archiveは、すべてのモバイルWebページでLighthouseの最新バージョンを実行しています - リソースが限られているため、デスクトップページは含まれていません。2020年8月のクロール時点で、HTTP Archiveは<a hreflang="en" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v6.2.0">6.2.0</a>バージョンのLighthouseを使用していました。
      </p>

      <p>
        Lighthouseは<a href="#webpagetest">WebPageTest</a>の中から独自のテストとして実行されますが、独自の設定プロファイルを持っています。
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
            <th>設定</th>
            <th>値</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>CPUスローダウン</td>
            <td>1x</td>
          </tr>
          <tr>
            <td>Downloadスループット</td>
            <td>1.6 Mbps</td>
          </tr>
          <tr>
            <td>Uploadスループット</td>
            <td>0.768 Mbps</td>
          </tr>
          <tr>
            <td>RTT</td>
            <td>150 ms</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        LighthouseとHTTP Archiveで利用可能な監査の詳細については、<a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/">Lighthouse開発者向けドキュメント</a>を参照してください。
      </p>
    </section>

    <section>
      <h3 id="wappalyzer"><a href="#wappalyzer" class="anchor-link">Wappalyzer</a></h3>

      <p>
        <a hreflang="en" href="https://www.wappalyzer.com/">Wappalyzer</a>は、ウェブページで使用されている技術を検出するためのツールです。<a hreflang="en" href="https://www.wappalyzer.com/technologies">64のカテゴリ</a>があり、JavaScriptフレームワークからCMSプラットフォーム、さらには暗号通貨の採掘者に至るまで、テストされた技術の範囲があります。1,400以上の技術がサポートされています。
      </p>

      <p>
        HTTP Archiveは、すべてのウェブページに対して最新バージョンのWappalyzerを実行します。2020年8月現在、Web AlmanacはWappalyzerの<a hreflang="en" href="https://github.com/AliasIO/Wappalyzer/releases/tag/v6.2.0">6.2.0バージョン</a>を使用しています。
      </p>

      <p>
        Wappalyzerは、WordPress、Bootstrap、jQueryのような開発者ツールの人気を分析する多くの章を強力にしています。例えば、<a href="/ja/2020/ecommerce">Eコマース</a> と <a href="/ja/2020/cms">CMS</a> の各章は、それぞれの <a hreflang="en" href="https://www.wappalyzer.com/categories/ecommerce">Eコマース</a> と <a hreflang="en" href="https://www.wappalyzer.com/categories/cms">CMS</a> の各チャプターは、Wappalyzer が検出した技術のカテゴリに大きく依存しています。
      </p>

      <p>
        Wappalyzerを含むすべての検出ツールには限界があります。その結果の妥当性は、その検出メカニズムがどれだけ正確であるかに常に依存します。Web Almanacでは、Wappalyzerが使用されているすべての章に注意書きが追加されますが、特定の理由により、その分析が正確でない場合があります。
      </p>
    </section>

    <section>
      <h3 id="chrome-ux-report"><a href="#chrome-ux-report" class="anchor-link">Chrome UXレポート</a></h3>

      <p>
        <a hreflang="en" href="https://developers.google.com/web/tools/chrome-user-experience-report">Chrome UXレポート</a> は、実際のChromeユーザーの体験をまとめた公開データセットです。エクスペリエンスは、<code>https://www.example.com</code> などのように、ウェブサイトの起源によってグループ化されています。このデータセットには、ペイント、ロード、インタラクション、レイアウトの安定性などのUXメトリクスの分布が含まれています。月ごとのグループ化に加えて、国レベルの地理、フォームファクター（デスクトップ、モバイル、タブレット）、有効な接続タイプ（4G、3Gなど）などの大きさ、速度によっても経験をスライスすることができます。
      </p>

      <p>
        Chrome UXレポートの実世界のユーザー体験データを参照するWeb Almanacメトリクスについては、2020年8月のデータセット（202008）を使用しています。
      </p>

      <p>
        データセットの詳細については、<a hreflang="en" href="https://web.dev/chrome-ux-report-bigquery">BigQueryでChrome UXレポートを使用する</a>のガイド<a hreflang="en" href="https://web.dev/">web.dev</a>を参照してください。
      </p>
    </section>

    <section>
      <h3 id="third-party-web" class="anchor-link"><a href="#third-party-web">サードパーティウェブ</a></h3>

      <p>
        <a hreflang="en" href="https://www.thirdpartyweb.today/">サードパーティウェブ</a>は、<a href="/ja/2020/contributors#patrickhulce">Patrick Hulce</a>の研究プロジェクトで、<a href="/ja/2020/third-parties">2019サードパーティ</a>の章では、HTTP ArchiveとLighthouseのデータを使用して、サードパーティのリソースがウェブに与える影響を特定して分析しています。
      </p>

      <p>
        ドメインは、少なくとも50のユニークなページに表示されている場合、サードパーティのプロバイダであるとみなされます。また、このプロジェクトでは、広告、分析、ソーシャルなどのカテゴリで、それぞれのサービスごとにプロバイダーをグループ化しています。
      </p>

      <p>
        Web Almanacのいくつかの章では、サードパーティの影響を理解するために、このデータセットのドメインとカテゴリを使用しています。
      </p>
    </section>

    <section>
      <h3 id="rework-css"><a href="#rework-css" class="anchor-link">Rework CSS</a></h3>

      <p>
        <a hreflang="en" href="https://github.com/reworkcss/css">Rework CSS</a>はJavaScriptベースのCSSパーサーです。スタイルシート全体を受け取り、個々のスタイルルール、セレクタ、ディレクティブ、値を区別するJSONエンコードされたオブジェクトを生成します。
      </p>

      <p>
        この特別な目的のツールは、<a href="/ja/2020/css">CSS</a>章の多くのメトリクスの精度を大幅に向上させました。各ページのすべての外部スタイルシートとインラインスタイルブロックのCSSを解析し、解析可能な状態にするために問い合わせを行いました。BigQueryのHTTP Archiveデータセットとの統合方法については、<a hreflang="en" href="https://discuss.httparchive.org/t/analyzing-stylesheets-with-a-js-based-parser/1683">このスレッド</a>を参照してください。
      </p>
    </section>

    <section>
      <h4 id="rework-utils"><a href="#rework-utils" class="anchor-link">Rework Utils</a></h4>

      <p>
        今年の<a href="/ja/2020/css">CSS</a>の章では、<a href="/ja/2020/contributors#LeaVerou">Lea Verou</a>がCSSの状態をかなり詳細に見ており、<a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2020/css">100以上のクエリ</a>にわたっています。視点を変えれば、2019年の2.5倍のクエリ数になります。この規模の分析を実現可能にするために、Leaは<a hreflang="en" href="https://github.com/LeaVerou/rework-utils">Rework Utils</a>をオープンソース化しました。これらのユーティリティは、CSSの洞察をより簡単に抽出するための有用なスクリプトを提供することで、ReworkからJSONデータを次のレベルに引き上げます。CSSの章で見る統計情報のほとんどは、これらのスクリプトによって提供されています。
      </p>
    </section>

    <section>
        <h4 id="parsel"><a href="#parsel" class="anchor-link">Parsel</a></h4>

        <p>
            <a hreflang="en" href="https://projects.verou.me/parsel/">Parsel</a>はCSSセレクターの構文解析と詳細度の計算ツールで、元々は<a href="/ja/2020/css">CSS</a>の章をリードする<a href="/ja/2020/contributors#LeaVerou">Lea Verou</a>によって書かれたものであり、個別のライブラリとしてオープンソース化されています。これは、セレクターと詳細度に関連するすべてのCSSの分析で広く使われています。
        </p>
    </section>

    <section>
      <h2 id="process"><a href="#process" class="anchor-link">分析プロセス</a></h2>

      <p>
        Web Almanacの計画と実行には、100人以上のWebコミュニティの<a href="/ja/2020/contributors">貢献者</a>の協力を得て、約1年を要しました。このセクションでは、Web Almanacに掲載されている章を選んだ理由、それらのメトリクスがどのようにして分析されたか、そしてどのように解釈されたかを説明します。
      </p>
    </section>

    <section>
      <h3 id="planning"><a href="#planning" class="anchor-link">プランニング</a></h3>

      <p>
        2020年のWeb Almanacは、<a href="https://x.com/rick_viscomi/status/1273135952848977920">2020年6月</a>に開始されましたが、COVID-19に関連した不安や社会正義の抗議活動のため、2019年のタイムラインよりも遅くなりました。2020年のこれらの出来事やその他の出来事は、制作プロセス全体の下火となり、このようなテンポの速いプロジェクトのストレスを超えて、私たちの貢献者に多くの追加的な負担をかけました。
      </p>

      <p>
        昨年の方法論で<a href="../2019/methodology#brainstorming">述べたように、</a>。
      </p>

      <blockquote>
        Web Almanacの今後のエディションの明確な目標の1つは、著者やレビュワーとして、代表性の低い声や異質な声をより多く取り入れることを奨励することです。
      </blockquote>

      <p>
        そのために、今年は著者の探し方、選び方を体系的に変えてみました。
      </p>

      <ul>
        <li>
          これまでの著者は、異なる視点のためのスペースを確保するために、再び書くことを特別に望まれていませんでした。
        </li>
        <li>
          2020年の著者を支持する人たちは皆、見た目や考え方が似ている人を指名しないように特に意識するように求められました。
        </li>
        <li>
          2019年の執筆者の多くはGoogleの社員であり、今年はより広いウェブコミュニティからの視点をよりバランスよく得ることを試みました。Web Alamanacの声はコミュニティそのものを反映したものであるべきであり、反響室を作らないように特定の企業に偏ったものではないと考えています。
        </li>
        <li>
          プロジェクトのリーダーは、すべての著者の推薦を検討し、新しい視点をもたらし、地域社会の中での未発表グループの声を増幅させる著者の選定に尽力しました。
        </li>
      </ul>

      <p>
        将来的には、このプロセスを繰り返していくことで、Web Almanacがより多様で包括的なプロジェクトとなり、さまざまなバックグラウンドを持つ投稿者が参加できるようにしたいと考えています。
      </p>

      <p>
        最終的には、2020年7月にブレインストーミングとノミネートを経て、22のチャプターが固まり、各チャプターごとにコンテンツチームを編成して、執筆、レビュー、分析を行いました。
      </p>
    </section>

    <section>
      <h3 id="analysis"><a href="#analysis" class="anchor-link">分析</a></h3>

      <p>
        2020年7月と8月に、メトリクスとチャプターの安定したリストを持って、データアナリストは、実現可能性のためにメトリクスをトリアージしました。場合によっては、分析能力のギャップを埋めるために、<a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">カスタムメトリクス</a>を作成されました。
      </p>

      <p>
        2020年8月を通して、HTTPアーカイブデータパイプラインは数百万のウェブサイトをクロールし、Web Almanacで使用するためのメタデータを収集しました。
      </p>

      <p>
        データアナリストは、各メトリクスの結果を抽出するためのクエリを書き始めました。合計すると、何百ものクエリが手書きで書かれていました。GitHubのオープンソース<a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2020">クエリのリポジトリ</a> で、年別、章別にすべてのクエリを閲覧することができます。
      </p>
    </section>

    <section>
      <h3 id="interpretation"><a href="#interpretation" class="anchor-link">解釈</a></h3>

      <p>
        著者はアナリストと協力して、結果を正しく解釈し、適切な結論を導き出しました。著者はそれぞれの章を執筆する際には、これらの統計からウェブの状態についての枠組みを支持しました。レビュワーは著者と協力して、分析の技術的な正確さを確認しました。
      </p>

      <p>
        読者に結果をよりわかりやすく伝えるために、ウェブ開発者やアナリストは、この章に埋め込むデータの可視化を作成しました。いくつかの可視化は、ポイントをより明確にするために簡略化されています。たとえば、完全な分布を表示するのではなく、ほんの一握りのパーセンタイルのみを表示しています。特に断りのない限り、すべての分布は、平均値ではなくパーセンタイル、特に中央値（50 パーセンタイル）を使用して要約されています。
      </p>

      <p>
        最後に、編集者は各章を修正し、簡単な文法的な誤りを修正し、読書体験全体に一貫性を持たせるようにしました。
      </p>
    </section>

    <section>
      <h2 id="looking-ahead"><a href="#looking-ahead" class="anchor-link">将来を見据えて</a></h2>

      <p>
        Web Almanacの2020年版は毎年恒例、Webコミュニティ伝統の2回目で、内省と前向きな変化への取り組みを続けていきたいです。ここまで来れたのは、多くの献身的な<a href="/ja/2020/contributors">コントリビューター</a>のおかげで、記念碑的な努力をしてきました。
      </p>

      <p>
        Web Almanacの2021年版への貢献にご興味のある方は、<a hreflang="en" href="https://forms.gle/VRBFegGAP7d99Bhp7">関心フォーム</a>にご記入ください。みんなで協力してウェブの状態を追いかけていきましょう！
      </p>
    </section>
