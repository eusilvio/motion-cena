/**
 * Every string the landing shows, one dictionary per locale.
 * Facts and numbers come from README.md / README.en.md; the demo sentence and the
 * pipeline excerpts are synthetic examples written for this page.
 */
export type Locale = "pt" | "en";

/** a spoken word with its timestamps in seconds, as in audio/words.json */
export interface HeroWord {
  w: string;
  s: number;
  e: number;
}
/** a request, a short name for its tab and what comes out of it */
export interface AskItem {
  tab: string;
  ask: string;
  out: string[];
}

export interface PipelineStep {
  name: string;
  phase: 0 | 1 | 2 | 3;
  /** path relative to the repo root; null when the step writes no file */
  file: string | null;
  note: string;
  lang: "md" | "json" | "html" | "sh" | "chat";
  code: string;
}

export interface CostRow {
  piece: string;
  voice: string;
  first: number;
  total: number;
  firstLabel: string;
  totalLabel: string;
  tokens: string;
  cost: string;
  costFirst: string;
  render: string;
}

const CLONE = "git clone https://github.com/eusilvio/motion-cena.git";

const pt = {
  lang: "pt-BR",
  decimal: ",",
  hero: {
    title: "Você manda a ideia. A fala manda no tempo.",
    lead: "Um agente de código escreve o roteiro, grava a locução, anima cada cena na palavra dita e entrega o MP4 pronto pra postar.",
    clone: CLONE,
    cloneButton: "Copiar git clone",
    copy: "Copiar",
    copied: "Copiado",
    guide: "Ler o guia",
    agents: "Dirige com o agente que você já usa",
    srStage: "Demonstração sem som: um vídeo vertical sobre juros compostos, em que cada efeito dispara na palavra a que está preso.",
  },

  /** the compound interest video: 1.000 at 1% a month for 60 months is 1.816,70 */
  demo: {
    title: "A voz vem antes. A animação obedece.",
    lead: "Cada palavra ganha um timestamp e cada ênfase dispara no quadro em que ela é dita. Arraste o cursor: o vídeo do topo acompanha.",
    suiteLabel: "Demonstração: timeline ancorada na fala",
    wordsLabel: "Palavras da locução",
    play: "Reproduzir",
    pause: "Pausar",
    playhead: "Cursor de tempo, em quadros",
    start: "início",
    frame: "quadro",
    effect: "efeito",
    currency: "R$ ",
    thousands: ".",
    month: "mês",
    rate: "1%",
    perMonth: "ao mês",
    becomes: "viram",
    after: "60 meses a 1%",
    scenes: ["Saldo parado", "1% ao mês", "Cinco anos depois"],
    words: [
      { w: "Mil", s: 0.2, e: 0.48 },
      { w: "reais", s: 0.5, e: 0.92 },
      { w: "parados", s: 0.96, e: 1.5 },
      { w: "continuam", s: 1.54, e: 2.08 },
      { w: "mil", s: 2.1, e: 2.32 },
      { w: "reais.", s: 2.34, e: 2.78 },
      { w: "A", s: 3.02, e: 3.12 },
      { w: "1%", s: 3.14, e: 3.68 },
      { w: "ao", s: 3.7, e: 3.82 },
      { w: "mês,", s: 3.84, e: 4.2 },
      { w: "em", s: 4.42, e: 4.52 },
      { w: "cinco", s: 4.54, e: 4.92 },
      { w: "anos,", s: 4.94, e: 5.46 },
      { w: "viram", s: 5.95, e: 6.32 },
      { w: "1.817.", s: 6.35, e: 7.7 },
    ] as HeroWord[],
  },

  examples: {
    title: "Dois vídeos feitos aqui",
    lead: "Completos, com narração, trilha e efeitos. Aperte o play e ligue o som.",
    link: "Ver como cada um foi feito, passo a passo",
  },
  ask: {
    title: "Fala como falaria com um editor",
    lead: "Em qualquer idioma. O vídeo sai no idioma do pedido.",
    items: [
      {
        tab: "Um tema",
        ask: "Faz um reels de 30 s explicando juros compostos. Pesquisa os fatos.",
        out: ["Pesquisa com fonte", "Roteiro com 3 hooks", "Locução e animação", "MP4 de Reels e TikTok"],
      },
      {
        tab: "Um PDF",
        ask: "Transforma esse PDF num vídeo de dados no estilo do meu site.",
        out: ["Os melhores números do relatório", "A página de origem de cada um", "As cores e fontes do site"],
      },
      {
        tab: "O código do app",
        ask: "Analisa o app em ../loja e faz um vídeo de 40 s do produto.",
        out: ["Fatos, telas e marca tirados do código", "Sem ler .env", "Sem ler dado de produção"],
      },
      {
        tab: "Sua gravação",
        ask: "Anima em cima desse vídeo em que eu falo, com legenda palavra por palavra.",
        out: ["A sua gravação como base", "Legenda e palavra-chave", "Cards no ritmo da fala"],
      },
      {
        tab: "Um carrossel",
        ask: "Faz em carrossel de 7 slides.",
        out: ["Capa com gancho", "Um slide por ideia", "PNG por slide", "Legenda e texto alternativo"],
      },
      {
        tab: "Um efeito exato",
        ask: "Título entra com slide in em 0,4 s ease out, benefícios com stagger de 0,15 s.",
        out: ["Exatamente isso", "O dicionário traduz cada termo em código"],
      },
    ] as AskItem[],
    iterate: "Depois é iterar:",
    iterations: ["troca pelo hook B", "tira a música", "divide em 3 stories", "faz a versão pro YouTube"],
  },

  pipeline: {
    title: "Do pedido ao MP4, tudo aberto",
    lead: "São 14 etapas, gravadas em projects/<slug>/. Dá para parar, revisar e pedir só o pedaço que mudou.",
    phases: ["direção", "revisão", "produção", "entrega"],
    listLabel: "Etapas do pipeline",
    noFile: "nenhum arquivo novo",
    steps: [
      {
        name: "Brief",
        phase: 0,
        file: "projects/juros-compostos/brief.md",
        note: "Modo de entrada, gênero, plataforma, duração e de onde vêm marca e voz.",
        lang: "md",
        code: `# Juros compostos em 30 s

- Modo de entrada: tema (pesquisa na web, fontes em source/research.md)
- Gênero: explicativo
- Plataforma: vertical (Reels + TikTok), 1080×1920, 30 fps
- Duração-alvo: 30 s (pedido)
- Público e tom: quem guarda dinheiro parado; tom direto
- Marca: nenhuma no pedido, a direção visual vem da ideia central
- Voz: edge-tts, pt-BR-FranciscaNeural`,
      },
      {
        name: "Formato narrativo",
        phase: 0,
        file: "projects/juros-compostos/plan.md",
        note: "Testa o mesmo conteúdo em quatro formatos ou mais e escolhe um, com o motivo.",
        lang: "md",
        code: `## Análise de formato
### Comparação
Ângulo: R$ 1.000 parados contra R$ 1.000 a 1% ao mês.
Tensão: a diferença começa em R$ 10 e cresce sozinha.
### Experimento
### Explicação por analogia
### Listicle

**Escolhido:** comparação. Dois saldos lado a lado mostram
a diferença sem precisar de fórmula.`,
      },
      {
        name: "Roteiro + 3 hooks",
        phase: 0,
        file: "projects/juros-compostos/plan.md",
        note: "Três ganchos com nota no teste de lacuna e a narração dentro do orçamento de palavras da duração.",
        lang: "md",
        code: `## Roteiro
**Hook recomendado:** A

- Hook A (contra a crença, nota 9): Mil reais parados
  continuam mil reais. A 1% ao mês, em cinco anos, viram 1.817.
- Hook B (lacuna, nota 8): No primeiro mês você ganha
  10 reais. No mês 60, ganha 18.
- Hook C (informa demais, nota 4): Juro composto é juro
  em cima de juro.

Palavras: 74, orçamento para 30 s: 75
Duração estimada: 29 s`,
      },
      {
        name: "Ideia central",
        phase: 0,
        file: "projects/juros-compostos/plan.md",
        note: "Três ideias com dispositivos diferentes. O registro de vídeos anteriores veta a que repete.",
        lang: "md",
        code: `## Ideia central
Ideia A: o vídeo inteiro é um extrato bancário que ganha
  uma linha por mês.
Ideia B: um cofre de vidro enchendo de moedas.
  Vetada: repete um vídeo do registro.
Ideia C: uma régua de 60 meses que vira gráfico.

**Escolhida:** A. Abre no extrato com R$ 1.000, cada mês
soma uma linha e o saldo faz count-up até R$ 1.817.`,
      },
      {
        name: "Storyboard",
        phase: 0,
        file: "projects/juros-compostos/storyboard.json",
        note: "O contrato entre história e animação: trecho da fala, visual, movimento e a palavra que dispara cada ênfase.",
        lang: "json",
        code: `{
  "id": "s5",
  "narration": "Em cinco anos, viram mil oitocentos e dezessete.",
  "visual": "Linha 60 do extrato, saldo em destaque.",
  "motion": "saldo: count-up 0,8 s power2.out",
  "anchors": [
    { "id": "saldo", "phrase": "mil oitocentos e dezessete", "effect": "count-up" }
  ],
  "sfx": [
    { "type": "riser", "at": "anchor:saldo", "offset": -1.6 },
    { "type": "impact", "at": "anchor:saldo" }
  ]
}`,
      },
      {
        name: "Revisão",
        phase: 1,
        file: null,
        note: "O agente mostra o plan.md e espera você aprovar antes de gastar crédito de voz e render. Se você pediu “faz tudo direto”, ele segue e anota que pulou a revisão.",
        lang: "chat",
        code: `agente  O plano está em projects/juros-compostos/plan.md:
        hook A, ideia do extrato, 74 palavras, 29 s.
        Posso gravar a locução?
você    pode, mas usa o hook B`,
      },
      {
        name: "Marca",
        phase: 2,
        file: "projects/juros-compostos/brand.json",
        note: "Cores, fontes e tokens de movimento. Sem marca no pedido, tudo sai da ideia central.",
        lang: "json",
        code: `{
  "source": "ideia central: extrato bancário",
  "colors": {
    "bg": "#F4F1EA",
    "text": "#1B1D21",
    "primary": "#1F7A4D",
    "negative": "#C2413B"
  },
  "fonts": {
    "display": { "family": "IBM Plex Mono", "weights": [500, 700], "source": "google" },
    "body": { "family": "Inter", "weights": [400, 600], "source": "google" }
  },
  "motion": { "ease_in": "power3.out", "ease_out": "power2.in", "base_duration": 0.45 }
}`,
      },
      {
        name: "Locução com timestamps",
        phase: 2,
        file: "projects/juros-compostos/audio/words.json",
        note: "A voz sai antes da animação, e cada palavra ganha início e fim em segundos.",
        lang: "sh",
        code: `$ uv run scripts/tts_edge.py --text-file projects/juros-compostos/narration.txt \\
    --voice pt-BR-FranciscaNeural --out projects/juros-compostos/audio
voice.mp3 + words.json (75 words, ~28.9s) -> projects/juros-compostos/audio

[
  {"word": "No", "start": 0.12, "end": 0.24},
  {"word": "primeiro", "start": 0.25, "end": 0.66},
  {"word": "mês", "start": 0.67, "end": 0.95},
  {"word": "você", "start": 0.98, "end": 1.21},
  {"word": "ganha", "start": 1.22, "end": 1.53},`,
      },
      {
        name: "Timeline",
        phase: 2,
        file: "projects/juros-compostos/timeline.json",
        note: "Cada cena e cada ênfase presas às palavras ditas, em segundos e em quadros.",
        lang: "sh",
        code: `$ uv run scripts/build_timeline.py projects/juros-compostos/storyboard.json \\
    projects/juros-compostos/audio/words.json --fps 30 \\
    --out projects/juros-compostos/timeline.json
7 scenes, 12 sfx cues, 29.40s @ 30fps -> projects/juros-compostos/timeline.json

"anchors": [
  {
    "id": "saldo",
    "phrase": "mil oitocentos e dezessete",
    "effect": "count-up",
    "start": 24.62,
    "end": 26.1,
    "startFrame": 739,
    "endFrame": 783
  }
]`,
      },
      {
        name: "Animação",
        phase: 2,
        file: "projects/juros-compostos/video/index.html",
        note: "Composição HyperFrames com uma timeline GSAP pausada. O render pede cada quadro pelo tempo, então a ênfase cai no quadro da palavra.",
        lang: "html",
        code: `<section id="s5" class="clip" data-start="22.9" data-duration="4.1">
  <p class="saldo">R$ <span id="saldo">1.000</span></p>
</section>

<script>
  const tl = gsap.timeline({ paused: true });
  const saldo = document.querySelector("#saldo");
  const conta = { v: 1000 };
  // quadro 739: a voz diz "mil oitocentos e dezessete"
  tl.to(conta, {
    v: 1817, duration: 0.8, ease: "power2.out",
    onUpdate: () => (saldo.textContent = conta.v.toFixed(0)),
  }, 24.62);
  window.__timelines["main"] = tl;
</script>`,
      },
      {
        name: "Som",
        phase: 2,
        file: "projects/juros-compostos/audio/mix.wav",
        note: "Cada efeito sonoro marca um evento visual, a voz fica sempre por cima e o mix final sai a −14 LUFS.",
        lang: "sh",
        code: `$ uv run scripts/synth_sfx.py --only whoosh,pop,riser,impact \\
    --out projects/juros-compostos/audio/sfx
$ uv run scripts/mix_audio.py projects/juros-compostos/timeline.json \\
    --voice projects/juros-compostos/audio/voice.mp3 \\
    --sfx-dir projects/juros-compostos/audio/sfx \\
    --out projects/juros-compostos/audio/mix.wav
mix: voice + 12 sfx, 29.40s -> projects/juros-compostos/audio/mix.wav`,
      },
      {
        name: "Zona segura",
        phase: 3,
        file: null,
        note: "Percorre o vídeo a cada 0,25 s e reprova texto, card ou logo que fica na área da interface. O render só sai com zero erro.",
        lang: "sh",
        code: `$ uv run scripts/safe_zone_check.py projects/juros-compostos/video --preset vertical
== projects/juros-compostos/video vs vertical (zona: topo 288 · base 672 · esq 65 · dir 192 px) · 29.4s a cada 0.25s
0 erro(s), 0 aviso(s)`,
      },
      {
        name: "Render",
        phase: 3,
        file: "creatives/reels/juros-compostos-ig-reels.mp4",
        note: "Um render vertical serve Reels, TikTok e Shorts. O vídeo sai em creatives/, fora da pasta do projeto.",
        lang: "sh",
        code: `$ cd projects/juros-compostos/video
$ npx hyperframes render -o ../../../creatives/reels/juros-compostos-ig-reels.mp4

creatives/reels/
  juros-compostos-ig-reels.mp4   1080×1920, 30 fps, 29,4 s
  juros-compostos-tiktok.mp4     cópia: a zona vertical já cobre o TikTok`,
      },
      {
        name: "QA",
        phase: 3,
        file: "projects/juros-compostos/out/juros-compostos_contact.jpg",
        note: "Confere canvas, fps, duração, codec e loudness, e gera a contact sheet com a zona da interface pintada de vermelho.",
        lang: "sh",
        code: `$ QA_DIR=projects/juros-compostos/out bash scripts/qa_video.sh \\
    creatives/reels/juros-compostos-ig-reels.mp4 ig-reels
== creatives/reels/juros-compostos-ig-reels.mp4
  OK   resolution 1080x1920 (expected 1080x1920)
  OK   fps 30.00 (expected 30)
  OK   video codec h264 / yuv420p (want h264 / yuv420p)
  OK   audio track aac
  INFO duration 29.40s
  OK   duration <= 180s (preset ig-reels)
  OK   loudness -14.1 LUFS (want -16..-12)
  OK   true peak -1.3 dBTP (want <= -1)
  OK   no silent gaps > 1.5s (found 0)
RESULT: PASS (now review the images)`,
      },
    ] as PipelineStep[],
  },

  /** {total}, {curated} and {families} are filled from the dictionary itself at build time */
  effects: {
    title: "{total} jeitos de pedir movimento",
    lead: "São {families} famílias, com {curated} efeitos curados. Cada um tem duração, ease e código GSAP seguro para render.",
    link: "Abrir o explorador de efeitos",
    /** one request per tile of the wall, by effect id */
    asks: {
      slam: "Título entra com slam em 0,22 s, power4.out, na palavra “agora”.",
      typewriter: "Escreve o comando com typewriter em 1,05 s.",
      highlight: "Marca a palavra-chave com highlight em 0,4 s, power2.out.",
      stagger: "Benefícios entram com stagger, 0,4 s cada, power3.out.",
      glitch: "Troca de cena com glitch de 0,3 s.",
      "squash-stretch": "O ponto quica com squash & stretch em 1,03 s.",
      "draw-on": "A curva aparece com draw-on em 1 s, power2.inOut.",
      morph: "O círculo vira card com morph em 0,6 s, power3.inOut.",
      "bar-grow": "As barras sobem com bar grow em 0,8 s, power3.out.",
      iris: "Abre a próxima cena com iris em 0,6 s, power3.inOut.",
      "whip-pan": "Do antes para o depois com whip pan em 0,35 s.",
      "blur-in": "Subtítulo entra com blur in em 0,5 s, power2.out.",
    } as Record<string, string>,
    samples: { slam: "AGORA", type: "digitando", mark: "marca", stagger: "UM A UM", glitch: "ERRO", iris: "corta", before: "antes", after: "depois", blur: "foco" },
  },

  zone: {
    title: "Nada fica embaixo dos botões",
    lead: "Um medidor percorre o vídeo a cada quarto de segundo e reprova texto, card ou logo que entra na área da interface do Reels, TikTok ou Shorts.",
    slider: "Mova o card pela tela",
    top: "topo",
    bottom: "base",
    card: "R$ 1.817",
    pass: "Aprovado",
    fail: "Reprovado",
    passNote: "O card está livre da interface. Pode renderizar.",
    topNote: "O card entra na faixa do topo. O render não sai.",
    bottomNote: "O card fica embaixo da legenda e dos botões. O render não sai.",
    link: "Testar a zona segura",
  },

  start: {
    title: "Monta o set em três comandos",
    lead: "Precisa de Node 22+, FFmpeg, uv e um agente de código.",
    steps: [
      { label: "Clona o repositório", lines: [CLONE, "cd motion-cena"], note: "" },
      {
        label: "Prepara a máquina",
        lines: ["./setup.sh"],
        note: "Confere Node, FFmpeg, uv e o agente, cria as pastas locais e o .env.local.",
      },
      {
        label: "Abre o agente na pasta",
        lines: ["claude"],
        note: "Ou codex, agy, opencode, ou abre a pasta no Grok Build (antes Cursor), Devin Desktop (antes Windsurf) ou VS Code com Copilot.",
      },
    ],
    copy: "Copiar",
    copied: "Copiado",
    copyStep: "Copiar os comandos do passo",
    keysTitle: "Sem chave de API",
    keys: "O pipeline roda inteiro sem chave nenhuma: voz grátis pelo edge-tts e efeitos sonoros sintetizados na sua máquina. Com ELEVENLABS_API_KEY no .env.local, a voz sobe de nível e dá pra clonar a sua.",
    windowsTitle: "No Windows",
    windows:
      "Use o WSL 2: o pipeline roda inteiro, igual no Linux. O setup.ps1 prepara a pasta pelo PowerShell, mas no Windows nativo parte do fluxo não roda.",
    windowsLink: "Passo a passo no Windows",
    firstTitle: "Depois, o primeiro pedido",
    first: "Faz um reels de 30 s explicando juros compostos. Pesquisa os fatos.",
    firstLink: "Guia do primeiro vídeo",
  },

  cost: {
    title: "Um reels em 42 minutos de agente",
    lead: "Números de produções reais feitas com este repositório no Claude Code (Opus 5.5), entre 20/10 e 04/11/2026, num notebook comum. Servem de ordem de grandeza: os seus vão variar.",
    colTime: "Tempo do agente",
    colCost: "Custo equivalente na API",
    legendFirst: "até a 1ª entrega",
    rows: [
      {
        piece: "Reels de 30 s a partir do código de um produto",
        voice: "Voz ElevenLabs",
        first: 30,
        total: 42,
        firstLabel: "30 min",
        totalLabel: "42 min (1 ajuste)",
        tokens: "24,8 M",
        cost: "US$ 10,58",
        costFirst: "US$ 8,37 na 1ª entrega",
        render: "2 min 18 s",
      },
      {
        piece: "Reels de 46 s a partir do código de um produto, com trilha",
        voice: "Voz e trilha ElevenLabs",
        first: 25,
        total: 41,
        firstLabel: "25 min",
        totalLabel: "41 min (1 ajuste)",
        tokens: "25,2 M",
        cost: "US$ 12,18",
        costFirst: "US$ 8,03 na 1ª entrega",
        render: "2 min 20 s a 2 min 32 s",
      },
      {
        piece: "Carrossel de 6 slides a partir de um texto pronto, com checagem dos números na web",
        voice: "Sem voz",
        first: 3,
        total: 7,
        firstLabel: "3 min",
        totalLabel: "7 min (2 ajustes)",
        tokens: "8,5 M",
        cost: "US$ 3,22",
        costFirst: "US$ 1,24 na 1ª entrega",
        render: "5 s (PNG)",
      },
    ] as CostRow[],
    notes:
      "Os minutos contam o tempo em que o agente estava trabalhando, do seu pedido até a última ação dele. Cada rodada de ajuste nos vídeos somou de 12 a 16 min e de 8 a 10 M tokens (US$ 2 a 4).",
    tip: "Para gastar menos, faça uma peça por sessão: a cada pedido o agente relê a conversa inteira, e tudo fica gravado em projects/<slug>/ para a sessão seguinte continuar.",
    link: "Cada etapa medida, voz e planos do Claude",
  },

  agents: {
    names: ["Claude Code", "Codex", "Antigravity", "Grok Build", "GitHub Copilot", "OpenCode", "Devin Desktop"],
    link: "Como cada agente lê o projeto",
  },

  cta: {
    title: "Cena 01, tomada 1.",
    body: "Código, skill e documentação estão no GitHub, sob licença MIT. Efeito novo no dicionário, receita de estilo ou relato de instalação numa máquina diferente: tudo isso ajuda.",
    github: "Abrir no GitHub",
    contribute: "Como contribuir",
  },

  links: {
    examples: "/guia/exemplos",
    guide: "/guia/introducao",
    effects: "/efeitos",
    platforms: "/referencia/plataformas",
    windows: "/guia/windows",
    firstVideo: "/guia/primeiro-video",
    cost: "/guia/custo-e-tempo",
    agents: "/guia/agentes",
    contribute: "/comunidade/contribuir",
  },
};

