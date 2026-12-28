---
lang: ja
year: "2021"
title: 方法論 | HTTP ArchiveによるWeb Almanac
description: 2021年版Web Almanacがどのように作成されたかを説明します。使用されたデータセットとツール、そしてプロジェクトの運営方法。
twitter_image_alt: 2021年版Web Almanacの方法論
tocHtml: |-
  <ul>
          <li><a href="#overview">概要</a></li>
          <li><a href="#dataset">データセットについて</a>
            <ul>
              <li><a href="#websites">ウェブサイト</a></li>
              <li><a href="#metrics">測定値</a></li>
            </ul>
          </li>
          <li><a href="#tools">ツール</a>
            <ul>
              <li><a href="#webpagetest">ウェブページテスト</a></li>
              <li><a href="#lighthouse">Lighthouse</a></li>
              <li><a href="#wappalyzer">Wappalyzer</a></li>
              <li><a href="#chrome-ux-report">Chrome UXレポート</a></li>
              <li><a href="#blink-features">Blink機能</a></li>
              <li><a href="#third-party-web">サードパーティWeb</a></li>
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
          Web Almanacは、<a hreflang="en" href="https://httparchive.org">HTTP Archive</a>が主催するプロジェクトです。HTTP Archiveは、ウェブがどのように構築されているかを追跡することを使命として、2010年にSteve Soudersによって開始されました。何百万ものウェブページの構成を毎月評価し、その何テラバイトものメタデータを<a hreflang="en" href="https://httparchive.org/faq#how-do-i-use-bigquery-to-write-custom-queries-over-the-data">BigQuery</a> で分析できるようにしています。
        </p>

        <p>
          Web Almanacの使命は、ウェブの状態に関する一般的な知識の年次リポジトリとなることです。私たちの目標は、専門家が文脈に応じた洞察を提供することで、HTTP Archiveのデータウェアハウスをウェブコミュニティにとってさらに利用しやすいものにすることです。
        </p>

        <p>
          Web Almanacの2021年版は、コンテンツ、体験、出版、流通の4つのパートに分かれています。各パートでは、いくつかの章がその包括的なテーマをさまざまな角度から探求しています。たとえば、パートIIでは、パフォーマンス、セキュリティ、アクセシビリティなどの各章で、ユーザー体験をさまざまな角度から探求しています。
        </p>
    </section>

    <section>
        <h2 id="dataset"><a href="#dataset" class="anchor-link">データセットについて</a></h2>

        <p>
          HTTP Archiveのデータセットは、毎月新しいデータが追加され、継続的に更新されています。Web Almanacの2021年版では、その章でとくに断りがない限り、すべてのメトリクスは2021年7月のクロールから取得されました。これらの結果は、BigQuery上で<a hreflang="en" href="https://github.com/HTTPArchive/httparchive.org/blob/main/docs/gettingstarted_bigquery.md">公に照会可能</a>で<code>2021_07_01</code>というプレフィックスが付いたテーブルで提供されています。
        </p>

        <p>
          Web Almanacに掲載されているすべてのメトリクスは、BigQuery上のデータセットを使用して一般に再現可能です。<a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2021">GitHub リポジトリ</a>で、すべての章で使われているクエリを閲覧できます。
        </p>

        <aside class="note">
          これらのクエリの中には非常に大きなものがあり、自分で実行すると<a hreflang="en" href="https://cloud.google.com/bigquery/pricing">高くつく</a>可能性があることに注意してください。出費を抑えるには、Tim Kadlecのポスト <a hreflang="en" href="https://timkadlec.com/remembers/2019-12-10-using-bigquery-without-breaking-the-bank/">BigQueryを低コストで利用する</a> を参照してください。
        </aside>

        <p>
          たとえば、デスクトップとモバイルのページあたりのJavaScriptのバイト数の中央値を理解するには、<a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/blob/main/sql/2021/javascript/bytes_2021.sql">bytes_2021.sql</a> をご覧ください。
        </p>

        <div class="code-block floating-card">


          <pre role="region" aria-label="bytes_2021.sql" tabindex="0"><code class="sql language-sql"><span class="comment">#standardSQL</span>
