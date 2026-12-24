---
#See https://github.com/HTTPArchive/almanac.httparchive.org/wiki/Authors'-Guide#metadata-to-add-at-the-top-of-your-chapters
title: التجارة الإلكترونية
description: يستعرض هذا الفصل اتجاهات التجارة الإلكترونية، من انتشار المنصات ومؤشرات أداء الويب الأساسية ومقاييس Lighthouse إلى وسائل الدفع والفروق بين المناطق. ويوضح كيف تتصدر منصات مثل WooCommerce وShopify بينما تنمو منصات أحدث في أسواق بعينها.
hero_alt: صورة رئيسية لشخصية من Web Almanac عند صندوق الدفع في متجر، تنقل السلع من سلة التسوق إلى السير المتحرك بينما تدفع شخصية أخرى ببطاقة ائتمان.
authors: [AmandeepSingh]
reviewers: [tunetheweb]
analysts: [AmandeepSingh]
editors: [tunetheweb]
translators: [arabyhost]
results: https://docs.google.com/spreadsheets/d/1tbbH4q4wzj4bpTj8ctRJ_8-NyS5KPBBcNInkemfxcR8
AmandeepSingh_bio: يطوّر Amandeep Singh للويب منذ عام 2009، ويكتب عن تطوير الواجهات الأمامية وتصميم واجهات المستخدم وتجربته وShopify وBigCommerce وWordPress والبرمجة في <a hreflang="en" href="https://byaman.com/">byaman.com</a>. وهو كاتب وموجّه ومتحدث.
featured_quote: رغم تنوع منصات التجارة الإلكترونية وتوزعها على مزوّدين مختلفين، تهيمن قلة من الجهات الكبرى على تقنيات مثل أنظمة الدفع.
featured_stat_1: 19%
featured_stat_label_1: من مواقع الهاتف المحمول متاجر إلكترونية
featured_stat_2: 44%
featured_stat_label_2: من متاجر الهاتف المحمول مبنية على WooCommerce
featured_stat_3: 3.5%
featured_stat_label_3: من مواقع الهاتف المحمول تتيح الدفع عبر PayPal
doi: 10.5281/zenodo.18258559
---

## مقدمة

لم تعد التجارة الإلكترونية حالة خاصة على الويب، بل _هي_ الويب. ففي عام 2025 تبدأ رحلة الشراء في نتائج البحث ومنصات التواصل الاجتماعي والبث المباشر، وتستمر في المساعدات الصوتية وتطبيقات المراسلة والشاشات التي نتابعها من بُعد مثل التلفاز الذكي، ويمكن على نحو متزايد أن يُتمّها وكلاء ذكاء اصطناعي ينوبون عن المتسوق. ما زال موقع التجارة الإلكترونية متجرًا على الإنترنت يبيع منتجات مادية أو رقمية، لكنه صار اليوم نقطة التقاء صفحات المنتجات والدفع والأداء وإتاحة الوصول والثقة.

عند بناء متجر إلكتروني، هناك بضعة نماذج شائعة للمنصات:

1. منصات **البرمجيات كخدمة (SaaS)** (مثل Shopify) تقلل المعرفة التقنية اللازمة لتشغيل المتجر، إذ تتحكم هي في الشيفرة البرمجية وتتولى الاستضافة نيابة عنك.
2. حلول **المنصة كخدمة (PaaS)** (مثل Adobe Commerce / Magento) توفر حزمة تقنية وبيئة استضافة مُحسَّنتين، مع إبقاء الوصول الكامل إلى الشيفرة متاحًا.
3. المنصات **ذاتية الاستضافة** (مثل WooCommerce وOpenCart) تعمل على بنية تحتية يديرها التاجر أو الوكالة التي يتعامل معها.
4. المنصات **منفصلة الواجهة (Headless) أو القائمة على واجهات البرمجة أولًا (API‑first)** (مثل Commercetools وMedusa) تقدم الواجهة الخلفية للتجارة كخدمة، بينما يملك التاجر تجربة الواجهة الأمامية واستضافتها.
5. طبقات **التجارة عبر الوكلاء (التجارة المهيأة للوكلاء)** تعمل بجانب واجهة المتجر (أو فوقها)، وهي بيانات منظَّمة للمنتجات والمخزون والسياسات والهوية ومسارات الدفع، تُتاح عبر واجهات برمجة ومعايير حتى يستطيع المساعدون ووكلاء الذكاء الاصطناعي اكتشاف المنتجات وتنفيذ عمليات الشراء بأمان، بموافقة واضحة من المستخدم وضوابط تحكمها.

قد تندرج المنصة الواحدة تحت أكثر من فئة. فبعض المزوّدين مثلًا يقدمون خيارات SaaS وPaaS وذاتية الاستضافة معًا، وكثير من المتاجر منفصلة الواجهة ما زال يعتمد في داخله على واجهات خلفية من نوع SaaS. والعوامل المهمة هنا هي مَن يتحكم في الاستضافة، ومَن يتحكم في بيئة التشغيل ومسار الترقية، ومقدار الحرية المتاحة لك في تغيير الواجهتين الأمامية والخلفية.

## اكتشاف المنصات

استخدمنا أداة تُسمى Wappalyzer لاكتشاف التقنيات التي تستخدمها المواقع. وتستطيع هذه الأداة اكتشاف منصات التجارة الإلكترونية وأنظمة إدارة المحتوى وأطر عمل JavaScript وأدوات التحليلات وغيرها.

في هذا التحليل، عددنا الموقع متجرًا إلكترونيًا إذا اكتشفنا أحد أمرين:

- استخدام منصة تجارة إلكترونية معروفة، أو
- استخدام تقنية تدل بقوة على وجود متجر إلكتروني (مثل التحليلات المحسَّنة للتجارة الإلكترونية).

### حدود التعرف على مواقع التجارة الإلكترونية

لمنهجيتنا حدود تؤثر في الدقة.

