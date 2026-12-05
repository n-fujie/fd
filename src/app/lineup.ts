/* ─── Product development line-up ─────────────────────────────────────────
 * Products are added one at a time from the owner's product sheets.
 * Rules: every figure is a design target, not verified performance; prices are
 * target prices, nothing is for sale; images are concept renderings and say so.
 * Internal material from the sheets (cost targets, revenue projections, scores,
 * competitor prices, third-party citations) is not published here.
 */
import type { StaticImageData } from "next/image";
import type { Lang } from "./i18n";
import xenoMotionImg from "../../public/lineup/fd-xeno-motion.webp";
import skinImg from "../../public/lineup/fd-skin-01.webp";
import benchImg from "../../public/lineup/fd-spike-bench.webp";
import benchInternalImg from "../../public/lineup/fd-spike-bench-internal.webp";
import benchConnImg from "../../public/lineup/fd-spike-bench-connection.webp";
import somaElectrodesImg from "../../public/lineup/fd-soma-electrodes.webp";

type L<T = string> = Record<Lang, T>;

export type LineupProduct = {
  slug: string;
  no: string; // "003"
  code: string; // "FD-003"
  name: string;
  tagline: L;
  summary: L;
  stage: L;
  priority?: string;
  targetPrice: L;
  image?: StaticImageData;
  imageAlt: L;
  basics: { k: L; v: L }[];
  kit: { item: L; qty: number; role: L }[];
  specs: { k: L; v: L }[];
  specNotes: L<string[]>;
  uses: { t: L; d: L }[];
  flow: L<string[]>;
  flowNote: L;
  compareHead: { left: L; right: L };
  compare: { usual: L; ours: L }[];
  compareNote: L;
  series?: { name: string; config: L; price: L }[];
  layers?: { layer: L; part: L }[];
  layersNote?: L;
  software?: { title: L; lede: L; items: { name: string; d: L }[] };
  tables?: { id: string; title: L; lede?: L; head: [L, L]; rows: { a: L; b: L }[]; note?: L }[];
  gallery?: { image: StaticImageData; alt: L; caption: L }[];
  pending: L;
};