<span class="comment"># 1ページあたりのJSリクエストバイトの合計(2021)</span>
<span class="keyword">SELECT</span>
  percentile,
  _TABLE_SUFFIX <span class="keyword">AS</span> client,
<!-- markdownlint-disable MD011 -->
  <span class="function call">APPROX_QUANTILES</span>(bytesJs / <span class="constant numeric">1024</span>, <span class="constant numeric">1000</span>)[<span class="function call">OFFSET</span>(percentile <span class="keyword operator">*</span> <span class="constant numeric">10</span>)] <span class="keyword">AS</span> js_kilobytes
<!-- markdownlint-enable MD011 -->
<span class="keyword">FROM</span>
  <span class="string">`httparchive.summary_pages.2021_07_01_*`</span>,
  <span class="function call">UNNEST</span>([<span class="constant numeric">10</span>, <span class="constant numeric">25</span>, <span class="constant numeric">50</span>, <span class="constant numeric">75</span>, <span class="constant numeric">90</span>, <span class="constant numeric">100</span>]) <span class="keyword">AS</span> percentile
<span class="keyword">GROUP</span> <span class="keyword">BY</span>
  percentile,
  client
<span class="keyword">ORDER</span> <span class="keyword">BY</span>
  percentile,
  client</code></pre>
        </div>

        <p>
          各指標の結果は、たとえば<a href="https://docs.google.com/spreadsheets/d/1zU9rHpI3nC6jTz3xgN6w13afW7x34xAKBh2IPH-lVxk/edit#gid=18398250">JavaScript results</a>のように、章ごとのスプレッドシートで一般に閲覧できます。生の結果やクエリへのリンクは各章の最下部にあります。また、指標別の結果とクエリも各図から直接リンクされています。
        </p>
    </section>

    <section>
        <h3 id="websites"><a href="#websites" class="anchor-link">ウェブサイト</a></h3>

        <p>
          データセットには8,198,531のWebサイトが含まれています。これは、Web Almanacの<a href="../2020/methodology#websites">2020年版</a>と比較して9%の増加です。そのうち7,499,763件がモバイルサイト、6,294,605件がデスクトップサイトです。ほとんどのウェブサイトは、モバイルとデスクトップの両方のサブセットに含まれています。
        </p>

        <p>
          HTTP Archiveは、<a href="#chrome-ux-report">Chrome UX Report</a> からウェブサイトのURLを取得しています。Chrome UXレポートは、Googleが公開しているデータセットで、Chromeユーザーが積極的に訪問した数百万のウェブサイトのユーザー体験を集約しています。これにより、最新のWebサイトのリストが得られ、実際のWebの使用状況を反映できます。Chrome UXレポートのデータセットには、フォームファクターのディメンションが含まれており、これを使用して、デスクトップまたはモバイルユーザーがアクセスしたすべてのWebサイトを取得します。
        </p>

        <p>
          7月の2021はWeb Almanacが使用したHTTP Archiveのクロールでは、ウェブサイトのリストとして、最新のChrome UXレポートのリリースが使用されました。202105データセットは、2021年6月8日に公開され、5月の間にChromeユーザーが訪問したウェブサイトをキャプチャしています。
        </p>

        <p>
          リソースの制限により、HTTP Archiveでは、Chrome UXレポートの各ウェブサイトから1ページのみテストできます。このため、ホームページのみを対象としています。ホームページは必ずしもWebサイト全体を代表するものではないため、結果に偏りが生じることをご了承ください。
        </p>

        <p>
          HTTP Archiveはラボテスト用のツールであり、データセンターからWebサイトをテストし、実際のユーザー体験からデータを収集するものではありません。すべてのページは、ログアウトした状態で空のキャッシュを使用してテストされており、実際のユーザーがどのようにアクセスするかを反映していない可能性があります。
        </p>
    </section>

    <section>
      <h3 id="metrics"><a href="#metrics" class="anchor-link">Metrics</a></h3>

      <p>
        HTTP Archiveは、ウェブがどのように構築されているかについての数千もの指標を収集しています。ページあたりのバイト数、ページがHTTPSで読み込まれたかどうか、個々のリクエストおよびレスポンスヘッダーなどの基本的な測定基準が含まれています。これらのメトリクスの大部分は、各ウェブサイトのテスト ランナーとして機能する <a href="#webpagetest">WebPageTest</a> によって提供されます。
      </p>

      <p>
        他のテストツールは、ページに関するより高度な指標を提供するために使用されます。たとえば、<a href="#lighthouse">Lighthouse</a>は、ページに対して監査を実行し、アクセシビリティやSEOなどの分野でその品質を分析するために使用されます。以下の<a href="#tools">ツール</a>の項では、それぞれのツールについて詳しく説明しています。
      </p>

      <p>
        ラボのデータセット特有の制限を回避するために、Web Almanacは、とくにWebパフォーマンスの分野におけるユーザー体験の測定基準として <a href="#chrome-ux-report">Chrome UX レポート</a> も利用しています。
      </p>

      <p>
        測定基準によっては、まったく手の届かないものもあります。たとえば、ウェブサイトを構築するために使用されるツールを検出する能力は、必ずしもありません。ウェブサイトがcreate-react-appで構築されている場合、Reactフレームワークを使用していることはわかりますが、特定の構築ツールが使用されていることは必ずしもわかりません。これらのツールが、ウェブサイトのコードに検出可能なフィンガープリントを残さない限り、その使用状況を測定することはできないのです。
      </p>

      <p>
        その他の指標は、必ずしも測定できないわけではないが、困難であったり、信頼性に欠けたりする場合がある。たとえば、ウェブデザインは本質的に視覚的なものであり、ページに邪魔なモーダルダイアログはあるかどうかなど定量化が、困難な場合があります。
      </p>
    </section>

    <section>
      <h2 id="tools"><a href="#tools" class="anchor-link">ツール</a></h2>

      <p>
        Web Almanacは、以下のオープンソースツールの協力により実現されています。
      </p>
    </section>

    <section>
      <h3 id="webpagetest"><a href="#webpagetest" class="anchor-link">ウェブページテスト</a></h3>

      <p>
        <a hreflang="en" href="https://www.webpagetest.org/">ウェブページテスト</a> は著名なWebパフォーマンステストツールで、HTTP Archiveのバックボーンです。ウェブページテストの<a hreflang="en" href="https://github.com/WPO-Foundation/webpagetest-docs/blob/master/user/Private%20Instances/README.md">プライベートインスタンス</a>を使用し、各ウェブページをテストする実際のブラウザであるプライベートテストエージェントを使用しています。デスクトップとモバイルのウェブサイトは、異なる設定の下でテストされます。
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
              <th>コンフィグ</th>
              <th>デスクトップ</th>
              <th>モバイル</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>デバイス</td>
            <td>Linux VM</td>
            <td>エミュレートされたMoto G4</td>
          </tr>

          <tr>
            <td>ユーザーエージェント</td>
            <td>
              Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Safari/537.36 PTST/210702.163639
            </td>
            <td>
              Mozilla/5.0 (Linux; Android 6.0.1; Moto G (4)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Mobile Safari/537.36 PTST/210702.163639
            </td>
          </tr>

          <tr>
            <td>ロケーション</td>
            <td>
              Google Cloud Locations, USA
            </td>
            <td>
              Google Cloud Locations, USA
            </td>
          </tr>

          <tr>
            <td>接続</td>
            <td>Cable (5/1 Mbps 28ms RTT)</td>
            <td>3G (1.600/0.768 Mbps 300ms RTT)</td>
          </tr>

          <tr>
            <td>ビューポート</td>
            <td>1376 x 768px</td>
            <td>512 x 360px</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        デスクトップ用ウェブサイトは、Linux VM上のデスクトップ用Chrome環境内から実行されます。ネットワーク速度は、ケーブル接続と同等です。
      </p>

      <p>
        モバイルサイトは、3G回線相当のネットワーク速度を持つMoto G4のエミュレーション端末で、モバイルChrome環境内から実行されます。
      </p>

      <p>
        テストエージェントは、米国にあるさまざまな<a hreflang="en" href="https://cloud.google.com/compute/docs/regions-zones/#locations">Google Cloud Platformの拠点</a>から実行されます。
      </p>

      <p>
        HTTP Archiveのウェブページテストのプライベートインスタンスは最新のパブリックバージョンと同期しており、<a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">カスタムメトリクス</a>（テスト終了時に各ウェブサイト上で評価されるJavaScriptのスニペット）を追加しています。
      </p>

      <p>
        各テストの結果は、<a href="https://en.wikipedia.org/wiki/HAR_(file_format)">HARファイル</a>という、Webページに関するメタデータを含むJSON形式のアーカイブファイルとして提供されます。
      </p>
    </section>

    <section>
      <h3 id="lighthouse"><a href="#lighthouse" class="anchor-link">Lighthouse</a></h3>

      <p>
        <a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/">Lighthouse</a>は、Googleが開発した自動ウェブサイト品質保証ツールです。ウェブページを監査し、最適化されていない画像やアクセスしにくいコンテンツなど、ユーザー体験を阻害するパターンが含まれていないことを確認します。
      </p>

      <p>
        HTTP Archiveは、すべてのモバイル向けウェブページで最新バージョンのLighthouseを実行しています。デスクトップ向けページは、リソースが限られているため含まれていません。2021年7月のクロールの時点で、HTTP Archiveは<a hreflang="en" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v8.0.0">8.0.0</a>と <a hreflang="en" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v8.1.0">8.1.0</a>のバージョンのLighthouseを組み合わせて使用していました。
      </p>

      <p>
        Lighthouseは、<a href="#webpagetest">ウェブページテスト</a> 内から独立したテストとして実行されますが、独自の構成プロファイルを持っています。
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
            <th>コンフィグ</th>
            <th>値</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>CPUの速度低下</td>
            <td>1x/4x</td>
          </tr>
          <tr>
            <td>ダウンロードのスループット</td>
            <td>1.6 Mbps</td>
          </tr>
          <tr>
            <td>アップロードのスループット</td>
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
        LighthouseとHTTP Archiveで利用できる監査の詳細については、<a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/">Lighthouse開発者向けドキュメント</a>を参照してください。
      </p>
    </section>

    <section>
      <h3 id="wappalyzer"><a href="#wappalyzer" class="anchor-link">Wappalyzer</a></h3>

      <p>
        <a hreflang="en" href="https://www.wappalyzer.com/">Wappalyzer</a> は、Webページで使用されている技術を検出するためのツールです。テストされる技術は、JavaScriptフレームワークからCMSプラットフォーム、さらには暗号通貨マイナーまで、<a hreflang="en" href="https://www.wappalyzer.com/technologies">90 のカテゴリ</a>に分類されています。サポートされている技術は2,600以上（昨年の1,400から増加）です。
      </p>

      <p>
        HTTP Archiveは、すべてのウェブページで最新版のWappalyzerを実行しています。2021年7月の時点で、Web AlmanacはWappalyzerの<a hreflang="en" href="https://github.com/AliasIO/Wappalyzer/releases/tag/v6.7.7">バージョン6.7.7</a>を使用しています。
      </p>

      <p>
        Wappalyzerは、WordPress、Bootstrap、jQueryなどの開発者ツールの人気を分析する多くの章をパワーアップしています。たとえば、<a href="/ja/2021/ecommerce">Eコマース</a>と<a href="/ja/2021/cms">CMS</a>の章はそれぞれの<a hreflang="en" href="https://www.wappalyzer.com/categories/ecommerce">Eコマース</a>と<a hreflang="en" href="https://www.wappalyzer.com/categories/cms">CMS</a> は、Wappalyzerが検出した技術のカテゴリーです。
      </p>

      <p>
        Wappalyzerを含むすべての検出ツールには、限界があります。その結果の妥当性は、常にその検出メカニズムがいかに正確であるかに依存します。Web Almanacは、Wappalyzerを使用されているすべての章に注釈を加えますが、特定の理由によりその分析が、正確でない可能性があります。
      </p>
    </section>

    <section>
      <h3 id="chrome-ux-report"><a href="#chrome-ux-report" class="anchor-link">Chrome UXレポート</a></h3>

      <p>
        <a hreflang="en" href="https://developers.google.com/web/tools/chrome-user-experience-report">Chrome UX レポート</a>は、実際のChromeユーザーの体験をまとめた公開データセットです。体験は、たとえば<code>https://www.example.com</code>のように、Webサイトのオリジンでグループ化されています。このデータセットには、ペイント、負荷、インタラクション、レイアウトの安定性などのUX指標の分布が含まれています。月別のグループ化に加え、国レベルの地域、フォームファクター（デスクトップ、携帯、タブレット）、効果的な接続タイプ（4G、3Gなど）などの切り口で体験を分類することも可能です。
      </p>

      <p>
        今年から、Chrome UXレポートのデータセットに、相対的な  <a href="https://developers.google.com/web/updates/2021/03/crux-rank-magnitude">Web サイト ランキング データ</a> が含まれるようになりました。これらは、<em>ランク マグニチュード</em>と呼ばれます。なぜなら、もっとも普及しているウェブサイトの1位や116位といった細かいランクとは対照的に、ウェブサイトは上位1K、上位10K、上位10Mまでのランクバケットにグループ化されるからです。各ウェブサイトは、そのすべてのページを合わせた<a href="https://developer.chrome.com/docs/crux/methodology#eligibility">対象</a>ページビューの数によってランク付けされています。今年のWeb Almanacは、サイトの人気度によるウェブの構築方法のバリエーションを探る方法として、この新しいデータを広範に利用しています。
      </p>

      <p>
        Chrome UX Reportの実際のユーザー体験データを参照するWeb Almanacの指標には、2021年7のデータセット（202107）が使用されています。
      </p>

      <p>
        データセットについては、<a hreflang="en" href="https://web.dev/">web.dev</a>の<a hreflang="en" href="https://web.dev/chrome-ux-report-bigquery">BigQueryのChrome UX レポートの活用</a> のガイドで詳しく説明しています。
      </p>
    </section>

    <section>
      <h3 id="blink-features"><a href="#blink-features" class="anchor-link">Blink機能</a></h3>

      <p>
        <a href="https://chromium.googlesource.com/chromium/src/+/HEAD/docs/use_counter_wiki.md">ブリンク機能</a>は、特定のウェブプラットフォーム機能が使用されていることが検知されるたびに、Chromeがフラグを立てるインジケーターです。
      </p>

      <p>
        私たちはBlink機能を利用して、機能の採用状況を別の角度から見ています。このデータは、ページに実装された機能と実際に使用された機能を区別するのにとくに有効です。たとえば、<a href="/ja/2021/css">CSS</a> の章のグリッド レイアウトに関するセクションでは、実際のページ レイアウトの一部がグリッドで構築されているかを測定するのにBlink機能データが使用されています。それに比べて、より多くのページが、たまたまスタイルシートに未使用のグリッド スタイルを含んでいます。どちらの統計もそれなりに興味深く、ウェブがどのように構築されるかについて何かを教えてくれます。
      </p>

      <p>
        Blink機能については、<a href="#webpagetest">ウェブページテスト</a> によって定期テストの一部として報告されます。
      </p>
    </section>

    <section>
      <h3 id="third-party-web"><a href="#third-party-web" class="anchor-link">サードパーティウェブ</a></h3>

      <p>
        <a hreflang="en" href="https://www.thirdpartyweb.today/">サードパーティウェブ</a>は<a href="/ja/2021/contributors#patrickhulce">Patrick Hulce</a> による研究プロジェクトであり、その著者は<a href="/ja/2021/third-parties">2019 サードパーティ</a> の章で、HTTP ArchiveとLighthouseのデータを使用して、ウェブ上のサードパーティ製リソースの影響を特定し分析しています。
      </p>

      <p>
        ドメインは、少なくとも50のユニークページに表示されていれば、サードパーティプロバイダーとみなされます。また、このプロジェクトでは、広告、分析、ソーシャルといったカテゴリーで、プロバイダーをそれぞれのサービスごとにグループ化しています。
      </p>

      <p>
        Web Almanacのいくつかの章では、このデータセットのドメインとカテゴリを使用して、サードパーティの影響を理解しています。
      </p>
    </section>

    <section>
      <h3 id="rework-css"><a href="#rework-css" class="anchor-link">Rework CSS</a></h3>

      <p>
        <a hreflang="en" href="https://github.com/reworkcss/css">Rework CSS</a>はJavaScriptベースのCSSパーサーです。スタイルシート全体を受け取り、個々のスタイルルール、セレクター、ディレクティブ、および値を区別するJSONエンコードされたオブジェクトを生成します。
      </p>

      <p>
        この特別な目的のツールは、<a href="/ja/2021/css">CSS</a> 章の多くの指標の精度を著しく向上させました。各ページのすべての外部スタイルシートとインライン スタイル ブロックのCSSが解析され、クエリされることで解析が可能になりました。BigQuery上のHTTP Archiveデータセットとの連携については、<a hreflang="en" href="https://discuss.httparchive.org/t/analyzing-stylesheets-with-a-js-based-parser/1683">このスレッド</a>をご覧ください。
      </p>
    </section>

    <section>
      <h4 id="rework-utils"><a href="#rework-utils" class="anchor-link">Rework Utils</a></h4>

      <p>
        今年の <a href="/ja/2021/css">CSS</a> 章では、 <a href="/ja/2021/contributors#LeaVerou">Lea Verou</a> によって導かれた昨年のCSS章で紹介された多くのメトリクスを再確認しています。Leaは<a hreflang="en" href="https://github.com/LeaVerou/rework-utils">Rework Utils</a>を書き、Rework CSSの出力からより簡単に洞察を抽出できるようにしました。CSSの章で見ることができる統計のほとんどは、これらのスクリプトによって提供され続けています。
      </p>
    </section>

    <section>
        <h4 id="parsel"><a href="#parsel" class="anchor-link">Parsel</a></h4>

        <p>
          <a hreflang="en" href="https://projects.verou.me/parsel/">Parsel</a>はCSSセレクタパーサーと特異性計算機で、元々は<a href="/ja/2021/css">2020 CSS</a>章のリーダー<a href="/ja/2021/contributors#LeaVerou">Lea Verou</a>によって書かれて、別のライブラリとしてオープンソース化されています。セレクターと特異性に関連するすべてのCSSメトリクスで広範囲に使用されています。
        </p>
    </section>

    <section>
      <h2 id="process"><a href="#process" class="anchor-link">分析プロセス</a></h2>

      <p>
        Web Almanacは、ウェブ・コミュニティーの100人以上の<a href="/ja/2021/contributors">貢献者</a>の協力を得て、約1年かけて企画・実行されました。このセクションでは、Web Almanacに掲載されている章を選んだ理由、そのメトリクスを照会した方法、そしてその解釈について説明します。
      </p>
    </section>

    <section>
      <h3 id="planning"><a href="#planning" class="anchor-link">計画</a></h3>

      <p>
        Web Almanacは、2021年4月に<a href="https://github.com/HTTPArchive/almanac.httparchive.org/issues/2167">投稿者募集</a>でスタートしました。私たちは、前年度の全23章でプロジェクトを初期化しましたが、コミュニティから追加のトピックが提案され、今年度は新たに2つの章を設けました。<a href="/ja/2021/structured-data">構造化データ</a>と <a href="/ja/2021/webassembly">WebAssembly</a> です。
      </p>

      <p>
        <a href="../2019/methodology#brainstorming">初年度の方法論</a>で述べたとおりです。
      </p>

      <blockquote>
        Web Almanacの今後の明確な目標の1つは、著者や査読者として、代表的でない異質な声をより多く取り入れることを奨励することです。
      </blockquote>

      <p>
        そのため、今年は<a href="https://github.com/HTTPArchive/almanac.httparchive.org/discussions/2165">著者の選考方法</a>をより洗練させました。
      </p>

      <ul>
        <li>
          これまでの著者は、異なる視点を持つために、とくに再執筆を控えるようにした。
        </li>
        <li>
          2021年の著者を推薦する皆さんには、とくに「似たような人ばかりを推薦しない」ということを意識してもらいました。
        </li>
        <li>
          プロジェクトリーダーは、推薦されたすべての著者を検討し、新しい視点をもたらし、コミュニティで十分に代表されていないグループの声を増幅するような著者を選ぶように努めました。
        </li>
      </ul>

      <p>
        今後、このプロセスを繰り返し、Web Almanacがあらゆるバックグラウンドの貢献者による、より多様で包括的なプロジェクトとなることを期待します。
      </p>
    </section>

    <section>
      <h3 id="analysis"><a href="#analysis" class="anchor-link">分析</a></h3>

      <p>
        2021年5月と6月に、データアナリストは著者や査読者とともに、各章で照会が必要となる指標のリストを作成した。場合によっては、<a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">カスタム指標</a>が、私たちの分析能力のギャップを埋めるために作成されることもありました。
      </p>

      <p>
        2021年7月の間、HTTP Archiveデータパイプラインは数百万のウェブサイトをクロールし、Web Almanacに使用されるメタデータを収集しました。これらの結果は、後処理をして<a href="https://console.cloud.google.com/bigquery?p=httparchive&d=almanac&page=dataset">BigQuery</a>に保存されました。
      </p>

      <p>
        3年目ということで、以前のアナリストが書いたクエリを更新して再利用することができました。それでも、ゼロから書く必要のある新しいメトリクスがたくさんありました。GitHubのオープン ソース <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2021">query repository</a> で、すべてのクエリを年別、章別に閲覧できます。
      </p>
    </section>

    <section>
      <h3 id="interpretation"><a href="#interpretation" class="anchor-link">解釈</a></h3>

      <p>
        著者はアナリストと協力し、結果を正しく解釈し、適切な結論を導き出しました。著者はそれぞれの章を執筆する際、ウェブの現状を説明するために、これらの統計データを参考にしました。査読者は、著者の分析が技術的に正しいことを確認するために、著者と協力しました。
      </p>

      <p>
        読者に結果をより分かりやすく伝えるため、ウェブ開発者とアナリストがデータビジュアライゼーションを作成し、章に埋め込んでいます。いくつかのビジュアライゼーションは、ポイントをより明確にするため簡略化されています。たとえば、分布をすべて表示するのではなく、ごく一部のパーセンタイルだけを表示する。とくに断りのない限り、すべての分布は平均値ではなく、パーセンタイル、とくに中央値（50パーセンタイル）を使って要約されています。
      </p>

      <p>
        最後に、編集者は簡単な文法的な誤りを修正し、読書体験全体の一貫性を確保するために各章を改訂しました。
      </p>
    </section>

    <section>
      <h2 id="looking-ahead"><a href="#looking-ahead" class="anchor-link">今後に向けて</a></h2>

      <p>
        Web Almanacの2021年版は、ウェブ・コミュニティにおける内省と前向きな変化へのコミットメントという毎年の伝統として続けていきたいと考えていることの3回目です。ここまで来るには、多くの献身的な<a href="/ja/2021/contributors">貢献者</a>のおかげで大変な努力をしました。この仕事をできるだけ活用して、将来の版をさらに合理的にしたいと思います。
      </p>

      <p>
        Web Almanacの2022年版への貢献にご興味のある方は、<a hreflang="en" href="https://forms.gle/55uatdX9T3JZG2837">関心フォーム</a>にご記入をお願いします。一緒にウェブの状況を追跡しましょう!
      </p>
    </section>