- لا يمكننا التعرف على موقع التجارة الإلكترونية إلا إذا اكتشف Wappalyzer منصة تجارة إلكترونية أو إشارة قوية عليها.
- اكتشاف معالج دفع وحده (مثل PayPal) لا يكفي لتصنيف الموقع متجرًا إلكترونيًا، لأن مواقع كثيرة ليست متاجر تستقبل مدفوعات أيضًا.
- إذا كان المتجر مستضافًا في مجلد فرعي فقد لا نلتقطه. فنحن نزحف إلى الصفحة الرئيسية وصفحة أخرى واحدة (أكبر رابط داخلي) لكل موقع ولكل نوع جهاز (الحاسوب المكتبي والهاتف المحمول).
- المتاجر منفصلة الواجهة تصعّب اكتشاف المنصة، لأن البصمات المعتادة في HTML وJS كثيرًا ما تختفي.
- قد تتأثر الاتجاهات الظاهرة بتحسن أدوات الاكتشاف أو تراجعها، لا بتحولات القطاع وحدها.
- لموقع الزحف الجغرافي أثره، فقد تختلف النتائج عندما تعيد المواقع توجيه الزائر بحسب مكانه.
- مجموعة المواقع التي ندرسها مأخوذة من منظومة بيانات Chrome الميدانية، ولذلك تميل إلى المواقع التي يزورها مستخدمو Chrome.

## الانتشار العام

{{ figure_markup(
  caption="نسبة صفحات الهاتف المحمول التي هي مواقع تجارة إلكترونية.",
  content="19.2%",
  classes="big-number",
  sheets_gid="1784928999",
  sql_file="counts.sql"
  )
}}

في بيانات عام 2025، وجدنا أن 19.9% من جميع مواقع الحاسوب المكتبي التي حللناها و19.2% من جميع مواقع الهاتف المحمول هي مواقع تجارة إلكترونية.

هذا الرقم وحده أول تذكير بأن التجارة الإلكترونية ليست مجرد «قطاع»، بل شريحة كبيرة مما يراه المستخدمون الحقيقيون على الويب المفتوح.

### الانتشار بحسب الترتيب

بوجه عام، يزيد احتمال أن تكون المواقع الأكثر شعبية مبنية باحتراف ومحسَّنة بعناية ومدعومة بميزانيات أكبر.

{{ figure_markup(
  image="adoption-by-rank.png",
  caption="انتشار التجارة الإلكترونية بحسب الترتيب.",
  description="رسم بياني بالأعمدة يوضح كيف يتفاوت انتشار منصات التجارة الإلكترونية تفاوتًا كبيرًا بحسب ترتيب الموقع عالميًا من حيث الزيارات. الانتشار في أدنى مستوياته بين أكثر 1,000 موقع زيارة بنسبة 1% فقط، ثم يرتفع باطراد كلما اتسع النطاق ليشمل مواقع أقل زيارة، حتى يبلغ ذروته عند 22% للحاسوب المكتبي و21% للهاتف المحمول ضمن أول 10 ملايين موقع. وفي جميع فئات الترتيب يبقى الانتشار على الحاسوب المكتبي أعلى منه على الهاتف المحمول بنقطة أو نقطتين مئويتين.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vRlrzXpWshCjsSpSxJnhK5A732UtlRUtWfbtSt39JlV1rbI1YRoA1fRLWUr05vJBKNsS-i7ReTMudhN/pubchart?oid=1753144638&format=interactive",
  sheets_gid="1784928999",
  sql_file="counts.sql"
  )
}}

النمط ثابت:

- ترتفع نسبة المتاجر الإلكترونية كلما أضفنا مواقع أقل شعبية.
- في قمة الويب (أول 1,000 موقع) توجد التجارة الإلكترونية، لكنها نادرة.
- تزداد النسبة مع كل فئة من فئات الترتيب.
- عند الوصول إلى أول 10 ملايين موقع، يكون موقع واحد من كل خمسة مواقع تقريبًا متجرًا إلكترونيًا.

### اتجاه الانتشار

{{ figure_markup(
  image="adoption-by-year.png",
  caption="انتشار التجارة الإلكترونية بحسب السنة.",
  description="رسم بياني بالأعمدة يوضح الانتشار العام للتجارة الإلكترونية عبر السنوات. بين عامي 2024 و2025 بقيت نسبة مواقع الحاسوب المكتبي المصنفة متاجر إلكترونية ثابتة عند 20%، كما استقرت النسبة على الهاتف المحمول عند 19%. ويأتي ذلك بعد فترة من التوسع التدريجي منذ عام 2022، حين بدأت النسبة عند 17% على النوعين.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vRlrzXpWshCjsSpSxJnhK5A732UtlRUtWfbtSt39JlV1rbI1YRoA1fRLWUr05vJBKNsS-i7ReTMudhN/pubchart?oid=1949187093&format=interactive",
  sheets_gid="1784928999",
  sql_file="counts.sql"
  )
}}

بالنظر إلى الاتجاه عبر الزمن، نرى زيادة تدريجية سنة بعد سنة.

## الحصة السوقية للمنصات

على الحاسوب المكتبي والهاتف المحمول معًا، يبقى مشهد المنصات مركَّزًا في القمة، فمجموعة صغيرة من الأنظمة تستحوذ على أغلب المتاجر المكتشفة، بينما يملأ البقية ذيل طويل من المنصات المتخصصة والإقليمية.

توضح الجداول التالية حصة كل منصة من مواقع التجارة الإلكترونية المكتشفة (الحصة السوقية للمنصة)، ومعدل ظهورها بين جميع المواقع في بياناتنا.

