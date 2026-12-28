---
lang: ru
year: "2019"
title: Методология | Web Almanac от HTTP Archive
description: "На этой странице описано, как был составлен Web Almanac в 2019 году: используемые наборы данных и инструменты, а также как был организован проект."
twitter_image_alt: Методология Web Almanac в 2019 году
tocHtml: |-
  <ul>
          <li><a href="#overview">Краткий обзор</a></li>
          <li><a href="#dataset">О наборе данных</a>
            <ul>
              <li><a href="#websites">Сайты</a></li>
              <li><a href="#metrics">Метрики</a></li>
            </ul>
          </li>
          <li><a href="#tools">Инструменты</a>
            <ul>
              <li><a href="#webpagetest">WebPageTest</a></li>
              <li><a href="#lighthouse">Lighthouse</a></li>
              <li><a href="#wappalyzer">Wappalyzer</a></li>
              <li><a href="#chrome-ux-report">Отчёт Chrome UX Report</a></li>
              <li><a href="#third-party-web">Сторонний веб</a></li>
              <li><a href="#rework-css">Rework CSS</a> </li>
            </ul>
          </li>
          <li><a href="#process">Аналитический процесс</a>
            <ul>
              <li><a href="#brainstorming">Brainstorming</a></li>
              <li><a href="#analysis">Анализ</a></li>
              <li><a href="#interpretation">Обработка</a></li>
            </ul>
          </li>
          <li><a href="#looking-ahead">Перспективы на будущее</a></li>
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
        <h2 id="overview"><a href="#overview" class="anchor-link">Краткий обзор</a></h2>

        <p>
          The Web Almanac — это проект, организованный <a hreflang="en" href="https://httparchive.org">HTTP Archive</a>. HTTP Archive был запущен в 2010 Стивом Садерсом (Steve Souders), чтобы отслеживать развитие веба. Каждый месяц этот сервис анализирует содержимое миллионов веб-страниц и записывает терабайты метаданных в <a hreflang="en" href="https://httparchive.org/faq#how-do-i-use-bigquery-to-write-custom-queries-over-the-data">BigQuery</a> для последующего анализ. Подробнее <a hreflang="en" href="https://httparchive.org/about">об HTTP Archive</a>.
        </p>

        <p>
          Задача Web Almanac заключается в том, чтобы сделать хранилищем данных HTTP Archive более доступным и понятным для веб-сообщества при помощи профильных экспертов. Представляйте это себе как ежегодное хранилище общедоступных сведений о состоянии веба с 2019 года (первое издание отчёта).
        </p>

        <p>
          Выпуск Web Almanac за 2019 года состоит из четырех разделов: контент, пользовательские ощущения, публикация и распространение. Каждая часть отчёта является одним из краеугольных камней и состоит из глав, в которых она рассматриваются с различных аспектов. Например, вторая часть представляет пользовательские ощущения и включает главы о производительности, безопасности, доступности, SEO, PWA и мобильном вебе.
        </p>
    </section>

    <section>
        <h2 id="dataset"><a href="#dataset" class="anchor-link">О наборе данных</a></h2>

        <p>
          Набор данных HTTP Archive постоянно растёт каждый месяц. Для издания Web Almanac 2019 года, если в главе не указано иное, все метрики были взяты из сканирования сайтов за июль 2019 года. Эти показатели можно <a hreflang="en" href="https://github.com/HTTPArchive/httparchive.org/blob/main/docs/gettingstarted_bigquery.md">свободно запросить</a> из таблиц с префиксом <code>2019_07_01</code> на BigQuery.
        </p>

        <p>
          Все метрики, представленные в Web Almanac, можно получить из набора данных на BigQuery. Вы можете посмотреть запросы, используемые во всех главах, в нашем <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2019">репозитории на GitHub</a>.
        </p>

        <aside class="note">
          Обратите внимание, что некоторые запросы могут быть достаточно большими и <a hreflang="en" href="https://cloud.google.com/bigquery/pricing">дорогостоящими</a> для выполнения, так как оплата за пользование BigQuery начинается после обработки одного терабайта данных. Для того, чтобы помочь вам контролировать расходы, прочитайте пост Тима Кадлека (Tim Kadlec) <a lang="en" href="https://timkadlec.com/remembers/2019-12-10-using-bigquery-without-breaking-the-bank/">Using BigQuery Without Breaking the Bank</a>.
        </aside>

        <p>
          Например, чтобы выяснить среднее количество байт JavaScript-кода в десктопной и мобильной версиях страницы, посмотрите запрос <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/blob/main/sql/2019/javascript/01_01b.sql">01_01b.sql</a>.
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
          Результаты каждой метрики доступны для просмотра в таблицах, созданных специально для каждой главы, например, <a href="https://docs.google.com/spreadsheets/d/1kBTglETN_V9UjKqK_EFmFjRexJnQOmLLr-I2Tkotvic/edit?usp=sharing">результаты по JavaScript</a>.
        </p>
    </section>

    <section>
        <h3 id="websites"><a href="#websites" class="anchor-link">Сайты</a></h3>

        <p>
          В набор данных находятся 5,790,700 сайтов. Из них 5,297,442 — мобильные сайты, а 4,371,973 — обычные сайты (или десктопные, т.е. для компьютеров). Большинство этих сайтов состоят как в мобильных, так в и десктопных выборках.
        </p>

        <p>
          HTTP Archive берёт URL-адреса сайтов для тестирования из <a href="#chrome-ux-report">отчёта Chrome UX Report</a>. Отчёт Chrome UX Report — это общедоступный набор данных от Google, который  агрегирует  информацию о пользовательских ощущениях от использования миллионов сайтов, активно посещаемых с помощью браузера Chrome. В этом отчете содержится актуальный список сайтов, отражающий реальное использование веба. Набор данных отчета Chrome UX учитывает тип устройства, используемое для просмотра сайтов.
        </p>

        <p>
          HTTP Archive для сканирования сайтов в июле 2019 года (на основе которых строится текущий Web Almanac) использовал последнюю редакцию отчёта Chrome UX Report (от 19 мая, номер набора данных 201905). Этот набор данных был выпущен 11 июня 2019 года и содержит сайты, посещенные пользователями Chrome в течение июня.
        </p>

        <p>
          Из-за ограниченности ресурсов, HTTP Archive может проверить только одну страницу каждого сайта в отчете Chrome UX Report. Поэтому чтобы можно было сопоставить данные, в отчёте рассматриваются только главные страницы. Следует отметить, что это приводит к искажению результатов, поскольку главная страница не всегда является репрезентативной для всего сайта.
        </p>

        <p>
          Также HTTP Archive следует рассматривать с точки зрения синтетического инструмента тестирования, т.к. он анализирует сайты из дата-центра и не собирает данные на основе фактического взаимодействия пользователя с сайтом. Следовательно, все страницы сканируются с очищенным кешом в режиме инкогнито, а это не отражает реальную картину работы пользователя с сайтом.
        </p>
    </section>

    <section>
      <h3 id="metrics"><a href="#metrics" class="anchor-link">Метрики</a></h3>

      <p>
        HTTP Archive собирает тысячи метрик, отражающих устройство веба. Эта коллекция включает основные метрики, такие как количество байт на страницу, была ли страница загружена по протоколу HTTPS, а также отдельные заголовки запросов и ответов. Большинство из этих метрик предоставляет <a href="#webpagetest">WebPageTest</a>, выступающий в качестве исполнителя тестов для каждого сайта.
      </p>

      <p>
        Другие инструменты тестирования используются для определения более сложных метрик страницы. Например, <a href="#lighthouse">Lighthouse</a> запускается для аудита качества страницы с разных аспектов, таких как доступности или SEO. В следующем разделе <a href="#tools">Инструменты</a> содержится более подробная информация по каждому из применяемых инструментов.
      </p>

      <p>
        Чтобы обойти ограничения, присущие синтетическим (лабораторным) наборам данных, Web Almanac использует <a href="#chrome-ux-report">отчёт Chrome UX Report</a> для получения метрик, связанных с пользовательскими ощущениями от посещения сайтов, особенное внимание уделяется производительности.
      </p>

      <p>
        Некоторые метрики полностью недоступны. Например, не всегда удаётся возможность обнаружить технологии, используемые для создания сайта. Если сайт был создан при помощи утилиты create-react-app, то мы знаем, что он использует библиотеку React, однако это не означает, что применялся именно этот инструмент сборки. Если инструменты разработки не оставляли никаких следов в коде, которые бы указывали на них, то невозможно определить их использование.
      </p>

      <p>
        Другие метрики возможно измерить, но это трудно или ненадежно. Например, некоторые аспекты веб-дизайна по своей сути носят визуальный характер, поэтому сложно выяснить, например, есть ли на странице навязчивые модальные окна.
      </p>
    </section>

    <section>
      <h2 id="tools"><a href="#tools" class="anchor-link">Инструменты</a></h2>

      <p>
        Web Almanac нельзя представить без использования перечисленных ниже опенсорс-инструментов.
      </p>
    </section>

    <section>
      <h3 id="webpagetest"><a href="#webpagetest" class="anchor-link">WebPageTest</a></h3>

      <p>
        <a hreflang="en" href="https://www.webpagetest.org/">WebPageTest</a> — хорошо известный инструмент тестирования производительности веб-страниц и главная опора HTTP Archive. Мы используем <a hreflang="en" href="https://docs.webpagetest.org/private-instances/">приватный экземпляр</a> WebPageTest вместе с агентами тестирования — браузерами, которые проверяют каждую веб-страницу. Обычные и мобильные сайты проверяются на разных конфигурациях:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
              <th>Конфигурация</th>
              <th>Компьютер</th>
              <th>Мобильное устройство</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Устройство</td>
            <td>Виртуальная машина с Linux</td>
            <td>Эмулируемый Moto G4</td>
          </tr>

          <tr>
            <td>User Agent</td>
            <td>
              Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3770.100 Safari/537.36 PTST/190704.170731
            </td>
            <td>
              Mozilla/5.0 (Linux; Android 6.0.1; Moto G (4) Build/MPJ24.139-64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/65.0.3325.146 Mobile Safari/537.36 PTST/190628.140653
            </td>
          </tr>

          <tr>
            <td>Локация</td>
            <td>
              Редвуд-Сити, штат Калифорния, США<br>
              Даллес, штат Орегон, США
            </td>
            <td>
              Редвуд-Сити, штат Калифорния, США<br>
              Даллес, штат Орегон, США
            </td>
          </tr>

          <tr>
            <td>Тип подключения</td>
            <td>Кабельный (5/1 Mbps 28ms RTT)</td>
            <td>3G (1.600/0.768 Mbps 300ms RTT)</td>
          </tr>

          <tr>
            <td>Вьюпорт</td>
            <td>1024 x 768px</td>
            <td>512 x 360px</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        Обычные сайты запускаются из Chrome на виртуальной машине с Linux. Скорость сети эквивалентна кабельному соединению.
      </p>

      <p>
        Сайты для мобильных устройств запускаются в мобильном Chrome на эмулируемом устройстве Moto G4 со скоростью сети, эквивалентной 3G-соединению. Обратите внимание, что в эмулируемом устройстве заголовок User Agent будет определяться как Chrome 65, но на самом деле это Chrome 75.
      </p>

      <p>
        Тесты выполняются из двух локаций в США: Калифорния и Орегон. HTTP Archive имеет собственное оборудование, на которой запущен агент тестирования, которое находится в дата-центре <a hreflang="en" href="https://archive.org">Internet Archive</a> в Калифорнии. По мере необходимости добавляются дополнительные агенты тестирования на локацию us-west-1 из <a hreflang="en" href="https://cloud.google.com/compute/docs/regions-zones/#locations">Google Cloud Platform</a> в штате Орегон.
      </p>

      <p>
        Приватный экземпляр WebPageTest в HTTP Archive синхронизирован с последней публичной версией и дополнен  <a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">собственными метриками</a>. Это фрагменты JavaScript-кода, которые выполняются на каждом сайте в конце теста. Собственная метрика в файле <a hreflang="en" href="https://github.com/HTTPArchive/legacy.httparchive.org/blob/master/custom_metrics/almanac.js">almanac.js</a> включает в себя несколько метрик, которые зависят от состояния DOM.
      </p>

      <p>
        Результаты каждого теста доступны в виде <a href="https://en.wikipedia.org/wiki/HAR_(file_format)">HAR-файла</a> — архивного файла в формате JSON, содержащего метаданные о веб-странице.
      </p>
    </section>

    <section>
      <h3 id="lighthouse"><a href="#lighthouse" class="anchor-link">Lighthouse</a></h3>

      <p>
        <a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/">Lighthouse</a> — это автоматизированный инструмент контроля качества сайтов от компании Google. Он проводит проверку страницу по разным метрикам, выявляя ошибки вроде неоптимизированных изображений или недоступного контента.
      </p>

      <p>
        HTTP Archive запускает последнюю версию Lighthouse на всех мобильных веб-страницах, декстопные версии не учитываются в силу ограниченности ресурсов. На момент сканирования за июль 2019 года HTTP Archive использовался Lighthouse версии <a hreflang="en" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v5.1.0">5.1.0</a>.
      </p>

      <p>
        Lighthouse запускается в виде отдельного теста внутри <a href="#webpagetest">WebPageTest</a>, но с использованием отдельной настройки конфигурации:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
            <th>Конфигурация</th>
            <th>Значение</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Замедление процессора</td>
            <td>1x*</td>
          </tr>
          <tr>
            <td>Пропускная способность скачивания</td>
            <td>1.6 Mbps</td>
          </tr>
          <tr>
            <td>Пропускная способность загрузки</td>
            <td>0.768 Mbps</td>
          </tr>
          <tr>
            <td>RTT</td>
            <td>150 ms</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <aside class="note">
        * Обратите внимание, что Lighthouse обычно настроен на 4-кратное замедление процессора, но из-за <a hreflang="en" href="https://github.com/GoogleChrome/lighthouse/issues/9668#issuecomment-535134232">бага</a> в WebPageTest, на момент проведения тестов процессор был замедлен в 1 раз.
      </aside>

      <p>
        Для получения более подробной информации о Lighthouse и аудитах, используемых HTTP Archive, обратитесь к <a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/">документации Lighthouse для разработчиков</a>.
      </p>
    </section>

    <section>
      <h3 id="wappalyzer"><a href="#wappalyzer" class="anchor-link">Wappalyzer</a></h3>

      <p>
        <a hreflang="en" href="https://www.wappalyzer.com/">Wappalyzer</a> — это инструмент для определения используемых на сайте технологий. Обнаруживаются <a hreflang="en" href="https://www.wappalyzer.com/technologies">64 категории</a> технологий, начиная от JavaScript-фреймворков и заканчивая CMS-платформами и даже криптовалютными майнерами. Всего поддерживается отслеживание более 1200 технологий.
      </p>

      <p>
        HTTP Archive запускает последнюю версию Wappalyzer на всех веб-страниц. По состоянию на июль 2019 года Web Almanac использовал Wappalyzer<a hreflang="en" href="https://github.com/AliasIO/Wappalyzer/releases/tag/v5.8.3">версии 5.8.3</a>.
      </p>

      <p>
        Многие главы снабжены данными из Wappalyzer, которые анализируют популярность инструментов, таких  как WordPress, Bootstrap и jQuery. Например, информация из глав <a href="/ru/2019/ecommerce">Электронная коммерция</a> и <a href="/ru/2019/cms">CMS</a> в значительной степени опирается на соответствующих категориях технологий <a hreflang="en" href="https://www.wappalyzer.com/categories/ecommerce">Ecommerce</a> и <a hreflang="en" href="https://www.wappalyzer.com/categories/cms">CMS</a>, обнаруживаемых Wappalyzer.
      </p>

      <p>
        Все инструменты распознания используемых технологий, включая Wappalyzer, имеют свои ограничения. Достоверность результатов всегда будет зависеть от точности алгоритмов определения. Web Almanac добавляет примечание в каждой главе, где используется Wappalyzer, но его анализ по определённым причинам может быть не точным.
      </p>
    </section>

    <section>
      <h3 id="chrome-ux-report"><a href="#chrome-ux-report" class="anchor-link">Отчёт Chrome UX Report</a></h3>

      <p>
        <a hreflang="en" href="https://developers.google.com/web/tools/chrome-user-experience-report">Chrome UX Report</a> — это публичный набор данных, содержащий пользовательские ощущения от посещения сайтов через браузер Chrome. Впечатления пользователей сгруппированы по каждому сайту (например, <code>https://www.example.com</code>). Набор данных включает распределение UX-метрик типа отрисовки, загрузки, взаимодействия и стабильности раскладки. В дополнение к группировке по месяцам, восприятие сайта пользователем также можно разбить по таким параметрам, как страна, форм-фактор устройства (десктоп, телефон, планшет) и тип соединения (4G, 3G и т.д.).
      </p>

      <p>
        В основе метрик Web Almanac, относящиеся к пользовательским впечатлениям от использования сайтов, лежит набор данных отчёта Chrome UX Report за июль 2019 года (номер 201907).
      </p>

      <p>
        Подробнее о наборе данных можно узнать в руководстве <a hreflang="en" href="https://web.dev/chrome-ux-report-bigquery">Using the Chrome UX Report on BigQuery</a> на сайте <a hreflang="en" href="https://web.dev/">web.dev</a>.
      </p>
    </section>

    <section>
      <h3 id="third-party-web"><a href="#third-party-web">Сторонний код в вебе</a></h3>

      <p>
        <a hreflang="en" href="https://www.thirdpartyweb.today/">Third Party Web</a> — это исследовательский проект <a href="/ru/2019/contributors#patrickhulce">Патрика Халса (Patrick Hulce)</a>, автора главы про <a href="/ru/2019/third-parties">сторонний код</a>, который использует данные HTTP Archive и Lighthouse для определения и анализа влияния ресурсов сторонних сервисов на веб.
      </p>

      <p>
        Домены считаются сторонними сервисами, если они используются на более чем 50 уникальных страницах. Проект также группирует сервисы по категориям, таких как реклама, аналитика и соцсети.
      </p>

      <p>
        Несколько глав Web Almanac используют домены и категории из этого набора данных, чтобы выяснить влияние сторонних сервисов.
      </p>
    </section>

    <section>
      <h3 id="rework-css"><a href="#rework-css" class="anchor-link">Rework CSS</a></h3>

      <p>
        <a hreflang="en" href="https://github.com/reworkcss/css">Rework CSS</a> — это парсер CSS-кода, написанный на JavaScript. Он анализирует все таблицы стилей, распознавая каждое правило, селектор, директиву и значение из CSS-стилей, а затем возвращает объект со всеми этим данными, преобразованный в JSON-формат.
      </p>

      <p>
        Этот специальный инструмент значительно улучшил точность многих метрик в главе по <a href="/ru/2019/css">CSS</a>. Для этого CSS-код во всех внешних таблицах стилях и в встроенных блоках на каждой странице был проанализирован. Читайте <a hreflang="en" href="https://discuss.httparchive.org/t/analyzing-stylesheets-with-a-js-based-parser/1683">следующую ветку с обсуждениями</a>, если хотите подробнее узнать о том, как этот инструмент был интегрирован с набором данных HTTP Archive на BigQuery.
      </p>
    </section>

    <section>
      <h2 id="process"><a href="#process" class="anchor-link">Аналитический процесс</a></h2>

      <p>
        Планирование и реализация Web Almanac заняло около года при сотрудничестве более сотни участников из веб-сообщества. В этом разделе объясняется про главы Web Almanac, как были получены метрики для них, и как они обрабатывались.
      </p>
    </section>

    <section>
      <h3 id="brainstorming"><a href="#brainstorming" class="anchor-link">Поиск </a></h3>

      <p>
        Создание Web Almanac началось в январе 2019 года как <a hreflang="en" href="https://discuss.httparchive.org/t/planning-the-web-almanac-2019/1553">пост на форуме HTTP Archive</a> с описанием инициативы и поиском заинтересованных людей. В марте 2019 года мы создали <a href="http://bit.ly/web-almanac-brainstorm">публичный документ с нашим коллективным обсуждением</a>, в котором любой человек из веб-сообщества может предложить идеи для глав или метрик. Это был важнейший шаг для того, чтобы мы сосредоточились на том, что было интересно для сообщества, с учётом мнения людей самого разного происхождения.
      </p>

      <p>
        В результате этого коллективного обсуждения (или мозгового штурма) было принято 20 глав, и мы начали <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues/2">отбирать экспертов и рецензентов для каждой главы</a>. В этом процессе имело место некоторая внутренняя предвзятость из-за трудности привлечения волонтеров к участию в проекте такого масштаба. Таким образом, многие из участников являются членами одного профессионального круга. Одной из чёткой и конкретной целью будущих изданий Web Almanac является ещё большее вовлечение в него представителей меньшинств в качестве авторов и рецензентов.
      </p>

      <p>
        С мая по июнь 2019 года делили людей по главам и прислушивались к их мнению, чтобы доработать метрики, которые будут составлять каждую главу.
      </p>
    </section>

    <section>
      <h3 id="analysis"><a href="#analysis" class="anchor-link">Анализ</a></h3>

      <p>
        В июне 2019 года, имея составленный список метрик и глав, аналитики данных отсортировали метрики для дальнейшего анализа. В некоторых случаях мы создали<a hreflang="en" href="https://github.com/HTTPArchive/legacy.httparchive.org/blob/master/custom_metrics/almanac.js">собственные метрики</a> для заполнения пробелов в нашем аналитическом потенциале.
      </p>

      <p>
        В течение июля 2019 года HTTP Archive обработал несколько миллионов сайтов, чтобы собрать метаданные для Web Almanac.
      </p>

      <p>
        Начиная с августа 2019 года аналитики начали писать запросы для извлечения результатов по каждой метрике. В общей сложности было вручную написано <strong>431 запроса</strong>! Вы можете посмотреть все запросы по годам и главам в <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2019">репозитории запросов</a> на GitHub.
      </p>
    </section>

    <section>
      <h3 id="interpretation"><a href="#interpretation" class="anchor-link">Обработка</a></h3>

      <p>
        Авторы работали с аналитиками, чтобы корректно обработать результаты и подготовить соответствующие выводы. При написании своих глав авторы опирались на полученные статистические выводы, чтобы сформировать своё видение состояния веба. Рецензенты сотрудничали с авторами, чтобы добиться правильности анализа с технической точки зрения.
      </p>

      <p>
        Чтобы сделать результаты более понятными для читателей, веб-разработчики и аналитики визуализировали их. Некоторые визуализации для большой ясности были упрощены. Например, вместо того, чтобы показывать полное распределение, показывается только несколько процентилей. Если не указано иное, все распределения суммируются с использованием перцентилей, прежде всего медианы (50-й перцентиль), а не средних значений.
      </p>

      <p>
        Наконец, редакторы просмотрели главы, чтобы исправить простые грамматические ошибки и добиться согласованности во время чтения.
      </p>
    </section>

    <section>
      <h2 id="looking-ahead"><a href="#looking-ahead" class="anchor-link">Перспективы на будущее</a></h2>

      <p>
        Выпуск Web Almanac в 2019 году, как мы надеемся, станет началом ежегодной традицией по оценке позитивных изменений в жизни веб-сообщества. Выпуск очередного этого отчёта стал возможным благодаря колоссальной работе, проделанной множеством самоотверженных <a href="/ru/2019/contributors">участников</a>, и мы будем использовать как можно эффективнее результаты этой работы, чтобы сделать будущие выпуски ещё более лучше.
      </p>

      <p>
        Если вам интересно поучаствовать в издании Web Almanac в 2020 году, дайте нам знать об этом, заполнив <a hreflang="en" href="https://forms.gle/Qyf3q5pKgdH1cBhq5">форму</a>. Давайте работать сообща, чтобы отслеживать состояние веба!
      </p>
    </section>
