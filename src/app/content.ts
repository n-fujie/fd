/* ─── Site copy, English and Japanese ─────────────────────────────────────────
 * Accuracy rules (owner's brief, 2026-12-05):
 * - Never present an unconcluded joint study, licence, manufacturing record,
 *   funding round, or product sale as fact. Every activity carries a status.
 * - Keep current activity, R&D concepts, and future commercialization plans apart.
 * - Fujie Denko is a brand; the legal entity is Godo Kaisha TERRA (合同会社TERRA).
 * - No generated images that could be mistaken for real equipment or products:
 *   corporate pages use drawn diagrams only.
 */
import type { Lang } from "./i18n";

type L<T = string> = Record<Lang, T>;

export const IDENTITY: L = {
  en: "Deep-tech development and commercialization in neuromorphic engineering, bioelectronics, and heterogeneous neural systems.",
  ja: "ニューロモルフィック工学、生体電子工学、異種神経システムの技術開発・製品化・事業化。",
};

export const BRAND: L = { en: "Fujie Denko", ja: "Fujie Denko（藤江電工）" };

/* ─── Status vocabulary ─────────────────────────────────────────────────── */
export type Status = "current" | "development" | "planned";
export const STATUS_LABEL: L<Record<Status, string>> = {
  en: { current: "Current activity", development: "R&D concept", planned: "Future plan" },
  ja: { current: "現在の活動", development: "研究開発構想", planned: "将来の計画" },
};

/* ─── Technology domains ────────────────────────────────────────────────── */
export type Stage = "theory" | "computational" | "design";
export const STAGE_LABEL: L<Record<Stage, string>> = {
  en: { theory: "Theory & research planning", computational: "Computational research", design: "Device design · not built" },
  ja: { theory: "理論・研究計画", computational: "計算機実験", design: "装置設計 · 未試作" },
};

export const DOMAINS: { id: string; stage: Stage; name: L; body: L }[] = [
  {
    id: "neuromorphic",
    stage: "computational",
    name: { en: "Neuromorphic Engineering", ja: "ニューロモルフィック工学" },
    body: {
      en: "Computing architectures modelled on the event-driven, parallel operation of nervous systems, designed together with the sensors and circuits that feed them.",
      ja: "神経系の事象駆動・並列的な動作に学ぶ計算アーキテクチャを、信号を供給するセンサーや回路と一体で設計します。",
    },
  },
  {
    id: "snn",
    stage: "computational",
    name: { en: "Spiking Neural Networks", ja: "スパイキングニューラルネットワーク" },
    body: {
      en: "Networks that compute with timed spikes. We study spike encoding of tactile signals, internal state, and temporal inference when the sensor configuration changes.",
      ja: "時刻をもつスパイクで計算するネットワーク。触覚信号のスパイク符号化、内部状態、センサー構成が変化する条件での時間的推論を研究しています。",
    },
  },
  {
    id: "biophysics",
    stage: "theory",
    name: { en: "Neural Biophysics", ja: "神経生物物理学" },
    body: {
      en: "The physical basis of neural signalling — membranes, ion channels, and electrical dynamics — as a reference for device and circuit design.",
      ja: "膜、イオンチャネル、電気的ダイナミクスなど神経信号の物理的基盤を、素子・回路設計の参照として扱います。",
    },
  },
  {
    id: "bioelectronics",
    stage: "design",
    name: { en: "Bioelectronics", ja: "生体電子工学" },
    body: {
      en: "Electronics that interface with the body: flexible electrodes, electronic skin, and tactile sensing arrays.",
      ja: "柔軟電極、電子皮膚、触覚センサアレイなど、身体と接続する電子工学です。",
    },
  },
  {
    id: "physical-computing",
    stage: "computational",
    name: { en: "Physical Neural Computing", ja: "物理ニューラル計算" },
    body: {
      en: "Computation carried by the physical dynamics of materials and circuits, and the conditions under which software operations can be moved into hardware.",
      ja: "材料や回路の物理的ダイナミクスが担う計算と、ソフトウェア上の演算を物理系へ移すことができる条件を研究します。",
    },
  },
  {
    id: "nano-iontronics",
    stage: "theory",
    name: { en: "Nanoelectronics and Iontronics", ja: "ナノエレクトロニクス・アイオントロニクス" },
    body: {
      en: "Nanoscale electronic and ion-conducting devices as candidate building blocks for neuromorphic and bioelectronic hardware.",
      ja: "ニューロモルフィック・生体電子ハードウェアの構成要素の候補として、ナノスケールの電子素子とイオン伝導素子を扱います。",
    },
  },
  {
    id: "heterogeneous",
    stage: "theory",
    name: { en: "Heterogeneous Neural Systems", ja: "異種神経システム" },
    body: {
      en: "Systems that combine different kinds of neural computation — biological, spiking, conventional, and physical — and the interfaces between them.",
      ja: "生体・スパイキング・従来型・物理系など、異なる種類の神経計算を組み合わせたシステムと、その間のインターフェースを研究します。",
    },
  },
  {
    id: "xenoneural",
    stage: "theory",
    name: { en: "Xenoneural Engineering", ja: "ゼノニューラル工学" },
    body: {
      en: "Engineering of neural architectures that do not take the human or animal nervous system as their template, building on the xenoscience research of P/A Institute.",
      ja: "人間や動物の神経系を雛形としない神経アーキテクチャの工学。P/A Instituteのゼノサイエンス研究を理論的基礎とします。",
    },
  },
  {
    id: "instrumentation",
    stage: "design",
    name: { en: "Autonomous Scientific Instrumentation", ja: "自律型科学計測" },
    body: {
      en: "Instruments that record, reconfigure, and revise their own observation conditions, so that experiments can run with less manual intervention.",
      ja: "観測条件の記録・再構成・修正を装置自身が担い、人手の介入を減らして実験を進めるための計測機器です。",
    },
  },
];

