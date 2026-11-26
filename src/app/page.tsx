import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnnounceBar, SiteHeader, SiteFooter, UpdatesBand, SocialLinks } from "./chrome";
import { PRODUCTS } from "./catalog";
import { CONTACT_EMAIL, PLATO_SITE, SITE_URL, SOCIAL, OPERATING_ENTITY_LEGAL_NAME, COLLAB_SUBJECT, mailto } from "./site";
import founderPortrait from "../../public/founder/naoto-fujie.webp";
import "./denko.css";
import "./film.css";
import "./research.css";

const TITLE = "FUJIE DENKO | Engineering the Conditions of Intelligence";
const DESCRIPTION =
  "FUJIE DENKO is an independent research and development initiative investigating the formation and transformation of intelligence through bodily operations, material systems, sensory networks, neural plasticity, physical computation, and environmental interaction.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: "FUJIE DENKO",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@fujiedenko",
    creator: "@fujiedenko",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const CORE_RESEARCH = [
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

/** Theoretical programmes the engineering work draws on. Linked only where a public resource is verified. */
const FOUNDATION: { name: string; href?: string }[] = [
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

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FUJIE DENKO",
  alternateName: "藤江電工",
  description: DESCRIPTION,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/fd-logo.png`,
  email: CONTACT_EMAIL,
  knowsAbout: CORE_RESEARCH,
  sameAs: SOCIAL.map((s) => s.href),
  founder: {
    "@type": "Person",
    name: "Naoto Fujie",
    url: "https://www.platodesignlab.com",
    sameAs: ["https://orcid.org/0009-0003-0435-181X", "https://philpeople.org/profiles/naoto-fujie", "https://x.com/naotofujie"],
  },
  ...(OPERATING_ENTITY_LEGAL_NAME ? { parentOrganization: { "@type": "Organization", name: OPERATING_ENTITY_LEGAL_NAME } } : {}),
};

/* ─── Publications. Only verified public links are attached. ─────────────── */
const FEATURED = {
  title:
    "Operational Nihilism and Subtractive Neural Development: The Nine Bodily Practices, Sensorimotor Plasticity, and Embodied Spiking Neural Networks",
  short: "Operational Nihilism and Subtractive Neural Development",
  author: "Naoto Fujie",
  org: "FUJIE DENKO Research / P/A Institute",
  date: "November 26, 2026",
  iso: "2026-11-26",
  href: "https://philpapers.org/rec/FUJONA",
  host: "PhilPapers",
  summary: [
    "Investigating how bodily operations may transform the conditions of neural development through sensory reorganization, motor economy, adaptive whole-body tension, and neural plasticity.",
    "The study combines the nine bodily practices of Operational Nihilism with developmental robotics, synthetic sensorimotor experiments, embodied SNNs, and operational subtraction.",
  ],
};

const PAPERS = [
  {
    title: "Operational Subtraction in Temporal Computing",
    subtitle: "An Intervention-Based Benchmark for Learning, Observation, and Memory",
    body: "Investigating the conditions under which learning rules, intermediate-state observation, memory, and computational mechanisms can be removed, relocated, or replaced.",
  },
  {
    title: "Embodied Spiking Neural Networks Under Reconfiguration",
    subtitle: "Research project FD-SNN R9",
    body: "Investigating distributed sensing, neural intervention, real-time bodily control, and resource constraints across embodied computational systems.",
  },
];

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  headline: FEATURED.title,
  author: { "@type": "Person", name: FEATURED.author },
  sourceOrganization: { "@type": "Organization", name: FEATURED.org },
  datePublished: FEATURED.iso,
  url: FEATURED.href,
  abstract: FEATURED.summary.join(" "),
};

const img = (slug: string) => PRODUCTS.find((p) => p.slug === slug)!.image;

/* ─── Evidence levels: every item on this page carries exactly one. ──────── */
type Level = "theory" | "computed" | "records" | "proto" | "physical" | "open";
const LEVELS: { id: Level; name: string; note: string }[] = [
  { id: "theory", name: "Theory / Proposed Experiment", note: "Stated as a model or experimental design. Not yet run." },
  { id: "computed", name: "Synthetic Experiment", note: "Run in simulation or code against stated criteria. No physical hardware." },
  { id: "records", name: "Measured-Record Analysis", note: "Analysis of existing measured data recorded by others." },
  { id: "proto", name: "Hardware in Development", note: "Our own hardware being built." },
  { id: "physical", name: "Implemented Hardware", note: "Built and measured on our own hardware against stated criteria." },
  { id: "open", name: "Unverified / Open Questions", note: "Not shown. Not claimed." },
];
const levelName = (id: Level) => LEVELS.find((l) => l.id === id)!.name;

function LevelTag({ level }: { level: Level }) {
  return <span className={`fd-lv fd-lv-${level} fd-mono`}>{levelName(level)}</span>;
}

/* ─── Core technologies ─────────────────────────────────────────────────── */
const TECH = [
  {
    no: "01",
    title: "Electronic Skin",
    lead: "Flexible tactile sensing interfaces, sensor arrays, and experimental transduction systems.",
    body: "Flexible electronic skin, tactile detection, fine electrodes, and iontronic materials, from material studies to the acquisition of tactile signals.",
    scope: ["Flexible arrays", "Fine electrodes", "Iontronics", "Signal acquisition"],
  },
  {
    no: "02",
    title: "Embodied SNN",
    lead: "Spiking computation coupled to sensing, temporal processing, and physical interaction.",
    body: "Spike representations of tactile signals, SNN internal state, temporal inference, and coupling to the body, studied experimentally and compared against conventional neural networks.",
    scope: ["Event encoding", "Internal state", "Temporal inference", "ANN comparison"],
  },
  {
    no: "03",
    title: "Observation & Sensor Revision",
    lead: "Measurement, reconfiguration, and the recovery of distinctions under changing sensing conditions.",
    body: "Built on Total Observation, Five-S, operational shapes, and the Ziran System: sensor replacement, changed observation conditions, loss and recovery of distinctions, and the continuity of measurement records.",
    scope: ["Sensor exchange", "Distinction loss / recovery", "Record continuity"],
  },
];

/* ─── Research (status text as supplied by the author; papers are linked
 *     only once a public copy can be verified). ─────────────────────────── */
const RESEARCH: { no: string; title: string; id: string; date?: string; scope: string[]; level: Level; status: string; note?: string }[] = [
  {
    no: "Research 01",
    title: "Total Observation of Tactile Operational Shapes",
    id: "TO-ES6",
    date: "November 2026",
    scope: ["Tactile records", "Event encoding", "Temporal distinction", "SNN comparison", "Sensor-configuration change"],
    level: "records",
    status: "Executed offline analysis of existing measured tactile records.",
    note: "A re-analysis of existing tactile data. It is not a physical demonstration of FUJIE DENKO electronic skin.",
  },
  {
    no: "Research 02",
    title: "Embodied Spiking Neural Networks under Reconfiguration",
    id: "FD-SNN R9",
    scope: ["SNN", "Sensor change", "Observation records", "State continuity", "Evidence conditions"],
    level: "computed",
    status: "Computational research and methodological validation.",
    note: "Physical hardware validation remains prospective.",
  },
  {
    no: "Research 03",
    title: "Embodied Sensor–XenoSNN Systems",
    id: "SBX-R8h",
    scope: ["Embodied SNN", "Electronic skin", "Observation revision", "Experimental body systems"],
    level: "computed",
    status: "Cumulative research framework with computational experiments and proposed physical validation.",
  },
];

/* ─── Experimental hardware (names as supplied; none built yet). ─────────── */
const DEVICES: { name: string; body: string; topics: string[]; status: string; level: Level; image?: string; alt?: string }[] = [
  {
    name: "Electronic Skin Research Patch",
    body: "An exchangeable tactile sensor patch with 4 to 8 channels.",
    topics: ["Tactile acquisition", "Sensor calibration", "Temporal signal processing", "Sensor replacement", "Physical measurement"],
    status: "Prototype Development Planned",
    level: "theory",
    image: "flexible-tactile-patch",
    alt: "Concept visualization of a bendable clear patch with metal tactile pads and gold traces, ending in a small encapsulated readout board.",
  },
  {
    name: "Embodied SNN Research Interface",
    body: "A research interface for comparing tactile input, event encoding, SNN inference, and temporal response.",
    topics: ["Tactile input", "Event encoding", "SNN inference", "Temporal response"],
    status: "Computational Research / Hardware Validation Pending",
    level: "computed",
  },
  {
    name: "Sensor Reconfiguration Test Platform",
    body: "An experimental setup for testing how distinction and operation change under sensor exchange, rearrangement, disconnection, and recalibration.",
    topics: ["Sensor exchange", "Rearrangement", "Disconnection", "Recalibration"],
    status: "Research & Experimental Design",
    level: "theory",
    image: "tactile-fingertip-probe",
    alt: "Concept visualization of a clear fingertip-shaped tactile probe seated in an exchangeable metal connector block.",
  },
];

const METHOD = ["Theory", "Computational Experiment", "Sensor Prototype", "Physical Measurement", "Comparative Evaluation", "Revision"];

const NOT_CLAIMED = [
  "Energy savings from spiking computation",
  "An inference advantage for our SNN methods",
  "Self-revising capability of sensor materials",
  "Any measured performance figure for FUJIE DENKO hardware",
];

const SERVICES = [
  { name: "Collaborative Research", body: "Joint studies on tactile sensing, spiking computation, and embodied systems." },
  { name: "Experimental Prototyping", body: "Research-grade sensing prototypes built for a defined experiment." },
  { name: "Custom Sensing Systems", body: "Sensor layouts, acquisition, and encoding for a specific setup." },
  { name: "Computational Research", body: "Simulation, re-analysis of measured records, and SNN comparison studies." },
  { name: "Proof-of-Concept Development", body: "Scoped work to test whether an idea produces a measurable difference." },
];

const FOUNDER_LINKS = [
  { label: "Research website", href: "https://www.platodesignlab.com/about" },
  { label: "PhilPeople", href: "https://philpeople.org/profiles/naoto-fujie" },
  { label: "ORCID", href: "https://orcid.org/0009-0003-0435-181X" },
  { label: "X @naotofujie", href: "https://x.com/naotofujie" },
];

/** Signal path of the SNN research interface (a diagram, not a device image). */
function SnnDiagram() {
  const steps = [["Tactile", "input"], ["Event", "encoding"], ["SNN", "inference"], ["Temporal", "response"]];
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label="Diagram: tactile input, event encoding, SNN inference, temporal response" className="fd-dev-diagram">
      <defs>
        <marker id="fd-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill="#155EEF" />
        </marker>
      </defs>
      <rect width="400" height="240" fill="#F4F5F7" />
      {steps.map(([a, b], i) => (
        <g key={a} transform={`translate(${18 + i * 94} 70)`}>
          <rect width="78" height="56" fill="#fff" stroke="#111" strokeWidth="1.5" />
          <text x="39" y="25" textAnchor="middle" fontSize="10" fontFamily="ui-monospace, Menlo, monospace" fill="#111">{a}</text>
          <text x="39" y="39" textAnchor="middle" fontSize="10" fontFamily="ui-monospace, Menlo, monospace" fill="#111">{b}</text>
          {i < steps.length - 1 && <path d="M79 28 h12" stroke="#155EEF" strokeWidth="2" markerEnd="url(#fd-arrow)" />}
        </g>
      ))}
      <line x1="120" x2="280" y1="172" y2="172" stroke="#6B7280" />
      {[0, 1, 3, 4, 7, 8, 9, 12, 13, 15].map((k) => (
        <line key={k} x1={124 + k * 10} x2={124 + k * 10} y1="172" y2={k % 3 === 0 ? 152 : 160} stroke="#155EEF" strokeWidth="2" />
      ))}
      <text x="200" y="200" textAnchor="middle" fontSize="10" fontFamily="ui-monospace, Menlo, monospace" fill="#6B7280">SPIKE EVENTS · ILLUSTRATIVE</text>
    </svg>
  );
}

export default function Home() {
  return (
    <div className="fd-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSONLD) }} />
      <a href="#fd-main" className="fd-skip">Skip to content</a>
      <AnnounceBar />
      <SiteHeader />

      <main id="fd-main">
        {/* ─── Hero ──────────────────────────────────────────────────────── */}
        <section id="top" className="fd-shero" aria-labelledby="fd-hero-h">
          <div className="fd-wrap fd-shero-grid">
            <div className="fd-shero-copy">
              <p className="fd-eyebrow fd-mono">FUJIE DENKO / 藤江電工 · Independent Research &amp; Development</p>
              <h1 id="fd-hero-h" className="fd-h1">Engineering the Conditions of Intelligence.</h1>
              <p className="fd-lede">
                FUJIE DENKO is an independent research and development initiative investigating the formation and
                transformation of intelligence through bodily operations, material systems, sensory networks, neural
                plasticity, physical computation, and environmental interaction.
              </p>
              <div className="fd-actions">
                <a href="#publications" className="fd-btn fd-btn-primary">Latest Publication</a>
                <a href="#technology" className="fd-btn fd-btn-ghost">Core Research</a>
              </div>
              <a href={FEATURED.href} className="fd-hero-paper" target="_blank" rel="noopener noreferrer">
                <span className="fd-mono fd-hero-paper-k">New paper · {FEATURED.date}</span>
                <span className="fd-hero-paper-t">{FEATURED.short}</span>
                <span className="fd-mono fd-hero-paper-l">Read on {FEATURED.host} <span aria-hidden="true">↗</span></span>
              </a>
            </div>
            <figure className="fd-shero-img">
              <Image
                src={img("fingertip-skin-sleeve")}
                alt="Concept visualization of a thin clear tactile sleeve on a fingertip, with metal pads, gold traces, and a small readout board."
                placeholder="blur"
                priority
                sizes="(max-width: 960px) 100vw, 640px"
              />
              <figcaption className="fd-mono">Concept visualization · AI-generated · not a photograph of a built device</figcaption>
            </figure>
          </div>
        </section>

        {/* ─── 01 Publications ───────────────────────────────────────────── */}
        <section id="publications" className="fd-section" aria-labelledby="fd-pub-h">
          <div className="fd-wrap">
            <p className="fd-label fd-mono">01 / PUBLICATIONS</p>
            <h2 id="fd-pub-h" className="fd-h2">Research Publications</h2>
            <article className="fd-paper" aria-labelledby="fd-paper-h">
              <div className="fd-paper-meta fd-mono">
                <span className="fd-paper-flag">Latest publication</span>
                <span><time dateTime={FEATURED.iso}>{FEATURED.date}</time></span>
                <span>{FEATURED.host}</span>
              </div>
              <div className="fd-paper-main">
                <h3 id="fd-paper-h" className="fd-paper-h">{FEATURED.title}</h3>
                <dl className="fd-paper-by">
                  <div><dt className="fd-mono">Author</dt><dd>{FEATURED.author}</dd></div>
                  <div><dt className="fd-mono">Research organization</dt><dd>{FEATURED.org}</dd></div>
                </dl>
                {FEATURED.summary.map((s) => <p key={s} className="fd-body">{s}</p>)}
                <div className="fd-actions">
                  <a href={FEATURED.href} className="fd-btn fd-btn-primary fd-btn-paper" target="_blank" rel="noopener noreferrer">
                    Read Paper <span aria-hidden="true">↗</span>
                  </a>
                  <span className="fd-mono fd-paper-url">{FEATURED.href.replace("https://", "")}</span>
                </div>
              </div>
            </article>
            <ul className="fd-papers">
              {PAPERS.map((p) => (
                <li key={p.title} className="fd-paper-sm">
                  <h3 className="fd-paper-sm-h">{p.title}</h3>
                  <p className="fd-mono fd-paper-sm-sub">{p.subtitle}</p>
                  <p className="fd-body">{p.body}</p>
                  <p className="fd-mono fd-paper-sm-st">Public copy not yet linked</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─── 02 Research direction ─────────────────────────────────────── */}
        <section id="direction" className="fd-section fd-section-ink" aria-labelledby="fd-dir-h">
          <div className="fd-wrap fd-dir">
            <p className="fd-label fd-mono">02 / RESEARCH DIRECTION</p>
            <h2 id="fd-dir-h" className="fd-dir-h">
              From developing neural networks that control bodies to transforming the conditions of neural development
              through bodily operations.
            </h2>
            <p className="fd-dir-body">
              FUJIE DENKO investigates not only how artificial neural networks can be developed, but also the conditions
              under which their operations can be reduced, reorganized, or replaced by alternative physical and
              computational mechanisms.
            </p>
          </div>
        </section>

        {/* ─── 03 Core research (anchor kept as #technology) ─────────────── */}
        <section id="technology" className="fd-section" aria-labelledby="fd-tech-h">
          <div className="fd-wrap">
            <p className="fd-label fd-mono">03 / CORE RESEARCH</p>
            <h2 id="fd-tech-h" className="fd-h2">Core Research</h2>
            <ol className="fd-core">
              {CORE_RESEARCH.map((c, i) => (
                <li key={c}><span className="fd-mono">{String(i + 1).padStart(2, "0")}</span>{c}</li>
              ))}
            </ol>
            <p className="fd-legend fd-mono">Current work in each area is labelled by evidence level in Research Projects and Methods below.</p>
          </div>
        </section>

        {/* ─── Film: Embodied SNN ────────────────────────────────────────── */}
        <section id="film" className="fd-film" aria-labelledby="fd-snnfilm-h">
          <div className="fd-wrap">
            <p className="fd-label fd-mono">FILM / EMBODIED SNN</p>
            <h2 id="fd-snnfilm-h" className="fd-film-h">Spikes, not frames.</h2>
            <figure className="fd-film-frame">
              <video controls muted playsInline preload="none" poster="/video/fd-snn-poster.jpg" aria-describedby="fd-snnfilm-cap">
                <source src="/video/fd-snn-720p.mp4" type="video/mp4" />
              </video>
              <figcaption id="fd-snnfilm-cap" className="fd-mono">
                Device images are AI-generated concept renderings, not built devices · Signal scenes are toy-simulation illustrations, not measured data · Hardware validation pending
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ─── 02 Research ───────────────────────────────────────────────── */}
        <section id="research" className="fd-section fd-section-tint" aria-labelledby="fd-res-h">
          <div className="fd-wrap">
            <p className="fd-label fd-mono">04 / RESEARCH PROJECTS</p>
            <div className="fd-rhead">
              <h2 id="fd-res-h" className="fd-h2">Research Projects</h2>
              <div>
                <p className="fd-body">
                  Our development process begins with explicit theoretical models, reproducible computational
                  experiments, and physical validation.
                </p>
                <p className="fd-body">
                  We investigate the conditions under which sensing, spiking computation, and embodied interaction
                  produce measurable differences.
                </p>
              </div>
            </div>
            <ol className="fd-rlist">
              {RESEARCH.map((r) => (
                <li key={r.id} className="fd-ritem">
                  <div className="fd-ritem-meta fd-mono">
                    <span>{r.no}</span>
                    <span className="fd-ritem-id">{r.id}{r.date ? ` — ${r.date}` : ""}</span>
                  </div>
                  <div className="fd-ritem-main">
                    <h3 className="fd-ritem-h">{r.title}</h3>
                    <ul className="fd-chips fd-mono" aria-label="Topics">
                      {r.scope.map((s) => <li key={s}>{s}</li>)}
                    </ul>
                  </div>
                  <div className="fd-ritem-status">
                    <LevelTag level={r.level} />
                    <p>{r.status}</p>
                    {r.note && <p className="fd-ritem-note">{r.note}</p>}
                  </div>
                </li>
              ))}
            </ol>
            <p className="fd-legend fd-mono">
              Papers are linked here once a public copy is available ·{" "}
              <a href={`${PLATO_SITE}/research`}>Related research at Plato Design Lab ↗</a>
            </p>
          </div>
        </section>

        {/* ─── 03 Development ────────────────────────────────────────────── */}
        <section id="development" className="fd-section" aria-labelledby="fd-dev-h">
          <div className="fd-wrap">
            <p className="fd-label fd-mono">05 / DEVELOPMENT</p>
            <div className="fd-rhead">
              <h2 id="fd-dev-h" className="fd-h2">Experimental Hardware Development</h2>
              <p className="fd-body">
                Three research devices are designed as proposed physical experiments. None has been built yet, so no
                hardware is listed as implemented. Images are concept visualizations, not photographs of prototypes.
              </p>
            </div>
            <ul className="fd-devs">
              {DEVICES.map((d) => (
                <li key={d.name} className="fd-dev">
                  <figure className="fd-dev-fig">
                    {d.image ? (
                      <Image src={img(d.image)} alt={d.alt!} placeholder="blur" sizes="(max-width: 960px) 100vw, 400px" />
                    ) : (
                      <SnnDiagram />
                    )}
                    <figcaption className="fd-mono">{d.image ? "Concept visualization" : "Diagram"}</figcaption>
                  </figure>
                  <h3 className="fd-dev-h">{d.name}</h3>
                  <p className="fd-dev-body">{d.body}</p>
                  <ul className="fd-chips fd-mono" aria-label="Research topics">
                    {d.topics.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <dl className="fd-dev-status">
                    <dt className="fd-mono">Status</dt>
                    <dd>{d.status}</dd>
                  </dl>
                </li>
              ))}
            </ul>
            <p className="fd-legend fd-mono">
              Earlier hardware concept visualizations are kept in the <Link href="/products">Concept Archive →</Link>
            </p>
          </div>
        </section>

        {/* ─── 04 Methods & evidence ─────────────────────────────────────── */}
        <section id="methods" className="fd-section fd-section-tint" aria-labelledby="fd-met-h">
          <div className="fd-wrap">
            <p className="fd-label fd-mono">06 / METHODS &amp; EVIDENCE</p>
            <h2 id="fd-met-h" className="fd-h2">From Theory to Physical Validation</h2>
            <ol className="fd-flow fd-mono" aria-label="Research method">
              {METHOD.map((m, i) => (
                <li key={m}><span>{String(i + 1).padStart(2, "0")}</span>{m}</li>
              ))}
            </ol>
            <div className="fd-ev-split">
              <div>
                <h3 className="fd-h3">Where each result stands</h3>
                <p className="fd-body">
                  Every item on this site carries one evidence level. Negative results are published within the range
                  that was actually tested.
                </p>
                <table className="fd-ev">
                  <caption className="fd-mono">Evidence levels · current items</caption>
                  <tbody>
                    {LEVELS.filter((l) => l.id !== "open").map((l) => {
                      const items = [
                        ...RESEARCH.filter((r) => r.level === l.id).map((r) => r.id),
                        ...DEVICES.filter((d) => d.level === l.id).map((d) => d.name),
                      ];
                      return (
                        <tr key={l.id}>
                          <th scope="row"><LevelTag level={l.id} /><span className="fd-ev-note">{l.note}</span></th>
                          <td>{items.length ? items.join(" · ") : <span className="fd-ev-none">None yet</span>}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="fd-open">
                <LevelTag level="open" />
                <h3 className="fd-h3">Not demonstrated, not claimed</h3>
                <ul>
                  {NOT_CLAIMED.map((n) => <li key={n}>{n}</li>)}
                </ul>
                <p className="fd-note">
                  These remain open research questions. They are not presented as achieved technology anywhere on this
                  site.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 07 Research foundation ────────────────────────────────────── */}
        <section id="foundation" className="fd-section" aria-labelledby="fd-fnd-h">
          <div className="fd-wrap">
            <p className="fd-label fd-mono">07 / RESEARCH FOUNDATION</p>
            <div className="fd-rhead">
              <h2 id="fd-fnd-h" className="fd-h2">Research Foundation</h2>
              <p className="fd-body">
                The engineering programme draws on the theoretical and computational work of Naoto Fujie, published
                through P/A Institute and Plato Design Lab.
              </p>
            </div>
            <ul className="fd-found">
              {FOUNDATION.map((f) => (
                <li key={f.name}>
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noopener noreferrer">{f.name} <span aria-hidden="true">↗</span></a>
                  ) : (
                    f.name
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─── 08 Collaboration ──────────────────────────────────────────── */}
        <section id="collaboration" className="fd-section fd-section-tint" aria-labelledby="fd-col-h">
          <div className="fd-wrap fd-collab">
            <div>
              <p className="fd-label fd-mono">08 / COLLABORATION</p>
              <h2 id="fd-col-h" className="fd-h2">Research Collaboration &amp; Custom Development</h2>
              <p className="fd-body">
                FUJIE DENKO welcomes research-oriented inquiries concerning embodied spiking systems, electronic skin,
                tactile sensing, experimental instrumentation, and collaborative prototype development.
              </p>
              <p className="fd-body">
                Our work centres on research, design, and experiment. Material processing and circuit-board
                manufacturing are commissioned from external suppliers as each project requires.
              </p>
              <div className="fd-actions">
                <a href={mailto(COLLAB_SUBJECT)} className="fd-btn fd-btn-primary">Start a research inquiry</a>
                <a href={mailto("Custom development inquiry")} className="fd-btn fd-btn-ghost">Custom development</a>
              </div>
            </div>
            <ul className="fd-svcs">
              {SERVICES.map((s, i) => (
                <li key={s.name}>
                  <span className="fd-mono">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="fd-svc-h">{s.name}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─── 06 About ──────────────────────────────────────────────────── */}
        <section id="about" className="fd-section" aria-labelledby="fd-abt-h">
          <div className="fd-wrap fd-about">
            <div>
              <p className="fd-label fd-mono">09 / ABOUT</p>
              <h2 id="fd-abt-h" className="fd-h2">Independent Research &amp; Engineering</h2>
              <p className="fd-body">
                FUJIE DENKO is an independent research and development initiative. It studies how intelligence forms
                and changes through bodily operations, materials, sensing, neural plasticity, and physical computation.
              </p>
              <p className="fd-body">
                Our work draws on the theoretical and experimental programmes of Naoto Fujie, including
                Operational Nihilism, Operational-Shape Realism, Xenoscience, and the Xeno Ziran Simulator.
              </p>
              <p className="fd-body">
                Research publications, computational experiments, and hardware development are presented according
                to their respective levels of validation.
              </p>
              <p className="fd-body fd-about-roles">
                Naoto Fujie&apos;s philosophical research is published through P/A Institute and{" "}
                <a href={PLATO_SITE}>Plato Design Lab</a>. FUJIE DENKO is the separate engineering initiative in which
                sensing and computation are studied through experiments and hardware.
                {OPERATING_ENTITY_LEGAL_NAME ? ` FUJIE DENKO is operated by ${OPERATING_ENTITY_LEGAL_NAME}.` : ""}
              </p>
            </div>
            <aside className="fd-about-person" aria-label="Founder">
              <div className="fd-about-photo">
                <Image src={founderPortrait} alt="Portrait of Naoto Fujie in front of bookshelves" placeholder="blur" sizes="(max-width: 960px) 100vw, 420px" />
              </div>
              <p className="fd-mono fd-about-k">Founder</p>
              <p className="fd-about-name">Naoto Fujie</p>
              <p className="fd-about-meta">Independent researcher · Founder of P/A Institute · Representative, Godo Kaisha TERRA</p>
              <ul className="fd-founder-links">
                {FOUNDER_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <span aria-hidden="true">↗</span></a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* ─── 07 Contact ────────────────────────────────────────────────── */}
        <section id="contact" className="fd-section fd-section-tint" aria-labelledby="fd-con-h">
          <div className="fd-wrap fd-contact">
            <div>
              <p className="fd-label fd-mono">10 / CONTACT</p>
              <h2 id="fd-con-h" className="fd-h2">Contact</h2>
              <p className="fd-body">
                For collaborative research, experimental prototyping, or questions about our work, write to us. We
                reply by email.
              </p>
            </div>
            <div className="fd-contact-box">
              <a href={mailto(COLLAB_SUBJECT)} className="fd-email-big">{CONTACT_EMAIL}</a>
              <ul className="fd-contact-routes">
                <li><a href={mailto(COLLAB_SUBJECT)}>Research collaboration →</a></li>
                <li><a href={mailto("Custom development inquiry")}>Custom development →</a></li>
                <li><a href={mailto("General inquiry")}>General inquiry →</a></li>
              </ul>
              <SocialLinks />
            </div>
          </div>
        </section>
      </main>

      <UpdatesBand />
      <SiteFooter />
    </div>
  );
}