<figure>
  <table>
    <thead>
      <tr>
        <th>المنصة</th>
        <th>% من مواقع التجارة الإلكترونية</th>
        <th>% من جميع المواقع</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>WooCommerce</td>
        <td class="numeric">35.4%</td>
        <td class="numeric">7.1%</td>
      </tr>
      <tr>
        <td>Shopify</td>
        <td class="numeric">21.5%</td>
        <td class="numeric">4.3%</td>
      </tr>
      <tr>
        <td>Squarespace Commerce</td>
        <td class="numeric">9.1%</td>
        <td class="numeric">1.8%</td>
      </tr>
      <tr>
        <td>Wix eCommerce</td>
        <td class="numeric">7.8%</td>
        <td class="numeric">1.6%</td>
      </tr>
      <tr>
        <td>PrestaShop</td>
        <td class="numeric">3.2%</td>
        <td class="numeric">0.6%</td>
      </tr>
      <tr>
        <td>1C-Bitrix</td>
        <td class="numeric">2.2%</td>
        <td class="numeric">0.5%</td>
      </tr>
      <tr>
        <td>Magento</td>
        <td class="numeric">2.1%</td>
        <td class="numeric">0.4%</td>
      </tr>
      <tr>
        <td>OpenCart</td>
        <td class="numeric">1.1%</td>
        <td class="numeric">0.2%</td>
      </tr>
      <tr>
        <td>Cafe24</td>
        <td class="numeric">1.0%</td>
        <td class="numeric">0.2%</td>
      </tr>
      <tr>
        <td>BigCommerce</td>
        <td class="numeric">0.8%</td>
        <td class="numeric">0.2%</td>
      </tr>
    </tbody>
  </table>
  <figcaption>
    {{ figure_link(
      caption="أكثر منصات التجارة الإلكترونية انتشارًا على الحاسوب المكتبي.",
      sheets_gid="1752605080",
      sql_file="top_ecommerce.sql",
    ) }}
  </figcaption>
</figure>

<figure>
  <table>
    <thead>
      <tr>
        <th>المنصة</th>
        <th>% من مواقع التجارة الإلكترونية</th>
        <th>% من جميع المواقع</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>WooCommerce</td>
        <td class="numeric">44.4%</td>
        <td class="numeric">7.0%</td>
      </tr>
      <tr>
        <td>Shopify</td>
        <td class="numeric">25.3%</td>
        <td class="numeric">4.0%</td>
      </tr>
      <tr>
        <td>Wix eCommerce</td>
        <td class="numeric">11.1%</td>
        <td class="numeric">1.8%</td>
      </tr>
      <tr>
        <td>Squarespace Commerce</td>
        <td class="numeric">9.9%</td>
        <td class="numeric">1.6%</td>
      </tr>
      <tr>
        <td>PrestaShop</td>
        <td class="numeric">3.7%</td>
        <td class="numeric">0.6%</td>
      </tr>
      <tr>
        <td>1C-Bitrix</td>
        <td class="numeric">3.3%</td>
        <td class="numeric">0.5%</td>
      </tr>
      <tr>
        <td>Magento</td>
        <td class="numeric">2.2%</td>
        <td class="numeric">0.3%</td>
      </tr>
      <tr>
        <td>OpenCart</td>
        <td class="numeric">1.4%</td>
        <td class="numeric">0.2%</td>
      </tr>
      <tr>
        <td>Tiendanube</td>
        <td class="numeric">1.0%</td>
        <td class="numeric">0.2%</td>
      </tr>
      <tr>
        <td>Square Online</td>
        <td class="numeric">0.9%</td>
        <td class="numeric">0.1%</td>
      </tr>
    </tbody>
  </table>
  <figcaption>
    {{ figure_link(
      caption="أكثر منصات التجارة الإلكترونية انتشارًا على الهاتف المحمول.",
      sheets_gid="1752605080",
      sql_file="top_ecommerce.sql",
    ) }}
  </figcaption>
</figure>

### الاتجاهات منذ عام 2024

إذا نظرنا إلى السنوات القليلة الماضية من مسافة أبعد، فالقصة ليست قصة انقلاب في السوق بقدر ما هي تركّز بطيء

- يبقى WooCommerce أكبر منظومة، وقد ظل ثابتًا تقريبًا (نحو 36% من مواقع التجارة الإلكترونية في 2024 و36% في 2025).
- يواصل Shopify كسب حصة أكبر (من نحو 20% إلى 21%).
- يُعد Wix eCommerce الأسرع صعودًا بين الخمسة الأوائل (من نحو 7% إلى 8%).
- يواصل PrestaShop تراجع حصته (من نحو 4% إلى 3%).

بعبارة أخرى، تزداد الخيارات الافتراضية رسوخًا، وتضطر منظومات المصدر المفتوح الأصغر إلى المنافسة بقوة أكبر في تجربة المطوّر وسهولة الاستضافة والأداء الجاهز من البداية.

### أبرز المنصات بحسب الفئة

لكل فئة من فئات الترتيب منصاتها المتصدرة.

<figure>
  <table>
    <thead>
      <tr>
        <th>الترتيب</th>
        <th>أول 1,000</th>
        <th>أول 10,000</th>
        <th>أول 100,000</th>
        <th>أول 1,000,000</th>
        <th>أول 10,000,000</th>
        <th>الكل</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="numeric">1</td>
        <td>Amazon Webstore</td>
        <td>Amazon Webstore</td>
        <td>Shopify</td>
        <td>Shopify</td>
        <td>WooCommerce</td>
        <td>WooCommerce</td>
      </tr>
      <tr>
        <td class="numeric">2</td>
        <td>Magento</td>
        <td>Salesforce Commerce Cloud</td>
        <td>Magento</td>
        <td>WooCommerce</td>
        <td>Shopify</td>
        <td>Shopify</td>
      </tr>
      <tr>
        <td class="numeric">3</td>
        <td>Pattern by Etsy</td>
        <td>SAP Commerce Cloud</td>
        <td>Salesforce Commerce Cloud</td>
        <td>Magento</td>
        <td>Squarespace Commerce</td>
        <td>Squarespace Commerce</td>
      </tr>
      <tr>
        <td class="numeric">4</td>
        <td></td>
        <td>Magento</td>
        <td>Amazon Webstore</td>
        <td>PrestaShop</td>
        <td>PrestaShop</td>
        <td>Wix eCommerce</td>
      </tr>
      <tr>
        <td class="numeric">5</td>
        <td></td>
        <td>Shopify</td>
        <td>WooCommerce</td>
        <td>1C-Bitrix</td>
        <td>Wix eCommerce</td>
        <td>PrestaShop</td>
      </tr>
    </tbody>
  </table>
  <figcaption>
    {{ figure_link(
      caption="أبرز المنصات بحسب فئة الترتيب (الحاسوب المكتبي).",
      sheets_gid="301153684",
      sql_file="top_vendors_crux_rank.sql",
    ) }}
  </figcaption>