/* ─── Business activities (status is mandatory) ─────────────────────────── */
export const ACTIVITIES: { status: Status; name: L; body: L; note: L }[] = [
  {
    status: "current",
    name: { en: "Technology seed discovery and productization", ja: "技術シーズの発掘と製品化" },
    body: {
      en: "Identifying research results that can become products, and shaping them into product concepts with defined specifications.",
      ja: "製品になりうる研究成果を見いだし、仕様を定めた製品構想へと具体化します。",
    },
    note: {
      en: "Seed discovery is under way. No product has been released yet.",
      ja: "シーズの発掘は実施中です。製品化・発売の実績はまだありません。",
    },
  },
  {
    status: "planned",
    name: { en: "Joint research with universities and public research institutes", ja: "大学・公的研究機関との共同研究" },
    body: {
      en: "Joint studies with universities and public research institutes under written agreements.",
      ja: "大学・公的研究機関との、契約に基づく共同研究。",
    },
    note: {
      en: "Inquiries are welcome. No joint research agreement has been concluded yet.",
      ja: "お問い合わせを受け付けています。共同研究契約の締結実績はまだありません。",
    },
  },
  {
    status: "current",
    name: { en: "Design of electronic circuits and neuroengineering equipment", ja: "電子回路・神経工学関連装置の設計" },
    body: {
      en: "Design of sensing circuits, signal acquisition, and research interfaces for neural and tactile experiments.",
      ja: "センシング回路、信号取得系、神経・触覚実験用の研究インターフェースの設計。",
    },
    note: {
      en: "Design studies for three research devices. None has been built yet.",
      ja: "3種の研究装置の設計検討を行っています。いずれも未試作です。",
    },
  },
  {
    status: "planned",
    name: { en: "Prototyping, manufacturing, and quality control", ja: "試作・製造・品質管理" },
    body: {
      en: "Prototype builds and production runs, with fabrication commissioned from qualified external suppliers and quality control by Fujie Denko.",
      ja: "試作および製造。加工・基板製造は外部の専門事業者に委託し、品質管理をFujie Denkoが担う計画です。",
    },
    note: { en: "No prototyping or manufacturing record yet.", ja: "試作・製造の実績はまだありません。" },
  },
  {
    status: "planned",
    name: { en: "Technology licensing and implementation", ja: "技術ライセンスの取得と実装" },
    body: {
      en: "Licensing technology from research institutions and implementing it in products.",
      ja: "研究機関から技術ライセンスを取得し、製品に実装します。",
    },
    note: { en: "No licence has been acquired or granted yet.", ja: "ライセンスの取得・供与の実績はまだありません。" },
  },
  {
    status: "planned",
    name: { en: "Raising research and development funding", ja: "研究開発資金の調達" },
    body: {
      en: "Funding for development projects from grants, partners, and investors.",
      ja: "助成金、事業パートナー、投資家などからの開発資金の調達。",
    },
    note: { en: "No funding has been raised yet.", ja: "資金調達の実績はまだありません。" },
  },
  {
    status: "planned",
    name: { en: "Sales and business development in Japan and abroad", ja: "国内外での販売・事業開発" },
    body: {
      en: "Sales channels and business development for products in Japan and international markets.",
      ja: "国内および海外市場での販売網の構築と事業開発。",
    },
    note: { en: "No product has been sold yet.", ja: "製品の販売実績はまだありません。" },
  },
  {
    status: "current",
    name: { en: "International promotion of science and technology", ja: "科学技術の国際的プロモーション" },
    body: {
      en: "Communicating research internationally through publications, films, this website, and social channels.",
      ja: "論文、映像、本サイト、SNSを通じた研究成果の国際的な発信。",
    },
    note: { en: "Ongoing: research publication, website, films, social channels.", ja: "論文公開、ウェブサイト、映像、SNSで実施中です。" },
  },
];