export type LandingCopy = typeof pt;
export type DemoCopy = LandingCopy["demo"];

const en: LandingCopy = {
  lang: "en-US",
  decimal: ".",
  hero: {
    title: "You send the idea. The voice sets the timing.",
    lead: "A coding agent writes the script, records the voiceover, animates each scene on the spoken word and delivers the MP4 ready to post.",
    clone: CLONE,
    cloneButton: "Copy git clone",
    copy: "Copy",
    copied: "Copied",
    guide: "Read the guide",
    agents: "Drive it with the agent you already use",
    srStage: "Silent demo: a vertical video about compound interest, where each effect fires on the word it is pinned to.",
  },

  demo: {
    title: "The voice comes first. The animation obeys.",
    lead: "Every word gets a timestamp and every emphasis fires on the frame where it is spoken. Drag the playhead: the video at the top follows.",
    suiteLabel: "Demo: a timeline anchored to the speech",
    wordsLabel: "Voiceover words",
    play: "Play",
    pause: "Pause",
    playhead: "Playhead, in frames",
    start: "start",
    frame: "frame",
    effect: "effect",
    currency: "$",
    thousands: ",",
    month: "month",
    rate: "1%",
    perMonth: "a month",
    becomes: "it’s",
    after: "60 months at 1%",
    scenes: ["Money sitting still", "1% a month", "Five years later"],
    words: [
      { w: "$1,000", s: 0.2, e: 0.92 },
      { w: "sitting", s: 0.96, e: 1.24 },
      { w: "still", s: 1.26, e: 1.5 },
      { w: "stays", s: 1.54, e: 1.98 },
      { w: "$1,000.", s: 2.0, e: 2.78 },
      { w: "At", s: 3.0, e: 3.12 },
      { w: "1%", s: 3.14, e: 3.68 },
      { w: "a", s: 3.7, e: 3.78 },
      { w: "month,", s: 3.8, e: 4.2 },
      { w: "in", s: 4.42, e: 4.52 },
      { w: "five", s: 4.54, e: 4.9 },
      { w: "years,", s: 4.92, e: 5.46 },
      { w: "it’s", s: 5.95, e: 6.32 },
      { w: "$1,817.", s: 6.35, e: 7.7 },
    ],
  },

  examples: {
    title: "Two videos made here",
    lead: "Complete, with narration, music and sound effects. Press play and turn the sound on.",
    link: "See how each one was made, step by step",
  },
  ask: {
    title: "Talk to it like a video editor",
    lead: "In any language. The video comes out in the language you wrote in.",
    items: [
      {
        tab: "A topic",
        ask: "Make a 30 s Reels explaining compound interest. Research the facts.",
        out: ["Sourced research", "A script with 3 hooks", "Voiceover and animation", "The MP4 for Reels and TikTok"],
      },
      {
        tab: "A PDF",
        ask: "Turn this PDF into a data video in my website's style.",
        out: ["The best numbers from the report", "The source page of each one", "Your website's colors and fonts"],
      },
      {
        tab: "Your app's code",
        ask: "Analyze the app in ../loja and make a 40 s product video.",
        out: ["Facts, screens and brand from the code", "Without reading .env", "Without reading production data"],
      },
      {
        tab: "Your recording",
        ask: "Animate over this video of me talking, with word-by-word captions.",
        out: ["Your recording as the base", "Captions and keywords", "Cards in the rhythm of the speech"],
      },
      {
        tab: "A carousel",
        ask: "Make it a 7-slide carousel.",
        out: ["A cover with a hook", "One slide per idea", "A PNG per slide", "Post caption and alt text"],
      },
      {
        tab: "An exact effect",
        ask: "Title enters with a slide in, 0.4 s ease out, benefits with a 0.15 s stagger.",
        out: ["Exactly that", "The dictionary turns each term into code"],
      },
    ],
    iterate: "Then you iterate:",
    iterations: ["switch to hook B", "drop the music", "split it into 3 stories", "make the YouTube version"],
  },

  pipeline: {
    title: "From request to MP4, all in the open",
    lead: "There are 14 steps, saved in projects/<slug>/. You can stop, review and ask for only the part that changed.",
    phases: ["direction", "review", "production", "delivery"],
    listLabel: "Pipeline steps",
    noFile: "no new file",
    steps: [
      {
        name: "Brief",
        phase: 0,
        file: "projects/compound-interest/brief.md",
        note: "Input mode, genre, platform, duration and where the brand and voice come from.",
        lang: "md",
        code: `# Compound interest in 30 s

- Input mode: tema (web research, sources in source/research.md)
- Genre: explainer
- Platform: vertical (Reels + TikTok), 1080×1920, 30 fps
- Target duration: 30 s (requested)
- Audience and tone: people with savings sitting idle; direct
- Brand: none in the request, visual direction comes from the central idea
- Voice: edge-tts, en-US-AriaNeural`,
      },
      {
        name: "Narrative format",
        phase: 0,
        file: "projects/compound-interest/plan.md",
        note: "Tests the same content in four formats or more and picks one, with the reason.",
        lang: "md",
        code: `## Format analysis
### Comparison
Angle: $1,000 sitting still against $1,000 at 1% a month.
Tension: the gap starts at $10 and grows on its own.
### Experiment
### Explanation by analogy
### Listicle

**Chosen:** comparison. Two balances side by side show
the gap without a formula.`,
      },
      {
        name: "Script + 3 hooks",
        phase: 0,
        file: "projects/compound-interest/plan.md",
        note: "Three hooks scored on the gap test, and narration inside the word budget for the duration.",
        lang: "md",
        code: `## Script
**Recommended hook:** A

- Hook A (against the belief, score 9): $1,000 sitting still
  stays $1,000. At 1% a month, in five years, it is $1,817.
- Hook B (gap, score 8): In month one you earn $10.
  In month 60, you earn $18.
- Hook C (gives it away, score 4): Compound interest is
  interest on interest.

Words: 74, budget for 30 s: 75
Estimated duration: 29 s`,
      },
      {
        name: "Central idea",
        phase: 0,
        file: "projects/compound-interest/plan.md",
        note: "Three ideas with different devices. The log of earlier videos vetoes the one that repeats.",
        lang: "md",
        code: `## Central idea
Idea A: the whole video is a bank statement that gains
  one line per month.
Idea B: a glass jar filling up with coins.
  Vetoed: repeats a video in the log.
Idea C: a 60-month ruler that turns into a chart.

**Chosen:** A. Opens on a statement at $1,000, each month
adds a line and the balance counts up to $1,817.`,
      },
      {
        name: "Storyboard",
        phase: 0,
        file: "projects/compound-interest/storyboard.json",
        note: "The contract between story and animation: speech excerpt, visual, motion and the word that fires each emphasis.",
        lang: "json",
        code: `{
  "id": "s5",
  "narration": "In five years, it becomes one thousand eight hundred seventeen.",
  "visual": "Line 60 of the statement, balance highlighted.",
  "motion": "balance: count-up 0.8 s power2.out",
  "anchors": [
    { "id": "balance", "phrase": "one thousand eight hundred seventeen", "effect": "count-up" }
  ],
  "sfx": [
    { "type": "riser", "at": "anchor:balance", "offset": -1.6 },
    { "type": "impact", "at": "anchor:balance" }
  ]
}`,
      },
      {
        name: "Review",
        phase: 1,
        file: null,
        note: "The agent shows plan.md and waits for your approval before spending voice and render credits. If you asked to “do it all straight through”, it goes on and notes that review was skipped.",
        lang: "chat",
        code: `agent   The plan is in projects/compound-interest/plan.md:
        hook A, the statement idea, 74 words, 29 s.
        Can I record the voiceover?
you     yes, but use hook B`,
      },
      {
        name: "Brand",
        phase: 2,
        file: "projects/compound-interest/brand.json",
        note: "Colors, fonts and motion tokens. With no brand in the request, all of it comes from the central idea.",
        lang: "json",
        code: `{
  "source": "central idea: bank statement",
  "colors": {
    "bg": "#F4F1EA",
    "text": "#1B1D21",
    "primary": "#1F7A4D",
    "negative": "#C2413B"
  },
  "fonts": {
    "display": { "family": "IBM Plex Mono", "weights": [500, 700], "source": "google" },
    "body": { "family": "Inter", "weights": [400, 600], "source": "google" }
  },
  "motion": { "ease_in": "power3.out", "ease_out": "power2.in", "base_duration": 0.45 }
}`,
      },
      {
        name: "Voiceover with timestamps",
        phase: 2,
        file: "projects/compound-interest/audio/words.json",
        note: "The voice is made before the animation, and every word gets a start and an end in seconds.",
        lang: "sh",
        code: `$ uv run scripts/tts_edge.py --text-file projects/compound-interest/narration.txt \\
    --voice en-US-AriaNeural --out projects/compound-interest/audio
voice.mp3 + words.json (75 words, ~28.9s) -> projects/compound-interest/audio

[
  {"word": "In", "start": 0.12, "end": 0.22},
  {"word": "month", "start": 0.23, "end": 0.55},
  {"word": "one", "start": 0.56, "end": 0.8},
  {"word": "you", "start": 0.83, "end": 0.96},
  {"word": "earn", "start": 0.97, "end": 1.28},`,
      },
      {
        name: "Timeline",
        phase: 2,
        file: "projects/compound-interest/timeline.json",
        note: "Every scene and every emphasis pinned to the spoken words, in seconds and in frames.",
        lang: "sh",
        code: `$ uv run scripts/build_timeline.py projects/compound-interest/storyboard.json \\
    projects/compound-interest/audio/words.json --fps 30 \\
    --out projects/compound-interest/timeline.json
7 scenes, 12 sfx cues, 29.40s @ 30fps -> projects/compound-interest/timeline.json

"anchors": [
  {
    "id": "balance",
    "phrase": "one thousand eight hundred seventeen",
    "effect": "count-up",
    "start": 24.62,
    "end": 26.1,
    "startFrame": 739,
    "endFrame": 783
  }
]`,
      },
      {
        name: "Animation",
        phase: 2,
        file: "projects/compound-interest/video/index.html",
        note: "A HyperFrames composition with one paused GSAP timeline. The render asks for each frame by time, so the emphasis lands on the word's frame.",
        lang: "html",
        code: `<section id="s5" class="clip" data-start="22.9" data-duration="4.1">
  <p class="balance">$<span id="balance">1,000</span></p>
</section>

<script>
  const tl = gsap.timeline({ paused: true });
  const balance = document.querySelector("#balance");
  const count = { v: 1000 };
  // frame 739: the voice says "one thousand eight hundred seventeen"
  tl.to(count, {
    v: 1817, duration: 0.8, ease: "power2.out",
    onUpdate: () => (balance.textContent = count.v.toFixed(0)),
  }, 24.62);
  window.__timelines["main"] = tl;
</script>`,
      },
      {
        name: "Sound",
        phase: 2,
        file: "projects/compound-interest/audio/mix.wav",
        note: "Each sound effect marks a visual event, the voice always sits on top and the final mix lands at −14 LUFS.",
        lang: "sh",
        code: `$ uv run scripts/synth_sfx.py --only whoosh,pop,riser,impact \\
    --out projects/compound-interest/audio/sfx
$ uv run scripts/mix_audio.py projects/compound-interest/timeline.json \\
    --voice projects/compound-interest/audio/voice.mp3 \\
    --sfx-dir projects/compound-interest/audio/sfx \\
    --out projects/compound-interest/audio/mix.wav
mix: voice + 12 sfx, 29.40s -> projects/compound-interest/audio/mix.wav`,
      },
      {
        name: "Safe zone",
        phase: 3,
        file: null,
        note: "Steps through the video every 0.25 s and fails any text, card or logo that stays in the interface area. The render only goes out with zero errors.",
        lang: "sh",
        code: `$ uv run scripts/safe_zone_check.py projects/compound-interest/video --preset vertical
== projects/compound-interest/video vs vertical (zona: topo 288 · base 672 · esq 65 · dir 192 px) · 29.4s a cada 0.25s
0 erro(s), 0 aviso(s)`,
      },
      {
        name: "Render",
        phase: 3,
        file: "creatives/reels/compound-interest-ig-reels.mp4",
        note: "One vertical render serves Reels, TikTok and Shorts. The video goes to creatives/, outside the project folder.",
        lang: "sh",
        code: `$ cd projects/compound-interest/video
$ npx hyperframes render -o ../../../creatives/reels/compound-interest-ig-reels.mp4

creatives/reels/
  compound-interest-ig-reels.mp4   1080×1920, 30 fps, 29.4 s
  compound-interest-tiktok.mp4     copy: the vertical zone already covers TikTok`,
      },
      {
        name: "QA",
        phase: 3,
        file: "projects/compound-interest/out/compound-interest_contact.jpg",
        note: "Checks canvas, fps, duration, codec and loudness, and makes the contact sheet with the interface area painted red.",
        lang: "sh",
        code: `$ QA_DIR=projects/compound-interest/out bash scripts/qa_video.sh \\
    creatives/reels/compound-interest-ig-reels.mp4 ig-reels
== creatives/reels/compound-interest-ig-reels.mp4
  OK   resolution 1080x1920 (expected 1080x1920)
  OK   fps 30.00 (expected 30)
  OK   video codec h264 / yuv420p (want h264 / yuv420p)
  OK   audio track aac
  INFO duration 29.40s
  OK   duration <= 180s (preset ig-reels)
  OK   loudness -14.1 LUFS (want -16..-12)
  OK   true peak -1.3 dBTP (want <= -1)
  OK   no silent gaps > 1.5s (found 0)
RESULT: PASS (now review the images)`,
      },
    ],
  },

  effects: {
    title: "{total} ways to ask for motion",
    lead: "There are {families} families, with {curated} curated effects. Each one has a duration, an ease and render-safe GSAP code.",
    link: "Open the effects explorer",
    asks: {
      slam: "Title enters with a slam in 0.22 s, power4.out, on the word “now”.",
      typewriter: "Type the command with a typewriter in 1.05 s.",
      highlight: "Mark the keyword with a highlight in 0.4 s, power2.out.",
      stagger: "Benefits enter with a stagger, 0.4 s each, power3.out.",
      glitch: "Change scenes with a 0.3 s glitch.",
      "squash-stretch": "The dot bounces with squash & stretch in 1.03 s.",
      "draw-on": "The curve appears with a draw-on in 1 s, power2.inOut.",
      morph: "The circle becomes a card with a morph in 0.6 s, power3.inOut.",
      "bar-grow": "The bars rise with a bar grow in 0.8 s, power3.out.",
      iris: "Open the next scene with an iris in 0.6 s, power3.inOut.",
      "whip-pan": "From before to after with a whip pan in 0.35 s.",
      "blur-in": "Subtitle enters with a blur in, 0.5 s, power2.out.",
    },
    samples: { slam: "NOW", type: "typing...", mark: "mark", stagger: "1 BY 1", glitch: "ERROR", iris: "cut", before: "before", after: "after", blur: "focus" },
  },

  zone: {
    title: "Nothing ends up under the buttons",
    lead: "A checker scans the video every quarter of a second and fails any text, card or logo that enters the Reels, TikTok or Shorts interface area.",
    slider: "Move the card around the screen",
    top: "top",
    bottom: "bottom",
    card: "$1,817",
    pass: "Passed",
    fail: "Failed",
    passNote: "The card is clear of the interface. Ready to render.",
    topNote: "The card enters the top band. The render does not go out.",
    bottomNote: "The card sits under the caption and the buttons. The render does not go out.",
    link: "Try the safe zone",
  },

  start: {
    title: "Build the set in three commands",
    lead: "You need Node 22+, FFmpeg, uv and a coding agent.",
    steps: [
      { label: "Clone the repository", lines: [CLONE, "cd motion-cena"], note: "" },
      {
        label: "Prepare the machine",
        lines: ["./setup.sh"],
        note: "Checks Node, FFmpeg, uv and the agent, and creates the local folders and .env.local.",
      },
      {
        label: "Open the agent in the folder",
        lines: ["claude"],
        note: "Or codex, agy, opencode, or open the folder in Grok Build (formerly Cursor), Devin Desktop (formerly Windsurf) or VS Code with Copilot.",
      },
    ],
    copy: "Copy",
    copied: "Copied",
    copyStep: "Copy this step's commands",
    keysTitle: "No API key needed",
    keys: "The whole pipeline runs without one: free voice through edge-tts and sound effects synthesized on your machine. With ELEVENLABS_API_KEY in .env.local, the voice gets better and you can clone your own.",
    windowsTitle: "On Windows",
    windows:
      "Use WSL 2: the whole pipeline runs, same as on Linux. setup.ps1 prepares the folder from PowerShell, but on native Windows part of the flow does not run.",
    windowsLink: "Windows step by step",
    firstTitle: "Then, the first request",
    first: "Make a 30 s Reels explaining compound interest. Research the facts.",
    firstLink: "First video guide",
  },

  cost: {
    title: "A Reels in 42 agent minutes",
    lead: "Numbers from real productions made with this repository in Claude Code (Opus 5.5), between Oct 20 and Nov 4, 2026, on an ordinary laptop. Treat them as an order of magnitude: yours will vary.",
    colTime: "Agent time",
    colCost: "Equivalent API cost",
    legendFirst: "to 1st delivery",
    rows: [
      {
        piece: "30 s Reels from a product's code",
        voice: "ElevenLabs voice",
        first: 30,
        total: 42,
        firstLabel: "30 min",
        totalLabel: "42 min (1 revision)",
        tokens: "24.8 M",
        cost: "US$ 10.58",
        costFirst: "US$ 8.37 at 1st delivery",
        render: "2 min 18 s",
      },
      {
        piece: "46 s Reels from a product's code, with a music track",
        voice: "ElevenLabs voice and music",
        first: 25,
        total: 41,
        firstLabel: "25 min",
        totalLabel: "41 min (1 revision)",
        tokens: "25.2 M",
        cost: "US$ 12.18",
        costFirst: "US$ 8.03 at 1st delivery",
        render: "2 min 20 s to 2 min 32 s",
      },
      {
        piece: "6-slide carousel from finished text, with the numbers checked on the web",
        voice: "No voice",
        first: 3,
        total: 7,
        firstLabel: "3 min",
        totalLabel: "7 min (2 revisions)",
        tokens: "8.5 M",
        cost: "US$ 3.22",
        costFirst: "US$ 1.24 at 1st delivery",
        render: "5 s (PNG)",
      },
    ],
    notes:
      "The minutes count the time the agent was working, from your request to its last action. Each revision round on the videos added 12 to 16 min and 8 to 10 M tokens (US$ 2 to 4).",
    tip: "To spend less, make one piece per session: every request re-reads the whole conversation, and everything is saved in projects/<slug>/ so the next session picks up where it left off.",
    link: "Per-step timings, voice and Claude plans",
  },

  agents: {
    names: ["Claude Code", "Codex", "Antigravity", "Grok Build", "GitHub Copilot", "OpenCode", "Devin Desktop"],
    link: "How each agent reads the project",
  },

  cta: {
    title: "Scene 01, take 1.",
    body: "Code, skill and docs are on GitHub, under the MIT license. A new effect for the dictionary, a style recipe or an install report from a different machine: all of it helps.",
    github: "Open on GitHub",
    contribute: "How to contribute",
  },

  links: {
    examples: "/en/guide/examples",
    guide: "/en/guide/introduction",
    effects: "/en/effects",
    platforms: "/en/reference/platforms",
    windows: "/en/guide/windows",
    firstVideo: "/en/guide/first-video",
    cost: "/en/guide/cost-and-time",
    agents: "/en/guide/agents",
    contribute: "/en/community/contributing",
  },
};

export const REPO_URL = "https://github.com/eusilvio/motion-cena";
export const COPY: Record<Locale, LandingCopy> = { pt, en };