</figure>

<figure>
  <table>
    <thead>
      <tr>
        <th>الترتيب</th>
        <th>أول 1,000</th>
        <th>أول 10,000</th>
        <th>أول 100,000</th>
        <th>أول 1,000,000</th>
        <th>أول 10,000,000</th>
        <th>الكل</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="numeric">1</td>
        <td>Magento</td>
        <td>Amazon Webstore</td>
        <td>Shopify</td>
        <td>Shopify</td>
        <td>WooCommerce</td>
        <td>WooCommerce</td>
      </tr>
      <tr>
        <td class="numeric">2</td>
        <td>Amazon Webstore</td>
        <td>Salesforce Commerce Cloud</td>
        <td>Magento</td>
        <td>WooCommerce</td>
        <td>Shopify</td>
        <td>Shopify</td>
      </tr>
      <tr>
        <td class="numeric">3</td>
        <td>Pattern by Etsy</td>
        <td>SAP Commerce Cloud</td>
        <td>Salesforce Commerce Clous</td>
        <td>Magento</td>
        <td>Squarespace Commerce</td>
        <td>Wix eCommerce</td>
      </tr>
      <tr>
        <td class="numeric">4</td>
        <td></td>
        <td>Magento</td>
        <td>Amazon Webstore</td>
        <td>PrestaShop</td>
        <td>PrestaShop</td>
        <td>Squarespace Commerce</td>
      </tr>
      <tr>
        <td class="numeric">5</td>
        <td></td>
        <td>Shopify</td>
        <td>WooCommerce</td>
        <td>1C-Bitrix</td>
        <td>Wix eCommerce</td>
        <td>PrestaShop</td>
      </tr>
    </tbody>
  </table>
  <figcaption>
    {{ figure_link(
      caption="أبرز المنصات بحسب فئة الترتيب (الهاتف المحمول).",
      sheets_gid="301153684",
      sql_file="top_vendors_crux_rank.sql",
    ) }}
  </figcaption>
</figure>

- في أعلى المراتب تظهر منظومات المؤسسات الكبرى والحلول المصممة خصيصًا بمعدل أكبر.
- وعلى الويب الأوسع، يهيمن الفائزون في الذيل الطويل (وخصوصًا WooCommerce) من حيث العدد.

### أبرز المنصات بحسب المنطقة الجغرافية

تتغير هيمنة المنصات من منطقة إلى أخرى بسبب اللغة وقنوات الدفع المحلية وشبكات الوكالات والحضور التاريخي للمزوّدين.

{{ figure_markup(
  image="top-ecommerce-platform-by-country.png",
  caption="المنصة المتصدرة في كل بلد عام 2025.",
  description="خريطة توضح أكثر منصات التجارة الإلكترونية انتشارًا في كل بلد عام 2025. يتصدر WooCommerce في أغلب المناطق، ويتصدر Shopify و1C-Bitrix في عدة أسواق، إلى جانب منصات رائدة إقليميًا مثل Tiendanube وShoptet وCafe24 وسلة (Salla).",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vRlrzXpWshCjsSpSxJnhK5A732UtlRUtWfbtSt39JlV1rbI1YRoA1fRLWUr05vJBKNsS-i7ReTMudhN/pubchart?oid=571594362&format=interactive",
  sheets_gid="2084734046",
  sql_file="top_shopsystem_by_geo.sql"
  )
}}

تحتل المنصات الثلاث الرائدة المرتبة الأولى في أغلب البلدان: WooCommerce (بنفسجي) وShopify (أخضر) و1C-Bitrix (أحمر).

- على الحاسوب المكتبي، WooCommerce هو المنصة الأكثر انتشارًا في 42 من أصل 59 منطقة جغرافية في عرضنا على مستوى البلدان (باستثناء المجموع الكلي ALL).
- وعلى الهاتف المحمول يتصدر WooCommerce بفارق أوضح: 71 من أصل 89 (باستثناء المجموع الكلي ALL).

وهناك أيضًا استثناءات إقليمية لافتة:

- يتصدر 1C‑Bitrix في أجزاء من أوروبا الشرقية وآسيا الوسطى (مثل روسيا الاتحادية وبيلاروسيا وكازاخستان وقيرغيزستان).
- يبرز Tiendanube في الأرجنتين.
- يظهر Shoptet متصدرًا في التشيك.
- يتصدر Cafe24 في كوريا الجنوبية.
- تحضر سلة (Salla) بقوة في المملكة العربية السعودية.

## مؤشرات أداء الويب الأساسية في التجارة الإلكترونية

مواقع التجارة الإلكترونية شديدة الحساسية للأداء، لأن أثر كل ثانية إضافية يتراكم: فبطء صفحات الأقسام يقلل مشاهدات المنتجات، وبطء صفحات المنتجات يقلل الإضافة إلى السلة، وبطء خطوات الدفع يقلل إتمام الشراء.

نستخدم القياسات الميدانية لمؤشرات أداء الويب الأساسية (Core Web Vitals أو CWV) لتلخيص تجربة المستخدمين الحقيقيين:

- **LCP (سرعة عرض أكبر جزء من المحتوى على الصفحة، Largest Contentful Paint):** يقيس أداء _التحميل_، أي سرعة ظهور المحتوى الرئيسي. وفي التجارة الإلكترونية يرتبط غالبًا بالصورة الرئيسية وشبكة المنتجات وملفات CSS وJS الحرجة التي تعطل العرض.
- **INP (مدى استجابة الصفحة لتفاعلات المستخدم، Interaction to Next Paint):** يقيس _سرعة الاستجابة_، أي التأخير بين فعل المستخدم (لمسة أو نقرة) والتحديث المرئي التالي. وهو يتأثر بشيفرة JavaScript الثقيلة ووسوم الجهات الخارجية والتزاحم على الخيط الرئيسي.
- **CLS (متغيّرات التصميم التراكمية، Cumulative Layout Shift):** يقيس _الثبات المرئي_، أي مقدار تحرك المحتوى أثناء تحميل الصفحة. وله أهمية خاصة في التجارة الإلكترونية، لأن صور المنتجات المتأخرة وأدوات التخصيص والشرائط الترويجية قد تسبب نقرات خاطئة.

يُعد الموقع «جيدًا» في مؤشرات أداء الويب الأساسية عندما يحقق الحدود الثلاثة كلها.

{{ figure_markup(
  image="top-ecommerce-passes-cwv-rates.png",
  caption="معدلات اجتياز مؤشرات أداء الويب الأساسية لأبرز منصات التجارة الإلكترونية.",
  description="رسم بياني بالأعمدة يوضح نسبة مواقع التجارة الإلكترونية على الحاسوب المكتبي ذات مؤشرات أداء الويب الأساسية الجيدة في المنصات الرائدة عام 2025.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vRlrzXpWshCjsSpSxJnhK5A732UtlRUtWfbtSt39JlV1rbI1YRoA1fRLWUr05vJBKNsS-i7ReTMudhN/pubchart?oid=1694550596&format=interactive",
  sheets_gid="755277706",
  sql_file="core_web_vitals_by_platform.sql",
  width="600",
  height="525"
  )
}}

### مؤشرات أداء الويب الأساسية بحسب المنصة

<figure>
  <table>
    <thead>
      <tr>
        <th>المنصة</th>
        <th>عدد المواقع</th>
        <th>LCP جيد</th>
        <th>INP جيد</th>
        <th>CLS جيد</th>
        <th>CWV جيدة</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>WooCommerce</td>
        <td class="numeric">394,462</td>
        <td class="numeric">45%</td>
        <td class="numeric">99%</td>
        <td class="numeric">68%</td>
        <td class="numeric">33%</td>
      </tr>
      <tr>
        <td>Shopify</td>
        <td class="numeric">289,885</td>
        <td class="numeric">92%</td>
        <td class="numeric">99%</td>
        <td class="numeric">82%</td>
        <td class="numeric">76%</td>
      </tr>
      <tr>
        <td>Squarespace Commerce</td>
        <td class="numeric">80,900</td>
        <td class="numeric">90%</td>
        <td class="numeric">100%</td>
        <td class="numeric">78%</td>
        <td class="numeric">69%</td>
      </tr>
      <tr>
        <td>Wix eCommerce</td>
        <td class="numeric">55,706</td>
        <td class="numeric">77%</td>
        <td class="numeric">99%</td>
        <td class="numeric">91%</td>
        <td class="numeric">70%</td>
      </tr>
      <tr>
        <td>PrestaShop</td>
        <td class="numeric">45,256</td>
        <td class="numeric">74%</td>
        <td class="numeric">99%</td>
        <td class="numeric">72%</td>
        <td class="numeric">54%</td>
      </tr>
      <tr>
        <td>Magento</td>
        <td class="numeric">36,988</td>
        <td class="numeric">59%</td>
        <td class="numeric">99%</td>
        <td class="numeric">55%</td>
        <td class="numeric">36%</td>
      </tr>
      <tr>
        <td>1C-Bitrix</td>
        <td class="numeric">31,150</td>
        <td class="numeric">86%</td>
        <td class="numeric">99%</td>
        <td class="numeric">80%</td>
        <td class="numeric">68%</td>
      </tr>
      <tr>
        <td>OpenCart</td>
        <td class="numeric">14,452</td>
        <td class="numeric">87%</td>
        <td class="numeric">99%</td>
        <td class="numeric">80%</td>
        <td class="numeric">70%</td>
      </tr>
      <tr>
        <td>Cafe24</td>
        <td class="numeric">13,661</td>
        <td class="numeric">98%</td>
        <td class="numeric">100%</td>
        <td class="numeric">46%</td>
        <td class="numeric">45%</td>
      </tr>
      <tr>
        <td>BigCommerce</td>
        <td class="numeric">12,376</td>
        <td class="numeric">91%</td>
        <td class="numeric">99%</td>
        <td class="numeric">60%</td>
        <td class="numeric">55%</td>
      </tr>
    </tbody>
  </table>
  <figcaption>
    {{ figure_link(
      caption="نسب المواقع الجيدة في مؤشرات أداء الويب الأساسية لأبرز منصات التجارة الإلكترونية (الحاسوب المكتبي).",
      sheets_gid="755277706",
      sql_file="core_web_vitals_by_platform.sql",
    ) }}
  </figcaption>
</figure>