/** Track record to date. Every row is a plain statement of what exists today. */
export const RECORD: { item: L; value: L }[] = [
  { item: { en: "Joint research agreements", ja: "共同研究契約" }, value: { en: "None concluded yet", ja: "締結実績なし" } },
  { item: { en: "Technology licences", ja: "技術ライセンス" }, value: { en: "None acquired or granted yet", ja: "取得・供与実績なし" } },
  { item: { en: "Prototypes built", ja: "試作機" }, value: { en: "None yet", ja: "なし" } },
  { item: { en: "Manufacturing", ja: "製造" }, value: { en: "No manufacturing record yet", ja: "製造実績なし" } },
  { item: { en: "Funding raised", ja: "資金調達" }, value: { en: "None yet", ja: "調達実績なし" } },
  { item: { en: "Products released or sold", ja: "製品の発売・販売" }, value: { en: "None yet", ja: "なし" } },
];

/* ─── Partnership model ─────────────────────────────────────────────────── */
export const MODEL_STEPS: { title: L; body: L }[] = [
  {
    title: { en: "Technology seed", ja: "技術シーズ" },
    body: {
      en: "A university or research institute holds research results or intellectual property with product potential.",
      ja: "大学・研究機関が、製品化の可能性をもつ研究成果や知的財産を保有しています。",
    },
  },
  {
    title: { en: "Assessment and development plan", ja: "評価と開発計画" },
    body: {
      en: "We assess the seed together and agree a written development plan: scope, milestones, intellectual-property terms, and responsibilities.",
      ja: "シーズを共同で評価し、範囲・マイルストーン・知的財産の扱い・役割分担を定めた開発計画を書面で合意します。",
    },
  },
  {
    title: { en: "Development by Fujie Denko", ja: "Fujie Denkoによる開発" },
    body: {
      en: "Fujie Denko carries product design, prototyping, manufacturing, funding, sales, and international expansion.",
      ja: "製品設計、試作、製造、資金調達、販売、国際展開をFujie Denkoが担います。",
    },
  },
  {
    title: { en: "Costs", ja: "費用負担" },
    body: {
      en: "Under the agreed development plan, Fujie Denko bears the costs of prototyping and manufacturing.",
      ja: "合意した開発計画に基づき、試作・製造費用はFujie Denko側で負担します。",
    },
  },
  {
    title: { en: "Returns to the institution", ja: "研究機関への収益還元" },
    body: {
      en: "We consider returning revenue to the institution through technology licence agreements and sales-linked royalties. Terms are set in each agreement.",
      ja: "技術ライセンス契約や売上連動型ロイヤリティーを通じた研究機関への収益還元を検討します。条件は個別の契約で定めます。",
    },
  },
];

