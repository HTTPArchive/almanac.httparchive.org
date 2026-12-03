---
#See https://github.com/HTTPArchive/almanac.httparchive.org/wiki/Authors'-Guide#metadata-to-add-at-the-top-of-your-chapters
title: Generative KI
description: Kapitel über Generative KI im Web Almanac 2025 zum Übergang zu lokaler, browserbasierter KI, zur Verbreitung von WebNN und Built-in AI, zu neuen Auffindbarkeitsstandards wie llms.txt sowie zum Aufkommen von KI-Fingerabdrücken im Web.
hero_alt: Titelbild, das einen KI-gestützten Webentwicklungs-Workflow zeigt. Quellcode und Bild-Assets, die mit Sternen als KI-generiert markiert sind, fließen in eine Pipeline, in der eine rote Figur Token einspeist und eine blaue, gehirnähnliche Figur den Prozess überwacht – mit dem Ergebnis einer vollständig gerenderten Webseite in einem Browserfenster.
authors: [christianliebel, Yash-Vekaria, JonathanPagel]
reviewers: [tomayac, umariqbal, webmaxru]
analysts: [JonathanPagel, christianliebel, tomayac]
editors: [tunetheweb]
translators: [IVI-I]
results: https://docs.google.com/spreadsheets/d/1q_hFsWlt6DZMmwnxrTmU3nCRjT2w38AomAlw8b_lthE/edit
christianliebel_bio: Christian Liebel, M.Sc., ist gewähltes Mitglied der <a hreflang="en" href="https://w3ctag.org/">W3C Technical Architecture Group</a> (TAG), Teilnehmer der <a hreflang="en" href="https://webmachinelearning.github.io/">W3C Web Machine Learning</a> (WebML) Community und Working Groups sowie Google Developer Expert (GDE) für Web AI.
Yash-Vekaria_bio: Yash Vekaria ist Doktorand der Informatik an der <a hreflang="en" href="https://www.ucdavis.edu/">University of California, Davis</a>. Er führt groß angelegte webbasierte Internet-Messungen durch, um die Dynamik des Webs zu untersuchen und zu verbessern. Sein Forschungsschwerpunkt liegt insbesondere auf der Analyse und Transparenz von Online-Tracking-Praktiken und Datenschutzfragen für Nutzer.
JonathanPagel_bio: Jonathan Pagel studierte im Bachelor E-Commerce und beschäftigt sich seither intensiv mit diesem Bereich, insbesondere mit Performance-Optimierung und Barrierefreiheit für Online-Shops und Websites. Derzeit arbeitet er freiberuflich in diesem Feld und absolviert einen Master in AI and Society.
featured_quote: Im Jahr 2025 hat sich Generative KI von einer reinen Cloud-Technologie zu einer grundlegenden Browser-Komponente entwickelt.
featured_stat_1: 591%
featured_stat_label_1: Anstieg bei der Verbreitung von WebGPU
featured_stat_2: 340%
featured_stat_label_2: Anstieg der npm-Downloads von WebLLM
featured_stat_3: 4,5%
featured_stat_label_3: Websites mit `robots.txt`-Regeln für OpenAIs GPTBot
doi: 10.5281/zenodo.18246438
---

## Einleitung

Am 30. November 2022 <a hreflang="en" href="https://openai.com/index/chatgpt/">veröffentlichte OpenAI ChatGPT</a> – ein Dienst, der _Generative Künstliche Intelligenz_ (Generative KI) aus den Forschungslaboren <a hreflang="en" href="https://openai.com/index/how-people-are-using-chatgpt/#:~:text=Given%20the%20sample%20size%20and%20700%20million%20weekly%20active%20users%20of%20ChatGPT">in den Alltag von Millionen Menschen katapultierte</a>. Dieser Start veränderte grundlegend die Erwartungen der Nutzer daran, wie Anwendungen und das Web funktionieren sollten. Darüber hinaus gab das zugehörige _Application Programming Interface_ (API) Softwareentwicklern ein leistungsstarkes Werkzeug an die Hand, um ihre Anwendungen deutlich intelligenter zu gestalten.

{{ figure_markup(
  content="700.000.000",
  caption="Wöchentlich aktive Nutzer von ChatGPT.",
  classes="big-number",
) }}

Generative KI ist ein spezialisiertes Teilgebiet, das sich auf die Verarbeitung und Erzeugung menschenverständlicher Inhalte konzentriert – darunter Text, Quellcode, Bilder, Videos, Sprache und Musik. _Large Language Models_ (LLMs) bilden einen wesentlichen Bestandteil dieses Bereichs. Trainiert auf riesigen Mengen an Textdaten, interpretieren und generieren LLMs natürliche Sprache und erweitern so die Softwarearchitektur, indem sie es Entwicklern erstmals ermöglichen, menschliche Sprache effektiv zu verarbeiten. In jüngster Zeit wurden Funktionen der Generativen KI in etablierte Anwendungen wie Windows, Office und Photoshop integriert.

Da Generative KI immer weiter verbreitet ist, untersucht dieses Kapitel ihre aufkommenden Trends im Web. Im Mittelpunkt stehen dabei der Einsatz lokaler Generativer KI – ermöglicht durch die Ansätze „Built-in AI“ und „Bring Your Own AI“ –, die Auffindbarkeit von Inhalten für Generative KI über `llms.txt` sowie der Einfluss von Generativer KI auf die Inhaltserstellung und den Quellcode (_KI-Fingerabdrücke_).

## Datenquellen

Dieses Kapitel nutzt nicht nur den Datensatz des HTTP Archive, sondern auch Download-Statistiken von <a hreflang="en" href="https://www.npmjs.com/">npm</a> sowie Daten von <a hreflang="en" href="https://chromestatus.com/">Chrome Platform Status</a> und anderen Forschenden.

Sofern nicht anders angegeben, beziehen wir uns auf den Crawl des HTTP Archive vom Juli 2025, wie unter [Methodik](./methodology) beschrieben. Zur Erfassung der API-Verbreitung haben wir Websites auf das Vorhandensein der jeweiligen API-Aufrufe im Code untersucht. Dabei ist zu beachten, dass dies lediglich deren Vorkommen anzeigt, nicht jedoch zwingend die tatsächliche Nutzung zur Laufzeit. Nutzungsdaten von Chrome Platform Status beziehen sich stets auf den Prozentsatz der Seitenaufrufe in Google Chrome über alle Release-Kanäle und Plattformen hinweg, bei denen eine bestimmte API mindestens einmal verwendet wird.

## Technologieüberblick

In diesem Abschnitt erläutern wir den Unterschied zwischen cloudbasierten und lokalen KI-Modellen, diskutieren die Vor- und Nachteile beider Ansätze und betrachten anschließend lokale Technologien im Detail.

### Cloud versus lokal

