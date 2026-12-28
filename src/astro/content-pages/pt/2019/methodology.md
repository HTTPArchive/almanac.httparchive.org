---
lang: pt
year: "2019"
title: Metodologia | O Web Almanac por HTTP Archive
description: "Descreve como o Web Almanac de 2019 foi elaborado: os conjuntos de dados e ferramentas utilizados e como o projeto foi conduzido."
twitter_image_alt: 2019 Web Almanac Metodologia
tocHtml: |-
  <ul>
          <li><a href="#overview">Visão geral</a></li>
          <li><a href="#dataset">Sobre o conjunto de dados</a>
            <ul>
              <li><a href="#websites">Websites</a></li>
              <li><a href="#metrics">Métricas</a></li>
            </ul>
          </li>
          <li><a href="#tools">Ferramentas</a>
            <ul>
              <li><a href="#webpagetest">WebPageTest</a></li>
              <li><a href="#lighthouse">Lighthouse</a></li>
              <li><a href="#wappalyzer">Wappalyzer</a></li>
              <li><a href="#chrome-ux-report">Relatório UX do Chrome</a></li>
              <li><a href="#third-party-web">Terceiros na Web</a></li>
              <li><a href="#rework-css">Rework CSS</a></li>
            </ul>
          </li>
          <li><a href="#process">Processo analítico</a>
            <ul>
              <li><a href="#brainstorming">Brainstorming</a></li>
              <li><a href="#analysis">Análise</a></li>
              <li><a href="#interpretation">Interpretation</a></li>
            </ul>
          </li>
          <li><a href="#looking-ahead">Perspectivas futuras</a></li>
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
        <h2 id="overview"><a href="#overview" class="anchor-link">Visão geral</a></h2>

        <p>
          O Web Almanac é um projeto organizado pelo <a hreflang="en" href="https://httparchive.org">HTTP Archive</a>. HTTP Archive foi iniciado em 2010 por Steve Souders com a missão de rastrear como a web é construída. Ele avalia a composição de milhões de páginas da web mensalmente e disponibiliza seus terabytes de metadados para análise no <a hreflang="en" href="https://httparchive.org/faq#how-do-i-use-bigquery-to-write-custom-queries-over-the-data">BigQuery</a>. Saiba mais <a hreflang="en" href="https://httparchive.org/about">sobre HTTP Archive</a>.
        </p>

        <p>
          A missão do Web Almanac é tornar o data warehouse do HTTP Archive ainda mais acessível para a comunidade web, fornecendo insights contextualizados por especialistas no assunto. Você pode pensar nisso como um repositório anual de conhecimento sobre o estado da web, sendo a edição de 2019 a primeira.
        </p>

        <p>
          A edição de 2019 do Web Almanac é composta por quatro pilares: conteúdo, experiência, publicação e distribuição. Cada parte do relatório escrito representa um pilar e é composta por capítulos que exploram seus diferentes aspectos. Por exemplo, a Parte II representa a experiência do usuário e inclui os capítulos de Desempenho, Segurança, Acessibilidade, SEO, PWA e Web Móvel.
        </p>
    </section>

    <section>
        <h2 id="dataset"><a href="#dataset" class="anchor-link">Sobre o conjunto de dados</a></h2>

        <p>
          O conjunto de dados do HTTP Archive é continuamente atualizado com novos dados mensalmente. Para a edição de 2019 do Web Almanac, a menos que indicado de outra forma no capítulo,  todas as métricas foram obtidas a partir da captura de julho de 2019. Esses resultados estão acessíveis para <a hreflang="en" href="https://github.com/HTTPArchive/httparchive.org/blob/main/docs/gettingstarted_bigquery.md">consulta pública</a> no BigQuery em tabelas com o prefixo <code>2019_07_01</code>.
        </p>

        <p>
          Todas as métricas apresentadas no Web Almanac são publicamente reproduzíveis usando o conjunto de dados no BigQuery. Você pode verificar as consultas usadas por todos os capítulos em nosso <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2019">repositório no GitHub</a>.
        </p>

        <aside class="note">
          Por favor, observe que algumas dessas consultas são bastante extensas e podem ser <a hreflang="en" href="https://cloud.google.com/bigquery/pricing">custosas</a> para executar, pois o BigQuery é cobrado por terabyte. Para obter ajuda para controlar seus gastos, consulte o artigo de Tim Kadlec&#8217;s <a hreflang="en" href="https://timkadlec.com/remembers/2019-12-10-using-bigquery-without-breaking-the-bank/">Using BigQuery Without Breaking the Bank</a>.
        </aside>

        <p>
          Por exemplo, para entender a mediana do número de bytes de JavaScript por página em desktop e dispositivos móveis, consulte <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/blob/main/sql/2019/javascript/01_01b.sql">01_01b.sql</a>:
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
          Os resultados para cada métrica são publicamente visíveis em planilhas específicas de cada capítulo, por exemplo. <a href="https://docs.google.com/spreadsheets/d/1kBTglETN_V9UjKqK_EFmFjRexJnQOmLLr-I2Tkotvic/edit?usp=sharing">Resultados de JavaScript.</a>.
        </p>
    </section>

    <section>
        <h3 id="websites"><a href="#websites" class="anchor-link">Websites</a></h3>

        <p>
          Existem 5.790.700 sites no conjunto de dados. Dentre esses, 5.297.442 são sites para dispositivos móveis e 4.371.973 são sites para desktop. A maioria dos sites está incluída tanto no conjunto de dispositivos móveis quanto no conjunto de desktop.
        </p>

        <p>
          O HTTP Archive obtém os URLs dos sites a partir do <a href="#chrome-ux-report">Chrome UX Report</a>. O Chrome UX Report é um conjunto de dados público do Google que agrega experiências do usuário em milhões de sites visitados ativamente por usuários do Chrome. Isso nos fornece uma lista de sites atualizados e um reflexo do uso real da web. O conjunto de dados do Chrome UX Report inclui uma dimensão de fator de forma, que usamos para obter todos os sites acessados por usuários de desktop ou dispositivos móveis.
        </p>

        <p>
          O rastreamento do HTTP Archive em julho de 2019, usado pelo Web Almanac, utilizou a versão mais recente disponível do Chrome UX Report, de maio de 2019 (201905), para obter sua lista de sites. Esse conjunto de dados foi lançado em 11 de junho de 2019 e captura os sites visitados por usuários do Chrome durante o mês de maio.
        </p>

        <p>
          Devido a limitações de recursos, o HTTP Archive pode testar apenas uma página de cada site no relatório do Chrome UX. Para resolver isso, incluímos apenas as páginas iniciais (home pages). Esteja ciente de que isso pode introduzir algum viés nos resultados, pois a página inicial nem sempre é representativa de todo o site.
        </p>

        <p>
          O HTTP Archive também é considerado uma ferramenta de teste de laboratório, o que significa que ele testa sites a partir de um datacenter e não coleta dados de experiências de usuários do mundo real. Portanto, todas as páginas iniciais dos sites são testadas com o cache vazio em um estado de logout.
        </p>
    </section>

    <section>
      <h3 id="metrics"><a href="#metrics" class="anchor-link">Métricas</a></h3>

      <p>
        O HTTP Archive coleta métricas sobre como a web é construída. Isso inclui métricas básicas como o número de bytes por página, se a página foi carregada por HTTPS e os cabeçalhos individuais de solicitação e resposta. A maioria dessas métricas é fornecida pelo <a href="#webpagetest">WebPageTest</a>, que atua como o executor de teste para cada site.
      </p>

      <p>
        Outras ferramentas de teste são utilizadas para fornecer métricas mais avançadas sobre a página. Por exemplo, o <a href="#lighthouse">Lighthouse</a> é usado para executar auditorias na página e analisar sua qualidade em áreas como acessibilidade e SEO. A seção <a href="#tools">Ferramentas</a> abaixo detalha cada uma dessas ferramentas com mais informações.
      </p>

      <p>
        Para contornar algumas das limitações inerentes de um conjunto de dados de laboratório, o Web Almanac também utiliza o <a href="#chrome-ux-report">Chrome UX Report</a> para métricas sobre experiências do usuário, especialmente na área de desempenho da web.
      </p>

      <p>
        Algumas métricas estão completamente fora do nosso alcance. Por exemplo, não temos necessariamente a capacidade de detectar as ferramentas utilizadas para construir um site. Se um site é construído usando o create-react-app, podemos identificar que ele utiliza o framework React, mas não necessariamente que uma ferramenta de compilação específica foi utilizada. A menos que essas ferramentas deixem marcas detectáveis no código do site, não podemos medir o seu uso.
      </p>

      <p>
        Outras métricas podem não ser necessariamente impossíveis de medir, mas são desafiadoras ou pouco confiáveis. Por exemplo, aspectos do design web são inherentemente visuais e podem ser difíceis de quantificar, como determinar se uma página possui uma caixa de diálogo modal intrusiva.
      </p>
    </section>

    <section>
      <h2 id="tools"><a href="#tools" class="anchor-link">Ferramentas</a></h2>

      <p>
        O Web Almanac é possível graças à ajuda das seguintes ferramentas de código aberto.
      </p>
    </section>

    <section>
      <h3 id="webpagetest"><a href="#webpagetest" class="anchor-link">WebPageTest</a></h3>

      <p>
        O <a hreflang="en" href="https://www.webpagetest.org/">WebPageTest</a> é uma ferramenta proeminente de teste de desempenho da web e a base do HTTP Archive. Utilizamos uma <a hreflang="en" href="https://docs.webpagetest.org/private-instances/">instância privada</a> do WebPageTest com agentes de teste privados, que são os navegadores reais que testam cada página da web. Os websites para desktop e mobile são testados sob diferentes configurações:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
              <th>Config</th>
              <th>Desktop</th>
              <th>Mobile</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Device</td>
            <td>Linux VM</td>
            <td>Emulated Moto G4</td>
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
            <td>Location</td>
            <td>
              Redwood City, California, USA<br>
              The Dalles, Oregon, USA
            </td>
            <td>
              Redwood City, California, USA<br>
              The Dalles, Oregon, USA
            </td>
          </tr>

          <tr>
            <td>Connection</td>
            <td>Cable (5/1 Mbps 28ms RTT)</td>
            <td>3G (1.600/0.768 Mbps 300ms RTT)</td>
          </tr>

          <tr>
            <td>Viewport</td>
            <td>1024 x 768px</td>
            <td>512 x 360px</td>
          </tr>
        </tbody>
      </table>
      </div></div>

      <p>
        Os websites para desktop são executados em um ambiente do Chrome para desktop em uma máquina virtual Linux. A velocidade de rede é equivalente a uma conexão de cabo.
      </p>

      <p>
        Os websites para dispositivos móveis são executados em um ambiente do Chrome para dispositivos móveis em um dispositivo Moto G4 emulado, com uma velocidade de rede equivalente a uma conexão 3G. Observe que o User Agent emulado para dispositivos móveis se identifica como Chrome 65, mas, na verdade, é o Chrome 75 por baixo dos panos.
      </p>

      <p>
        Existem dois locais de onde os testes são executados: Califórnia e Oregon, EUA. O HTTP Archive mantém seu próprio hardware de agentes de teste localizado no datacenter do <a hreflang="en" href="https://archive.org">Internet Archive</a> na Califórnia. Agentes de teste adicionais na localização us-west-1 da <a hreflang="en" href="https://cloud.google.com/compute/docs/regions-zones/#locations">Google Cloud Platform</a> em Oregon são adicionados conforme necessário.
      </p>

      <p>
        A instância privada do WebPageTest do HTTP Archive é mantida sincronizada com a versão pública mais recente e complementada com <a hreflang="en" href="https://github.com/HTTPArchive/custom-metrics">métricas personalizadas</a>. Essas são trechos de JavaScript que são avaliados em cada site ao final do teste. A métrica personalizada <a hreflang="en" href="https://github.com/HTTPArchive/legacy.httparchive.org/blob/master/custom_metrics/almanac.js">almanac.js</a> inclui várias métricas que, de outra forma, seriam inviáveis de calcular, por exemplo, aquelas que dependem do estado do DOM.
      </p>

      <p>
        Os resultados de cada teste são disponibilizados como um arquivo <a href="https://en.wikipedia.org/wiki/HAR_(file_format)">HAR file</a>, um arquivo de arquivo formatado em JSON que contém metadados sobre a página da web.
      </p>
    </section>

    <section>
      <h3 id="lighthouse"><a href="#lighthouse" class="anchor-link">Lighthouse</a></h3>

      <p>
        <a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/">Lighthouse</a>  é uma ferramenta automatizada de garantia de qualidade de sites desenvolvida pelo Google. Ela realiza auditorias em páginas da web para garantir que elas não contenham antipadrões de experiência do usuário, como imagens não otimizadas e conteúdo inacessível.
      </p>

      <p>
        O HTTP Archive utiliza a versão mais recente do Lighthouse para todas as suas páginas da web móveis - as páginas da web para desktop não são incluídas devido a recursos limitados. A partir da captura de julho de 2019, o HTTP Archive utilizou a versão <a hreflang="en" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v5.1.0">5.1.0</a> do Lighthouse.
      </p>

      <p>
        O Lighthouse é executado como um teste distinto de dentro do <a href="#webpagetest">WebPageTest</a>, mas possui seu próprio perfil de configuração:
      </p>
      <div class="table-wrap"><div class="table-wrap-container">
      <table>
        <thead>
          <tr>
            <th>Config</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>CPU slowdown</td>
            <td>1x*</td>
          </tr>
          <tr>
            <td>Download throughput</td>
            <td>1.6 Mbps</td>
          </tr>
          <tr>
            <td>Upload throughput</td>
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
        * Observe que o Lighthouse normalmente é configurado para ter uma desaceleração da CPU de 4x, mas devido a um <a hreflang="en" href="https://github.com/GoogleChrome/lighthouse/issues/9668#issuecomment-535134232">bug</a> no WebPageTest, isso foi de 1x no momento dos testes.
      </aside>

      <p>
        Para obter mais informações sobre o Lighthouse e as auditorias disponíveis no HTTP Archive, consulte a <a hreflang="en" href="https://developers.google.com/web/tools/lighthouse/">documentação do desenvolvedor do Lighthouse</a>.
      </p>
    </section>

    <section>
      <h3 id="wappalyzer"><a href="#wappalyzer" class="anchor-link">Wappalyzer</a></h3>

      <p>
        <a hreflang="en" href="https://www.wappalyzer.com/">Wappalyzer</a> é uma ferramenta para detectar as tecnologias utilizadas por páginas da web. Existem <a hreflang="en" href="https://www.wappalyzer.com/technologies">65 categorias</a> de tecnologias testadas, que vão desde frameworks JavaScript, plataformas de CMS e até mesmo mineradores de criptomoedas. Existem mais de 1.200 tecnologias suportadas.
      </p>

      <p>
        O HTTP Archive executa a versão mais recente do Wappalyzer para todas as páginas da web. Até julho de 2019, o Web Almanac utilizava a versão <a hreflang="en" href="https://github.com/AliasIO/Wappalyzer/releases/tag/v5.8.3">5.8.3 version</a> do Wappalyzer.
      </p>

      <p>
        O Wappalyzer é utilizado em muitos capítulos que analisam a popularidade de ferramentas de desenvolvimento, como WordPress, Bootstrap e jQuery. Por exemplo, os capítulos de <a href="/pt/2019/ecommerce">Comércio Eletrônico</a> e <a href="/pt/2019/cms">CMS</a> ependem amplamente das respectivas categorias de tecnologias de <a hreflang="en" href="https://www.wappalyzer.com/categories/ecommerce">Comércio Eletrônico</a> e <a hreflang="en" href="https://www.wappalyzer.com/categories/cms">CMS</a> detectadas pelo Wappalyzer.
      </p>

      <p>
        Todas as ferramentas de detecção, incluindo o Wappalyzer, têm suas limitações. A validade dos resultados sempre dependerá da precisão de seus mecanismos de detecção. O Web Almanac incluirá uma observação em cada capítulo onde o Wappalyzer é usado, mas sua análise pode não ser precisa devido a uma razão específica.
      </p>
    </section>

    <section>
      <h3 id="chrome-ux-report"><a href="#chrome-ux-report" class="anchor-link">Chrome UX Report</a></h3>

      <p>
        The <a hreflang="en" href="https://developers.google.com/web/tools/chrome-user-experience-report">Chrome UX Report</a> é um conjunto de dados públicos de experiências reais de usuários do Chrome. As experiências são agrupadas por origem dos websites, por exemplo, <code>https://www.example.com</code>.  O conjunto de dados inclui distribuições de métricas de UX, como pintura, carregamento, interação e estabilidade do layout. Além de ser agrupado por mês, as experiências também podem ser divididas por dimensões como geografia em nível de país, formato (desktop, telefone, tablet) e tipo de conexão efetiva (4G, 3G, etc.).
      </p>

      <p>
        Para as métricas do Web Almanac que fazem referência a dados reais de experiência do usuário do Chrome UX Report, é usado o conjunto de dados de julho de 2019 (201907).
      </p>

      <p>
        Você pode aprender mais sobre o conjunto de dados no guia <a hreflang="en" href="https://web.dev/chrome-ux-report-bigquery">Using the Chrome UX Report on BigQuery</a> no site <a hreflang="en" href="https://web.dev/">web.dev</a>.
      </p>
    </section>

    <section>
      <h3 id="third-party-web"><a href="#third-party-web">Terceiros na Web</a></h3>

      <p>
        <a hreflang="en" href="https://www.thirdpartyweb.today/">Third Party Web</a> é um projeto de pesquisa liderado por <a href="/pt/2019/contributors#patrickhulce">Patrick Hulce</a>, autor do capítulo <a href="/pt/2019/third-parties">Third Parties</a>, que utiliza dados do HTTP Archive e do Lighthouse para identificar e analisar o impacto dos recursos de terceiros na web.
      </p>

      <p>
        Domínios são considerados provedores de terceiros se aparecerem em pelo menos 50 páginas únicas. O projeto também agrupa os provedores por seus respectivos serviços em categorias como anúncios, análises e redes sociais.
      </p>

      <p>
        Vários capítulos do Web Almanac utilizam os domínios e categorias deste conjunto de dados para entender o impacto dos terceiros.
      </p>
    </section>

    <section>
      <h3 id="rework-css"><a href="#rework-css" class="anchor-link">Rework CSS</a></h3>

      <p>
        <a hreflang="en" href="https://github.com/reworkcss/css">Rework CSS</a> é um analisador de CSS baseado em JavaScript. Ele recebe folhas de estilo completas e produz um objeto codificado em JSON que distingue cada regra de estilo, seletor, diretiva e valor individual.
      </p>

      <p>
        Essa ferramenta de propósito especial melhorou significativamente a precisão de muitas das métricas no capítulo de <a href="/pt/2019/css">CSS</a>. O CSS em todas as folhas de estilo externas e blocos de estilo embutidos de cada página foram analisados e consultados para tornar a análise possível. Consulte <a hreflang="en" href="https://discuss.httparchive.org/t/analyzing-stylesheets-with-a-js-based-parser/1683">este tópico</a> para obter mais informações sobre como ele foi integrado ao conjunto de dados do HTTP Archive no BigQuery.
      </p>
    </section>

    <section>
      <h2 id="process"><a href="#process" class="anchor-link">Processo analítico</a></h2>

      <p>
        O Web Almanac levou cerca de um ano para ser planejado e executado com a coordenação de dezenas de colaboradores da comunidade web. Esta seção descreve por que escolhemos as métricas que você vê no Web Almanac, como elas foram consultadas e interpretadas.
      </p>
    </section>

    <section>
      <h3 id="brainstorming"><a href="#brainstorming" class="anchor-link">Brainstorming</a></h3>

      <p>
        A concepção do Web Almanac começou em janeiro de 2019 com uma <a hreflang="en" href="https://discuss.httparchive.org/t/planning-the-web-almanac-2019/1553">postagem no fórum do HTTP Archive</a> descrevendo a iniciativa e buscando apoio. Em março de 2019, criamos um <a href="http://bit.ly/web-almanac-brainstorm">documento público de brainstorming</a> no qual qualquer pessoa da comunidade web poderia contribuir com ideias para capítulos ou métricas. Esse foi um passo fundamental para garantir que estivéssemos nos concentrando em questões relevantes para a comunidade e incluindo um conjunto diversificado de vozes no processo.
      </p>

      <p>
        Como resultado do brainstorming, 20 capítulos foram definidos e começamos a <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/issues/2">designar especialistas no assunto e revisores para cada capítulo.</a>. Esse processo teve um certo viés inerente devido ao desafio de conseguir voluntários comprometidos com um projeto desse porte. Assim, muitos dos colaboradores são membros dos mesmos círculos profissionais. Um objetivo explícito para futuras edições do Web Almanac é incentivar ainda mais a inclusão de vozes sub-representadas e heterogêneas como autores e revisores.
      </p>

      <p>
        Passamos de maio a junho de 2019 combinando pessoas com capítulos e obtendo suas contribuições para finalizar as métricas individuais que comporão cada capítulo.
      </p>
    </section>

    <section>
      <h3 id="analysis"><a href="#analysis" class="anchor-link">Análise</a></h3>

      <p>
        Em junho de 2019, com a lista estável de métricas e capítulos, os analistas de dados fizeram a triagem das métricas para viabilidade. Em alguns casos, era necessário criar <a hreflang="en" href="https://github.com/HTTPArchive/legacy.httparchive.org/blob/master/custom_metrics/almanac.js">métricas personalizadas</a> precisaram ser criadas para preencher lacunas em nossas capacidades analíticas.
      </p>

      <p>
        Ao longo de julho de 2019, o pipeline de dados do HTTP Archive rastreou vários milhões de sites, reunindo os metadados a serem usados no Web Almanac.
      </p>

      <p>
        A partir de agosto de 2019, os analistas de dados começaram a escrever consultas para extrair os resultados de cada métrica. No total, <strong>431 consultas</strong> foram escritas à mão! Você pode navegar por todas as consultas por capítulo no diretório <a hreflang="en" href="https://github.com/HTTPArchive/almanac.httparchive.org/tree/main/sql/2019">sql/2019</a> do repositório GitHub do projeto.
      </p>
    </section>

    <section>
      <h3 id="interpretation"><a href="#interpretation" class="anchor-link">Interpretação</a></h3>

      <p>
        Os autores trabalharam com analistas para interpretar corretamente os resultados e tirar as conclusões apropriadas. À medida que os autores escreviam seus respectivos capítulos, eles extraíam dessas estatísticas para apoiar sua estrutura do estado da web. Os revisores trabalharam com os autores para garantir a correção técnica de suas análises.
      </p>

      <p>
        Para tornar os resultados mais facilmente compreensíveis para os leitores, desenvolvedores e analistas da web criaram visualizações de dados para incorporar no capítulo. Algumas visualizações são simplificadas para facilitar a compreensão das conclusões. Por exemplo, em vez de mostrar um histograma completo de uma distribuição, apenas alguns percentis são mostrados. Salvo indicação em contrário, todas as distribuições são resumidas usando percentis, especialmente medianas (50º percentil), e não médias.
      </p>

      <p>
        Finalmente, os editores revisaram os capítulos para corrigir erros gramaticais simples e garantir consistência em toda a experiência de leitura.
      </p>
    </section>

    <section>
      <h2 id="looking-ahead"><a href="#looking-ahead" class="anchor-link">Perspectivas futuras</a></h2>

      <p>
        A edição de 2019 do Web Almanac é a primeira do que esperamos ser uma tradição anual na comunidade web de introspecção e compromisso com mudanças positivas. Chegar a este ponto foi um esforço monumental graças a muitos <a href="/pt/2019/contributors">colaboradores</a> dedicados e esperamos aproveitar o máximo possível deste trabalho para tornar as edições futuras ainda mais simplificadas.
      </p>

      <p>
        Se você estiver interessado em contribuir para a edição 2020 do Web Almanac, preencha nosso <a hreflang="en" href="https://forms.gle/Qyf3q5pKgdH1cBhq5"> formulário de interesse</a>. Adoraríamos ouvir suas ideias para tornar este projeto ainda melhor!
      </p>
    </section>