export const ROLES: { side: L; items: L<string[]> }[] = [
  {
    side: { en: "University / research institute", ja: "大学・研究機関" },
    items: {
      en: ["Technology seed and scientific expertise", "Intellectual property", "Research guidance during development"],
      ja: ["技術シーズと専門的知見", "知的財産", "開発期間中の研究面での助言"],
    },
  },
  {
    side: { en: "Fujie Denko", ja: "Fujie Denko" },
    items: {
      en: ["Product design and prototyping", "Manufacturing and quality control", "Funding", "Sales and international expansion"],
      ja: ["製品設計・試作", "製造・品質管理", "資金調達", "販売・国際展開"],
    },
  },
];

/* ─── Inquiry types (shared by the contact form and partnership cards) ──── */
export const INQUIRY: { id: string; label: L; who: L }[] = [
  { id: "researcher", label: { en: "Researchers", ja: "研究者の方" }, who: { en: "Joint research or a technology seed you want to develop.", ja: "共同研究や、製品化したい技術シーズについて。" } },
  { id: "university", label: { en: "Universities and research institutes", ja: "大学・研究機関の方" }, who: { en: "Institutional collaboration and development agreements.", ja: "組織としての連携や開発契約について。" } },
  { id: "tlo", label: { en: "Technology transfer offices", ja: "技術移転機関（TLO）の方" }, who: { en: "Licensing of patents and research results.", ja: "特許・研究成果のライセンスについて。" } },
  { id: "investor", label: { en: "Investors", ja: "投資家の方" }, who: { en: "Funding of research and development projects.", ja: "研究開発プロジェクトへの資金提供について。" } },
  { id: "general", label: { en: "General inquiry", ja: "その他のお問い合わせ" }, who: { en: "Anything else, including press.", ja: "取材を含むその他のご用件。" } },
];

/* ─── Organizations ─────────────────────────────────────────────────────── */
export const ORGS: { name: string; role: L; scope: L<string[]>; href?: string }[] = [
  {
    name: "P/A Institute",
    role: { en: "Theory and research design", ja: "理論と研究設計" },
    scope: {
      en: ["Philosophy of science", "Transhumanism", "Operational-shape realism", "Xenoscience", "Research methodology", "Formulation of experimental propositions"],
      ja: ["科学哲学", "トランスヒューマニズム", "作動形状実在論", "ゼノサイエンス", "研究方法論", "実験命題の構築"],
    },
  },
  {
    name: "Fujie Denko",
    role: { en: "Engineering and commercialization", ja: "工学と事業化" },
    scope: {
      en: ["Engineering implementation", "Technology development", "Design of experimental equipment", "Productization", "Manufacturing", "Commercialization"],
      ja: ["工学的実装", "技術開発", "実験装置の設計", "製品化", "製造", "事業化"],
    },
  },
];

/* ─── Research ──────────────────────────────────────────────────────────── */
export const FEATURED = {
  title:
    "Operational Nihilism and Subtractive Neural Development: The Nine Bodily Practices, Sensorimotor Plasticity, and Embodied Spiking Neural Networks",
  short: "Operational Nihilism and Subtractive Neural Development",
  author: "Naoto Fujie",
  org: "FUJIE DENKO Research / P/A Institute",
  date: { en: "November 26, 2026", ja: "2026年11月26日" } as L,
  iso: "2026-11-26",
  href: "https://philpapers.org/rec/FUJONA",
  host: "PhilPapers",
  summary: {
    en: [
      "Investigating how bodily operations may transform the conditions of neural development through sensory reorganization, motor economy, adaptive whole-body tension, and neural plasticity.",
      "The study combines the nine bodily practices of Operational Nihilism with developmental robotics, synthetic sensorimotor experiments, embodied SNNs, and operational subtraction.",
    ],
    ja: [
      "身体操作が、感覚の再編成、運動の経済性、全身の適応的な張力、神経可塑性を通じて、神経発達の条件をどのように変えうるかを検討します。",
      "Operational Nihilismの9つの身体実践を、発達ロボティクス、合成的な感覚運動実験、身体性SNN、作動の減算と組み合わせた研究です。",
    ],
  } as L<string[]>,
};