export const LINEUP: LineupProduct[] = [
  {
    slug: "fd-skin-01",
    no: "001",
    code: "FD-001",
    name: "FD-SKIN 01",
    tagline: { en: "Modular Neuromorphic Electronic Skin", ja: "モジュール型ニューロモルフィック電子皮膚" },
    summary: {
      en: "A tactile-sensor development kit that can be retrofitted to robots, artificial bodies, and SNN research rigs. It converts physical contact into event signals corresponding to neural spikes.",
      ja: "ロボット、人工身体、SNN研究装置に後付けできる触覚センサー開発キットです。物理的な接触を、神経発火に対応するイベント信号へ変換します。",
    },
    stage: { en: "Product design concept · hardware not yet validated", ja: "製品設計構想 · 実機未検証" },
    priority: "S",
    targetPrice: { en: "JPY 29,800 per kit (target) · expansion modules from JPY 9,800", ja: "29,800円／セット（目標）· 拡張モジュール9,800円〜" },
    image: skinImg,
    imageAlt: {
      en: "Concept rendering of the FD-SKIN 01 kit: carrying case, two tactile modules, FD Event Bridge, cables, spare membranes, mounting plates, and manual.",
      ja: "FD-SKIN 01キットの完成予想図。収納ケース、触覚モジュール2枚、FD Event Bridge、ケーブル、交換用皮膜、取り付けプレート、取扱説明書。",
    },
    basics: [
      { k: { en: "Product number", ja: "製品番号" }, v: { en: "FD-001", ja: "FD-001" } },
      { k: { en: "Category", ja: "製品分類" }, v: { en: "Electronic skin for research and development", ja: "研究・開発用電子皮膚" } },
      { k: { en: "Target price", ja: "想定販売価格" }, v: { en: "JPY 29,800 per kit", ja: "29,800円／セット" } },
      { k: { en: "Expansion module", ja: "単体拡張モジュール" }, v: { en: "From JPY 9,800", ja: "9,800円〜" } },
      { k: { en: "Tactile points", ja: "触覚点数" }, v: { en: "16 per module · 32 per kit", ja: "1枚16点 · 1セット32点" } },
      { k: { en: "Intended users", ja: "主な顧客" }, v: { en: "Universities, robotics companies, AI research institutes", ja: "大学、ロボット企業、AI研究機関" } },
      { k: { en: "Development stage", ja: "開発状況" }, v: { en: "Product design concept · hardware not yet validated", ja: "製品設計構想・実機未検証" } },
    ],
    kit: [
      { item: { en: "Electronic-skin modules", ja: "電子皮膚モジュール" }, qty: 2, role: { en: "Detecting contact and pressure distribution", ja: "接触・圧力分布の検出" } },
      { item: { en: "Spare silicone membranes", ja: "交換用シリコーン皮膜" }, qty: 2, role: { en: "Protecting and changing the contact surface", ja: "接触面の保護・感触変更" } },
      { item: { en: "FD Event Bridge", ja: "FD Event Bridge" }, qty: 1, role: { en: "Converting sensor signals into events", ja: "センサー信号のイベント変換" } },
      { item: { en: "Sensor cables", ja: "センサー接続ケーブル" }, qty: 2, role: { en: "Module-to-module communication", ja: "モジュール間通信" } },
      { item: { en: "USB-C cable", ja: "USB-Cケーブル" }, qty: 1, role: { en: "PC connection and power", ja: "PC接続・給電" } },
      { item: { en: "Mounting plates", ja: "取り付け用プレート" }, qty: 2, role: { en: "Fixing to robots and experimental rigs", ja: "ロボット・実験装置への装着" } },
      { item: { en: "Software", ja: "専用ソフトウェア" }, qty: 1, role: { en: "Visualization, calibration, recording", ja: "可視化・較正・記録" } },
      { item: { en: "SNN sample programs", ja: "SNNサンプルプログラム" }, qty: 1, role: { en: "Spike-pattern analysis and experiments", ja: "発火パターン解析・実験" } },
    ],
    specs: [
      { k: { en: "Sensing elements", ja: "感圧素子" }, v: { en: "4 × 4 piezoresistive per module (16 points)", ja: "1枚あたり4×4のピエゾ抵抗型（16点）" } },
      { k: { en: "Tactile points per kit", ja: "1セットの触覚点数" }, v: { en: "32", ja: "32点" } },
      { k: { en: "Output modes", ja: "出力モード" }, v: { en: "Continuous measurement · event output (switchable)", ja: "連続計測・イベント出力（切替式）" } },
      { k: { en: "Event content", ja: "イベントの内容" }, v: { en: "Time, position, polarity", ja: "時刻・位置・極性" } },
      { k: { en: "Sustained pressure", ja: "持続圧力" }, v: { en: "Periodic state messages in event mode", ja: "イベント出力時も状態を定期送信" } },
    ],
    specNotes: {
      en: [
        "Kit contents, price, and internal structure are provisional designs. Manufacturing drawings, connectors, cost calculation, and hardware performance tests are still to come.",
        "The prototype is planned with existing electronic components and needs no custom semiconductor.",
        "The rendering shows one possible kit layout; items and quantities may differ from the list above.",
      ],
      ja: [
        "セット構成・価格・内部構造は暫定設計です。正式な製造図面、接続端子、原価計算、実機の性能検証は今後行います。",
        "試作では既存の電子部品を活用し、専用半導体の開発を必要としない構成とします。",
        "完成予想図はキット構成の一例です。同梱品や数量は上記の一覧と異なる場合があります。",
      ],
    },
    layers: [
      { layer: { en: "Layer 1", ja: "第1層" }, part: { en: "Exchangeable silicone membrane", ja: "交換可能なシリコーン皮膜" } },
      { layer: { en: "Layer 2", ja: "第2層" }, part: { en: "Elastic layer that transmits pressure", ja: "圧力伝達用弾性体" } },
      { layer: { en: "Layer 3", ja: "第3層" }, part: { en: "4 × 4 piezoresistive pressure elements", ja: "4×4ピエゾ抵抗型感圧素子" } },
      { layer: { en: "Layer 4", ja: "第4層" }, part: { en: "Flexible printed circuit", ja: "フレキシブルプリント基板" } },
      { layer: { en: "Layer 5", ja: "第5層" }, part: { en: "Mounting and protection plate", ja: "固定・保護プレート" } },
      { layer: { en: "External circuit", ja: "外部回路" }, part: { en: "Microcontroller · ADC · event encoder", ja: "マイコン・ADC・イベントエンコーダー" } },
    ],
    uses: [
      { t: { en: "Contact detection", ja: "接触検出" }, d: { en: "Which part of a robot finger or artificial body touched an object.", ja: "ロボットの指や人工身体のどこが物体に接触したかを識別します。" } },
      { t: { en: "Pressure-distribution measurement", ja: "圧力分布計測" }, d: { en: "Load changes at each contact position.", ja: "接触位置ごとの荷重変化を取得します。" } },
      { t: { en: "Grip control", ja: "把持制御" }, d: { en: "Connected to an external robot controller to adjust grip force.", ja: "外部のロボット制御システムと接続し、物体を握る力の調整に利用します。" } },
      { t: { en: "Slip-onset research", ja: "滑り兆候の検出研究" }, d: { en: "Estimating early signs of slip from changes in contact position and load distribution over time.", ja: "接触位置や荷重分布の時間変化から、滑りの予兆を推定します。" } },
      { t: { en: "SNN connection", ja: "SNN接続" }, d: { en: "Contact onset, pressure change, and release converted into spike-format input.", ja: "接触開始、圧力変化、接触解除をスパイク形式の入力へ変換します。" } },
      { t: { en: "Heterogeneous-embodiment experiments", ja: "異種身体化実験" }, d: { en: "Comparing how artificial skins of different materials and shapes change firing patterns for the same stimulus.", ja: "材質や形状の異なる人工皮膚で、同じ外部刺激に対する発火パターンがどう変わるかを比較します。" } },
      { t: { en: "Local reflex control", ja: "局所反射制御実験" }, d: { en: "Contact-response circuits that do not go through a higher-level AI.", ja: "上位AIを経由しない接触反応回路の開発に利用します。" } },
    ],
    flow: {
      en: ["Physical contact", "Deformation of the silicone membrane", "Resistance change in the pressure elements", "Electrical signal acquisition", "Event encoder", "Spike events with time, position, and polarity", "SNN inference", "Bodily response through an external controller"],
      ja: ["物理的接触", "シリコーン皮膜の変形", "感圧素子の抵抗変化", "電気信号の取得", "イベントエンコーダー", "時刻・位置・極性を含む発火イベント", "SNNによる推論", "外部制御装置による身体反応"],
    },
    flowNote: {
      en: "The design switches between a continuous measurement mode and an event output mode. In event mode the state is also sent periodically, so sustained pressure is not lost.",
      ja: "通常の連続計測モードとイベント出力モードを切り替えられる設計です。イベント出力時にも持続圧力を見失わないよう、状態を定期的に送信します。",
    },
    compareHead: {
      left: { en: "Aspect", ja: "比較項目" },
      right: { en: "FD-SKIN 01 design policy", ja: "FD-SKIN 01の設計方針" },
    },
    compare: [
      { usual: { en: "Tactile measurement", ja: "触覚計測" }, ours: { en: "Continuous signals and spike events can be compared", ja: "連続信号と発火イベントを比較可能" } },
      { usual: { en: "Body material", ja: "身体素材" }, ours: { en: "Material conditions changed by exchanging membranes", ja: "皮膜の交換による物質的条件の変更" } },
      { usual: { en: "Neural connection", ja: "神経接続" }, ours: { en: "Standardized event output for SNNs", ja: "SNN向けイベント出力を標準化" } },
      { usual: { en: "Research reproducibility", ja: "研究再現性" }, ours: { en: "Raw data and spike data saved together", ja: "生データ・発火データの同時保存" } },
      { usual: { en: "Extensibility", ja: "拡張性" }, ours: { en: "Aiming to support other shapes and sensing elements", ja: "異なる形状・感圧素子への対応を目指す" } },
      { usual: { en: "Price", ja: "価格" }, ours: { en: "Aiming for a price small labs can afford", ja: "小規模研究室でも導入できる価格帯を目指す" } },
    ],
    compareNote: {
      en: "Combining electronic skin with SNNs has been studied before, so FD-SKIN 01 is not described as a world first. It is not meant to compete on precision with established tactile sensors; its difference lies in exchangeable body materials, a research interface for SNNs, and an accessible price. The artificial skin is treated as an exchangeable body part that changes the operating conditions of a neural circuit — the point where it connects to P/A Institute's research on heterogeneous embodiment.",
      ja: "電子皮膚とSNNの組み合わせには先行研究があるため、FD-SKIN 01を「世界初」とは表記しません。既存の高精度触覚センサーと精度で競うのではなく、交換可能な身体素材、SNN向けの研究用インターフェース、導入しやすい価格で差別化します。人工皮膚を単なる入力装置ではなく、神経回路の作動条件そのものを変える交換可能な身体部品として製品化します。これがP/A Instituteの異種身体化研究との接続点です。",
    },
    pending: {
      en: "Demand, manufacturing cost, and margin have not been verified, and no hardware has been built or tested.",
      ja: "需要規模、原価、利益率は未検証で、実機の製作・検証もまだ行っていません。",
    },
  },
  {
    slug: "fd-touch-4",
    no: "002",
    code: "FD-002",
    name: "FD-TOUCH 4",
    tagline: { en: "Four-Channel Neuromorphic Tactile Interface", ja: "4チャンネル神経形態型触覚インターフェース" },
    summary: {
      en: "A research device retrofitted to existing robot hands, prosthetic-hand research rigs, and artificial bodies, turning several contact points into independent neural spike events. It places independent tactile organs at any chosen position.",
      ja: "既存のロボットハンド、義手研究装置、人工身体に後付けし、複数の接触点を独立した神経発火イベントへ変換する研究開発用装置です。任意の位置に独立した触覚器官を配置できます。",
    },
    stage: { en: "Product design concept", ja: "製品設計構想" },
    priority: "S",
    targetPrice: { en: "JPY 29,800 per kit (target)", ja: "29,800円／セット（目標）" },
    imageAlt: {
      en: "Concept rendering of the FD-TOUCH 4 kit: an aluminium signal-processing unit with four connectors, four round tactile sensor heads, four cables, four spare caps, four mounting brackets, and a USB-C cable.",
      ja: "FD-TOUCH 4の完成予想図。コネクタ4個を備えたアルミ製の信号処理ユニット、円形の触覚センサーヘッド4個、ケーブル4本、交換用キャップ4個、取り付け金具4個、USB-Cケーブル1本。",
    },
    basics: [
      { k: { en: "Product number", ja: "製品番号" }, v: { en: "FD-002", ja: "FD-002" } },
      { k: { en: "Target price", ja: "想定販売価格" }, v: { en: "JPY 29,800", ja: "29,800円" } },
      { k: { en: "Power", ja: "電源" }, v: { en: "USB-C 5 V", ja: "USB-C 5V" } },
      { k: { en: "Sensors", ja: "センサー" }, v: { en: "4 independent channels", ja: "独立4チャンネル" } },
      { k: { en: "Interface", ja: "通信" }, v: { en: "USB serial · UART", ja: "USBシリアル・UART" } },
      { k: { en: "Software", ja: "対応環境" }, v: { en: "Python · ROS 2 · SNN research environments", ja: "Python・ROS 2・SNN研究環境" } },
      { k: { en: "Development stage", ja: "開発段階" }, v: { en: "Product design concept", ja: "製品設計構想" } },
    ],
    kit: [
      { item: { en: "FD-TOUCH 4 signal-processing unit", ja: "FD-TOUCH 4 信号処理ユニット" }, qty: 1, role: { en: "Signal conditioning, calibration, event encoding", ja: "信号処理・較正・イベント符号化" } },
      { item: { en: "Round pressure-sensing heads", ja: "円形感圧センサーヘッド" }, qty: 4, role: { en: "Independent tactile organs", ja: "独立した触覚器官" } },
      { item: { en: "Sensor-head cables", ja: "センサーヘッド接続ケーブル" }, qty: 4, role: { en: "Connecting each head to the unit", ja: "各ヘッドと本体の接続" } },
      { item: { en: "Spare silicone caps", ja: "交換用シリコーンキャップ" }, qty: 4, role: { en: "Replaceable contact surface", ja: "交換可能な接触面" } },
      { item: { en: "Sensor mounting brackets", ja: "センサー取り付け金具" }, qty: 4, role: { en: "Fixing heads to hands and bodies", ja: "ハンドや身体への固定" } },
      { item: { en: "USB-C cable", ja: "USB-Cケーブル" }, qty: 1, role: { en: "Power and PC connection", ja: "給電・PC接続" } },
      { item: { en: "Measurement software", ja: "専用計測ソフトウェア" }, qty: 1, role: { en: "Recording and display", ja: "計測・記録・表示" } },
      { item: { en: "Python SDK · SNN sample code", ja: "Python SDK・SNNサンプルコード" }, qty: 1, role: { en: "Connection to research environments", ja: "研究環境への接続" } },
    ],
    specs: [
      { k: { en: "Unit size", ja: "本体寸法" }, v: { en: "80 × 50 × 20 mm", ja: "80 × 50 × 20 mm" } },
      { k: { en: "Sensor-head diameter", ja: "センサーヘッド直径" }, v: { en: "18 mm", ja: "18 mm" } },
      { k: { en: "Sensing principle", ja: "センサー方式" }, v: { en: "Piezoresistive", ja: "ピエゾ抵抗型" } },
      { k: { en: "Load range", ja: "測定荷重" }, v: { en: "0.2–20 N per channel", ja: "0.2〜20 N／チャンネル" } },
      { k: { en: "ADC resolution", ja: "ADC分解能" }, v: { en: "12 bit", ja: "12 bit" } },
      { k: { en: "Sampling", ja: "サンプリング" }, v: { en: "Up to 1,000 Hz per channel", ja: "最大1,000 Hz／チャンネル" } },
      { k: { en: "Output", ja: "出力形式" }, v: { en: "Continuous values · spike events", ja: "連続計測値・発火イベント" } },
      { k: { en: "Firing threshold", ja: "発火閾値" }, v: { en: "Adjustable in software", ja: "ソフトウェアで変更可能" } },
      { k: { en: "Timestamps", ja: "タイムスタンプ" }, v: { en: "Aiming for microsecond resolution", ja: "マイクロ秒単位の記録を目指す" } },
      { k: { en: "Housing", ja: "筐体" }, v: { en: "White resin · aluminium", ja: "白色樹脂・アルミニウム" } },
    ],
    specNotes: {
      en: [
        "All figures are design targets, not values guaranteed by measurement.",
        "The unit is a microcontroller-based signal processor. SNN inference itself normally runs on the connected computer.",
      ],
      ja: [
        "数値はすべて設計目標であり、実測による保証値ではありません。",
        "本体はマイコンによる信号処理装置です。SNN推論そのものは、原則として接続先の計算環境で実行します。",
      ],
    },
    uses: [
      { t: { en: "Adding tactile organs to robots", ja: "ロボットへの触覚器官の増設" }, d: { en: "Independent sense organs on existing fingers, joints, soles, and grippers.", ja: "既存の指、関節、足裏、把持装置に独立した感覚器官を追加します。" } },
      { t: { en: "Grip-force experiments", ja: "把持力調整実験" }, d: { en: "Contact with an object is detected and load information is sent to an external control circuit.", ja: "物体への接触を検出し、外部制御回路へ荷重情報を送信します。" } },
      { t: { en: "Identifying contact order", ja: "接触順序の識別" }, d: { en: "Firing times and order across the four tactile organs are recorded.", ja: "4つの触覚器官の発火時刻と順序を記録します。" } },
      { t: { en: "Artificial reflex circuits", ja: "人工反射回路の構築" }, d: { en: "Local reactive control that does not go through a higher-level AI.", ja: "上位AIを経由しない、局所的な反応制御を研究します。" } },
      { t: { en: "Body-shape experiments", ja: "身体形状の変更実験" }, d: { en: "Sensor position and orientation are changed and the resulting inputs and responses of the same neural circuit are compared.", ja: "センサーの位置や向きを変え、同一の神経回路に生じる入力・反応の変化を比較します。" } },
      { t: { en: "SNN input experiments", ja: "SNN入力の実験" }, d: { en: "Switching between continuous electrical signals and event-driven signals for comparison.", ja: "連続的な電気信号とイベント駆動型の信号を切り替えて比較します。" } },
    ],
    flow: {
      en: ["Four independent tactile organs (silicone cap, pressure element, support board, housing)", "Resistance change → voltage", "ADC · calibration", "Event encoder", "External SNN · robot control circuit"],
      ja: ["4個の独立した触覚器官（シリコーンキャップ・感圧素子・支持基板・固定筐体）", "抵抗変化 → 電圧変換", "ADC・較正処理", "イベントエンコーダー", "外部SNN・ロボット制御回路"],
    },
    flowNote: {
      en: "Each sensor head consists of an exchangeable silicone cap, a pressure-sensing element, a small support board, and a mounting housing. The unit turns pressure into calibrated values and spike events; the firing threshold can be changed in software.",
      ja: "各センサーヘッドは、交換式シリコーンキャップ、感圧素子、小型支持基板、固定用筐体から構成します。本体が圧力を較正済みの値と発火イベントに変換し、発火閾値はソフトウェアで変更できます。",
    },
    compareHead: {
      left: { en: "Design element", ja: "設計要素" },
      right: { en: "Value it provides", ja: "提供価値" },
    },
    compare: [
      { usual: { en: "Independent sense organs", ja: "独立した感覚器官" }, ours: { en: "Position, orientation, and spacing can be changed freely", ja: "配置・向き・間隔を自由に変更" } },
      { usual: { en: "Conversion to neural spike format", ja: "神経発火形式への変換" }, ours: { en: "Shorter path into SNN experiments", ja: "SNN実験への導入工程を短縮" } },
      { usual: { en: "Adjustable firing threshold", ja: "可変発火閾値" }, ours: { en: "Control over sensitivity and firing rate", ja: "感覚感度と発火頻度を操作" } },
      { usual: { en: "Simultaneous continuous recording", ja: "連続信号との同時記録" }, ours: { en: "Compare information lost through encoding", ja: "符号化による情報損失を比較" } },
      { usual: { en: "Exchangeable sensor layout", ja: "交換可能な感覚配置" }, ours: { en: "Experiments with non-human body configurations", ja: "非人間型の身体構成を実験" } },
      { usual: { en: "Small, low-cost design", ja: "小型・低価格設計" }, ours: { en: "Easy to add to existing research equipment", ja: "既存研究装置への導入を容易にする" } },
    ],
    compareNote: {
      en: "Simply connecting four ordinary pressure sensors is not new, and four-channel tactile measurement and event-driven tactile processing have been studied before. The value of FD-TOUCH 4 is meant to lie in integrating the elements below into one product — reconfiguring not only the neural circuit, but the body that produces its input.",
      ja: "一般的な感圧センサーを4個つなぐだけでは新規性はなく、4チャンネルの触覚計測やイベント駆動型の触覚処理にも既存の研究があります。FD-TOUCH 4の価値は、以下の要素を1つの製品に統合することに置きます。身体に合わせて神経回路を設計するだけでなく、神経回路への入力を生み出す身体そのものを再構成します。",
    },
    pending: {
      en: "Demand, performance, and manufacturing cost specific to FD-TOUCH 4 have not been verified. No prototype has been built yet.",
      ja: "FD-TOUCH 4固有の需要、性能、製造原価は未検証です。試作機はまだ製作していません。",
    },
  },
  {
    slug: "fd-xeno-motion",
    no: "003",
    code: "FD-003",
    name: "FD-XENO MOTION",
    tagline: { en: "Wearable Neuromorphic Motion Capture System", ja: "ウェアラブル型ニューロモルフィック身体運動計測システム" },
    summary: {
      en: "Small inertial sensors worn on human bodies, robots, and artificial bodies measure movement, posture, acceleration, and rotation. The system converts this bodily information into spike events for spiking neural networks, linking body movement to artificial neural circuits for research and development.",
      ja: "人体、ロボット、人工身体に小型慣性センサーを装着し、身体運動・姿勢・加速度・回転を計測します。取得した身体情報をSNN向けの発火イベントへ変換し、身体運動と人工神経回路を接続する研究開発用システムです。",
    },
    stage: { en: "Product design concept", ja: "製品設計構想" },
    priority: "S",
    targetPrice: { en: "JPY 79,800 per kit (target, tax included)", ja: "79,800円／セット（目標・税込）" },
    image: xenoMotionImg,
    imageAlt: {
      en: "Concept rendering of the FD-XENO MOTION kit: a white hub with two antennas, a six-slot charging dock, six white sensor modules with blue indicators, six black straps, six mounting plates, and two USB-C cables.",
      ja: "FD-XENO MOTIONの完成予想図。アンテナ2本の白いHub、6連充電ドック、青いインジケーター付きの白いセンサー6個、黒いストラップ6本、固定プレート6枚、USB-Cケーブル2本。",
    },
    basics: [
      { k: { en: "Product number", ja: "製品番号" }, v: { en: "FD-003", ja: "FD-003" } },
      { k: { en: "Target price", ja: "想定販売価格" }, v: { en: "JPY 79,800 (tax included)", ja: "79,800円（税込）" } },
      { k: { en: "Sensor modules", ja: "センサーモジュール" }, v: { en: "6", ja: "6個" } },
      { k: { en: "Mounting", ja: "装着方式" }, v: { en: "Exchangeable straps · mechanical mounting plates", ja: "交換式ストラップ・機械固定" } },
      { k: { en: "Sensing", ja: "計測方式" }, v: { en: "6-axis IMU", ja: "6軸IMU" } },
      { k: { en: "Wireless", ja: "通信" }, v: { en: "Bluetooth Low Energy", ja: "Bluetooth Low Energy" } },
      { k: { en: "Software", ja: "対応環境" }, v: { en: "Python · ROS 2 · SNN", ja: "Python・ROS 2・SNN" } },
      { k: { en: "Development stage", ja: "開発段階" }, v: { en: "Product design concept", ja: "製品設計構想" } },
    ],
    kit: [
      { item: { en: "FD Motion Node", ja: "FD Motion Node" }, qty: 6, role: { en: "Body movement and posture sensing", ja: "身体運動・姿勢計測" } },
      { item: { en: "FD Motion Hub", ja: "FD Motion Hub" }, qty: 1, role: { en: "Data collection and synchronization", ja: "データ収集・同期処理" } },
      { item: { en: "Body straps", ja: "装着用ストラップ" }, qty: 6, role: { en: "Mounting on the human body", ja: "人体への固定" } },
      { item: { en: "Robot mounting plates", ja: "ロボット用固定プレート" }, qty: 6, role: { en: "Mounting on artificial bodies", ja: "人工身体への固定" } },
      { item: { en: "6-slot charging dock", ja: "6連充電ドック" }, qty: 1, role: { en: "Charging all sensors at once", ja: "センサーの一括充電" } },
      { item: { en: "USB-C cables", ja: "USB-Cケーブル" }, qty: 2, role: { en: "Power and PC connection", ja: "給電・PC接続" } },
      { item: { en: "Software", ja: "専用ソフトウェア" }, qty: 1, role: { en: "Movement visualization and recording", ja: "身体運動の可視化・記録" } },
      { item: { en: "Python SDK", ja: "Python SDK" }, qty: 1, role: { en: "Connection to external research environments", ja: "外部研究環境への接続" } },
      { item: { en: "SNN experiment programs", ja: "SNN実験プログラム" }, qty: 1, role: { en: "Spike encoding of movement data", ja: "運動情報の発火符号化" } },
    ],
    specs: [
      { k: { en: "Sensor size", ja: "センサー寸法" }, v: { en: "36 × 28 × 12 mm", ja: "36 × 28 × 12 mm" } },
      { k: { en: "Weight", ja: "重量" }, v: { en: "20 g or less per module", ja: "20g以下／個" } },
      { k: { en: "Accelerometer", ja: "加速度計" }, v: { en: "3-axis, up to ±16 g", ja: "3軸・最大±16g" } },
      { k: { en: "Gyroscope", ja: "ジャイロスコープ" }, v: { en: "3-axis, up to ±2,000 °/s", ja: "3軸・最大±2,000°/s" } },
      { k: { en: "Sampling", ja: "サンプリング" }, v: { en: "100–200 Hz", ja: "100〜200 Hz" } },
      { k: { en: "Inter-sensor sync error", ja: "センサー間同期誤差" }, v: { en: "Target: 5 ms or less", ja: "5 ms以下を目標" } },
      { k: { en: "Continuous operation", ja: "連続稼働" }, v: { en: "Target: 8 hours or more", ja: "8時間以上を目標" } },
      { k: { en: "Output", ja: "出力" }, v: { en: "Raw data · orientation estimates · spike events", ja: "生データ・姿勢推定値・発火イベント" } },
      { k: { en: "Housing", ja: "筐体" }, v: { en: "White impact-resistant resin", ja: "白色耐衝撃樹脂" } },
    ],
    specNotes: {
      en: [
        "All figures are unverified development targets, not guaranteed performance.",
        "A 6-axis IMU alone cannot provide stable absolute heading or absolute position in space over long periods. An external position-tracking system can be used alongside it where needed.",
      ],
      ja: [
        "数値はすべて未検証の開発目標であり、保証性能ではありません。",
        "6軸IMUだけでは、絶対方位や空間内の絶対位置を長時間安定して取得できません。必要に応じて外部の位置計測装置と併用します。",
      ],
    },
    uses: [
      { t: { en: "Recording body movement", ja: "身体運動の記録" }, d: { en: "Time-series movement data from arms, legs, and trunk.", ja: "腕、脚、体幹などの運動情報を時系列で取得します。" } },
      { t: { en: "Robot posture-control research", ja: "ロボット姿勢制御研究" }, d: { en: "Tilt and angular velocity from several body segments, available to external controllers.", ja: "複数の身体部位の傾きや回転速度を取得し、外部制御に利用します。" } },
      { t: { en: "Comparing motor skills", ja: "運動技能の比較" }, d: { en: "Comparison of movement patterns in repeated movement, martial arts, and walking.", ja: "反復運動、武道、歩行などの運動パターンを比較します。" } },
      { t: { en: "Neural encoding of movement", ja: "身体運動の神経符号化" }, d: { en: "Changes in acceleration and angular velocity converted into event signals for SNNs.", ja: "加速度や回転速度の変化を、SNN向けのイベント信号へ変換します。" } },
      { t: { en: "Heterogeneous-embodiment experiments", ja: "異種身体化実験" }, d: { en: "Movement patterns of humans, quadruped robots, and non-humanoid machine bodies compared on one measurement platform.", ja: "人間、四足歩行ロボット、非人間型の機械身体の運動パターンを、同じ計測基盤で比較します。" } },
      { t: { en: "Artificial proprioception", ja: "人工固有感覚の研究" }, d: { en: "Circuits through which an artificial body identifies and responds to its own state of motion.", ja: "人工身体が自己の運動状態を識別し、反応する回路を開発します。" } },
      { t: { en: "Subtraction experiments in body control", ja: "身体制御の減算実験" }, d: { en: "Sensors removed step by step to test where movement identification and control are kept or lost.", ja: "センサーを段階的に取り外し、運動の識別・制御能力が保たれる条件と失われる条件を検証します。" } },
    ],
    flow: {
      en: ["Movement of a human, robot, or artificial body", "6-axis inertial sensors", "Wireless link · time synchronization", "FD Motion Hub", "Orientation estimation → body visualization", "Event encoding → external SNN → bodily response and control"],
      ja: ["人体・ロボット・人工身体の運動", "6軸慣性センサー", "無線通信・時刻同期", "FD Motion Hub", "姿勢推定 → 身体の可視化", "イベント符号化 → 外部SNN → 身体の反応・制御"],
    },
    flowNote: {
      en: "For example, an event is generated the moment the angular velocity of an arm crosses a set threshold. Changing the firing threshold, the amount of change, and the encoding method lets researchers compare how the same movement produces different artificial neural inputs.",
      ja: "例えば、腕の回転速度が設定した閾値を超えた瞬間にイベントを生成します。発火閾値、変化量、符号化方式を変えることで、同じ身体運動が異なる人工神経入力を生み出す条件を比較できます。",
    },
    compareHead: {
      left: { en: "Typical motion capture", ja: "一般的なモーションキャプチャ" },
      right: { en: "FD-XENO MOTION development policy", ja: "FD-XENO MOTIONの開発方針" },
    },
    compare: [
      { usual: { en: "Reproducing human movement", ja: "人体運動の再現" }, ours: { en: "Measuring humans and heterogeneous bodies", ja: "人体・異種身体の運動計測" } },
      { usual: { en: "Driving avatars", ja: "アバターの操作" }, ours: { en: "Connecting to artificial neural circuits", ja: "人工神経回路への接続" } },
      { usual: { en: "Designed around the human skeleton", ja: "人体骨格を前提とする設計" }, ours: { en: "Body shape can be changed", ja: "身体形状を変更可能" } },
      { usual: { en: "Orientation data output", ja: "姿勢データの出力" }, ours: { en: "Orientation, raw data, and spike events", ja: "姿勢・生データ・発火イベントの出力" } },
      { usual: { en: "Optimized sensor placement", ja: "センサー配置の最適化" }, ours: { en: "Adding, subtracting, and relocating sensors as an experiment", ja: "センサーの追加・減算・再配置実験" } },
      { usual: { en: "Visualizing movement", ja: "身体運動の可視化" }, ours: { en: "Comparing movement with artificial neural activity", ja: "身体運動と人工神経活動の比較" } },
    ],
    compareNote: {
      en: "Connecting inertial sensors to SNNs has already been studied by others. The value of FD-XENO MOTION is meant to lie in integrating these functions into one research kit: not only reproducing movement in digital space, but testing what inputs different material bodies generate for artificial neural circuits.",
      ja: "慣性センサーとSNNの接続自体は、すでに他の研究で扱われています。FD-XENO MOTIONの価値は、これらの機能を1つの研究用セットに統合することに置きます。身体運動をデジタル空間で再現するだけでなく、異なる物質的身体が人工神経回路にどのような入力を生むかを実験します。",
    },
    series: [
      { name: "FD-XENO MOTION Lite", config: { en: "3 sensors", ja: "3センサー" }, price: { en: "JPY 39,800", ja: "39,800円" } },
      { name: "FD-XENO MOTION", config: { en: "6 sensors", ja: "6センサー" }, price: { en: "JPY 79,800", ja: "79,800円" } },
      { name: "FD-XENO MOTION Pro", config: { en: "12 sensors", ja: "12センサー" }, price: { en: "JPY 149,800", ja: "149,800円" } },
      { name: "FD-XENO MOTION Lab", config: { en: "24 sensors · research SDK", ja: "24センサー・研究用SDK" }, price: { en: "JPY 298,000", ja: "298,000円" } },
    ],
    pending: {
      en: "Before any sale, wireless performance, synchronization accuracy, battery safety, and the required radio certifications must be verified. No prototype has been built yet.",
      ja: "販売前に、通信性能、同期精度、電池の安全性、必要な無線認証などの検証が必要です。試作機はまだ製作していません。",
    },
  },
  {
    slug: "fd-event-bridge",
    no: "004",
    code: "FD-004",
    name: "FD Event Bridge",
    tagline: { en: "Ultra-Compact Neural Interface", ja: "超小型ニューラルインターフェース" },
    summary: {
      en: "An ultra-compact interface that connects existing sensors to artificial neural circuits. It is designed not as a laboratory instrument but as a common connecting part for artificial sense organs, to be built directly into robots, wearable devices, and spatial-UX installations.",
      ja: "既存のセンサーを人工神経回路に接続する超小型インターフェースです。研究用計測器ではなく、ロボット、ウェアラブル機器、空間UX装置に直接組み込む人工感覚器官の共通接続部品として設計します。",
    },
    stage: { en: "Product design concept", ja: "製品設計構想" },
    targetPrice: { en: "JPY 14,800 unit · JPY 19,800 full set (target)", ja: "本体14,800円 · フルセット19,800円（目標）" },
    imageAlt: {
      en: "Diagram of FD Event Bridge.",
      ja: "FD Event Bridgeの模式図。",
    },
    basics: [
      { k: { en: "Product number", ja: "製品番号" }, v: { en: "FD-004", ja: "FD-004" } },
      { k: { en: "Target price (unit)", ja: "本体価格（目標）" }, v: { en: "JPY 14,800", ja: "14,800円" } },
      { k: { en: "Target price (full set)", ja: "フルセット価格（目標）" }, v: { en: "JPY 19,800", ja: "19,800円" } },
      { k: { en: "Intended users", ja: "想定顧客" }, v: { en: "Robotics companies, research institutes, embedded-device developers", ja: "ロボット企業・研究機関・組み込み機器開発者" } },
      { k: { en: "Development stage", ja: "開発段階" }, v: { en: "Product design concept", ja: "製品設計構想" } },
    ],
    kit: [
      { item: { en: "FD Event Bridge", ja: "FD Event Bridge" }, qty: 1, role: { en: "Signal acquisition and spike encoding", ja: "信号取得・発火符号化" } },
      { item: { en: "Ultra-thin tactile sensor", ja: "超薄型触覚センサー" }, qty: 1, role: { en: "Contact and pressure input", ja: "接触・圧力の入力" } },
      { item: { en: "Ultra-compact light sensor", ja: "超小型光センサー" }, qty: 1, role: { en: "Light input", ja: "光の入力" } },
      { item: { en: "4-channel splitter cable", ja: "4チャンネル分岐ケーブル" }, qty: 1, role: { en: "Connecting up to four sensors", ja: "最大4センサーの接続" } },
      { item: { en: "Low-profile mounting clip", ja: "薄型固定クリップ" }, qty: 1, role: { en: "Fixing the unit to equipment", ja: "機器への固定" } },
      { item: { en: "USB-C cable", ja: "USB-Cケーブル" }, qty: 1, role: { en: "Communication and power", ja: "通信・給電" } },
      { item: { en: "FD Neural Studio", ja: "FD Neural Studio" }, qty: 1, role: { en: "Software for settings, visualization, and recording", ja: "設定・可視化・記録用ソフトウェア" } },
    ],
    specs: [
      { k: { en: "Unit size", ja: "本体寸法" }, v: { en: "45 × 22 × 8 mm", ja: "45 × 22 × 8 mm" } },
      { k: { en: "Weight", ja: "重量" }, v: { en: "12 g or less", ja: "12g以下" } },
      { k: { en: "Housing", ja: "筐体" }, v: { en: "Matte white, ceramic-like finish", ja: "セラミック調マットホワイト" } },
      { k: { en: "Processor (planned)", ja: "プロセッサー（予定）" }, v: { en: "RP2354A", ja: "RP2354A" } },
      { k: { en: "Sensory inputs", ja: "感覚入力" }, v: { en: "4 channels", ja: "4チャンネル" } },
      { k: { en: "Sampling", ja: "サンプリング" }, v: { en: "1,000 Hz per channel", ja: "1,000 Hz／ch" } },
      { k: { en: "Output", ja: "出力" }, v: { en: "Continuous signals · spike events", ja: "連続信号・発火イベント" } },
      { k: { en: "Communication and power", ja: "通信・給電" }, v: { en: "USB-C", ja: "USB-C" } },
      { k: { en: "Sensor connector", ja: "センサー端子" }, v: { en: "1 mm pitch, 6 pins", ja: "1mmピッチ・6極" } },
      { k: { en: "Cooling", ja: "冷却" }, v: { en: "Fully fanless", ja: "完全ファンレス" } },
    ],
    specNotes: {
      en: [
        "Price and performance are design targets. Demand and hardware performance have not been verified.",
        "The planned processor and small connectors are existing mass-produced parts; no custom chip is required.",
      ],
      ja: [
        "価格・性能は設計目標です。需要と実機性能は未検証です。",
        "予定しているプロセッサーや小型コネクターは既存の量産部品で、専用チップの開発を必要としません。",
      ],
    },
    uses: [
      { t: { en: "Real-time spike encoding", ja: "リアルタイム発火符号化" }, d: { en: "Signals from physical sensors are encoded into spike events as they arrive.", ja: "物理センサーの信号を、その場で発火イベントへ符号化します。" } },
      { t: { en: "Reconfigurable sense organs", ja: "人工感覚器官の再構成" }, d: { en: "Artificial sense organs can be added, exchanged, or stopped.", ja: "人工感覚器官を追加・交換・停止できます。" } },
      { t: { en: "Threshold and sensitivity control", ja: "閾値・感度の調整" }, d: { en: "Firing thresholds and sensory sensitivity can be changed.", ja: "発火閾値と感覚感度を変更できます。" } },
      { t: { en: "Connection to robots, SNNs, and spatial UX", ja: "ロボット・SNN・空間UXへの接続" }, d: { en: "One connecting part for different destinations.", ja: "異なる接続先に共通の接続部品として使えます。" } },
      { t: { en: "Raw data versus spikes", ja: "生データと発火の比較" }, d: { en: "Raw data and spike events are recorded together for comparison.", ja: "生データと発火イベントを同時に記録し、比較できます。" } },
    ],
    flow: {
      en: ["Small physical sensors (touch, light, …)", "1 mm 6-pin sensor connector · up to 4 channels", "Sampling at 1,000 Hz per channel", "Spike encoding with adjustable threshold", "USB-C output: continuous signals and spike events", "Robot · SNN · spatial-UX system"],
      ja: ["小型の物理センサー（触覚・光など）", "1mm・6極センサー端子 · 最大4チャンネル", "1,000 Hz／chでのサンプリング", "閾値可変の発火符号化", "USB-C出力：連続信号・発火イベント", "ロボット・SNN・空間UX装置"],
    },
    flowNote: {
      en: "Connecting small sensors is enough to give an existing machine an input path into an artificial nervous system.",
      ja: "小型センサーを接続するだけで、既存の機械に人工神経系への入力経路を追加できます。",
    },
    compareHead: {
      left: { en: "Design element", ja: "設計要素" },
      right: { en: "Value it provides", ja: "提供価値" },
    },
    compare: [
      { usual: { en: "Ultra-compact, fanless body", ja: "超小型・ファンレス筐体" }, ours: { en: "Can be built directly into products, not only used on a lab bench", ja: "研究机上だけでなく製品に直接組み込める" } },
      { usual: { en: "Common sensor connector", ja: "共通センサー端子" }, ours: { en: "Sense organs can be added, exchanged, or stopped", ja: "感覚器官の追加・交換・停止" } },
      { usual: { en: "Programmable spike encoding", ja: "プログラム可能な発火符号化" }, ours: { en: "Control over sensitivity and firing", ja: "感度と発火の操作" } },
      { usual: { en: "Continuous and spike output", ja: "連続信号と発火の同時出力" }, ours: { en: "Comparison and recording of both", ja: "両者の比較・記録" } },
      { usual: { en: "Dedicated software", ja: "専用ソフトウェア" }, ours: { en: "Settings, visualization, and recording in one place", ja: "設定・可視化・記録を一つに" } },
    ],
    compareNote: {
      en: "Spike encoding itself is an existing technique, and FD Event Bridge is not described as a world first. Its value is meant to lie in integrating these functions into one small connecting part together with dedicated software.",
      ja: "発火符号化そのものは既存技術であり、FD Event Bridgeを「世界初」とは表記しません。これらの機能を一つの小型接続部品と専用ソフトウェアに統合することを、製品価値の中心に置きます。",
    },
    pending: {
      en: "Demand, hardware performance, and manufacturing cost have not been verified. No prototype has been built yet.",
      ja: "需要、実機性能、製造原価は未検証です。試作機はまだ製作していません。",
    },
  },
  {
    slug: "fd-snn-core",
    no: "005",
    code: "FD-005",
    name: "FD-SNN Core",
    tagline: { en: "Miniature Neural Processing and Intervention System", ja: "超小型人工神経回路・観測介入端末" },
    summary: {
      en: "A small computer that processes spike signals from artificial sense organs and lets you operate on the configuration of a neural circuit, its firing activity, and the link between sensing and bodily response. Where Product 004 converts sensory signals, Product 005 processes them and generates bodily responses.",
      ja: "人工感覚器官から取得した発火信号を処理し、神経回路の構成、発火活動、感覚と身体反応の接続を操作する小型コンピューターです。Product 004が感覚信号を変換する装置であるのに対し、005はその信号を処理し、身体反応を生成する装置です。",
    },
    stage: { en: "Product design concept", ja: "製品設計構想" },
    targetPrice: { en: "JPY 29,800 unit · JPY 39,800 full kit (target)", ja: "本体29,800円 · フルセット39,800円（目標）" },
    imageAlt: { en: "Diagram of FD-SNN Core.", ja: "FD-SNN Coreの模式図。" },
    basics: [
      { k: { en: "Product number", ja: "製品番号" }, v: { en: "FD-005", ja: "FD-005" } },
      { k: { en: "Target price (unit)", ja: "本体価格（目標）" }, v: { en: "JPY 29,800", ja: "29,800円" } },
      { k: { en: "Target price (full kit)", ja: "フルセット価格（目標）" }, v: { en: "JPY 39,800", ja: "39,800円" } },
      { k: { en: "Intended users", ja: "想定顧客" }, v: { en: "University engineering departments, SNN labs, robotics companies, AI developers, artificial-sense-organ researchers", ja: "大学工学部、SNN研究室、ロボット企業、AI開発者、人工感覚器官の研究者" } },
      { k: { en: "Development stage", ja: "開発段階" }, v: { en: "Product design concept", ja: "製品設計構想" } },
    ],
    kit: [
      { item: { en: "FD-SNN Core", ja: "FD-SNN Core" }, qty: 1, role: { en: "Artificial neural-circuit processing", ja: "人工神経回路処理" } },
      { item: { en: "FD Event Bridge", ja: "FD Event Bridge" }, qty: 1, role: { en: "Spike encoding of sensory signals", ja: "感覚信号の発火符号化" } },
      { item: { en: "Ultra-thin tactile sensor", ja: "超薄型触覚センサー" }, qty: 1, role: { en: "Sensory input", ja: "感覚入力" } },
      { item: { en: "FD Response Node", ja: "FD Response Node" }, qty: 1, role: { en: "Shows the circuit's output as light", ja: "神経回路の出力を光で表示" } },
      { item: { en: "Small connection cables", ja: "小型接続ケーブル" }, qty: 2, role: { en: "Connecting the sensor and output node", ja: "センサー・出力端末接続" } },
      { item: { en: "USB-C cables", ja: "USB-Cケーブル" }, qty: 2, role: { en: "Power and PC connection", ja: "給電・PC接続" } },
      { item: { en: "FD Neural Studio", ja: "FD Neural Studio" }, qty: 1, role: { en: "Observing and intervening in the neural circuit", ja: "神経回路の観測・介入" } },
      { item: { en: "SDK · experiment programs", ja: "SDK・実験プログラム" }, qty: 1, role: { en: "Building your own neural circuits", ja: "独自神経回路構築" } },
    ],
    specs: [
      { k: { en: "Size", ja: "寸法" }, v: { en: "46 × 46 × 12 mm", ja: "46 × 46 × 12 mm" } },
      { k: { en: "Weight", ja: "重量" }, v: { en: "25 g or less", ja: "25g以下" } },
      { k: { en: "Processor (planned)", ja: "プロセッサー（予定）" }, v: { en: "RP2354A", ja: "RP2354A" } },
      { k: { en: "Virtual neurons", ja: "仮想ニューロン数" }, v: { en: "64–128", ja: "64〜128" } },
      { k: { en: "Synapses", ja: "シナプス数" }, v: { en: "Aiming for up to 4,096", ja: "最大4,096を目標" } },
      { k: { en: "Neuron model", ja: "神経モデル" }, v: { en: "LIF", ja: "LIF" } },
      { k: { en: "Interfaces", ja: "インターフェース" }, v: { en: "USB-C · digital I/O", ja: "USB-C・デジタル入出力" } },
      { k: { en: "Firing display", ja: "発火表示" }, v: { en: "8 × 8 micro-LED matrix", ja: "8×8マイクロLEDマトリクス" } },
      { k: { en: "Cooling", ja: "冷却" }, v: { en: "Fanless", ja: "ファンレス" } },
      { k: { en: "Housing", ja: "筐体" }, v: { en: "Matte white, ceramic-like finish", ja: "セラミック調マットホワイト" } },
    ],
    specNotes: {
      en: [
        "Size, processing performance, the light mechanism, and software functions are unverified design targets.",
        "In the first version the SNN runs as software on an existing general-purpose microcontroller. It is not a dedicated neuromorphic chip.",
        "Exposed boards and large terminal blocks are not used. In the first version, Products 004 and 005 work together through a PC; direct communication without a PC is a later development target.",
      ],
      ja: [
        "寸法、処理性能、発光機構、ソフトウェア機能は未検証の設計目標です。",
        "初期製品では、既存の汎用マイコン上でSNNをソフトウェア実装します。専用ニューロモルフィック半導体ではありません。",
        "むき出しの基板や大型端子台は使用しません。初期版では004と005をPC経由で連携させ、PCを介さない直接通信は次期開発対象とします。",
      ],
    },
    software: {
      title: { en: "FD Neural Studio", ja: "FD Neural Studio" },
      lede: {
        en: "FD Neural Studio is the dedicated software for FD-SNN Core. The main value of the product is meant to lie not only in the hardware but in software that operates directly on an artificial neural circuit. The 64 points of light on the unit give a simple view of circuit activity; detailed scientific measurement is done on the PC.",
        ja: "FD Neural StudioはFD-SNN Core専用のソフトウェアです。本製品の主要な価値は、ハードウェアだけでなく、人工神経回路を直接操作できるソフトウェアに置きます。本体表面の64個の微小発光点は回路活動を簡易表示し、詳細な科学計測はPC側で行います。",
      },
      items: [
        { name: "Neural Map", d: { en: "Shows the structure of the neural circuit", ja: "神経回路の構成表示" } },
        { name: "Spike Monitor", d: { en: "Real-time observation of firing", ja: "リアルタイム発火観測" } },
        { name: "Membrane View", d: { en: "Time series of membrane potentials", ja: "膜電位の時系列表示" } },
        { name: "Neural Intervention", d: { en: "Stopping individual neurons and connections", ja: "ニューロン・結合の個別停止" } },
        { name: "Subtraction Lab", d: { en: "Comparing function before and after subtraction", ja: "減算前後の機能比較" } },
        { name: "Embodiment Mapping", d: { en: "Changing which sense organ maps to which part of the circuit", ja: "感覚器官と神経回路の対応変更" } },
        { name: "Event Replay", d: { en: "Feeding recorded stimuli back in", ja: "記録した刺激の再入力" } },
        { name: "Experiment Export", d: { en: "Exporting experiment data as CSV or JSON", ja: "実験データのCSV・JSON出力" } },
      ],
    },
    uses: [
      { t: { en: "Building artificial neural circuits", ja: "人工神経回路構築" }, d: { en: "Changing the configuration of neurons and synapses.", ja: "ニューロンとシナプスの構成を変更します。" } },
      { t: { en: "Real-time observation", ja: "リアルタイム観測" }, d: { en: "Recording firing times and membrane potentials.", ja: "発火時刻・膜電位を記録します。" } },
      { t: { en: "Neural intervention", ja: "神経介入" }, d: { en: "Stopping specific neurons or connections.", ja: "特定のニューロンや結合を停止します。" } },
      { t: { en: "Neural subtraction", ja: "神経減算" }, d: { en: "Comparing which functions persist or fail when part of the circuit is stopped.", ja: "回路の一部を停止した際の機能保持・失効を比較します。" } },
      { t: { en: "Artificial reflexes", ja: "人工反射" }, d: { en: "Generating local responses from sensory stimuli.", ja: "感覚刺激から局所的な反応を生成します。" } },
      { t: { en: "Sensory substitution", ja: "感覚代替" }, d: { en: "Switching to a different sensory input.", ja: "異なる感覚入力へ切り替えます。" } },
      { t: { en: "Local inference", ja: "局所推論" }, d: { en: "Small-scale classification without the cloud.", ja: "クラウドを使用しない小規模な識別処理を行います。" } },
      { t: { en: "Connecting to a body", ja: "身体接続" }, d: { en: "Control-signal output to robots and artificial bodies.", ja: "ロボット・人工身体へ制御信号を出力します。" } },
    ],
    flow: {
      en: ["Artificial sense organ (tactile sensor)", "FD Event Bridge: spike encoding", "PC link (first version)", "FD-SNN Core: LIF neural circuit", "Observation and intervention in FD Neural Studio", "FD Response Node · robot · artificial body"],
      ja: ["人工感覚器官（触覚センサー）", "FD Event Bridge：発火符号化", "PC経由の連携（初期版）", "FD-SNN Core：LIF神経回路", "FD Neural Studioでの観測・介入", "FD Response Node・ロボット・人工身体"],
    },
    flowNote: {
      en: "From a device that builds artificial neural circuits to a device for experimenting on the conditions under which their capacities arise.",
      ja: "人工神経回路を構築する装置から、人工神経回路の能力成立条件を実験する装置へ。",
    },
    compareHead: {
      left: { en: "Element", ja: "要素" },
      right: { en: "What FD-SNN Core aims to integrate", ja: "FD-SNN Coreが統合を目指すもの" },
    },
    compare: [
      { usual: { en: "Neuron models, firing observation, learning, visualization", ja: "神経モデル・発火観測・学習・可視化" }, ours: { en: "Already available in existing SNN development environments", ja: "既存のSNN開発環境にも存在する" } },
      { usual: { en: "Physical sensors", ja: "物理センサー" }, ours: { en: "Real sensory input through FD Event Bridge", ja: "FD Event Bridge経由の実際の感覚入力" } },
      { usual: { en: "Embedded computation", ja: "組み込み計算" }, ours: { en: "The circuit runs on a small fanless unit", ja: "小型・ファンレスの本体上で回路を実行" } },
      { usual: { en: "External bodily response", ja: "外部身体反応" }, ours: { en: "Output to a response node, robots, and artificial bodies", ja: "出力端末・ロボット・人工身体への出力" } },
      { usual: { en: "Neural-subtraction experiments", ja: "神経減算実験" }, ours: { en: "Stopping parts of the circuit and comparing what persists", ja: "回路の一部を停止し、保持される機能を比較" } },
    ],
    compareNote: {
      en: "Existing SNN development environments already provide neuron models, firing observation, learning, and visualization. FD-SNN Core aims to integrate these with physical sensors, embedded computation, external bodily response, and neural-subtraction experiments — turning P/A Institute's research on observation, neural intervention, and heterogeneous embodiment into a small product that ordinary researchers and developers can use. It is not a dedicated neuromorphic chip, and its computation method and inference performance are not equivalent to neuromorphic processors. To justify its price over inexpensive general-purpose microcontrollers, the completeness of the software, experiment programs, and body-connection features is essential.",
      ja: "既存のSNN開発環境にも、神経モデル、発火観測、学習、可視化の機能は存在します。FD-SNN Coreでは、これらに物理センサー、組み込み計算、外部身体反応、神経減算実験を統合することを目指し、P/A Instituteの観測・神経介入・異種身体化研究を、一般の研究者や開発者が扱える小型製品へ変換します。専用ニューロモルフィック半導体ではなく、計算方式や推論性能はニューロモルフィックプロセッサーと同等ではありません。安価な汎用マイコンとの価格差を正当化するには、専用ソフトウェア、実験プログラム、身体接続機能の完成度が不可欠です。",
    },
    pending: {
      en: "Procurement quotes, market demand, processing performance, and manufacturing cost have not been verified. No prototype has been built yet.",
      ja: "調達見積もり、市場需要、処理性能、製造原価は未検証です。試作機はまだ製作していません。",
    },
  },
  {
    slug: "fd-spike-bench",
    no: "006",
    code: "FD-006",
    name: "FD Spike Bench",
    tagline: { en: "Compact Neural Performance Analyzer", ja: "小型人工神経回路性能測定・介入実験装置" },
    summary: {
      en: "Measures how much power and time an artificial neural circuit consumes, and which configuration makes a particular capacity possible. Where Product 005 is the neural circuit itself, Product 006 is the experimental unit that observes and evaluates that circuit from outside.",
      ja: "人工神経回路が、どれだけの電力と時間を消費し、どのような構成によって特定の能力を成立させているのかを測定します。Product 005が人工神経回路そのものであるのに対し、006はその回路を外部から観測・評価する実験端末です。",
    },
    stage: { en: "Product design concept · prototype validation pending", ja: "製品設計構想 · 試作検証前" },
    priority: "S",
    targetPrice: { en: "JPY 59,800 unit · JPY 69,800 full kit (target)", ja: "本体59,800円 · フルセット69,800円（目標）" },
    image: benchImg,
    imageAlt: {
      en: "3D technical rendering of the FD Spike Bench unit: a thin white housing with a long black OLED strip, the FD mark, two USB-C ports, and an event connector.",
      ja: "FD Spike Bench本体の3D技術CG。細長い黒色OLEDとFDマークを備えた薄型の白い筐体、USB-C端子2つ、イベント端子。",
    },
    gallery: [
      {
        image: benchInternalImg,
        alt: { en: "Exploded 3D rendering of FD Spike Bench showing top cover, circuit board, and base.", ja: "FD Spike Benchの分解3D CG。上蓋、回路基板、底面ケース。" },
        caption: { en: "Internal structure · 3D technical rendering · the board is not a final manufacturing design", ja: "内部構造 · 3D技術CG · 基板は製造用の確定設計ではありません" },
      },
      {
        image: benchConnImg,
        alt: { en: "3D rendering of FD Spike Bench connected to FD-SNN Core by cables.", ja: "FD Spike BenchとFD-SNN Coreをケーブルで接続した3D CG。" },
        caption: { en: "Example connection to FD-SNN Core (005) · 3D technical rendering", ja: "FD-SNN Core（005）との接続例 · 3D技術CG" },
      },
    ],
    basics: [
      { k: { en: "Product number", ja: "製品番号" }, v: { en: "FD-006", ja: "FD-006" } },
      { k: { en: "Target price (unit)", ja: "本体価格（目標）" }, v: { en: "JPY 59,800", ja: "59,800円" } },
      { k: { en: "Target price (full kit)", ja: "フルセット価格（目標）" }, v: { en: "JPY 69,800", ja: "69,800円" } },
      { k: { en: "Intended users", ja: "想定顧客" }, v: { en: "University neuroengineering and electrical-engineering labs, neuromorphic-chip companies, robotics developers, low-power AI R&D teams", ja: "大学の神経工学・電気電子工学研究室、ニューロモルフィック半導体企業、ロボット開発企業、低消費電力AIの研究開発部門" } },
      { k: { en: "Development stage", ja: "開発段階" }, v: { en: "Product design concept · prototype validation pending", ja: "製品設計構想・試作検証前" } },
    ],
    kit: [
      { item: { en: "FD Spike Bench unit", ja: "FD Spike Bench本体" }, qty: 1, role: { en: "Synchronized power and event measurement", ja: "電力・イベント同期測定" } },
      { item: { en: "FD Reference Load", ja: "FD Reference Load" }, qty: 1, role: { en: "Load for checking the measurement system", ja: "測定系の動作確認用負荷" } },
      { item: { en: "Small event cable", ja: "小型イベント接続ケーブル" }, qty: 1, role: { en: "Input and output of spike and response signals", ja: "発火・反応信号の入出力" } },
      { item: { en: "Short USB-C cables", ja: "短型USB-Cケーブル" }, qty: 3, role: { en: "PC, external 5 V supply, and device under test", ja: "PC・外部5V電源・測定対象接続" } },
      { item: { en: "FD Neural Studio", ja: "FD Neural Studio" }, qty: 1, role: { en: "Observation, intervention, and comparison experiments", ja: "観測・介入・比較実験" } },
      { item: { en: "Benchmark SDK", ja: "Benchmark SDK" }, qty: 1, role: { en: "Automated tests and research-data export", ja: "自動試験・研究データ出力" } },
    ],
    specs: [
      { k: { en: "Unit size", ja: "本体寸法" }, v: { en: "78 × 52 × 12 mm", ja: "78 × 52 × 12 mm" } },
      { k: { en: "Weight", ja: "重量" }, v: { en: "65 g or less", ja: "65g以下" } },
      { k: { en: "Housing", ja: "筐体" }, v: { en: "Matte white · thin aluminium", ja: "マットホワイト・薄型アルミニウム" } },
      { k: { en: "Display", ja: "ディスプレイ" }, v: { en: "Long, narrow monochrome OLED", ja: "細長いモノクロOLED" } },
      { k: { en: "Power measurement", ja: "電力測定" }, v: { en: "5 V · 5–1,000 mA", ja: "5V・5〜1,000mA" } },
      { k: { en: "Power sampling", ja: "電力サンプリング" }, v: { en: "Aiming for 1,000 per second", ja: "1,000回／秒を目標" } },
      { k: { en: "Digital event inputs", ja: "デジタルイベント入力" }, v: { en: "4 channels", ja: "4チャンネル" } },
      { k: { en: "Trigger outputs", ja: "トリガー出力" }, v: { en: "2 channels", ja: "2チャンネル" } },
      { k: { en: "Event time resolution", ja: "イベント時刻分解能" }, v: { en: "Aiming for 1 µs", ja: "1µsを目標" } },
      { k: { en: "Cooling", ja: "冷却方式" }, v: { en: "Fully fanless", ja: "完全ファンレス" } },
    ],
    specNotes: {
      en: [
        "All figures are design targets. The unit is slightly larger than Product 005 but designed thin enough for a pocket.",
        "In the first version, power and devices under test are limited to low-voltage 5 V equipment. High-voltage USB Power Delivery measurement is not supported.",
        "FD-SNN Core (005) and the external 5 V power supply are sold separately. Exposed boards, large probes, and bulky cases are not used.",
      ],
      ja: [
        "数値はすべて設計目標です。005より一回り大きいものの、ポケットに収納できる薄型設計とします。",
        "初期版では、電源・測定対象を低電圧の5V機器に限定し、USB Power Deliveryの高電圧測定には対応しません。",
        "FD-SNN Core（005）と外部5V電源は別売です。むき出しの基板、大型測定プローブ、巨大な収納ケースは使用しません。",
      ],
    },
    tables: [
      {
        id: "internals",
        title: { en: "Internal technology (planned)", ja: "内部技術（予定）" },
        head: [{ en: "Part or circuit", ja: "部品・回路" }, { en: "Role", ja: "役割" }],
        rows: [
          { a: { en: "RP2354A", ja: "RP2354A" }, b: { en: "Measurement and synchronization control", ja: "計測・同期制御" } },
          { a: { en: "TI INA228", ja: "TI INA228" }, b: { en: "Current, voltage, and energy measurement", ja: "電流・電圧・電力量測定" } },
          { a: { en: "Precision shunt resistor", ja: "精密シャント抵抗" }, b: { en: "Current sensing", ja: "電流検出" } },
          { a: { en: "Digital input circuit", ja: "デジタル入力回路" }, b: { en: "Capturing external spike events", ja: "外部発火イベント取得" } },
          { a: { en: "OLED", ja: "OLED" }, b: { en: "Simple display of measurement status", ja: "測定状態の簡易表示" } },
          { a: { en: "Over-current protection", ja: "過電流保護回路" }, b: { en: "Protecting power to the device under test", ja: "測定対象への給電保護" } },
          { a: { en: "USB-C in/out", ja: "USB-C入出力" }, b: { en: "PC, external power, and device under test", ja: "PC接続・外部電源・測定対象接続" } },
        ],
        note: {
          en: "These are existing mass-produced parts chosen for miniaturization. The nominal resolution of a part's ADC is not the effective measurement accuracy of the finished device.",
          ja: "小型化のために選んだ既存の量産部品です。部品のADCの公称分解能と、完成装置の実効測定精度は異なります。",
        },
      },
      {
        id: "experiments",
        title: { en: "Example study", ja: "研究例" },
        lede: {
          en: "For example: neurons in a 128-neuron FD-SNN Core are stopped step by step, and changes in discrimination, power consumption, and response speed are measured.",
          ja: "例えば、128個の仮想ニューロンを持つFD-SNN Coreから段階的にニューロンを停止し、識別能力・消費電力・応答速度がどのように変化するかを測定します。",
        },
        head: [{ en: "Condition", ja: "実験条件" }, { en: "What is observed", ja: "観測対象" }],
        rows: [
          { a: { en: "All neurons active", ja: "全ニューロン作動" }, b: { en: "Baseline discrimination", ja: "基準識別性能" } },
          { a: { en: "25% stopped", ja: "25％停止" }, b: { en: "Change in capacity and power", ja: "能力・電力の変化" } },
          { a: { en: "50% stopped", ja: "50％停止" }, b: { en: "Function retained or lost", ja: "機能保持・失効" } },
          { a: { en: "75% stopped", ja: "75％停止" }, b: { en: "Remaining response capacity", ja: "残存する反応能力" } },
          { a: { en: "Sensor exchanged", ja: "センサー交換" }, b: { en: "Change through heterogeneous embodiment", ja: "異種身体化による変化" } },
          { a: { en: "Ordinary threshold control", ja: "通常の閾値制御" }, b: { en: "Whether using an SNN brings a real benefit", ja: "SNN採用の実質的利益" } },
        ],
        note: {
          en: "The same stimuli are replayed under every condition, with repeated trials. Results are recorded not only when performance improves, but also when an SNN brings no advantage or a function fails.",
          ja: "すべての条件で同一刺激を再生し、複数回の反復試験を行います。性能が向上する結果だけでなく、SNNを使用する利点がない場合や機能が失効する場合も記録します。",
        },
      },
    ],
    uses: [
      { t: { en: "Spike Monitoring", ja: "Spike Monitoring" }, d: { en: "Timing and frequency of spike events.", ja: "発火イベントの時刻・頻度。" } },
      { t: { en: "Energy Profiling", ja: "Energy Profiling" }, d: { en: "Power consumption and energy per inference.", ja: "消費電力・推論当たりの電力量。" } },
      { t: { en: "Latency Analysis", ja: "Latency Analysis" }, d: { en: "Delay from stimulus input to response.", ja: "刺激入力から反応までの遅延。" } },
      { t: { en: "Neural Intervention", ja: "Neural Intervention" }, d: { en: "Stop or change commands to a compatible neural circuit.", ja: "対応する神経回路への停止・変更指令。" } },
      { t: { en: "Subtraction Test", ja: "Subtraction Test" }, d: { en: "Discrimination before and after neural subtraction.", ja: "神経減算前後の識別性能比較。" } },
      { t: { en: "Architecture Comparison", ja: "Architecture Comparison" }, d: { en: "Comparison between different SNN configurations.", ja: "異なるSNN構成間の比較。" } },
      { t: { en: "Conventional Baseline", ja: "Conventional Baseline" }, d: { en: "SNNs compared with ordinary control methods.", ja: "SNNと通常の制御方式の比較。" } },
      { t: { en: "Automated Benchmark", ja: "Automated Benchmark" }, d: { en: "Repeated trials with identical input.", ja: "同一入力による反復試験。" } },
      { t: { en: "Data Export", ja: "Data Export" }, d: { en: "Research data in CSV and JSON.", ja: "CSV・JSON形式での研究データ出力。" } },
    ],
    flow: {
      en: ["External 5 V supply", "FD Spike Bench: power measurement and protection", "Device under test (e.g. FD-SNN Core)", "Spike and response events back to the bench", "Synchronized power, timing, and event records", "Comparison in FD Neural Studio · CSV / JSON export"],
      ja: ["外部5V電源", "FD Spike Bench：電力測定・給電保護", "測定対象（例：FD-SNN Core）", "発火・反応イベントを本体へ入力", "電力・時刻・イベントの同期記録", "FD Neural Studioでの比較 · CSV／JSON出力"],
    },
    flowNote: {
      en: "Intervening in an external neural circuit requires compatible firmware or the SDK. The bench alone cannot directly operate on the internal state of an arbitrary neural circuit.",
      ja: "外部神経回路への介入には対応ファームウェアまたはSDKが必要です。本製品単体で任意の神経回路の内部状態を直接操作できるわけではありません。",
    },
    compareHead: {
      left: { en: "General measuring equipment", ja: "一般的な計測装置" },
      right: { en: "FD Spike Bench development policy", ja: "FD Spike Benchの開発方針" },
    },
    compare: [
      { usual: { en: "Current and voltage measurement", ja: "電流・電圧測定" }, ours: { en: "Power measured in sync with neural events", ja: "電力と神経イベントの同期測定" } },
      { usual: { en: "Digital signal analysis", ja: "デジタル信号解析" }, ours: { en: "Latency from bodily input to response", ja: "身体入力から反応までの遅延測定" } },
      { usual: { en: "Evaluating a single circuit", ja: "単一回路の評価" }, ours: { en: "Comparison across circuit configurations", ja: "異なる回路構成間の比較" } },
      { usual: { en: "Observing the operating state", ja: "作動状態の観測" }, ours: { en: "Comparison before and after stopping or subtraction", ja: "作動停止・減算前後の比較" } },
      { usual: { en: "Acquiring measurement data", ja: "測定データの取得" }, ours: { en: "Experiment support that judges whether a capacity is retained or lost", ja: "能力の保持・失効を自動判定する実験支援" } },
    ],
    compareNote: {
      en: "The aim is to measure not only what an AI can do, but the material and functional conditions of the circuit that sustain it. Research frameworks for benchmarking neuromorphic computing already exist, and dedicated logic analyzers and power analyzers far exceed FD Spike Bench's target measurement performance. FD Spike Bench does not compete on measurement performance: each technology is existing, and the candidate novelty lies in integrating them with an experimental procedure for SNN research. This product connects P/A Institute's research on neural subtraction and total observation to a concrete measuring instrument.",
      ja: "AIの性能だけではなく、その性能を成立させている回路の物質的・機能的条件を測定します。ニューロモルフィック計算の評価には既に研究基盤が存在し、専用のロジックアナライザーや電力測定器はFD Spike Benchの想定仕様を大幅に上回る測定性能を持ちます。本製品は測定性能を競うものではありません。個々の技術は既存であり、新規性の候補はそれらの統合とSNN研究のための実験手順にあります。P/A Instituteの神経減算・全観測研究を具体的な計測装置へ接続する製品です。",
    },
    pending: {
      en: "Demand research and parts quotations have not been carried out, and measurement accuracy has not been verified. No prototype has been built yet.",
      ja: "需要調査・部品見積もりは未実施で、測定精度も未検証です。試作機はまだ製作していません。",
    },
  },
  {
    slug: "fd-soma",
    no: "007",
    code: "FD-007",
    name: "FD Soma",
    tagline: { en: "Wearable Neuromorphic Body Interface", ja: "ウェアラブル型身体・人工神経接続端末" },
    summary: {
      en: "An ultra-compact wearable system that measures human muscle activity and body movement and connects them to artificial neural circuits, robots, and spatial interfaces. Rather than only recording body data like a smartwatch, it turns muscle activity itself into control input for external devices.",
      ja: "人間の筋活動と身体運動を計測し、人工神経回路、ロボット、空間インターフェースに接続する超小型ウェアラブルシステムです。スマートウォッチのように身体情報を記録するだけではなく、筋活動そのものを外部機器への操作入力に変換します。",
    },
    stage: { en: "Product design concept · sales only after hardware validation", ja: "製品設計構想 · 販売開始は実機検証後" },
    targetPrice: { en: "JPY 29,800 per unit · JPY 49,800 dual-sensor kit (target)", ja: "単体29,800円 · フルセット49,800円（目標）" },
    imageAlt: { en: "Diagram of FD Soma.", ja: "FD Somaの模式図。" },
    gallery: [
      {
        image: somaElectrodesImg,
        alt: { en: "Rendering of the underside of an FD Soma unit on a grey fabric band, with its three-pin connector, snap leads, and surface electrodes.", ja: "グレーの織物バンドに付いたFD Soma本体の裏面、3極端子、スナップ式リード、表面電極の完成予想図。" },
        caption: { en: "Electrode connector detail · concept rendering · details may differ from the final design", ja: "電極端子の詳細 · 完成予想図 · 細部は最終設計と異なる場合があります" },
      },
    ],
    basics: [
      { k: { en: "Product number", ja: "製品番号" }, v: { en: "FD-007", ja: "FD-007" } },
      { k: { en: "Target price (unit)", ja: "単体価格（目標）" }, v: { en: "JPY 29,800", ja: "29,800円" } },
      { k: { en: "Target price (dual-sensor kit)", ja: "フルセット価格（目標）" }, v: { en: "JPY 49,800", ja: "49,800円" } },
      { k: { en: "Scope of the first version", ja: "初期版の範囲" }, v: { en: "Non-invasive, measurement only — no electrical stimulation, diagnosis, or treatment", ja: "非侵襲・計測専用（電気刺激・診断・治療機能なし）" } },
      { k: { en: "Initial market", ja: "初期の販売対象" }, v: { en: "Research and development use", ja: "研究開発用" } },
      { k: { en: "Development stage", ja: "開発段階" }, v: { en: "Product design concept · prototype validation pending", ja: "製品設計構想・試作検証前" } },
    ],
    kit: [
      { item: { en: "FD Soma units", ja: "FD Soma本体" }, qty: 2, role: { en: "Muscle and motion measurement", ja: "筋活動・運動の計測" } },
      { item: { en: "Fabric bands", ja: "装着用ファブリックバンド" }, qty: 2, role: { en: "Wearing on the body", ja: "身体への装着" } },
      { item: { en: "Short three-electrode leads", ja: "3電極接続用の短型リード" }, qty: 2, role: { en: "Connecting electrodes", ja: "電極の接続" } },
      { item: { en: "Replaceable surface EMG electrodes", ja: "交換式表面筋電電極" }, qty: 12, role: { en: "Skin contact", ja: "皮膚との接触" } },
      { item: { en: "Dual charging dock", ja: "2連専用充電ドック" }, qty: 1, role: { en: "Charging both units", ja: "2台の充電" } },
      { item: { en: "USB-C charging cable", ja: "USB-C充電ケーブル" }, qty: 1, role: { en: "Power for the dock", ja: "ドックへの給電" } },
      { item: { en: "FD Neural Studio", ja: "FD Neural Studio" }, qty: 1, role: { en: "Observation and mapping", ja: "観測・対応設定" } },
      { item: { en: "Python SDK · SNN experiment programs", ja: "Python SDK・SNN実験プログラム" }, qty: 1, role: { en: "Research use", ja: "研究利用" } },
    ],
    specs: [
      { k: { en: "Unit size", ja: "本体寸法" }, v: { en: "44 × 28 × 10 mm", ja: "44 × 28 × 10 mm" } },
      { k: { en: "Weight", ja: "重量" }, v: { en: "18 g or less per unit", ja: "18g以下／台" } },
      { k: { en: "Sensors", ja: "センサー" }, v: { en: "Surface EMG (sEMG) · 6-axis IMU", ja: "表面筋電位（sEMG）・6軸IMU" } },
      { k: { en: "EMG sampling", ja: "筋電サンプリング" }, v: { en: "2,000 Hz", ja: "2,000 Hz" } },
      { k: { en: "Motion sampling", ja: "運動サンプリング" }, v: { en: "100–200 Hz", ja: "100〜200 Hz" } },
      { k: { en: "Wireless", ja: "通信" }, v: { en: "Bluetooth Low Energy", ja: "Bluetooth Low Energy" } },
      { k: { en: "Power", ja: "電源" }, v: { en: "Built-in rechargeable battery", ja: "内蔵充電式バッテリー" } },
      { k: { en: "Continuous operation", ja: "連続稼働" }, v: { en: "Aiming for 8 hours", ja: "8時間を目標" } },
      { k: { en: "Housing", ja: "筐体" }, v: { en: "Matte white, ceramic-like finish", ja: "セラミック調マットホワイト" } },
      { k: { en: "Strap", ja: "装着部" }, v: { en: "Exchangeable grey woven band", ja: "交換式グレー織物バンド" } },
    ],
    specNotes: {
      en: [
        "All figures are design targets. Because it is worn directly on the body, wearability, weight, skin load, charging, and safety take priority over the specifications of conventional research equipment.",
        "Measurement while charging is not allowed; while worn, the unit runs on battery and communicates wirelessly.",
        "Two units on different muscles let you observe the relationship between activity in several body parts, not just a single muscle.",
      ],
      ja: [
        "数値はすべて設計目標です。身体に直接装着するため、従来の研究装置よりも装着性、重量、皮膚への負担、充電機構、安全性を優先します。",
        "充電中の計測は禁止し、装着中はバッテリー駆動・無線通信を基本とします。",
        "2台を異なる筋肉に装着することで、単一の筋活動だけでなく、複数部位の活動関係を観測します。",
      ],
    },
    tables: [
      {
        id: "internals",
        title: { en: "Internal technology (planned)", ja: "内部技術（予定）" },
        head: [{ en: "Part or circuit", ja: "部品・回路" }, { en: "Function", ja: "機能" }],
        rows: [
          { a: { en: "nRF52840", ja: "nRF52840" }, b: { en: "Wireless communication and embedded processing", ja: "無線通信・組み込み処理" } },
          { a: { en: "ADS1292-class front end", ja: "ADS1292系" }, b: { en: "Acquiring weak biopotentials", ja: "微弱な生体電位の取得" } },
          { a: { en: "6-axis MEMS IMU", ja: "6軸MEMS IMU" }, b: { en: "Measuring acceleration and rotation", ja: "加速度・回転の計測" } },
          { a: { en: "Analog signal conditioning", ja: "アナログ信号処理回路" }, b: { en: "Amplifying and filtering EMG signals", ja: "筋電信号の増幅・フィルタリング" } },
          { a: { en: "Spike encoder", ja: "発火エンコーダー" }, b: { en: "Event encoding of muscle activity", ja: "筋活動のイベント符号化" } },
          { a: { en: "Rechargeable battery", ja: "充電式バッテリー" }, b: { en: "Wireless operation", ja: "無線稼働" } },
          { a: { en: "Contact-quality check", ja: "接触品質確認機能" }, b: { en: "Assessing how well electrodes are attached", ja: "電極の装着状態の評価" } },
        ],
        note: {
          en: "These are existing parts. The noise performance, bandwidth, and electrical safety needed for real EMG measurement will be verified after prototyping.",
          ja: "いずれも既存の部品です。実際の筋電計測に必要なノイズ性能、帯域、電気安全性は試作後に検証します。",
        },
      },
      {
        id: "conditions",
        title: { en: "Conditions for productization", ja: "製品化条件" },
        head: [{ en: "Area", ja: "項目" }, { en: "What must be verified or decided", ja: "検証・決定事項" }],
        rows: [
          { a: { en: "Skin-contact materials", ja: "皮膚接触材料" }, b: { en: "Material safety of bands and electrodes", ja: "バンド・電極の材料安全性" } },
          { a: { en: "Electrical safety", ja: "電気安全" }, b: { en: "Safety of a device worn on the body", ja: "身体装着機器としての安全性" } },
          { a: { en: "Battery safety", ja: "バッテリー安全" }, b: { en: "Safe charging and operation", ja: "充電・使用時の安全性" } },
          { a: { en: "Wireless certification", ja: "無線認証" }, b: { en: "Required radio certification", ja: "必要な無線認証の取得" } },
          { a: { en: "Privacy of biosignals", ja: "生体信号のプライバシー" }, b: { en: "Protecting recorded body data", ja: "記録される身体データの保護" } },
          { a: { en: "Scope", ja: "機能範囲" }, b: { en: "First version is non-invasive and measurement only", ja: "初期版は非侵襲・計測専用" } },
        ],
        note: {
          en: "The first version has no electrical stimulation, diagnosis, or treatment functions and is not a medical device. Sales will begin only after hardware validation.",
          ja: "初期版には電気刺激、診断、治療機能を搭載せず、医療機器ではありません。販売開始は実機検証後です。",
        },
      },
    ],
    uses: [
      { t: { en: "Muscle Sensing", ja: "Muscle Sensing" }, d: { en: "Time-series measurement of muscle activity.", ja: "筋活動の時系列計測。" } },
      { t: { en: "Motion Sensing", ja: "Motion Sensing" }, d: { en: "Measuring the movement of body parts.", ja: "身体部位の運動計測。" } },
      { t: { en: "Gesture Control", ja: "Gesture Control" }, d: { en: "Gesture input from muscle activity.", ja: "筋活動によるジェスチャー入力。" } },
      { t: { en: "Robotic Control", ja: "Robotic Control" }, d: { en: "Control commands to external robots.", ja: "外部ロボットへの操作指令。" } },
      { t: { en: "Spatial UX", ja: "Spatial UX" }, d: { en: "Operating lighting, sound, and spatial devices.", ja: "照明・音響・空間端末の操作。" } },
      { t: { en: "Neural Encoding", ja: "Neural Encoding" }, d: { en: "Converting EMG signals into SNN input.", ja: "筋電信号のSNN入力への変換。" } },
      { t: { en: "Bodily Comparison", ja: "Bodily Comparison" }, d: { en: "Comparing how different body parts operate.", ja: "異なる身体部位の作動比較。" } },
      { t: { en: "Subtractive Practice", ja: "Subtractive Practice" }, d: { en: "Research on subtracting and transforming body movement and muscle activity.", ja: "身体運動と筋活動の減算・変容研究。" } },
    ],
    flow: {
      en: ["Forearm muscle activity and movement", "Surface electrodes · 6-axis IMU", "Amplification, filtering, spike encoding", "Bluetooth LE", "FD Neural Studio · SNN", "Cursor, lighting, robot hand"],
      ja: ["前腕の筋活動・運動", "表面電極・6軸IMU", "増幅・フィルタリング・発火符号化", "Bluetooth LE", "FD Neural Studio・SNN", "カーソル・照明・ロボットハンド"],
    },
    flowNote: {
      en: "For example, forearm muscle activity is used to control a PC cursor, lighting, or a robot hand. A single EMG channel cannot necessarily identify complex finger movements accurately, so the types of control and how well they can be distinguished will be decided by experiment.",
      ja: "例えば、前腕の筋活動を入力として、PC上のカーソル、照明、ロボットハンドの動作を制御します。単一の筋電チャンネルで複雑な指の動きを正確に識別できるとは限らないため、操作の種類と識別能力は実験によって決定します。",
    },
    compareHead: {
      left: { en: "Conventional wearables", ja: "従来型ウェアラブル" },
      right: { en: "FD Soma development policy", ja: "FD Somaの開発方針" },
    },
    compare: [
      { usual: { en: "Recording body activity", ja: "身体活動の記録" }, ours: { en: "Turning body activity into control input", ja: "身体活動を操作入力へ変換" } },
      { usual: { en: "Fixed control scheme", ja: "固定された操作体系" }, ours: { en: "Remappable link between muscle activity and external devices", ja: "筋活動と外部機器の対応を再設定" } },
      { usual: { en: "Visualizing health and exercise", ja: "健康・運動の可視化" }, ours: { en: "Connection to artificial neural circuits", ja: "人工神経回路との接続" } },
      { usual: { en: "Vendor-specific functions", ja: "メーカー固有の機能" }, ours: { en: "Data export to external research environments", ja: "外部研究環境へのデータ出力" } },
      { usual: { en: "Use by the human body alone", ja: "人体単独での利用" }, ours: { en: "Integration with robots and spatial equipment", ja: "ロボット・空間設備との統合" } },
    ],
    compareNote: {
      en: "Devices that capture EMG and body movement together already exist, and processing EMG with SNNs to recognize gestures has already been reported in research. FD Soma does not claim measurement performance equal to research-grade EMG systems; it differentiates on the integrated design above and on ease of adoption as a body interface — from a wearable that measures the body to one that extends the body's operations into external space. It connects P/A Institute's work on heterogeneous embodiment, bodily pragmatism, and subtractive bodily practice to a concrete product. In future it is intended to connect with Fujie Denko's spatial-UX products, toward a body interface that needs no smartphone or physical buttons.",
      ja: "筋電信号と身体運動を同時取得する装置は既に存在し、筋電信号をSNNで処理してジェスチャーを識別する研究も報告されています。FD Somaは研究用筋電計測システムと同等の測定性能を主張せず、上記の統合設計と、身体インターフェースとしての導入しやすさで差別化します。身体を計測するウェアラブルから、身体の作動を外部空間へ拡張するウェアラブルへ。P/A Instituteにおける異種身体化、身体プラグマティズム、減算的身体実践を具体的な製品へ接続します。将来的にはFujie Denkoの空間UX製品と接続し、スマートフォンや物理的な操作ボタンを介さない身体インターフェースへの展開を目指します。",
    },
    pending: {
      en: "Performance, demand, and manufacturing cost specific to FD Soma have not been verified. No prototype has been built, and sales will start only after hardware validation. General-consumer use depends on finishing concrete applications such as lighting, music, and PC control.",
      ja: "FD Soma固有の性能・需要・原価は未検証です。試作機はまだ製作しておらず、販売開始は実機検証後です。一般消費者向けの展開は、照明、音楽、PC操作などの具体的な用途の完成度に依存します。",
    },
  },
  {
    slug: "fd-observe",
    no: "008",
    code: "FD-008",
    name: "FD Observe",
    tagline: { en: "Distributed Neural Observation System", ja: "分散型神経・身体同期観測システム" },
    summary: {
      en: "An ultra-compact distributed observation system that records robot touch, human movement, artificial neural firing, and changes in the environment on a common time axis. It measures operating relationships between body parts, neural circuits, and environments that a single sensor cannot capture. Where Product 006 measures the performance of one circuit, Product 008 observes chains of operation across several devices.",
      ja: "ロボットの触覚、人体の運動、人工神経回路の発火、外部環境の変化を、共通の時間軸上で記録する超小型分散観測装置です。単独のセンサーでは捉えられない、複数の身体部位・神経回路・環境間の作動関係を測定します。Product 006が個別回路の性能測定装置であるのに対し、008は複数の装置にまたがる作動の連鎖を観測します。",
    },
    stage: { en: "Product design concept · prototype validation pending", ja: "製品設計構想 · 試作検証前" },
    targetPrice: { en: "JPY 98,000 per kit · JPY 16,800 per extra node (target)", ja: "本体セット98,000円 · 拡張ノード16,800円／台（目標）" },
    imageAlt: { en: "Diagram of FD Observe.", ja: "FD Observeの模式図。" },
    basics: [
      { k: { en: "Product number", ja: "製品番号" }, v: { en: "FD-008", ja: "FD-008" } },
      { k: { en: "Target price (kit)", ja: "本体セット価格（目標）" }, v: { en: "JPY 98,000", ja: "98,000円" } },
      { k: { en: "Target price (extra node)", ja: "拡張ノード価格（目標）" }, v: { en: "JPY 16,800 per node", ja: "16,800円／台" } },
      { k: { en: "Intended users", ja: "想定顧客" }, v: { en: "Neuromorphic labs, robotics companies, neuroengineering institutes, lab-automation and spatial-UX developers", ja: "ニューロモルフィック研究室、ロボット開発企業、神経工学研究機関、実験自動化・空間UX開発企業" } },
      { k: { en: "Development stage", ja: "開発段階" }, v: { en: "Product design concept · prototype validation pending", ja: "製品設計構想・試作検証前" } },
    ],
    kit: [
      { item: { en: "FD Observe Hub", ja: "FD Observe Hub" }, qty: 1, role: { en: "Common time and data aggregation", ja: "共通時刻の管理・データ集約" } },
      { item: { en: "FD Observe Node", ja: "FD Observe Node" }, qty: 4, role: { en: "Signal acquisition at each observation point", ja: "各観測地点での信号取得" } },
      { item: { en: "Small node cables", ja: "ノード接続用小型ケーブル" }, qty: 4, role: { en: "Wired communication and synchronization", ja: "有線通信・同期" } },
      { item: { en: "Sensor adapters", ja: "センサー接続用アダプター" }, qty: 4, role: { en: "Connecting sensors to nodes", ja: "センサーとノードの接続" } },
      { item: { en: "USB-C cable", ja: "USB-Cケーブル" }, qty: 1, role: { en: "PC connection", ja: "PC接続" } },
      { item: { en: "FD Neural Studio — Observe", ja: "FD Neural Studio — Observe" }, qty: 1, role: { en: "Unified timeline and analysis", ja: "共通タイムライン・解析" } },
      { item: { en: "Python SDK · experiment templates", ja: "Python SDK・実験テンプレート" }, qty: 1, role: { en: "Research use", ja: "研究利用" } },
    ],
    specs: [
      { k: { en: "Observe Hub size", ja: "Observe Hub寸法" }, v: { en: "82 × 48 × 10 mm", ja: "82 × 48 × 10 mm" } },
      { k: { en: "Observe Node size", ja: "Observe Node寸法" }, v: { en: "30 × 18 × 8 mm", ja: "30 × 18 × 8 mm" } },
      { k: { en: "Synchronized connection", ja: "同期接続" }, v: { en: "4 wired nodes", ja: "有線4ノード" } },
      { k: { en: "Analog inputs", ja: "アナログ入力" }, v: { en: "8 channels in total", ja: "合計8チャンネル" } },
      { k: { en: "Digital event inputs", ja: "デジタルイベント入力" }, v: { en: "4 channels in total", ja: "合計4チャンネル" } },
      { k: { en: "Analog input range", ja: "アナログ入力範囲" }, v: { en: "0–3.3 V", ja: "0〜3.3V" } },
      { k: { en: "Sampling", ja: "サンプリング" }, v: { en: "2,000 Hz per channel", ja: "2,000 Hz／ch" } },
      { k: { en: "Time alignment between nodes", ja: "ノード間時刻整合" }, v: { en: "Aiming for 10 µs or better", ja: "10µs以下を目標" } },
      { k: { en: "PC connection", ja: "PC接続" }, v: { en: "USB-C", ja: "USB-C" } },
      { k: { en: "Housing · cooling", ja: "筐体・冷却" }, v: { en: "Matte white, ceramic-like · fanless", ja: "セラミック調マットホワイト・ファンレス" } },
    ],
    specNotes: {
      en: [
        "All figures are design targets. The time-alignment target applies to dedicated nodes connected by wire; it does not carry over to wireless sensors or external devices.",
        "The system is a thin central hub and four small nodes. Sensors are added according to what is observed; no human body, robot, or body electrodes are included, and direct electrode connection to the human body is not part of the initial specification.",
      ],
      ja: [
        "数値はすべて設計目標です。時刻整合精度は有線接続された専用ノードに対する目標で、無線センサーや外部装置にはそのまま適用できません。",
        "中央の薄型ハブと4個の小型観測ノードから構成します。センサーは観測対象に応じて追加する方式で、人体やロボット本体は付属しません。人体への直接電極接続は初期仕様に含みません。",
      ],
    },
    software: {
      title: { en: "FD Neural Studio — Observe", ja: "FD Neural Studio — Observe" },
      lede: {
        en: "Dedicated software for FD Observe. An event that comes earlier on the timeline is not necessarily the cause of a later one; testing causation needs control conditions and actual intervention experiments.",
        ja: "FD Observe専用のソフトウェアです。時系列上で先行した事象が、必ずしも後続事象の原因であるとは限りません。因果関係の検証には、対照条件と実際の介入実験が必要です。",
      },
      items: [
        { name: "Unified Timeline", d: { en: "A common timeline across devices", ja: "複数装置の共通タイムライン" } },
        { name: "Operational Map", d: { en: "Shows the links between sensing, inference, and bodily response", ja: "感覚・推論・身体反応の接続表示" } },
        { name: "Event Correlation", d: { en: "Analysis of timing relationships between events", ja: "イベント間の時間関係の解析" } },
        { name: "Clock Diagnostics", d: { en: "Visualizing synchronization error and missing data", ja: "同期誤差・欠測の可視化" } },
        { name: "Subtraction Lab", d: { en: "Comparison before and after stopping a component", ja: "構成要素の停止前後の比較" } },
        { name: "Experiment Archive", d: { en: "Storing conditions and results", ja: "条件・計測結果の保存" } },
        { name: "Data Export", d: { en: "CSV, JSON, and HDF5 output", ja: "CSV・JSON・HDF5出力" } },
      ],
    },
    tables: [
      {
        id: "internals",
        title: { en: "Internal structure and technology (planned)", ja: "内部構造・技術（予定）" },
        lede: {
          en: "Candidate microcontrollers are from the RP2350 family. A time reference is distributed regularly and each node stamps the data it acquires with a local timestamp. What matters is distinguishing when data reached the PC from when the signal was physically acquired.",
          ja: "候補部品にはRP2350系マイクロコントローラーを使用します。時刻基準を定期的に配信し、各ノードで取得したデータにローカルタイムスタンプを付与します。重要なのは、PCへデータが到着した時刻と、物理的に信号が取得された時刻を区別することです。",
        },
        head: [{ en: "Component", ja: "構成" }, { en: "Role", ja: "役割" }],
        rows: [
          { a: { en: "Hub MCU", ja: "ハブ用MCU" }, b: { en: "Managing common time and aggregating data", ja: "共通時刻の管理・データ集約" } },
          { a: { en: "Node MCU", ja: "ノード用MCU" }, b: { en: "Signal acquisition at each observation point", ja: "各観測地点での信号取得" } },
          { a: { en: "High-stability oscillator", ja: "高安定度発振器" }, b: { en: "Common time reference", ja: "共通時刻基準" } },
          { a: { en: "Differential communication circuit", ja: "差動通信回路" }, b: { en: "Wired communication and sync between nodes", ja: "ノード間の有線通信・同期" } },
          { a: { en: "External ADC", ja: "外部ADC" }, b: { en: "Analog sensor measurement", ja: "アナログセンサー計測" } },
          { a: { en: "Digital input circuit", ja: "デジタル入力回路" }, b: { en: "Recording spike events and response signals", ja: "発火イベント・反応信号の記録" } },
          { a: { en: "Buffer memory", ja: "バッファメモリー" }, b: { en: "Holding data during communication delays", ja: "通信遅延時のデータ保持" } },
        ],
      },
      {
        id: "series",
        title: { en: "Integration with the product series", ja: "製品シリーズとの統合" },
        head: [{ en: "Product", ja: "製品" }, { en: "What it observes", ja: "観測対象" }],
        rows: [
          { a: { en: "FD-SKIN 01", ja: "FD-SKIN 01" }, b: { en: "Surface touch", ja: "面状触覚" } },
          { a: { en: "FD-TOUCH 4", ja: "FD-TOUCH 4" }, b: { en: "Independent tactile organs", ja: "独立触覚器官" } },
          { a: { en: "FD-XENO MOTION", ja: "FD-XENO MOTION" }, b: { en: "Body movement", ja: "身体運動" } },
          { a: { en: "FD Event Bridge", ja: "FD Event Bridge" }, b: { en: "Sensory events", ja: "感覚イベント" } },
          { a: { en: "FD-SNN Core", ja: "FD-SNN Core" }, b: { en: "Artificial neural circuits", ja: "人工神経回路" } },
          { a: { en: "FD Spike Bench", ja: "FD Spike Bench" }, b: { en: "Power and processing latency", ja: "電力・処理遅延" } },
          { a: { en: "FD Soma", ja: "FD Soma" }, b: { en: "Surface EMG and body movement", ja: "表面筋電・身体運動" } },
          { a: { en: "FD Observe", ja: "FD Observe" }, b: { en: "Timing relationships between devices", ja: "各装置間の時間的関係" } },
        ],
        note: {
          en: "Synchronized operation with Products 005–007 requires compatible firmware and communication interfaces in each product.",
          ja: "005〜007との同期連携には、それぞれの製品に対応ファームウェアと通信インターフェースを実装する必要があります。",
        },
      },
    ],
    uses: [
      { t: { en: "Distributed Sensing", ja: "Distributed Sensing" }, d: { en: "Recording sensory signals at several points at once.", ja: "複数地点の感覚信号を同時記録。" } },
      { t: { en: "Neural Observation", ja: "Neural Observation" }, d: { en: "Capturing spike events from an external SNN.", ja: "外部SNNの発火イベント取得。" } },
      { t: { en: "Body–Environment Mapping", ja: "Body–Environment Mapping" }, d: { en: "Comparing changes in the body and the environment.", ja: "身体と環境の変化を比較。" } },
      { t: { en: "Temporal Analysis", ja: "Temporal Analysis" }, d: { en: "Time difference from stimulus to response.", ja: "刺激から反応までの時間差測定。" } },
      { t: { en: "Subtraction Experiment", ja: "Subtraction Experiment" }, d: { en: "Comparison before and after stopping a sensor or circuit.", ja: "センサー・回路停止前後の比較。" } },
      { t: { en: "Closed-Loop Observation", ja: "Closed-Loop Observation" }, d: { en: "Recording the chain of sensing, inference, and bodily response.", ja: "感覚・推論・身体反応の連鎖を記録。" } },
      { t: { en: "Event Replay", ja: "Event Replay" }, d: { en: "Reusing recorded stimulus patterns.", ja: "記録した刺激パターンの再利用。" } },
      { t: { en: "Automated Experiment", ja: "Automated Experiment" }, d: { en: "Repeated experiments with compatible devices.", ja: "対応装置を用いた反復実験。" } },
    ],
    flow: {
      en: ["Robot-hand contact (node 1)", "Artificial neural firing (node 2)", "Control command (node 3)", "Actual joint movement (node 4)", "Observe Hub: common clock and local timestamps", "Unified timeline · comparison of timing relationships"],
      ja: ["ロボットハンドの接触（ノード1）", "人工神経回路の発火（ノード2）", "制御指令（ノード3）", "実際の関節運動（ノード4）", "Observe Hub：共通時刻・ローカルタイムスタンプ", "共通タイムライン・時間的関係の比較"],
    },
    flowNote: {
      en: "For example, robot-hand contact, artificial neural firing, the control command, and the actual joint movement are captured by separate observation nodes, and their timing relationships are compared.",
      ja: "例えば、ロボットハンドの接触、人工神経回路の発火、制御指令、実際の関節運動を別々の観測ノードで取得し、それらの時間的関係を比較します。",
    },
    compareHead: {
      left: { en: "Aspect", ja: "観点" },
      right: { en: "FD Observe development policy", ja: "FD Observeの開発方針" },
    },
    compare: [
      { usual: { en: "What is measured", ja: "測定対象" }, ours: { en: "Chains of operation across several objects, not single objects", ja: "個別の物体ではなく、複数の物体間に成立する作動の連鎖" } },
      { usual: { en: "Hardware time synchronization", ja: "ハードウェア時刻同期" }, ours: { en: "An existing technique, used here in a small unified product", ja: "既存技術を小型の統一製品として提供" } },
      { usual: { en: "Observation targets", ja: "観測対象" }, ours: { en: "Neuromorphic devices, heterogeneous bodies, artificial sense organs", ja: "ニューロモルフィック機器・異種身体・人工感覚器官" } },
      { usual: { en: "Experiment design", ja: "実験設計" }, ours: { en: "Subtraction experiments built in", ja: "減算実験を標準で組み込む" } },
      { usual: { en: "Position in the market", ja: "市場での位置" }, ours: { en: "Cutting the development time of integrating devices, not competing with high-precision instruments", ja: "高精度計測器との直接競争ではなく、複数装置の統合にかかる開発時間を削減" } },
    ],
    compareNote: {
      en: "Hardware time synchronization and distributed observation are existing technologies, and research tools that synchronize several sensors, stimulators, and recording streams already exist. FD Observe aims to offer observation and subtraction experiments on neuromorphic devices, heterogeneous bodies, and artificial sense organs as a small, unified product environment. It connects to P/A Institute's research on total observation, but it does not guarantee \"total observation\" in the sense of capturing every physical state.",
      ja: "ハードウェア時刻同期や分散観測は既存技術であり、複数のセンサー・刺激装置・計測ストリームを同期させる研究用ツールも既に存在します。FD Observeでは、ニューロモルフィック機器、異種身体、人工感覚器官の観測と減算実験を、小型で統一された製品環境として提供することを目指します。P/A Instituteの全観測研究に接続しますが、あらゆる物理状態を取得できるという意味での「全観測」を保証するものではありません。",
    },
    pending: {
      en: "Procurement quotes, development cost, synchronization accuracy, and actual demand have not been verified. No prototype has been built yet.",
      ja: "調達見積もり、開発費、同期精度、実際の需要は未検証です。試作機はまだ製作していません。",
    },
  },
];

export const getLineup = (slug: string) => LINEUP.find((p) => p.slug === slug);