<figure>
  <table>
    <thead>
      <tr>
        <th>المنصة</th>
        <th>عدد المواقع</th>
        <th>LCP جيد</th>
        <th>INP جيد</th>
        <th>CLS جيد</th>
        <th>CWV جيدة</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>WooCommerce</td>
        <td class="numeric">995,782</td>
        <td class="numeric">39%</td>
        <td class="numeric">88%</td>
        <td class="numeric">85%</td>
        <td class="numeric">35%</td>
      </tr>
      <tr>
        <td>Shopify</td>
        <td class="numeric">567,932</td>
        <td class="numeric">86%</td>
        <td class="numeric">90%</td>
        <td class="numeric">92%</td>
        <td class="numeric">76%</td>
      </tr>
      <tr>
        <td>Wix eCommerce</td>
        <td class="numeric">234,055</td>
        <td class="numeric">76%</td>
        <td class="numeric">85%</td>
        <td class="numeric">95%</td>
        <td class="numeric">66%</td>
      </tr>
      <tr>
        <td>Squarespace Commerce</td>
        <td class="numeric">209,650</td>
        <td class="numeric">76%</td>
        <td class="numeric">96%</td>
        <td class="numeric">89%</td>
        <td class="numeric">69%</td>
      </tr>
      <tr>
        <td>PrestaShop</td>
        <td class="numeric">87,486</td>
        <td class="numeric">65%</td>
        <td class="numeric">89%</td>
        <td class="numeric">81%</td>
        <td class="numeric">50%</td>
      </tr>
      <tr>
        <td>1C-Bitrix</td>
        <td class="numeric">76,080</td>
        <td class="numeric">71%</td>
        <td class="numeric">71%</td>
        <td class="numeric">86%</td>
        <td class="numeric">50%</td>
      </tr>
      <tr>
        <td>Magento</td>
        <td class="numeric">50,983</td>
        <td class="numeric">52%</td>
        <td class="numeric">87%</td>
        <td class="numeric">64%</td>
        <td class="numeric">35%</td>
      </tr>
      <tr>
        <td>OpenCart</td>
        <td class="numeric">32,914</td>
        <td class="numeric">80%</td>
        <td class="numeric">93%</td>
        <td class="numeric">88%</td>
        <td class="numeric">68%</td>
      </tr>
      <tr>
        <td>Tiendanube</td>
        <td class="numeric">21,836</td>
        <td class="numeric">60%</td>
        <td class="numeric">95%</td>
        <td class="numeric">84%</td>
        <td class="numeric">51%</td>
      </tr>
        <tr>
        <td>Square Online</td>
        <td class="numeric">18,812</td>
        <td class="numeric">0%</td>
        <td class="numeric">39%</td>
        <td class="numeric">0%</td>
        <td class="numeric">0%</td>
      </tr>
    </tbody>
  </table>
  <figcaption>
    {{ figure_link(
      caption="نسب المواقع الجيدة في مؤشرات أداء الويب الأساسية لأبرز منصات التجارة الإلكترونية (الهاتف المحمول).",
      sheets_gid="755277706",
      sql_file="core_web_vitals_by_platform.sql",
    ) }}
  </figcaption>
</figure>

تتكرر بضعة أنماط:

- مؤشر INP قوي عمومًا على الحاسوب المكتبي في أغلب المنصات الكبرى، ما يشير إلى أن حزم JS الحديثة وتحسينات المتصفحات تساعد على سرعة الاستجابة.
- مؤشر LCP هو الفارق الأكبر، فالمنصات التي تقدم قوالب سريعة ومنظومة تطبيقات محكمة تحقق عادة نتائج أفضل.
- يتمتع WooCommerce بالانتشار، لا بالسرعة التلقائية، فمعدلات اجتيازه لمؤشرات أداء الويب الأساسية أقل من المنظومات القائمة على SaaS، وهذا يتسق مع قابليته غير المحدودة للتخصيص.

## Lighthouse

أداة Lighthouse هي أداة الفحص المخبري في HTTP Archive. وعلى خلاف مؤشرات أداء الويب الأساسية (وهي بيانات ميدانية)، تعمل في بيئة مضبوطة (جهاز محاكى، وشبكة ومعالج مقيدان) وتعطي درجات للأداء وإتاحة الوصول وتحسين محركات البحث وأفضل الممارسات:

- **الأداء**: درجة الأداء في Lighthouse درجة مخبرية (من 0 إلى 100) تلخص التحميل وسرعة الاستجابة وفق إعداد اختبار مضبوط. وأكثر ما تفيد فيه هو المقارنة النسبية بين المنصات.
- **إتاحة الوصول**: تعتمد هذه الدرجة على فحوص آلية (لا تستطيع كشف كل شيء)، لكنها مؤشر أساسي مفيد على المشكلات الشائعة مثل التسميات الناقصة والتباين الضعيف والدلالات غير الصحيحة.
- **تحسين محركات البحث (SEO)**: تعكس الدرجة أساسيات SEO التقنية (مثل العنوان والوصف وإشارات الزحف الأساسية). ومن الشائع أن تكون القيم الوسيطة مرتفعة، لأن اجتياز هذه الفحوص سهل.
- **أفضل الممارسات**: خليط من فحوص الأمان والموثوقية (HTTPS، وأنماط JS الآمنة، وواجهات البرمجة الحديثة). وكثيرًا ما تعكس الإعدادات الافتراضية للمنصة وجودة القالب.

تفيد Lighthouse في المقارنة بين مجموعات كبيرة من المواقع لأنها توحّد إعداد الاختبار، لكنها لن تطابق تمامًا ما يعيشه المستخدمون الحقيقيون، فالبيانات الميدانية تعكس المزيج الفعلي من الأجهزة والشبكات والمناطق وسلوك المستخدمين.

### وسيط درجات Lighthouse بحسب المنصة

