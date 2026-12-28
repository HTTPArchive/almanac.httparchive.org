---
lang: ru
year: "2024"
title: Методология | The Web Almanac от HTTP Archive
description: "Описание методологии 2024 Web Almanac: наборы данных, инструменты и процесс реализации проекта."
twitter_image_alt: Методология Web Almanac 2024 года
tocHtml: |-
  <ul>
          <li><a href="#overview">Обзор</a></li>
          <li><a href="#dataset">О наборе данных</a>
            <ul>
              <li><a href="#websites">Веб-сайты</a></li>
              <li><a href="#metrics">Метрики</a></li>
            </ul>
          </li>
          <li><a href="#tools">Инструменты</a>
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
          <li><a href="#process">Аналитический процесс</a>
            <ul>
              <li><a href="#planning">Планирование</a></li>
              <li><a href="#analysis">Анализ</a></li>
              <li><a href="#interpretation">Интерпретация</a></li>
            </ul>
          </li>
          <li><a href="#looking-ahead">Перспективы</a></li>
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
          The Web Almanac — проект <a hreflang="ru" href="https://httparchive.org">HTTP Archive</a>, запущенного в 2010 году Стивом Саудерсом для отслеживания эволюции web. Он ежемесячно анализирует миллионы веб-страниц и предоставляет терабайты метаданных через<a hreflang="ru" href="https://httparchive.org/faq#how-do-i-use-bigquery-to-write-custom-queries-over-the-data">BigQuery</a>.
        </p>

        <p>
          Миссия Web Almanac — стать ежегодным справочником о состоянии web. Мы делаем данные HTTP Archive доступнее, привлекая экспертов для контекстного анализа.
        </p>

        <p>
          Издание 2024 года состоит из четырёх частей: контент, пользовательский опыт, публикация и распространение. Каждая часть исследуется под разными углами (например, в части "Опыт" рассматриваются производительность, безопасность и доступность).
        </p>
    </section>

    <section>
        <h2 id="dataset"><a href="#dataset" class="anchor-link">О наборе данных</a></h2>

        <p>
          Данные HTTP Archive обновляются ежемесячно. Для Web Almanac 2024 года, если в главе не указано иное, использовался набор данных за июнь 2024 года. Результаты доступны в <a hreflang="ru" href="https://har.fyi/guides/getting-started/">publicly queryable</a> BigQuery в таблицах <code>`httparchive.all.*`</code> с датой <code>date = '2024-06-01'</code>.
        </p>

        <p>
          Все метрики, представленные в Web Almanac, можно воспроизвести в открытом доступе, используя набор данных на BigQuery. Вы можете просмотреть запросы, использованные во всех главах, в нашем разделе <a hreflang="ru" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2024">GitHub-репозитория</a>.
        </p>

        <aside class="note">
          Обратите внимание, что некоторые из этих запросов довольно большие и могут быть <a hreflang="ru" href="https://cloud.google.com/bigquery/pricing">затратными</a> для самостоятельного выполнения.  Чтобы получить помощь в контроле за расходами, обратитесь к статье Тима Кадлека <a hreflang="ru" href="https://timkadlec.com/remembers/2019-12-10-using-bigquery-without-breaking-the-bank/">Использование BigQuery без лишних затрат</a>.
        </aside>

        <p>
          Например, чтобы узнать среднее количество байт JavaScript на странице для компьютеров и телефонов, смотрите <a hreflang="ru" href="https://github.com/HTTPArchive/almanac.httparchive.org/blob/main/sql/2024/javascript/bytes_2024.sql">bytes_2024.sql</a>:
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
    <span class="function call">JSON_VALUE</span>(lighthouse, <span class="string">'$.audits.color-contrast.score'</span>) <span class="keyword">AS</span> color_contrast_score
  <span class="keyword">FROM</span>
    <span class="string">`httparchive.all.pages`</span>
  <span class="keyword">WHERE</span>
    <span class="keyword">date</span> <span class="keyword operator">=</span> <span class="string">'2024-06-01'</span>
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
          Результаты по каждой метрике доступны для публичного просмотра в электронных таблицах по отдельным разделам, например <a href="https://docs.google.com/spreadsheets/d/16isMe5_rvmRmJHtK5Je66AhwO8SowGgq0EFqXyjEXw8/edit?gid=1778117656#gid=1778117656">JavaScript results</a>. Ссылки на исходные результаты и запросы доступны в нижней части каждой главы. Ссылки на результаты и запросы по конкретным метрикам также находятся непосредственно на каждой фигуре.
        </p>
    </section>

    <section>
        <h3 id="websites"><a href="#websites" class="anchor-link">Сайты</a></h3>

        
        <p>
          В наборе данных содержится 16 935 953 веб-сайта. Из них 16 130 357 - это мобильные сайты, а 12 740 973 - десктопные. Большинство сайтов присутствуют в обеих категориях.
        </p>

        <p>
          HTTP Archive берет URL-адреса для своих сайтов из <a href="#chrome-ux-report">Chrome UX Report</a>. Chrome UX Report - это публичный набор данных от Google, в котором собраны впечатления пользователей от миллионов сайтов, активно посещаемых пользователями Chrome. Таким образом, мы получаем актуальный список сайтов, отражающий реальное использование веб-ресурсов. Набор данных Chrome UX Report включает измерение форм-фактора, которое мы используем для получения всех веб-сайтов, посещаемых пользователями компьютеров и телефонов.
        </p>

        <p>
          Сканированный,июньский HTTP Archive 2024 года, используемый Web Almanac, использовал последний доступный выпуск Chrome UX Report для списка веб-сайтов. Набор данных 202406 был выпущен 8 июля 2024 года и отражает веб-сайты, посещенные пользователями Chrome в июне.
        </p>

        <p>
          Из-за ограниченности ресурсов HTTP Archive ранее мог тестировать только две страницы с каждого сайта в отчете Chrome UX. Имейте в виду, что это вносит некоторую погрешность в результаты, поскольку главная страница не обязательно является репрезентативной для всего сайта. В этом году мы включили в отчет<a hreflang="ru" href="https://discuss.httparchive.org/t/improving-the-http-archive-pipeline-and-dataset-by-10x/2372"> второстепенные страницы</a>, и многие главы используют эти новые данные. Однако, некоторые главы использовали только домашние страницы.
        </p>

        <p>
          HTTP Archive также считается лабораторным инструментом тестирования, то есть он тестирует веб-сайты из центра обработки данных и не собирает данные о реальном опыте пользователей. Все страницы тестируются с пустым кэшем в состоянии выхода из системы, что может не отражать того, как к ним обращаются реальные пользователи.
        </p>
    </section>

    <section>
      <h3 id="metrics"><a href="#metrics" class="anchor-link">Метрики</a></h3>

      <p>
        HTTP Archive собирает тысячи показателей о том, как устроен web. Он включает в себя такие базовые показатели, как количество байт на страницу, была ли страница загружена по HTTPS, а также отдельные заголовки запроса и ответа. Большинство этих показателей предоставляются <a href="#webpagetest">WebPageTest</a>, который выступает в роли программы тестирования для каждого сайта.
      </p>

      <p>
        Другие инструменты тестирования используются для получения более подробных показателей страницы. Например, <a href="#lighthouse">Lighthouse</a> используется для проведения аудита страницы с целью анализа ее качества в таких областях, как доступность и SEO. Ниже в разделе <a href="#tools">Инструменты</a> каждый из этих инструментов рассматривается более подробно.
      </p>

      <p>
        Чтобы обойти некоторые ограничения, присущие лабораторному набору данных, веб-альманах также использует <a href="#chrome-ux-report">Chrome UX Report</a> для оценки пользовательского опыта, особенно в веб-области.
      </p>

      <p>
        Некоторые показатели совершенно недостижимы. Например, мы необязательно должны иметь возможность определять инструменты, используемые для создания сайта. Если сайт создан с помощью create-react-app, мы можем сказать, что в нем используется фреймворк React, но не обязательно, что используется конкретный инструмент сборки. Если только эти инструменты не оставляют заметных следов в коде сайта, мы не можем определить их использование.
      </p>

      <p>
        Другие показатели не обязательно невозможно измерить, но сложно или ненадежно. Например, аспекты веб-дизайна по своей сути являются визуальными и могут быть трудно поддаваться количественной оценке, такие как, например, наличие на странице навязчивого модального диалога.
      </p>
    </section>

    <section>
      <h2 id="tools"><a href="#tools" class="anchor-link">Инструменты</a></h2>

      <p>
        Web Almanac стал возможен благодаря следующим инструментам с открытым исходным кодом.
      </p>
    </section>

    <section>
      <h3 id="webpagetest"><a href="#webpagetest" class="anchor-link">WebPageTest</a></h3>

      <p>
        <a hreflang="ru" href="https://www.webpagetest.org/">WebPageTest</a> это известный инструмент для тестирования производительности веб-сайтов и основа HTTP Archive. Мы используем <a hreflang="ru" href="https://docs.webpagetest.org/private-instances/">частный экземпляр</a> WebPageTest с частными тестовыми агентами, которые являются фактическими браузерами, тестирующими каждую веб-страницу. Обычные и мобильные веб-сайты тестируются в разных конфигурациях:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
              <th>Конфигурация</th>
              <th>Компьютер</th>
              <th>Мобильная версия</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Устройство</td>
            <td>Linux VM</td>
            <td>Эмулятор Moto G4</td>
          </tr>

          
          <tr>
            <td>Пользовательский агент</td>
            <td>
              Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 PTST/240613.172707
            </td>
            <td>
              Mozilla/5.0 (Linux; Android 8.1.0; Moto G (4)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36 PTST/240613.172707
            </td>
          </tr>

          <tr>
            <td>Расположение</td>
            <td>
              Google Cloud Locations, США
            </td>
            <td>
              Google Cloud Locations, США
            </td>
          </tr>

          <tr>
            <td>Связь</td>
            <td>Кабель  (5/1 Mbps 28ms RTT)</td>
            <td>4G (9 Mbps 170ms RTT)</td>
          </tr>

          <tr>
            <td>Окно просмотра</td>
            <td>1376 x 768px</td>
            <td>512 x 360px</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        Обычные веб-сайты запускаются из среды Chrome на виртуальной машине Linux. Скорость сети эквивалентна кабельному соединению.
      </p>

      <p>
        Мобильные веб-сайты запускаются в мобильной среде Chrome на эмулируемом устройстве Moto G4 со скоростью сети, эквивалентной 4G-подключению.
      </p>

      <p>
        Тестовые агенты запускаются из различных <a hreflang="ru" href="https://cloud.google.com/compute/docs/regions-zones/#locations"> локаций Google Cloud Platform</a> расположенных в США.
      </p>

      <p>
        Частный экземпляр WebPageTest в HTTP Archive синхронизируется с последней общедоступной версией и дополняется <a hreflang="ru" href="https://github.com/HTTPArchive/custom-metrics">пользовательскими метриками</a>, которые представляют собой фрагменты JavaScript, оцениваемые на каждом сайте в конце теста.
      </p>

      <p>
        Результаты каждого теста предоставляются в виде <a href="https://en.wikipedia.org/wiki/HAR_(file_format)">HAR файла</a> — архивного файла в формате JSON, содержащего метаданные о веб-странице.
      </p>
    </section>

    <section>
      <h3 id="lighthouse"><a href="#lighthouse" class="anchor-link">Lighthouse</a></h3>

      <p>
        <a hreflang="ru" href="https://developer.chrome.com/docs/lighthouse/overview">Lighthouse</a> это автоматизированный инструмент проверки качества веб-сайтов, созданный компанией Google. Он проверяет веб-страницы, чтобы убедиться, что они не содержат таких антипаттернов пользовательского опыта, как неоптимизированные изображения и недоступный контент.
      </p>

      <p>
        HTTP Archive использует последнюю версию Lighthouse для всех страниц. По состоянию на июнь 2024 года HTTP Archive использовал версию <a hreflang="ru" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v12.0.0">12.0.0</a> Lighthouse.
      </p>

      <p>
        Lighthouse запускается как отдельный тест из <a href="#webpagetest">WebPageTest</a>, но имеет собственный профиль конфигурации:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
            <th>Конфигурация</th>
            <th>Десктопная версия</th>
            <th>Мобильная версия</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Замедление CPU</td>
            <td><em>Информация отсутствует</em></td>
            <td>1x/4x</td>
          </tr>
          <tr>
            <td>Пропускная способность загрузки</td>
            <td>1.6 Мбит/с</td>
            <td>1.6 Мбит/с</td>
          </tr>
          <tr>
            <td>Пропускная способность загрузки</td>
            <td>0.768 Мбит/с</td>
            <td>0.768 Мбит/с</td>
          </tr>
          <tr>
            <td>Круговая задержка</td>
            <td>150 мс</td>
            <td>150 мс</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        Дополнительную информацию о Lighthouse и аудитах, доступных в HTTP Archive, можно найти в <a hreflang="ru" href="https://developer.chrome.com/docs/lighthouse/overview">документации для разработчиков Lighthouse</a>.
      </p>
    </section>

    <section>
      <h3 id="wappalyzer"><a href="#wappalyzer" class="anchor-link">Wappalyzer</a></h3>

      <p>
        <a hreflang="ru" href="https://github.com/HTTPArchive/wappalyzer">Wappalyzer</a> — это инструмент для обнаружения технологий, используемых веб-страницами. Протестировано <a hreflang="ru" href="https://github.com/HTTPArchive/wappalyzer/blob/main/src/categories.json">108 категорий</a> технологий, от фреймворков JavaScript до платформ CMS и даже майнеров криптовалют. Поддерживается более 3944 технологий (небольшое увеличение с 3805 в 2022 году).
      </p>

      <p>
        HTTP Archive использует свою версию последней версии Wappalyzer с открытым исходным кодом (v6.10.65), в которую с тех пор были добавлены некоторые дополнительные обнаружения.
      </p>

      <p>
        Wappalyzer поддерживает множество глав, в которых анализируется популярность инструментов разработчика, таких как WordPress, Bootstrap и jQuery. Например, глава <a href="/ru/2024/cms">CMS</a> в значительной степени опирается на соответствующую категорию <a hreflang="ru" href="https://www.wappalyzer.com/categories/cms">CMS</a> технологий, обнаруженных Wappalyzer.
      </p>

      <p>
        Все инструменты обнаружения, включая Wappalyzer, имеют свои ограничения. Достоверность их результатов всегда будет зависеть от точности их механизмов обнаружения. Web Almanac добавит примечание в каждую главу, где используется Wappalyzer, но его анализ может быть неточным по определенной причине.
      </p>
    </section>

    <section>
      <h3 id="chrome-ux-report"><a href="#chrome-ux-report" class="anchor-link">Отчёт Chrome UX Report</a></h3>

      <p>
        The <a hreflang="ru" href="https://developer.chrome.com/docs/crux">Chrome UX Report</a> — это общедоступный набор данных о реальном опыте пользователей Chrome. Опыт сгруппирован по происхождению веб-сайтов, например <code>https://www.example.com</code>. Набор данных включает распределение показателей UX, таких как прорисовка, загрузка, взаимодействие и стабильность макета. Помимо группировки по месяцам, опыт также может быть разделен по таким измерениям, как география на уровне страны, форм-фактор (компьютер, телефон, планшет) и эффективный тип подключения (4G, 3G и т. д.).
      </p>

      <p>
        Набор данных Chrome UX Report включает относительные <a href="https://developer.chrome.com/blog/crux-rank-magnitude">данные о рейтинге веб-сайтов</a>. Они называются <em>величинами ранга</em>, поскольку в отличие от детальных рейтингов, таких как #1 или #116 самых популярных веб-сайтов, веб-сайты группируются в ранговые сегменты от топ-1000, топ-10000 и до топ-10M. Каждый веб-сайт ранжируется в соответствии с количеством просмотров <a href="https://developer.chrome.com/docs/crux/methodology#eligibility">соответствующих</a> страниц на всех его страницах вместе взятых. В этом году Web Almanac широко использует эти новые данные как способ изучения вариаций в том, как веб строится по популярности сайта.
      </p>

      <p>
        Для показателей Web Almanac, которые ссылаются на данные о реальном пользовательском опыте из отчета Chrome UX, используется набор данных за июнь 2024 года (202406).
      </p>

      <p>
        Дополнительную информацию о наборе данных можно найти в руководстве <a hreflang="ru" href="https://developer.chrome.com/docs/crux/guides/bigquery">Использование отчета Chrome UX в BigQuery</a> на сайте <a hreflang="ru" href="https://developer.chrome.com">developer.chrome.com</a>.
      </p>
    </section>

    <section>
      <h3 id="blink-features"><a href="#blink-features" class="anchor-link">Blink Features</a></h3>

      <p>
        <a href="https://chromium.googlesource.com/chromium/src/+/HEAD/docs/use_counter_wiki.md">Blink Features</a> — это индикаторы, которые Chrome помечает каждый раз, когда обнаруживает использование определенной функции веб-платформы.
      </p>

      <p>
        Мы используем данные Blink Features, чтобы взглянуть на внедрение функций с другой стороны. Эти данные особенно полезны для разграничения функций, реализованных на странице, и функций, которые действительно используются.
      </p>

      <p>
        Функции Blink регистрируются <a href="#webpagetest">WebPageTest</a> в рамках нашего регулярного тестирования.
      </p>
    </section>

    <section>
      <h3 id="third-party-web"><a href="#third-party-web" class="anchor-link">Third Party Web</a></h3>

      <p>
        <a hreflang="ru" href="https://www.thirdpartyweb.today/">Third Party Web</a> исследовательский проект <a href="/ru/2024/contributors#patrickhulce">Патрика Халса</a>, автора главы <a href="/ru/2024/third-parties">Третьи стороны»</a>, в котором используются данные HTTP Archive и Lighthouse для выявления и анализа влияния сторонних ресурсов на Web.
      </p>

      <p>
        Домены считаются сторонним поставщиком, если они появляются как минимум на 50 уникальных страницах. Проект также группирует поставщиков по их соответствующим услугам в категориях, таких как реклама, аналитика и социальные сети.
      </p>

      <p>
        В нескольких главах Web Almanac используются домены и категории из этого набора данных для понимания влияния третьих сторон.
      </p>
    </section>

    <section>
      <h3 id="rework-css"><a href="#rework-css" class="anchor-link">Rework CSS</a></h3>

      <p>
        <a hreflang="ru" href="https://github.com/reworkcss/css">Rework CSS</a> — это парсер CSS на основе JavaScript. Он берет целые таблицы стилей и создает объект в кодировке JSON, различающий каждое отдельное правило стиля, селектор, директиву и значение. Подробнее об интеграции с набором данных HTTP Archive в BigQuery см. в <a hreflang="ru" href="https://discuss.httparchive.org/t/analyzing-stylesheets-with-a-js-based-parser/1683">'этой ветке'</a>.
      </p>
    </section>

    <section>
        <h4 id="parsel"><a href="#parsel" class="anchor-link">Parsel</a></h4>

        <p>
            <a hreflang="ru" href="https://projects.verou.me/parsel/">Parsel</a> — это парсер селекторов CSS и калькулятор спецификации, изначально написанный руководителем отдела <a href="/ru/2024/css"> CSS 2020 года</a><a href="/ru/2024/contributors#LeaVerou">Леей Веру</a> с открытым исходным кодом как отдельная библиотека. Он широко используется во всех метриках CSS, которые относятся к селекторам и специфичности.
        </p>
    </section>

    <section>
      <h2 id="process"><a href="#process" class="anchor-link">Аналитический процесс</a></h2>

      <p>
        На планирование и реализацию Web Almanac ушло около года, включая координацию более сотни <a href="/ru/2024/contributors">участников</a> веб-сообщества. В этом разделе описывается, почему мы выбрали главы, которые вы видите в Web Almanac, как запрашивались их показатели и как они интерпретировались.
      </p>
    </section>

    <section>
      <h3 id="planning"><a href="#planning" class="anchor-link">Планирование</a></h3>

      <p>
        Web Almanac 2024 года стартовал в марте 2024 года с <a href="https://x.com/nrllah/status/1764588403792781823">призыва к соавторам</a>. Мы инициировали проект с теми же главами из предыдущих лет, и сообщество предложило дополнительные темы, которые стали одной из новых глав в этом году: <a href="/ru/2024/cookies">Файлы cookie</a>.
      </p>

      <p>
        Как мы <a href="../2019/methodology#brainstorming"> заявили в Методологии первого года</a>:
      </p>

      <blockquote>
        Одной из чёткой и конкретной целью будущих изданий Web Almanac является ещё большее вовлечение в него представителей меньшинств в качестве авторов и рецензентов.
      </blockquote>

      <p>
        С этой целью в этом году мы продолжили <a href="https://github.com/HTTPArchive/almanac.httparchive.org/discussions/2165">процесс отбора авторов</a>:
      </p>

      <ul>
        <li>
          Предыдущим авторам специально не рекомендовалось писать снова, чтобы освободить место для различных точек зрения.
        </li>
        <li>
          Всех, кто поддерживает авторов 2024 года, попросили быть особенно внимательными и не выдвигать людей, которые выглядят или думают одинаково.
        </li>
        <li>
          Руководители проекта рассмотрели все кандидатуры авторов и постарались выбрать авторов, которые привнесут новые перспективы и усилят голоса недостаточно представленных групп в сообществе.
        </li>
      </ul>

      <p>
        Мы надеемся, что в будущем этот процесс будет совершенствоваться, чтобы сделать Web Almanac более разнообразным и инклюзивным проектом с участниками из всех слоев общества.
      </p>
    </section>

    <section>
      <h3 id="analysis"><a href="#analysis" class="anchor-link">Анализ</a></h3>

      <p>
        В апреле и мае 2024 года аналитики данных работали с авторами и рецензентами, чтобы составить список метрик, которые необходимо будет запросить для каждой главы. В некоторых случаях были созданы <a hreflang="ru" href="https://github.com/HTTPArchive/custom-metrics">пользовательские метрики</a>, чтобы заполнить пробелы в наших аналитических возможностях.
      </p>

      <p>
        В течение мая  2024 года HTTP Archive просканировал несколько миллионов веб-сайтов, собирая метаданные для использования в Web Almanac. Эти результаты были подвергнуты постобработке и сохранены в <a href="https://console.cloud.google.com/bigquery?p=httparchive&d=almanac&page=dataset">BigQuery</a>.
      </p>

      <p>
        На пятом году работы мы смогли обновить и повторно использовать запросы, написанные предыдущими аналитиками. Тем не менее было много новых метрик, которые нужно было написать с нуля. Вы можете просмотреть все запросы по годам и главам в нашем <a hreflang="ru" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2024">репозитории запросов</a> с открытым исходным кодом на GitHub.
      </p>
    </section>

    <section>
      <h3 id="interpretation"><a href="#interpretation" class="anchor-link">Обработка</a></h3>

      <p>
        Авторы работали с аналитиками, чтобы правильно интерпретировать результаты и сделать соответствующие выводы. При написании соответствующих глав авторы опирались на эти статистические данные, чтобы подкрепить свое представление о состоянии Web. Рецензенты сотрудничали с авторами, чтобы добиться правильности анализа с технической точки зрения.
      </p>

      <p>
        Чтобы сделать результаты более понятными для читателей, веб-разработчики и аналитики визуализировали их. Некоторые визуализации для большой ясности были упрощены. Например, вместо того, чтобы показывать полное распределение, показывается только несколько процентилей. Если не указано иное, все распределения суммируются с использованием процентилей, прежде всего медианы (50-й перцентиль), а не средних значений.
      </p>

      <p>
        Наконец, редакторы просмотрели главы, чтобы исправить простые грамматические ошибки и добиться согласованности во время чтения.
      </p>
    </section>

    <section>
      <h2 id="looking-ahead"><a href="#looking-ahead" class="anchor-link">Перспективы на будущее</a></h2>

      <p>
        Выпуск Web Almanac 2024 года - пятый в рамках ежегодной традиции (в 2023 году мы сделали перерыв) веб-сообщества,  которая заключается в самоанализе и стремлении к позитивным изменениям. Достижение этой точки стало монументальным трудом благодаря многим <a href="/ru/2024/contributors">самоотверженным участникам</a>, и мы будем использовать как можно эффективнее результаты этой работы, чтобы сделать будущие выпуски ещё лучше.
      </p>
    </section>