Die meisten Menschen nutzen Generative KI über Cloud-Dienste wie <a hreflang="en" href="https://openai.com/api/">OpenAI</a>, <a hreflang="en" href="https://ai.azure.com/">Microsoft Foundry</a>, [AWS Bedrock](https://aws.amazon.com/de/bedrock/), <a hreflang="en" href="https://cloud.google.com/products/ai">Google Cloud AI</a> oder die <a hreflang="en" href="https://platform.deepseek.com/">DeepSeek Platform</a>. Da diese Anbieter über immense Rechenressourcen und Speicherkapazitäten verfügen, bieten sie mehrere entscheidende Vorteile:

- **Hochwertige Antworten**: Die Modelle sind äußerst leistungsfähig und vielseitig.
- **Schnelle Inferenzzeiten**: Antworten werden auf leistungsstarken Servern rasch generiert.
- **Minimaler Datentransfer**: Es müssen lediglich Ein- und Ausgabedaten übertragen werden, nicht das gesamte KI-Modell.
- **Hardwareunabhängigkeit**: Der Dienst funktioniert unabhängig von der Hardware und den Rechenressourcen des Clients.

Cloudbasierte Modelle bringen jedoch auch Nachteile mit sich:

- **Konnektivität**: Sie erfordern eine stabile Internetverbindung.
- **Zuverlässigkeit**: Sie unterliegen Netzwerklatenzen, Serververfügbarkeit und Kapazitätsgrenzen.
- **Datenschutz**: Daten müssen an den Cloud-Dienst übertragen werden, was potenzielle Datenschutzbedenken aufwirft. Oft ist unklar, ob Nutzerdaten für das Training künftiger Modellgenerationen verwendet werden.
- **Kosten**: In der Regel fallen Abonnement- oder API-Nutzungsgebühren an, sodass Website-Betreiber häufig selbst für die Inferenz zahlen müssen.

### Lokale KI-Technologien

Die Einschränkungen cloudbasierter Systeme lassen sich überwinden, indem die Inferenz mithilfe lokaler KI-Technologien – <a hreflang="en" href="https://developer.chrome.com/blog/io24-web-ai-wrapup#:~:text=Web%20AI%20is%20a%20set%20of%20technologies%20and%20techniques%20to%20use%20machine%20learning%20\(ML\)%20models%2C%20client%2Dside%20in%20a%20web%20browser%20running%20on%20a%20device%27s%20CPU%20or%20GPU.">bezeichnet als Web AI</a> – auf den Client verlagert wird. Da Modelle auf das System des Nutzers heruntergeladen werden, lassen sich ihre _Gewichte_ (interne Modellparameter) nicht geheim halten. Folglich kommt dieser Ansatz überwiegend in Kombination mit Open-Weight-Modellen zum Einsatz, die <a hreflang="en" href="https://www.vellum.ai/llm-leaderboard">typischerweise weniger leistungsfähig</a> sind als ihre kommerziellen, cloudbasierten Closed-Weight-Pendants. <a hreflang="en" href="https://epoch.ai/data-insights/open-weights-vs-closed-weights-models">Laut Epoch AI</a> liegen Open-Weight-Modelle im Durchschnitt etwa drei Monate hinter dem jeweiligen Stand der Technik zurück.

{{ figure_markup(
  content="3 Monate",
  caption="Der durchschnittliche Rückstand von Open-Weight-Modellen gegenüber dem aktuellen Stand der Technik.",
  classes="big-number",
) }}

Die <a hreflang="en" href="https://webmachinelearning.github.io/">Web Machine Learning</a> Community Group und Working Group des <a hreflang="en" href="https://www.w3.org/">World Wide Web Consortium</a> (W3C) arbeiten aktiv daran, diesen Wandel zu standardisieren und KI zu einem „vollwertigen Bestandteil des Webs“ zu machen. Diese Initiative folgt zwei zentralen Architekturrichtungen: _Bring Your Own AI_ und _Built-in AI_.

#### Bring Your Own AI

Beim Ansatz Bring Your Own AI (BYOAI) ist der Entwickler selbst dafür verantwortlich, das Modell an den Nutzer auszuliefern. Die Webanwendung lädt eine bestimmte Modell-Binärdatei herunter und führt sie über Low-Level-APIs auf der lokalen Hardware aus. Das ermöglicht den Einsatz hochspezialisierter, exakt auf den Anwendungsfall zugeschnittener Modelle, erfordert jedoch auch erhebliche Bandbreite.

Es gibt <a hreflang="en" href="https://www.w3.org/2024/01/webevolve-series-events/media/slides/hu-ningxin.pdf#page=4">drei Recheneinheiten</a>, die für die lokale KI-Inferenz genutzt werden können:

- _Central Processing Unit_ (CPU): Reagiert schnell, ideal für KI-Workloads mit geringer Latenz.
- _Graphics Processing Unit_ (GPU): Hoher Durchsatz, ideal für KI-beschleunigte Erstellung digitaler Inhalte.
- _Neural Processing Unit_ (NPU) oder _Tensor Processing Unit_ (TPU): Geringer Energieverbrauch, ideal für dauerhafte KI-Workloads und zur Auslagerung von KI-Berechnungen zugunsten der Akkulaufzeit.

Die drei zentralen APIs, die lokale KI-Inferenz ermöglichen, sind WebAssembly (CPU), WebGPU (GPU) und WebNN (CPU, GPU und NPU).

Dabei ist unbedingt zu beachten, dass der Einsatz von WebAssembly und WebGPU noch keine KI-Aktivität belegt: Es handelt sich um Allzweck-APIs, die häufig für Aufgaben wie komplexe Berechnungen, 3D-Visualisierungen oder Spiele genutzt werden.

##### WebAssembly

[WebAssembly](https://developer.mozilla.org/docs/WebAssembly) fungiert als Bytecode für das Web. Code aus verschiedenen Programmiersprachen – darunter C++ und Rust – lässt sich nach WebAssembly kompilieren. So können Entwickler optimierten, hochperformanten Code schreiben, der von der Skript-Engine des Browsers auf der CPU des Nutzers ausgeführt wird.

WebAssembly verfügt über breite Browser-Unterstützung und ist seit 2017 in allen relevanten Browser-Engines implementiert.

{{ figure_markup(
  image="genai-wasm-usage.png",
  caption="WebAssembly-Nutzung im Jahr 2025 laut Daten von Chrome Platform Status.",
  description="Liniendiagramm, das den Anstieg der WebAssembly-Nutzung in Prozent der Seitenaufrufe laut Daten von Chrome Platform Status im Verlauf des Jahres 2025 zeigt. Die Nutzung stieg linear von 4,44 % aktiver Seitenaufrufe im Januar auf 5,64 % im Dezember.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=148205691&format=interactive",
  sheets_gid="303424003"
  )
}}

Laut <a hreflang="en" href="https://chromestatus.com/metrics/feature/timeline/popularity/2237">Daten von Chrome Platform Status</a> verzeichnete die Nutzung von WebAssembly ein lineares Wachstum von 27 % – von 4,44 % der Seitenaufrufe im Januar 2025 auf 5,64 % im Dezember 2025. Im Januar 2024 war WebAssembly lediglich bei 3,37 % der Seitenaufrufe aktiv.

##### WebGPU

[WebGPU](https://developer.mozilla.org/docs/Web/API/WebGPU_API) ist der moderne Nachfolger von [WebGL](https://developer.mozilla.org/docs/Web/API/WebGL_API) und stellt die Leistungsfähigkeit moderner GPUs für das Web bereit. Anders als WebGL, das strikt auf Grafik ausgelegt war, unterstützt WebGPU _Compute Shaders_ und ermöglicht damit allgemeine Berechnungen auf Grafikkarten. Entwickler können so massiv parallele Rechenoperationen, wie sie für KI-Modelle erforderlich sind, direkt auf der Grafikkarte des Nutzers ausführen.

WebGPU hat sich zur Standardgrundlage für das Ausführen von KI-Workloads im Browser entwickelt. Mit der Veröffentlichung von Firefox 141 im November 2025 <a hreflang="en" href="https://web.dev/blog/webgpu-supported-major-browsers">wurde WebGPU in allen relevanten Browser-Engines verfügbar</a> (Chromium, Gecko und WebKit).

{{ figure_markup(
  image="genai-webgpu-usage.png",
  caption="WebGPU-Nutzung im Jahr 2025.",
  description="Balkendiagramm zum Vergleich der WebGPU-Nutzung (Anteil der Seiten in Prozent) zwischen dem Crawl vom Juli 2024 und dem Crawl vom Juli 2025. Auf dem Desktop stieg die Nutzung von 0,035 % auf 0,243 %. Auf Mobilgeräten stieg die Nutzung von 0,029 % auf 0,238 %.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=2117448035&format=interactive",
  sheets_gid="1071092495"
  )
}}

Der HTTP-Archive-Crawl vom Juli 2025 zeigt, dass die API auf 0,243 % aller Desktop-Websites und 0,238 % aller mobilen Websites eingesetzt wird. Obwohl der Gesamtanteil noch klein ist, entspricht dies gegenüber dem Crawl vom Juli 2024 einem deutlichen Anstieg um 591 % auf dem Desktop (zuvor 0,035 %) und um 709 % auf Mobilgeräten (zuvor 0,029 %). <a hreflang="en" href="https://chromestatus.com/metrics/feature/timeline/popularity/3888">Daten von Chrome Platform Status</a> deuten zudem auf ein exponentielles Wachstum der Aktivierungen pro Seitenaufruf hin, die im Verlauf des Jahres 2025 um 147 % zulegten.

##### WebNN

Die <a hreflang="en" href="https://webnn.io/en">Web Neural Network API</a> (WebNN) ist eine dedizierte API speziell für Machine Learning. Die von der WebML Working Group spezifizierte API befindet sich auf dem W3C Recommendation Track – dem formalen Verfahren hin zu einem Webstandard.

WebNN dient als hardwareunabhängige Abstraktionsschicht, über die der Browser Rechenoperationen an die jeweils effizienteste verfügbare Hardware des Geräts weiterleiten kann. Im Gegensatz zu WebAssembly (nur CPU) und WebGPU (nur GPU) kann WebNN Berechnungen auf CPU, GPU und NPU ausführen und erreicht dabei nahezu native Ausführungsgeschwindigkeiten.

{{ figure_markup(
  image="genai-webnn-usage.png",
  caption="WebNN-Nutzung im Jahr 2025 laut Daten von Chrome Platform Status.",
  description="Liniendiagramm, das die WebNN-Nutzung in Prozent der Seitenaufrufe laut Daten von Chrome Platform Status im Verlauf des Jahres 2025 zeigt. Die Verbreitung ist extrem niedrig und schwankt stark; sie erreichte im Februar einen Höchstwert von lediglich 0,000029 % der Seitenaufrufe und fiel im Mai und Juli sogar auf 0 %.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=2004233407&format=interactive",
  sheets_gid="939568069"
  )
}}

WebNN befindet sich in aktiver Entwicklung und ist derzeit <a hreflang="en" href="https://webnn.io/en/api-reference/browser-compatibility/api">in Chromium-basierten Browsern</a> unter ChromeOS, Linux, macOS, Windows und Android hinter einem Flag implementiert. Im November 2025 <a hreflang="en" href="https://github.com/mozilla/standards-positions/issues/1215#issuecomment-3520278819">schloss sich Firefox als zweite Engine mit einer offiziellen Unterstützung der API an</a>. Da WebNN noch eine experimentelle API ist, bleiben die Nutzungszahlen derzeit sehr gering und schwanken stark – mit einer maximalen Aktivierungsrate von 0,000029 % im Februar 2025 laut <a hreflang="en" href="https://chromestatus.com/metrics/feature/timeline/popularity/5023">Daten von Chrome Platform Status</a>.

##### Runtimes: ONNX Runtime und TensorFlow.js

<a hreflang="en" href="https://onnxruntime.ai/docs/tutorials/web/">ONNX Runtime</a> (entwickelt von Microsoft) und <a hreflang="en" href="https://www.tensorflow.org/js">TensorFlow.js</a> (entwickelt von Google) zählen zu den führenden Runtimes für die direkte Ausführung von KI-Modellen im Browser. Sie abstrahieren die Komplexität von Low-Level-Technologien wie WebAssembly, WebGPU und WebNN.

TensorFlow.js ist eng in das TensorFlow-Ökosystem integriert und unterstützt sowohl Training als auch Inferenz, während ONNX Runtime den Schwerpunkt auf plattformübergreifende Inferenz über den ONNX-Standard legt, sodass Modelle aus unterschiedlichsten Frameworks clientseitig ausgeführt werden können.

{{ figure_markup(
  image="genai-runtime-downloads.png",
  caption="npm-Paket-Downloads von `@tensorflow/tfjs` und `onnxruntime-web`.",
  description="Liniendiagramm zum Vergleich der npm-Paket-Downloadzahlen der KI-Runtimes ONNX Runtime und TensorFlow.js von Januar bis November 2025. Die Downloads von ONNX Runtime stiegen rasant von 773.018 im Januar auf 2.204.245 im November, während TensorFlow.js im selben Zeitraum lediglich von 509.599 auf 869.680 Downloads wuchs.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=2128444354&format=interactive",
  sheets_gid="815003361"
  )
}}

Von Januar bis November 2025 stiegen die <a hreflang="en" href="https://npm-stat.com/charts.html?package=onnxruntime-web&from=2025-01-01&to=2025-11-30">npm-Paket-Downloads von ONNX Runtime</a> um 185 %, während die <a hreflang="en" href="https://npm-stat.com/charts.html?package=%40tensorflow%2Ftfjs&from=2025-01-01&to=2025-11-30">Downloads von TensorFlow.js</a> um 70 % zulegten – ein klares Zeichen für das starke und wachsende Entwicklerinteresse an browserbasierter KI.

##### Bibliotheken: WebLLM und Transformers.js

<a hreflang="en" href="https://webllm.mlc.ai/">WebLLM</a>, entwickelt vom Forschungsteam <a hreflang="en" href="https://mlc.ai/">MLC AI</a>, ist eine hochperformante In-Browser-Inferenz-Engine speziell für LLMs. Sie ermöglicht es, verschiedene Open-Weight-LLMs wie <a hreflang="en" href="https://www.llama.com/">Llama</a>, <a hreflang="en" href="https://azure.microsoft.com/en-us/products/phi">Phi</a>, <a hreflang="en" href="https://deepmind.google/models/gemma/">Gemma</a> oder <a hreflang="en" href="https://mistral.ai/">Mistral</a> direkt im Browser auszuführen. Derzeit nutzt WebLLM für die Inferenz WebGPU.

{{ figure_markup(
  image="genai-webllm-downloads.png",
  caption="npm-Paket-Downloads von `@mlc-ai/web-llm`.",
  description="Liniendiagramm, das die npm-Downloads für das Paket `@mlc-ai/web-llm` von Januar bis November 2025 zeigt. Die Downloads stiegen um 340 % von 23.425 Paket-Downloads im Januar auf 103.084 im November, mit einem deutlichen Sprung im August, in dem sich die Downloads von 57.114 im Juli auf 102.440 im August nahezu verdoppelten.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=672596885&format=interactive",
  sheets_gid="87936740"
  )
}}

WebLLM hat sich rasch als eine der bekanntesten Lösungen für LLM-Inferenz im Browser etabliert. Zwischen Januar und November 2025 stiegen die <a hreflang="en" href="https://npm-stat.com/charts.html?package=%40mlc-ai%2Fweb-llm&from=2025-01-01&to=2025-11-30">WebLLM-Paket-Downloads über npm</a> um 340 %. Allein im August verdoppelten sich die Downloadzahlen nahezu; einen konkreten Auslöser für diesen Sprung konnten wir nicht feststellen.

<a hreflang="en" href="https://huggingface.co/docs/transformers.js/index">Transformers.js</a>, entwickelt von <a hreflang="en" href="https://huggingface.co/">Hugging Face</a>, dient als umfassende JavaScript-Bibliothek, die die bekannte Python-API `transformers` widerspiegelt. Unter der Haube stützt sie sich zur Ausführung auf ONNX Runtime. Damit können Entwickler vortrainierte Modelle über einfache High-Level-Pipelines für vielfältige Aufgaben einsetzen – nicht nur für LLMs.

{{ figure_markup(
  image="genai-tfjs-downloads.png",
  caption="npm-Paket-Downloads von `@huggingface/transformers`.",
  description="Liniendiagramm, das die npm-Downloads für das Paket `@huggingface/transformers` von Januar bis November 2025 zeigt. Die Downloads verdreifachten sich nahezu von 240.389 im Januar auf 719.103 im November. Der Trend zeigt zudem eine deutliche Spitze im August mit einem Jahreshöchstwert von 758.393.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=1045307255&format=interactive",
  sheets_gid="303133226"
  )
}}

Von Januar bis November 2025 verdreifachten sich die <a hreflang="en" href="https://npm-stat.com/charts.html?package=%40huggingface%2Ftransformers&from=2025-01-01&to=2025-11-30">npm-Paket-Downloads</a> nahezu – ebenfalls mit einem auffälligen Anstieg im August 2025.

#### Built-in AI

<a hreflang="en" href="https://developer.chrome.com/docs/ai/built-in">Built-in AI</a> ist eine Initiative von Google und Microsoft mit dem Ziel, Webentwicklern High-Level-KI-APIs bereitzustellen. Anders als bei BYOAI nutzt dieser Ansatz Modelle, die direkt vom Browser bereitgestellt werden. Entwickler können zwar kein spezifisches Modell auswählen, doch teilen sich auf diese Weise alle Websites dasselbe Modell, sodass es nur einmal heruntergeladen werden muss.

Die Initiative umfasst mehrere APIs:

- **Prompt API**: Bietet Entwicklern direkten Zugriff auf ein lokales LLM.
- Aufgabenspezifische APIs:
  - **Writing Assistance APIs**: Zusammenfassen, Verfassen und Umschreiben von Texten.
  - **Proofreader API**: Erkennen und Korrigieren von Fehlern in Texten.
  - **Language Detector** und **Translator APIs**: Erkennen der Sprache von Textinhalten und Übersetzen in eine andere Sprache.

Alle APIs werden innerhalb der WebML Community Group spezifiziert; sie befinden sich also noch in der Inkubationsphase und noch nicht auf dem W3C Recommendation Track. Einige der APIs sind bereits allgemein verfügbar, während <a hreflang="en" href="https://developer.chrome.com/docs/ai/built-in-apis">andere ein aktiviertes Browser-Flag erfordern</a> oder sich in einem <a hreflang="en" href="https://developer.chrome.com/docs/web-platform/origin-trials">Origin Trial</a> befinden, für dessen Aktivierung ein registriertes Token nötig ist – anders als WebGPU, das inzwischen stabil und breit verfügbar für produktive Funktionen ist.

{{ figure_markup(
  image="genai-typings-downloads.png",
  caption="npm-Paket-Downloads von `@types/dom-chromium-ai`.",
  description="Liniendiagramm, das die npm-Downloads für das Paket `@types/dom-chromium-ai` von Januar bis November 2025 zeigt. Die Downloads starteten bei 2.653 im Januar, erreichten im August einen Höchststand von 25.770 und gingen anschließend schrittweise auf 12.478 im November zurück.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=83152267&format=interactive",
  sheets_gid="232169116"
  )
}}

<a hreflang="en" href="https://npm-stat.com/charts.html?package=%40types%2Fdom-chromium-ai&from=2025-01-01&to=2025-11-30">Die Downloadzahlen</a> des <a hreflang="en" href="https://www.npmjs.com/package/@types/dom-chromium-ai">Pakets `@types/dom-chromium-ai`</a>, das TypeScript-Typdefinitionen für Built-in AI enthält, könnten den experimentellen Status der APIs widerspiegeln: Nach einem Höchststand von 25.770 Downloads im August 2025 folgte ein schrittweiser Rückgang. Dieser Trend könnte darauf hindeuten, dass Entwickler bei der Einführung experimenteller APIs zurückhaltend sind. Allerdings spiegeln Download-Statistiken eines Typdefinitionen-Pakets nicht zwingend die tatsächliche API-Nutzung wider.

##### Prompt API

Die Prompt API führt eine standardisierte Schnittstelle für den Zugriff auf vom Browser bereitgestellte LLMs ein, etwa <a hreflang="en" href="https://store.google.com/intl/en/ideas/articles/gemini-nano-offline/">Gemini Nano</a> in Chrome oder <a hreflang="en" href="https://learn.microsoft.com/en-us/microsoft-edge/web-platform/prompt-api">Phi-4-mini</a> in Edge. Durch die Nutzung dieser einmalig heruntergeladenen Modelle beseitigt die API die Bandbreitenhürden und Kaltstart-Latenzen, die bei Bibliotheken entstehen, die eigene Modellgewichte laden müssen.

Stand Dezember 2025 befindet sich die Technologie jedoch noch in einer Übergangsphase: Sie wurde <a hreflang="en" href="https://developer.chrome.com/docs/ai/prompt-api">in Chrome 138 vollständig für Browser-Erweiterungen freigegeben</a>, der Zugriff für reguläre Webseiten bleibt aber weiterhin auf ein Origin Trial beschränkt. Auf Mobilgeräten ist die API derzeit nicht verfügbar.

{{ figure_markup(
  image="genai-prompt-api-adoption.png",
  caption="Verbreitung der Prompt API.",
  description="Balkendiagramm zum Vergleich der Verbreitung der Prompt API auf Desktop- und Mobil-Websites im Crawl vom Juli 2025. Die API wurde auf 0,095 % aller Desktop-Websites und 0,078 % aller Mobil-Websites erkannt.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=1191364409&format=interactive",
  sheets_gid="1142091854",
  sql_file="../capabilities/fugu.sql"
  )
}}

Entsprechend steht die Verbreitung noch ganz am Anfang: Die HTTP-Archive-Daten vom Juli 2025 (die erste verfügbare Messung) erkannten die API auf lediglich 0,095 % aller Desktop-Websites und 0,078 % aller mobilen Websites – ein Spiegelbild ihres aktuellen Status als Experiment statt eines Standardwerkzeugs.

Die meisten von uns analysierten Beispiel-Websites nutzten die Prompt API über ein externes Skript, <a hreflang="en" href="https://developers.google.com/publisher-tag/guides/get-started">Google Publisher Tags</a>. Dieses Projekt ermöglicht es Betreibern, dynamische Werbeanzeigen in ihre Websites einzubinden. Das <a hreflang="en" href="https://securepubads.g.doubleclick.net/pagead/managed/js/gpt/m202512040101/pubads_impl.js">Skript für Google Publisher Tags</a> verwendet die Prompt API, um den Seiteninhalt einer Kategorie aus der <a hreflang="en" href="https://github.com/InteractiveAdvertisingBureau/Taxonomies/blob/develop/Content%20Taxonomies/Content%20Taxonomy%203.1.tsv">Content Taxonomy 3.1 des Interactive Advertising Bureau (IAB)</a> zuzuordnen, sowie die Summarizer API (siehe nächster Abschnitt), um eine Zusammenfassung des Seiteninhalts zu erzeugen, und sendet beides an den Server. Während unserer Analyse schien dieser Code-Zweig jedoch nicht aktiv zu sein.

##### Writing Assistance APIs und Proofreader API

Als Nächstes betrachten wir die aufgabenspezifischen APIs. Die <a hreflang="en" href="https://learn.microsoft.com/en-us/microsoft-edge/web-platform/writing-assistance-apis">Writing Assistance APIs</a> abstrahieren die Komplexität des Prompt Engineerings: Sie nutzen dasselbe zugrunde liegende eingebettete LLM, wenden jedoch spezialisierte System-Prompts für klar umrissene sprachliche Aufgaben an:

- **Writer API**: erstellt neue Inhalte auf Basis eines Prompts
- **Rewriter API**: formuliert Eingaben auf Basis eines Prompts um
- **Summarizer API**: erstellt eine Zusammenfassung eines Textes

Zusätzlich ermöglicht die <a hreflang="en" href="https://developer.chrome.com/docs/ai/proofreader-api">Proofreader API</a> Entwicklern, Texte Korrektur zu lesen sowie Grammatik- und Rechtschreibfehler zu beheben.

Die Summarizer API wurde mit Chrome 138 ausgeliefert. Stand Dezember 2025 befinden sich die Writer, Rewriter und Proofreader API im Origin Trial. Keine dieser APIs ist derzeit auf Mobilgeräten verfügbar.

Im HTTP-Archive-Crawl vom Juli 2025 wurden lediglich Aufrufe von `Writer.create()` erkannt (auf 0,127 % der Desktop- und 0,137 % der mobilen Websites). Obwohl dies zunächst auf eine Nutzung der Writer API hindeutete, ergaben manuelle Prüfungen, dass viele Stichproben-Websites tatsächlich den <a hreflang="en" href="https://github.com/protobufjs/protobuf.js/blob/827ff8e48253e9041f19ac81168aa046dbdfb041/src/writer.js#L142">Writer von Protobuf.js</a> verwendeten, der dieselbe API-Signatur besitzt. Daher haben wir uns entschieden, das Diagramm für diese Kennzahl wegzulassen.

##### Translator und Language Detector APIs

Die letzte Kategorie der Built-in-AI-APIs bilden die [Translator und Language Detector APIs](https://developer.mozilla.org/docs/Web/API/Translator_and_Language_Detector_APIs). Anders als die Writing Assistance APIs basieren diese Schnittstellen nicht auf LLMs, sondern auf spezialisierten, aufgabenspezifischen neuronalen Netzen – sie liegen damit außerhalb der engen Definition von Generativer KI.

<a hreflang="en" href="https://developer.chrome.com/release-notes/138#web_apis">Die APIs wurden mit Chrome 138 ausgeliefert</a>, sind derzeit jedoch nicht auf Mobilgeräten verfügbar.

{{ figure_markup(
  image="genai-translator-language-detector-adoption.png",
  caption="Verbreitung der Translator und Language Detector APIs.",
  description="Balkendiagramm zum Vergleich der Verbreitung der Translator und Language Detector APIs auf Desktop- und Mobil-Websites im Crawl vom Juli 2025. Die Verbreitungsraten sind nahezu identisch: Die Translator API wurde auf 0,277 % der Desktop- und 0,262 % der Mobil-Websites gefunden, während die Language Detector API auf 0,276 % der Desktop- und 0,261 % der Mobil-Websites auftrat.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=463876937&format=interactive",
  sheets_gid="1189045533",
  sql_file="../capabilities/fugu.sql"
  )
}}

Sie weisen unter den Built-in-AI-APIs die größte Verbreitung auf. Der HTTP-Archive-Crawl vom Juli 2025 erkannte die Translator API auf 0,277 % aller Desktop-Websites und 0,262 % aller mobilen Websites; die Language Detector API kam auf lediglich 0,001 Prozentpunkte weniger Websites vor.

Viele der von uns geprüften Beispiel-Websites nutzten das Bewertungs-Tool <a hreflang="en" href="http://Judge.me">Judge.me</a>, ein Add-on für Shopify-Shops. Judge.me <a hreflang="en" href="https://judge.me/help/en/articles/11379816-translating-reviews-in-the-review-widget">verwendet sowohl die Language Detector als auch die Translator API</a>, was die enge Kopplung der Nutzung erklären dürfte: Die Language Detector API war auf nahezu derselben absoluten Anzahl an Websites vorhanden und lag nur um rund 100 Websites hinter der Translator API zurück.

#### Browserspezifische Runtimes: Firefox AI Runtime

Als Alternative zu den von Chromium-Seite vorgeschlagenen Built-in-AI-APIs experimentiert Firefox mit der <a hreflang="en" href="https://firefox-source-docs.mozilla.org/toolkit/components/ml/index.html">Firefox AI Runtime</a> – einer lokalen, nativ ausgeführten Inferenz-Runtime auf Basis von Transformers.js und der ONNX Runtime. Für das öffentliche Web ist diese Runtime allerdings noch nicht zugänglich. Sie steht bislang ausschließlich Erweiterungen und anderen privilegierten Anwendungen offen, wie etwa der <a hreflang="en" href="https://www.firefox.com/en-US/features/translate/">integrierten Übersetzungsfunktion</a> von Firefox.

## Auffindbarkeit

In diesem Abschnitt betrachten wir die Dynamik der Auffindbarkeit im Web angesichts der zunehmenden Verbreitung von Generativer KI. Im Fokus stehen dabei zwei zentrale Ansätze, die steuern, wie KI-Plattformen und -Dienste Inhalte erfassen: die Dateien `robots.txt` und `llms.txt`.

### `robots.txt`

Die <a hreflang="en" href="https://www.robotstxt.org/">Datei `robots.txt`</a> im Stammverzeichnis einer Domain (zum Beispiel `http://example.com/robots.txt`) ermöglicht es Website-Betreibern, Crawling-Direktiven für automatisierte Bots festzulegen. Historisch wurde das Web-Crawling vor allem von Suchmaschinen und Archiven durchgeführt. Im Zeitalter der Generativen KI können Websites jedoch auch von KI-Agenten oder von Modellanbietern gecrawlt werden, die Daten im Internet-Maßstab zum Training ihrer LLMs sammeln. Entsprechend greifen Websites verstärkt auf `robots.txt`-Dateien zurück, um den Zugriff für diese Crawler zu steuern.

Ein Beispiel für eine Direktive, die sich an den User-Agent `GPTBot` richtet – <a hreflang="en" href="https://platform.openai.com/docs/bots">den OpenAI für das Modelltraining einsetzt</a> –, ist nachfolgend dargestellt:

```
User-Agent: GPTBot
Disallow: /
```

Wichtig zu beachten ist, dass die Einhaltung von `robots.txt` freiwillig ist und keine strikte technische Zugriffskontrolle durchsetzt.

{{ figure_markup(
  image="genai-robots-txt-adoption.png",
  caption="Verbreitung von `robots.txt`.",
  description="Balkendiagramm zum Vergleich von Websites mit und ohne `robots.txt`. Bemerkenswerte 94,1 % der Websites liefern diese Datei aus.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=1609639660&format=interactive",
  sheets_gid="342591090",
  sql_file="sites-with-robot-txt.sql"
  )
}}

Die Nutzung von `robots.txt` bleibt weit verbreitet: Rund 94,1 % der etwa 12,9 Millionen analysierten Websites enthalten eine `robots.txt`-Datei mit mindestens einer Direktive.

{{ figure_markup(
  image="genai-robots-txt-directives.png",
  caption="Häufigste `robots.txt`-Direktiven nach Website-Rang.",
  description="Balkendiagramm der häufigsten `robots.txt`-User-Agent-Direktiven nach Website-Rang. Der Platzhalter `*` ist die häufigste Direktive, gefolgt von der Direktive `gptbot`. Der nächste KI-Bot, `claudebot`, liegt auf Platz acht. Top-1k-Websites nennen Bots deutlich häufiger als weniger populäre Websites. So wird `gptbot` in der `robots.txt`-Datei von 20,9 % der Top-1k-Websites, 12,1 % der Top-10k-Websites, 6,1 % der Top-100k-Websites, 3,6 % der Top-1-Million-Websites und 4 % der Top-10-Millionen-Websites erwähnt.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=1897808878&format=interactive",
  width="621",
  height="845",
  sheets_gid="342591090",
  sql_file="user-agent-named.sql"
  )
}}

Die obige Abbildung zeigt die am häufigsten beobachteten Direktiven über alle Websites hinweg, gruppiert nach ihrem Rang. Die Wildcard-Direktive `*` ist am weitesten verbreitet und kommt in 97,4 % der `robots.txt`-Dateien vor; sie erlaubt Website-Betreibern, globale Regeln für alle Bots festzulegen. Der zweithäufigste User-Agent ist `gptbot` (Hinweis: Für unsere Analyse wurden User-Agent-Namen in Kleinbuchstaben normalisiert), dessen Verbreitung [von 2,6 % im Jahr 2024](../2024/seo#ai-crawlers) auf [rund 4,5 % im Jahr 2025](../2025/seo#ai-crawlers-named-in-robotstxt) anstieg.

Weitere häufig adressierte KI-Bots stammen von <a hreflang="en" href="https://www.anthropic.com/">Anthropic</a> (`claudebot`, `anthropic-ai`, `claude-web`), Google (`google-extended`), OpenAI (`chatgpt-user`) und <a hreflang="en" href="https://www.perplexity.ai/">Perplexity</a> (`perplexitybot`).

Direktiven für KI-Bots finden sich deutlich häufiger auf populären Websites, wobei nahezu alle den Zugriff untersagen. Das liegt wahrscheinlich daran, dass bekannte Websites KI-Crawler einschränken können, ohne ihren organischen Traffic negativ zu beeinträchtigen. Insgesamt beobachteten wir eine deutliche Zunahme KI-spezifischer Direktiven in `robots.txt`-Dateien.

### `llms.txt`

Die <a hreflang="en" href="https://llmstxt.org/">Datei `llms.txt`</a> ist ein neuer Vorschlag, der LLMs dabei helfen soll, eine Website zur Inferenzzeit effektiv zu nutzen. Ähnlich wie `robots.txt` liegt sie im Stammverzeichnis einer Domain (zum Beispiel `https://example.com/llms.txt`). Der zentrale Unterschied liegt in der Funktion: Während `robots.txt` Bots anweist, was sie beim Training oder bei der Inferenz crawlen dürfen und was nicht, liefert `llms.txt` eine strukturierte, LLM-freundliche Übersicht über die Inhalte der Website. So können LLMs bei der Beantwortung von Nutzeranfragen in Echtzeit effizient durch eine Website navigieren.

{{ figure_markup(
  image="genai-llms-txt-adoption.png",
  caption="Verbreitung von `llms.txt`.",
  description="Balkendiagramm zum Vergleich von Desktop- und Mobil-Websites mit und ohne `llms.txt`. Die Datei ist lediglich auf 2,13 % der Desktop- und 2,1 % der Mobil-Websites vorhanden und fehlt auf der überwiegenden Mehrheit von 97,87 % der Desktop- und 97,9 % der Mobil-Websites.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=1543827839&format=interactive",
  sheets_gid="187293662"
  )
}}

Da `llms.txt` noch relativ neu ist, beobachteten wir im Web eine sehr geringe Verbreitung. Auf Desktop-Seiten weisen nur 2,13 % gültige `llms.txt`-Einträge auf, während bei 97,87 % keine solche Datei vorhanden ist. Mobile Seiten zeigten ein ähnliches Bild: 2,1 % enthielten gültige Einträge, bei 97,9 % fehlten sie.

Die überwältigende Mehrheit der Websites formuliert also noch keine expliziten KI-Zugriffspräferenzen über `llms.txt`. Wo die Datei vorhanden ist, deutet sie darauf hin, dass Early Adopters mit KI-gestützter Auffindbarkeit experimentieren, agentische Anwendungsfälle unterstützen oder _Generative Engine Optimization_ (GEO) erkunden. Im Unterschied zur Suchmaschinenoptimierung (SEO) konzentriert sich GEO darauf, Inhalte für LLMs oder KI-gestützte Suchwerkzeuge wie Perplexity oder den <a hreflang="en" href="https://search.google/ways-to-search/ai-mode/">Google AI Mode</a> leicht verarbeitbar zu machen. Weitere Informationen finden sich im Kapitel [SEO](/seo#llmstxt).

## KI-Fingerabdrücke

Dienste wie <a hreflang="en" href="https://chatgpt.com/">OpenAI ChatGPT</a>, <a hreflang="en" href="https://gemini.google.com/">Google Gemini</a> und <a hreflang="en" href="https://www.copilot.com/">Microsoft Copilot</a> sind bereits weit verbreitet. Immer häufiger werden Inhalte mit Unterstützung von KI erstellt. Dieser Abschnitt analysiert den Einfluss von Generativer KI auf Webinhalte und Quellcode.

### KI-Farben

Modelle neigen dazu, bestimmte Wörter überproportional häufig zu verwenden, die dann als KI-Fingerabdruck dienen können. Forschende der Florida State University verglichen wissenschaftliche Arbeiten, die zwischen 2020 und 2024 auf PubMed veröffentlicht wurden. <a hreflang="en" href="https://aclanthology.org/2025.coling-main.426.pdf">Ihre Analyse</a> ergab einen verblüffenden Anstieg von 6.697 % bei der Verwendung des englischen Wortes „delves“. Auch die übrigen Konjugationen des Verbs „delve“ nahmen deutlich zu. Zwar sollten solche Indikatoren niemals genutzt werden, um Einzelfälle als KI-generiert einzustufen, doch helfen sie dabei, die allgemeine Entwicklung der Verbreitung zu verstehen. In diesem Abschnitt des Kapitels gehen wir (ganz im Sinne von „delve into“ ;) ) typischen Mustern auf den Grund, die LLMs beim Erstellen von Websites nutzen.

{{ figure_markup(
  content="6.697%",
  caption="Anstieg der Verwendung des Wortes „delves“ in wissenschaftlichen Arbeiten auf PubMed.",
  classes="big-number",
) }}

Der am leichtesten erkennbare Hinweis auf KI-generiertes Webdesign ist der allgegenwärtige Einsatz von Violetttönen und Farbverläufen, häufig bezeichnet als „<a hreflang="en" href="https://ai-engineering-trend.medium.com/the-mystery-behind-ais-purple-problem-revealed-0234afdb292e">the AI Purple Problem</a>“.

<a hreflang="en" href="https://x.com/adamwathan">Adam Wathan</a>, Schöpfer des weit verbreiteten CSS-Frameworks <a hreflang="en" href="https://tailwindcss.com/">Tailwind</a>, merkte <a hreflang="en" href="https://youtu.be/AG_791Y-vs4?t=86">in einem aktuellen Interview</a> an, dass dieser Trend wahrscheinlich auf den Zeitpunkt großer KI-Trainings-Crawls zurückgeht. Anfang der 2020er-Jahre setzte das Tailwind-Team in seiner Dokumentation und in Beispielen stark auf tiefe Violetttöne, um damalige Designtrends abzubilden. LLMs, die auf diesen Daten trainiert wurden, scheinen dadurch eine Ästhetik „eingefroren“ zu haben, die inzwischen längst von moderneren Trends – etwa der aktuellen Vorliebe für schwarze Designs – abgelöst wurde.

Um die „AI-Purple“-Ästhetik zu quantifizieren, analysierten wir das CSS (zuständig für das Styling von Websites) aller Startseiten in unserem Datensatz aus den Jahren nach der Veröffentlichung von ChatGPT. Wir verfolgten das Vorkommen der bekannten Farbe `indigo-500` (`#6366f1`), den Einsatz von CSS-Farbverläufen sowie weitere Farben, die mit KI-generierten Websites in Verbindung gebracht werden.

{{ figure_markup(
  image="genai-ai-colors-tailwind.png",
  caption="Verwendung von „KI-Farben“ im Zeitverlauf auf Tailwind-Seiten.",
  description="Liniendiagramm zum Vergleich der Verwendung der genannten KI-Farben und von indigo-500 auf Tailwind-Seiten auf Basis vierteljährlicher HTTP-Archive-Crawls seit Q3 2022. Beide Linien folgen einem ähnlichen Muster mit Nutzungsraten, die um rund 2 % der Tailwind-Seiten schwanken. Bei keiner der beiden Farben zeigt sich ein nennenswerter Anstieg.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=1045089879&format=interactive",
  width="642",
  height="417",
  sheets_gid="1065437374",
  sql_file="gradient.sql"
  )
}}

Da Tailwind das bevorzugte Framework für LLMs wie Claude, Gemini und die Modelle von OpenAI ist, untersuchten wir gezielt den Anteil der Tailwind-basierten Websites mit diesen Indikatoren. Tailwind-Webseiten wurden mithilfe eines <a hreflang="en" href="https://github.com/HTTPArchive/wappalyzer">Wappalyzer-Forks</a> des HTTP Archive identifiziert. Überraschenderweise gab es keinen nennenswerten Sprung bei Websites, die entweder `indigo-500` oder die anderen beiden häufig genannten KI-Farben (`#8b5cf6` Violett und `#a855f7` Lila) verwenden.

{{ figure_markup(
  image="genai-ai-colors.png",
  caption="Verwendung von „KI-Farben“ im Zeitverlauf.",
  description="Liniendiagramm zum Vergleich der Verwendung der genannten KI-Farben und von indigo-500 über alle Seiten hinweg auf Basis vierteljährlicher HTTP-Archive-Crawls seit Q3 2022. Ihr Einsatz stieg von 0,02 % (Violett/Lila) und 0,03 % (indigo-500) in Q3 2022 auf 0,49 % (Violett/Lila) und 0,54 % (indigo-500) in Q4 2025, wobei indigo-500 leicht beliebter wurde.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=428756366&format=interactive",
  width="642",
  height="417",
  sheets_gid="1065437374",
  sql_file="gradient.sql"
  )
}}

Aufgrund des explosiven Gesamtwachstums des Tailwind-Frameworks verzeichneten diese spezifischen Farben jedoch einen deutlichen Anstieg, wenn man sie als Anteil am gesamten Web misst.

Unsere Analyse stützte sich ausschließlich auf CSS-Variablen, da das Parsen des gesamten Quellcodes praktikable Grenzen überschritten hätte. Entsprechend stellen unsere Zahlen eine konservative Schätzung dar. Websites mit fest codierten Hex-Werten (zum Beispiel `#6366f1`) oder älteren Präprozessoren blieben für unsere Abfragen unsichtbar. Zudem würde bereits eine Abweichung der Helligkeit einer Farbe um 1 % dazu führen, dass sie unserer Erkennung entgeht.

Trotz der häufigen Online-Debatten über <a hreflang="en" href="https://www.wikipedia.org/wiki/AI_slop">„AI Slop“</a> und violettlastige Designs legt unsere Analyse des HTTP-Archive-Datensatzes nahe, dass dieser Trend weniger auf eine „Vorliebe“ der KI für Violett zurückzuführen ist als vielmehr auf den allgemeinen Popularitätszuwachs von Tailwind.

Wir prüften außerdem auf Anstiege bei Farbverläufen, Schatten und bestimmten Schriftarten, fanden jedoch keine statistisch signifikanten Zuwächse.

### Vibe-Coding-Plattformen

Einer der Gründe für die große Zahl neu erstellter Websites ist das Aufkommen von Plattformen, die den Aufbau von Websites erheblich vereinfachen. Nach der Verbreitung von Content-Management-Systemen (CMS) im vergangenen Jahrzehnt können Nutzer nun über diese Leitplanken hinausgehen und Werkzeuge wie <a hreflang="en" href="https://v0.app/">v0</a>, <a hreflang="en" href="https://replit.com/">Replit</a> oder <a hreflang="en" href="https://lovable.dev/">Lovable</a> verwenden, um Websites per Konversations-KI zu generieren. Diese Plattformen erlauben es Nutzern, Seiten unter ihrer eigenen Domain oder über eine von der Plattform bereitgestellte Subdomain (zum Beispiel `mywebsite.tool.com`) zu veröffentlichen.

{{ figure_markup(
  image="genai-vibe-coding-subdomains.png",
  caption="Subdomains von Vibe-Coding-Plattformen.",
  description="Liniendiagramm zum Vergleich der Anzahl von Subdomains von Vibe-Coding-Plattformen im Verhältnis zum gesamten HTTP-Archive-Datensatz auf Basis vierteljährlicher Crawls seit Q1 2020. Vercel führt den Trend an und steigt seit 2021 stetig bis auf fast 0,04 % aller Websites im Oktober 2025, während neuere Anbieter wie Lovable und Replit ab Anfang 2025 eine sichtbare Verbreitung zeigen.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=1670163713&format=interactive",
  width="797",
  height="417",
  sheets_gid="2051033428",
  sql_file="vibecodetools.sql"
  )
}}

Das obige Diagramm veranschaulicht das relative Wachstum der Subdomains von Vibe-Coding-Plattformen im HTTP-Archive-Datensatz. Zwar bleibt Vercel (`*.vercel.app`) der dominierende Anbieter, doch bot das Unternehmen Subdomain-Hosting bereits lange vor der Veröffentlichung seines Vibe-Coding-Tools v0 (`*.v0.dev`) Ende 2023 an. Die Daten zeigten nach dem Start von v0 keinen unmittelbaren Sprung. Lovable (`*.lovable.app` und `*.lovable.dev`) wuchs von nur 10 Subdomains Anfang 2025 auf 315 im Oktober 2025. Zu beachten ist, dass dies ausschließlich Seiten umfasst, die im Datensatz enthalten sind. Laut Lovable <a hreflang="en" href="https://lovable.dev/blog/one-year-of-lovable">werden auf Lovable jeden einzelnen Tag 100.000 neue Projekte erstellt</a>.

### Die `.ai`-Domain

{{ figure_markup(
  image="genai-ai-domain.png",
  caption="Verbreitung der .ai-Domain 2022 im Vergleich zu 2025 nach Rang.",
  description="Balkendiagramm zum Vergleich der Anzahl von .ai-Domains vor der Veröffentlichung von ChatGPT (Juni 2022) gegenüber Juli 2025, gruppiert nach Website-Rang. Unter den Top-1k-Websites stieg die Zahl von null Websites im Jahr 2022 auf zwei im Jahr 2025. In den Top 10k wuchs sie von 1 auf 21. In den unteren Rängen beschleunigt sich der Trend: 17 gegenüber 180 in den Top 100k, 273 gegenüber 1.606 in den Top 1 Million und 2.824 gegenüber 11.848 in den Top 10 Millionen Websites.",
  chart_url="https://docs.google.com/spreadsheets/d/e/2PACX-1vTXSz19p32lprObXmLblQxEy5u0Sjd9QajNixDEOJutiaxi1aWk37ojoY5Z3D-GfgHg3Ggu23VZS2yI/pubchart?oid=702698195&format=interactive",
  sheets_gid="8436279",
  sql_file="ai_tld.sql"
  )
}}

Obwohl sowohl KI als auch die `.ai`-Domain schon lange vor ChatGPT existierten, lösten die im Anschluss entstandenen neuen Möglichkeiten eine Welle KI-nativer Unternehmen aus. Viele von ihnen griffen zur Top-Level-Domain `.ai`, <a hreflang="en" href="https://www.iana.org/domains/root/db/ai.html">der länderspezifischen Endung von Anguilla</a>. Dieser Trend führte über alle Ränge hinweg zu einem deutlichen Anstieg der `.ai`-Domainregistrierungen, wie die obige Abbildung zeigt, die die Landschaft vor ChatGPT im Jahr 2022 mit der Nutzung im Jahr 2025 vergleicht.

Die einzigen beiden `.ai`-Domains, die es im Chrome-Datensatz unter die 1.000 meistbesuchten Websites schafften, waren https://character.ai und eine Website für Erwachseneninhalte.

## Fazit

Im Jahr 2025 hat sich Generative KI von einer reinen Cloud-Technologie zu einer grundlegenden Browser-Komponente entwickelt. BYOAI dominierte die unmittelbare Verbreitung, getrieben durch das Wachstum grundlegender APIs wie WebAssembly und WebGPU sowie Bibliotheken wie WebLLM und Transformers.js. Zugleich begann Built-in AI, das Fundament für eine standardisierte KI-Schicht direkt im Browser zu legen. Zwischen restriktiveren `robots.txt`-Dateien und der offenen Struktur von `llms.txt` hat sich ein Spannungsfeld aufgebaut. Der Aufstieg von Vibe Coding und `.ai`-Domains zeigt, dass KI nicht nur verändert, wie Anwendungen funktionieren, sondern auch, wie sie entstehen.

Mit Blick über 2025 hinaus zeichnet sich bereits der nächste Entwicklungssprung ab: Agentische KI (Agentic AI). Wir bewegen uns weg von der Ära interaktiver Chatbots hin zu autonomen Agenten, die Entscheidungen treffen, mehrstufige Workflows ausführen und komplexe Aufgaben ohne fortlaufendes menschliches Eingreifen lösen können. Dieser Wandel bringt eine neue Klasse „agentischer Browser“ hervor, wie <a hreflang="en" href="https://www.perplexity.ai/comet">Perplexity Comet</a>, <a hreflang="en" href="https://chatgpt.com/atlas/">ChatGPT Atlas</a> oder <a hreflang="en" href="https://www.operaneon.com/">Opera Neon</a>.

Um diese Agenten mit den umfangreichen Ressourcen des Webs zu verbinden, entstehen neue Protokolle wie <a hreflang="en" href="https://github.com/webmachinelearning/webmcp">WebMCP</a> (Web Model Context Protocol). Ähnlich wie HTTP die Übertragung von Ressourcen standardisiert, zielt WebMCP darauf ab, die Art und Weise zu standardisieren, wie Agenten Weboberflächen wahrnehmen und bedienen – damit das KI-native Web nicht nur lesbar, sondern auch handlungsfähig wird.