<figure>
  <table>
    <thead>
      <tr>
        <th>المنصة</th>
        <th>% من جميع المواقع</th>
        <th>الأداء (الوسيط)</th>
        <th>إتاحة الوصول (الوسيط)</th>
        <th>SEO (الوسيط)</th>
        <th>أفضل الممارسات (الوسيط)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>WooCommerce</td>
        <td class="numeric">7.10%</td>
        <td class="numeric">61</td>
        <td class="numeric">87</td>
        <td class="numeric">92</td>
        <td class="numeric">78</td>
      </tr>
      <tr>
        <td>Shopify</td>
        <td class="numeric">4.32%</td>
        <td class="numeric">71</td>
        <td class="numeric">90</td>
        <td class="numeric">92</td>
        <td class="numeric">74</td>
      </tr>
      <tr>
        <td>Squarespace Commerce</td>
        <td class="numeric">1.84%</td>
        <td class="numeric">65</td>
        <td class="numeric">94</td>
        <td class="numeric">92</td>
        <td class="numeric">96</td>
      </tr>
      <tr>
        <td>Wix eCommerce</td>
        <td class="numeric">1.57%</td>
        <td class="numeric">88</td>
        <td class="numeric">96</td>
        <td class="numeric">100</td>
        <td class="numeric">78</td>
      </tr>
      <tr>
        <td>PrestaShop</td>
        <td class="numeric">0.64%</td>
        <td class="numeric">59</td>
        <td class="numeric">78</td>
        <td class="numeric">92</td>
        <td class="numeric">81</td>
      </tr>
      <tr>
        <td>1C-Bitrix</td>
        <td class="numeric">0.47%</td>
        <td class="numeric">58</td>
        <td class="numeric">75</td>
        <td class="numeric">92</td>
        <td class="numeric">59</td>
      </tr>
      <tr>
        <td>Magento</td>
        <td class="numeric">0.41%</td>
        <td class="numeric">60</td>
        <td class="numeric">78</td>
        <td class="numeric">92</td>
        <td class="numeric">74</td>
      </tr>
      <tr>
        <td>OpenCart</td>
        <td class="numeric">0.23%</td>
        <td class="numeric">63</td>
        <td class="numeric">79</td>
        <td class="numeric">91</td>
        <td class="numeric">78</td>
      </tr>
      <tr>
        <td>Cafe24</td>
        <td class="numeric">0.20%</td>
        <td class="numeric">39</td>
        <td class="numeric">69</td>
        <td class="numeric">85</td>
        <td class="numeric">56</td>
      </tr>
      <tr>
        <td>BigCommerce</td>
        <td class="numeric">0.15%</td>
        <td class="numeric">72</td>
        <td class="numeric">81</td>
        <td class="numeric">92</td>
        <td class="numeric">74</td>
      </tr>
    </tbody>
  </table>
  <figcaption>
    {{ figure_link(
      caption="درجات Lighthouse لأكثر منصات التجارة الإلكترونية انتشارًا (الحاسوب المكتبي).",
      sheets_gid="1765174321",
      sql_file="median_lighthouse_score_ecommsites.sql",
    ) }}
  </figcaption>
</figure>

<figure>
  <table>
    <thead>
      <tr>
        <th>المنصة</th>
        <th>% من جميع المواقع</th>
        <th>الأداء (الوسيط)</th>
        <th>إتاحة الوصول (الوسيط)</th>
        <th>SEO (الوسيط)</th>
        <th>أفضل الممارسات (الوسيط)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>WooCommerce</td>
        <td class="numeric">7.03%</td>
        <td class="numeric">38</td>
        <td class="numeric">87</td>
        <td class="numeric">92</td>
        <td class="numeric">79</td>
      </tr>
      <tr>
        <td>Shopify</td>
        <td class="numeric">4.01%</td>
        <td class="numeric">55</td>
        <td class="numeric">91</td>
        <td class="numeric">92</td>
        <td class="numeric">75</td>
      </tr>
      <tr>
        <td>Wix eCommerce</td>
        <td class="numeric">1.75%</td>
        <td class="numeric">64</td>
        <td class="numeric">95</td>
        <td class="numeric">100</td>
        <td class="numeric">79</td>
      </tr>
      <tr>
        <td>Squarespace Commerce</td>
        <td class="numeric">1.56%</td>
        <td class="numeric">30</td>
        <td class="numeric">94</td>
        <td class="numeric">92</td>
        <td class="numeric">96</td>
      </tr>
      <tr>
        <td>PrestaShop</td>
        <td class="numeric">0.59%</td>
        <td class="numeric">36</td>
        <td class="numeric">79</td>
        <td class="numeric">92</td>
        <td class="numeric">79</td>
      </tr>
      <tr>
        <td>1C-Bitrix</td>
        <td class="numeric">0.53%</td>
        <td class="numeric">35</td>
        <td class="numeric">75</td>
        <td class="numeric">92</td>
        <td class="numeric">61</td>
      </tr>
      <tr>
        <td>Magento</td>
        <td class="numeric">0.34%</td>
        <td class="numeric">34</td>
        <td class="numeric">79</td>
        <td class="numeric">92</td>
        <td class="numeric">75</td>
      </tr>
      <tr>
        <td>OpenCart</td>
        <td class="numeric">0.23%</td>
        <td class="numeric">43</td>
        <td class="numeric">78</td>
        <td class="numeric">91</td>
        <td class="numeric">79</td>
      </tr>
      <tr>
        <td>Tiendanube</td>
        <td class="numeric">0.15%</td>
        <td class="numeric">50</td>
        <td class="numeric">92</td>
        <td class="numeric">92</td>
        <td class="numeric">75</td>
      </tr>
      <tr>
        <td>Square Online</td>
        <td class="numeric">0.14%</td>
        <td class="numeric">13</td>
        <td class="numeric">85</td>
        <td class="numeric">92</td>
        <td class="numeric">57</td>
      </tr>
      </tbody>
  </table>
  <figcaption>
    {{ figure_link(
      caption="درجات Lighthouse لأكثر منصات التجارة الإلكترونية انتشارًا (الهاتف المحمول).",
      sheets_gid="1765174321",
      sql_file="median_lighthouse_score_ecommsites.sql",
    ) }}
  </figcaption>
</figure>

بضعة أنماط عامة:

- تميل واجهات المتاجر من نوع SaaS إلى درجات أعلى في فئة الأداء (وخصوصًا على الحاسوب المكتبي)، وهذا يتسق مع تحكمها الأدق في القوالب والإعدادات الافتراضية.
- القيم الوسيطة لإتاحة الوصول قوية عمومًا في أبرز المنصات، لكن الوسيط قد يخفي تفاوتًا كبيرًا في الذيل الطويل.
- درجات SEO وأفضل الممارسات مرتفعة في أغلب المنصات، فما يصنع فوز الفرق أو خسارتها عادة هو الأداء والانضباط في التنفيذ، لا أساسيات SEO التقنية.

## مزوّدو خدمات الدفع

الدفع هو اللحظة التي تصبح فيها التجارة الإلكترونية حقيقية. وهو أيضًا مساحة كبيرة للاعتماد على أطراف أخرى: نصوص برمجية من جهات خارجية، وعمليات إعادة توجيه، وأدوات مكافحة الاحتيال، وقيود الامتثال.