export const PAPERS: { title: string; subtitle: string; body: L }[] = [
  {
    title: "Operational Subtraction in Temporal Computing",
    subtitle: "An Intervention-Based Benchmark for Learning, Observation, and Memory",
    body: {
      en: "Investigating the conditions under which learning rules, intermediate-state observation, memory, and computational mechanisms can be removed, relocated, or replaced.",
      ja: "学習規則、中間状態の観測、記憶、計算機構を、取り除く・移す・置き換えることができる条件を検討します。",
    },
  },
  {
    title: "Embodied Spiking Neural Networks Under Reconfiguration",
    subtitle: "Research project FD-SNN R9",
    body: {
      en: "Investigating distributed sensing, neural intervention, real-time bodily control, and resource constraints across embodied computational systems.",
      ja: "身体性計算システムにおける分散センシング、神経介入、実時間の身体制御、資源制約を検討します。",
    },
  },
];

export type Level = "theory" | "computed" | "records" | "proto" | "physical";
export const LEVELS: { id: Level; name: L; note: L }[] = [
  { id: "theory", name: { en: "Theory / Proposed Experiment", ja: "理論・実験提案" }, note: { en: "Stated as a model or experimental design. Not yet run.", ja: "モデルまたは実験計画として提示。未実施。" } },
  { id: "computed", name: { en: "Synthetic Experiment", ja: "合成実験（計算機）" }, note: { en: "Run in simulation or code against stated criteria. No physical hardware.", ja: "定めた基準に対しシミュレーション・コードで実施。物理ハードウェアなし。" } },
  { id: "records", name: { en: "Measured-Record Analysis", ja: "既存計測データの解析" }, note: { en: "Analysis of existing measured data recorded by others.", ja: "第三者が計測した既存データの解析。" } },
  { id: "proto", name: { en: "Hardware in Development", ja: "ハードウェア開発中" }, note: { en: "Our own hardware being built.", ja: "自社ハードウェアを製作中。" } },
  { id: "physical", name: { en: "Implemented Hardware", ja: "実装済みハードウェア" }, note: { en: "Built and measured on our own hardware against stated criteria.", ja: "自社ハードウェアで製作・計測済み。" } },
];

export const PROJECTS: { id: string; title: string; date?: L; scope: string[]; level: Level; status: L; note?: L }[] = [
  {
    id: "TO-ES6",
    title: "Total Observation of Tactile Operational Shapes",
    date: { en: "November 2026", ja: "2026年11月" },
    scope: ["Tactile records", "Event encoding", "Temporal distinction", "SNN comparison", "Sensor-configuration change"],
    level: "records",
    status: { en: "Executed offline analysis of existing measured tactile records.", ja: "既存の触覚計測データをオフラインで解析済み。" },
    note: {
      en: "A re-analysis of existing tactile data. It is not a physical demonstration of Fujie Denko electronic skin.",
      ja: "既存の触覚データの再解析であり、Fujie Denkoの電子皮膚の物理的な実証ではありません。",
    },
  },
  {
    id: "FD-SNN R9",
    title: "Embodied Spiking Neural Networks under Reconfiguration",
    scope: ["SNN", "Sensor change", "Observation records", "State continuity", "Evidence conditions"],
    level: "computed",
    status: { en: "Computational research and methodological validation.", ja: "計算機実験と方法論の検証。" },
    note: { en: "Physical hardware validation remains prospective.", ja: "物理ハードウェアでの検証は今後の課題です。" },
  },
  {
    id: "SBX-R8h",
    title: "Embodied Sensor–XenoSNN Systems",
    scope: ["Embodied SNN", "Electronic skin", "Observation revision", "Experimental body systems"],
    level: "computed",
    status: {
      en: "Cumulative research framework with computational experiments and proposed physical validation.",
      ja: "計算機実験と、提案段階の物理検証からなる累積的な研究枠組み。",
    },
  },
];