{{ figure_markup(
  image="payment-provider-distribution.png",
  caption="توزيع مزوّدي خدمات الدفع في مواقع التجارة الإلكترونية عام 2025.",
  description="رسم بياني بالأعمدة يوضح أن PayPal هو مزوّد الدفع المهيمن، إذ يظهر في 2.2% من مواقع الحاسوب المكتبي وأكثر من 2.0% من مواقع الهاتف المحمول. وتتبعه عن قرب محافظ رقمية كبرى أخرى مثل Apple Pay ‏(1.5%) وShop Pay ‏(1.4%)، ما يعكس اتجاهًا أوسع في 2025 يُتوقع فيه أن تقود المحافظ الرقمية 65% من نمو التجارة الإلكترونية. واللافت أن شبكات البطاقات التقليدية مثل Visa وMastercard تظهر بمعدل دمج مباشر أقل في المواقع يبلغ 1.2%، إذ يفضل المستهلكون على نحو متزايد استخدام هذه البطاقات عبر محافظ رقمية أكثر أمانًا تعمل «بنقرة واحدة». وتحتفظ خدمات متخصصة مثل Venmo ‏(0.3%) وKlarna Checkout ‏(0.2%) بحصص أصغر لكنها مهمة، خصوصًا مع استمرار خيارات «اشترِ الآن وادفع لاحقًا» (BNPL) في رفع معدلات إتمام الشراء في قطاعات بيع معينة.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vRlrzXpWshCjsSpSxJnhK5A732UtlRUtWfbtSt39JlV1rbI1YRoA1fRLWUr05vJBKNsS-i7ReTMudhN/pubchart?oid=2038208870&format=interactive",
  sheets_gid="2028626432",
  sql_file="top_payment_providers.sql"
  )
}}

تستحوذ أبرز 10 تقنيات دفع على الجزء الأكبر مما اكتشفناه على النوعين من الأجهزة، وهذا تذكير آخر بأن سوق الدفع يتركز سريعًا. ومع ذلك يجدر بالذكر أنه لا يبرز مزوّد واحد أو اثنان بهيمنة شاملة.

### ما الذي تغير منذ عام 2022؟

أوضح اتجاه هو تراجع حصة PayPal من تقنيات الدفع المكتشفة، بينما تنمو المحافظ والمنظومات التي يقودها معالج الدفع:

- يتراجع PayPal من نحو 39% من تقنيات الدفع المكتشفة في 2022 إلى نحو 30% في 2025 (ويظهر هذا النمط على الحاسوب المكتبي والهاتف المحمول معًا).
- يكسب Stripe وGoogle Pay حصة أكبر خلال الفترة نفسها.
- يبقى Apple Pay وShop Pay مستقرين نسبيًا عند مستويات مرتفعة.

لا يعني هذا أن PayPal يحتضر، بل يعني أن طبقة الدفع تزداد تنوعًا، خصوصًا مع تحول المحافظ الأصلية والدفع عبر الروابط ومسرّعات الدفع المدمجة في المنصات إلى أمر معتاد.

### مزوّدو خدمات الدفع بحسب المنطقة الجغرافية

{{ figure_markup(
  caption="البلدان التي يتصدر فيها PayPal مزوّدي خدمات الدفع.",
  content="70 من أصل 83",
  classes="big-number",
  sheets_gid="732986771",
  sql_file="top_payment_by_geo.sql"
  )
}}

- على الهاتف المحمول، PayPal هو المزوّد الأول في 70 من أصل 83 منطقة جغرافية.
- وعلى الحاسوب المكتبي تتوزع الصدارة أكثر: يتصدر Stripe في 31 منطقة بينما يتصدر PayPal في 22.

أمثلة لافتة:

- يتصدر Apple Pay في نيوزيلندا (على الحاسوب المكتبي والهاتف المحمول معًا).
- يبرز Braintree في تايوان.
- في عدة أسواق أفريقية وشرق أوسطية يكون Stripe المزوّد الأول الأكثر شيوعًا في هذه البيانات (مثل نيجيريا وكينيا والإمارات).

## الخاتمة

تبقى التجارة الإلكترونية في عام 2025 مركَّزة ومتنوعة في آن واحد. فعدد قليل من المنصات يستحوذ على أغلب مواقع التجارة الإلكترونية المكتشفة، وفي مقدمتها WooCommerce وShopify، بينما يظل ذيل طويل من الأنظمة الإقليمية والمتخصصة مهمًا في أسواق بعينها. ويضيف ترتيب الموقع بُعدًا آخر: فالمنصات الموجهة إلى المؤسسات تظهر بنسبة أكبر في فئات الزيارات العالية، بينما تميل مواقع الذيل الطويل إلى الحلول الأسهل في التبني والأقل تكلفة.

يبقى الأداء عاملًا فارقًا لا تفصيلًا هامشيًا. فالقياسات الميدانية (مؤشرات أداء الويب الأساسية) والفحوص المخبرية (Lighthouse) توضح كلتاهما أن التحكم الأدق في المنصة قد يرتبط بنتائج وسيطة أفضل، لكن هذه الفجوة ليست قدرًا محتومًا، فالمتاجر ذاتية الاستضافة وكثيرة التخصيص تستطيع تحقيق أداء جيد إذا كان الانضباط الهندسي قويًا. كما تتركز تقنيات الدفع سريعًا، إذ تهيمن مجموعة صغيرة من المزوّدين على ما اكتشفناه، بينما تواصل المحافظ والمنظومات التي يقودها معالج الدفع كسب حصة أكبر.

لا يدور الفصل التالي من التجارة الإلكترونية حول اختيار المنصة فقط، بل حول القنوات أيضًا: فالصوت والبيع المباشر والتجارة عبر الوكلاء تدفع المتاجر إلى أن تصبح أسرع وأسهل وصولًا وأكثر قابلية للقراءة آليًا. وسيفوز مَن يتعامل مع جودة قائمة المنتجات والأداء والثقة على أنها مزايا في المنتج نفسه، لأن المتسوق قد لا يكون، على نحو متزايد، إنسانًا يتنقل بنقراته داخل الصفحة أصلًا.