export const DEVICES: { name: string; body: L; topics: string[]; status: L; level: Level }[] = [
  {
    name: "Electronic Skin Research Patch",
    body: { en: "An exchangeable tactile sensor patch with 4 to 8 channels.", ja: "4〜8チャンネルの交換式触覚センサーパッチ。" },
    topics: ["Tactile acquisition", "Sensor calibration", "Temporal signal processing", "Sensor replacement"],
    status: { en: "Prototype development planned", ja: "試作計画段階" },
    level: "theory",
  },
  {
    name: "Embodied SNN Research Interface",
    body: {
      en: "A research interface for comparing tactile input, event encoding, SNN inference, and temporal response.",
      ja: "触覚入力、イベント符号化、SNN推論、時間応答を比較するための研究インターフェース。",
    },
    topics: ["Tactile input", "Event encoding", "SNN inference", "Temporal response"],
    status: { en: "Computational research · hardware validation pending", ja: "計算機実験段階 · ハードウェア検証は未実施" },
    level: "computed",
  },
  {
    name: "Sensor Reconfiguration Test Platform",
    body: {
      en: "An experimental setup for testing how distinction and operation change under sensor exchange, rearrangement, disconnection, and recalibration.",
      ja: "センサーの交換・再配置・切断・再校正によって、識別と作動がどう変わるかを試験する実験系。",
    },
    topics: ["Sensor exchange", "Rearrangement", "Disconnection", "Recalibration"],
    status: { en: "Research and experimental design", ja: "研究・実験設計段階" },
    level: "theory",
  },
];

export const NOT_CLAIMED: L<string[]> = {
  en: [
    "Energy savings from spiking computation",
    "An inference advantage for our SNN methods",
    "Self-revising capability of sensor materials",
    "Any measured performance figure for Fujie Denko hardware",
  ],
  ja: [
    "スパイキング計算による省エネルギー効果",
    "当社SNN手法の推論性能上の優位性",
    "センサー材料の自己修正能力",
    "Fujie Denkoのハードウェアの計測性能値",
  ],
};

/** Earlier research themes (identity of 2026-11-26), kept as the research agenda. */
export const THEMES = [
  "Subtractive Developmental Engineering",
  "Embodied Spiking Neural Networks",
  "Whole-Body Electronic Skin",
  "Physical Computing and Operational Subtraction",
  "Developmental Robotics",
  "Tensegrity Engineering and Whole-Body Control",
  "Operational Energy Systems",
  "Modular Observation Systems",
  "Environmental and Spatial Systems",
  "Human–Machine Systems",
];

/** Theoretical programmes the engineering draws on. Linked only where a public resource is verified. */
export const FOUNDATION: { name: string; href?: string }[] = [
  { name: "Operational Nihilism" },
  { name: "Operational-Shape Realism" },
  { name: "Xenoscience" },
  { name: "Xenophysics" },
  { name: "Xeno Ziran Simulator", href: "https://ziran-xeno-simulator.vercel.app/" },
  { name: "Comparative Operational Morphology" },
  { name: "Xeno-Lamarck" },
  { name: "Operisma" },
  { name: "Heterogeneous Human Operational Shapes" },
];

export const FOUNDER_LINKS = [
  { label: "Research website", href: "https://www.platodesignlab.com/about" },
  { label: "PhilPeople", href: "https://philpeople.org/profiles/naoto-fujie" },
  { label: "ORCID", href: "https://orcid.org/0009-0003-0435-181X" },
  { label: "X @naotofujie", href: "https://x.com/naotofujie" },
];
