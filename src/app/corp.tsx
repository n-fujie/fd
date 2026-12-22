import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnnounceBar, ProductGrid, SiteHeader, SiteFooter, UpdatesBand, SocialLinks } from "./chrome";
import { PRODUCTS } from "./catalog";
import { LineupCard } from "./lineup-pages";
import { CONTACT_EMAIL, PA_INSTITUTE, SELLER, SITE_URL, SOCIAL, LEGAL_PATH } from "./site";
import { type Lang, type PageKey, NAV_LABEL, path } from "./i18n";
import {
  ACTIVITIES, DEVICES, DOMAINS, FEATURED, FOUNDATION, FOUNDER_LINKS, IDENTITY, INQUIRY, LEVELS, MODEL_STEPS,
  NOT_CLAIMED, ORGS, PAPERS, PROJECTS, RECORD, ROLES, STAGE_LABEL, STATUS_LABEL, THEMES,
  type Level, type Status,
} from "./content";
import { PatchDiagram, ReconfigDiagram, SnnDiagram, SpikeRaster } from "./visuals";
import ContactForm from "./ContactForm";
import HashRedirect from "./HashRedirect";
import { LINEUP } from "./lineup";
import { ROOT_CLASS } from "./fonts";
import "./denko.css";
import "./research.css";
import "./film.css";
import "./corp.css";

export const t = (lang: Lang, en: string, ja: string) => (lang === "ja" ? ja : en);

/* ─── Metadata ──────────────────────────────────────────────────────────── */
const TITLES: Record<PageKey, [string, string]> = {
  home: [
    "Fujie Denko | Neuromorphic Engineering, Bioelectronics & Heterogeneous Neural Systems",
    "Fujie Denko（藤江電工）| ニューロモルフィック工学・生体電子工学・異種神経システム",
  ],
  technology: ["Technology Domains | Fujie Denko", "技術領域 | Fujie Denko（藤江電工）"],
  lineup: ["Products in Development | Fujie Denko", "製品開発 | Fujie Denko（藤江電工）"],
  research: ["Research and Development | Fujie Denko", "研究開発 | Fujie Denko（藤江電工）"],
  commercialization: ["Commercialization | Fujie Denko", "事業化 | Fujie Denko（藤江電工）"],
  partnerships: ["Research and Commercialization Partnerships | Fujie Denko", "研究・事業化連携 | Fujie Denko（藤江電工）"],
  about: ["About | Fujie Denko", "会社概要 | Fujie Denko（藤江電工）"],
  contact: ["Contact | Fujie Denko", "お問い合わせ | Fujie Denko（藤江電工）"],
};

const DESCS: Record<PageKey, [string, string]> = {
  home: [IDENTITY.en, IDENTITY.ja],
  technology: [
    "Nine technology domains: neuromorphic engineering, spiking neural networks, neural biophysics, bioelectronics, physical neural computing, nanoelectronics and iontronics, heterogeneous neural systems, xenoneural engineering, and autonomous scientific instrumentation.",
    "ニューロモルフィック工学、SNN、神経生物物理学、生体電子工学、物理ニューラル計算、ナノエレクトロニクス・アイオントロニクス、異種神経システム、ゼノニューラル工学、自律型科学計測の9領域。",
  ],
  lineup: [
    "Products Fujie Denko is developing, with design targets, target prices, and development stage. Nothing is for sale yet.",
    "Fujie Denkoが開発中の製品。設計目標・目標価格・開発段階を掲載しています。販売中の製品はまだありません。",
  ],
  research: [
    "Publications, research projects, research devices, and evidence levels of Fujie Denko research and development.",
    "Fujie Denkoの研究開発：論文、研究プロジェクト、研究装置、エビデンス・レベル。",
  ],
  commercialization: [
    "Fujie Denko business activities, from technology seeds to products, with the current status of each.",
    "技術シーズの製品化から販売・国際展開まで、Fujie Denkoの事業内容と各活動の現状。",
  ],
  partnerships: [
    "A research and commercialization partnership model for universities, research institutes, technology transfer offices, and investors.",
    "大学・研究機関・技術移転機関・投資家の皆様との、研究成果の事業化連携モデル。",
  ],
  about: [
    "Fujie Denko is a brand operated by Godo Kaisha TERRA. Company information and the relationship with P/A Institute.",
    "Fujie Denko（藤江電工）は合同会社TERRAが運営するブランドです。会社概要とP/A Instituteとの関係。",
  ],
  contact: [
    "Contact Fujie Denko about joint research, technology seeds, licensing, or investment.",
    "共同研究、技術シーズ、ライセンス、投資に関するFujie Denkoへのお問い合わせ。",
  ],
};

export function pageMeta(lang: Lang, key: PageKey): Metadata {
  const i = lang === "ja" ? 1 : 0;
  const title = TITLES[key][i];
  const description = DESCS[key][i];
  const url = `${SITE_URL}${path(lang, key) === "/" ? "/" : path(lang, key)}`;
  const image = {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "Fujie Denko — Neuromorphic engineering, bioelectronics, and heterogeneous neural systems",
  };
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}${path("en", key)}`,
        ja: `${SITE_URL}${path("ja", key)}`,
        "x-default": `${SITE_URL}${path("en", key)}`,
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Fujie Denko",
      title,
      description,
      locale: lang === "ja" ? "ja_JP" : "en_US",
      alternateLocale: lang === "ja" ? ["en_US"] : ["ja_JP"],
      images: [image],
    },
    twitter: { card: "summary_large_image", site: "@fujiedenko", creator: "@fujiedenko", title, description, images: [image] },
  };
}

/* ─── Shell ─────────────────────────────────────────────────────────────── */
export function Shell({ lang, page, children, jsonld, altHref }: { lang: Lang; page: PageKey; children: React.ReactNode; jsonld?: object[]; altHref?: string }) {
  const other: Lang = lang === "en" ? "ja" : "en";
  return (
    <div className={ROOT_CLASS}>
      {jsonld?.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
      <a href="#fd-main" className="fd-skip">{t(lang, "Skip to content", "本文へ移動")}</a>
      <AnnounceBar lang={lang} />
      <SiteHeader lang={lang} alt={altHref ?? path(other, page)} />
      <main id="fd-main">{children}</main>
      <UpdatesBand lang={lang} />
      <SiteFooter lang={lang} />
    </div>
  );
}

export function PageHead({ kicker, title, lede, children }: { kicker: string; title: string; lede?: string; children?: React.ReactNode }) {
  return (
    <section className="fd-phead" aria-labelledby="fd-ph">
      <div className="fd-wrap">
        <p className="fd-label fd-mono">{kicker}</p>
        <h1 id="fd-ph" className="fd-h1 fd-phead-h">{title}</h1>
        {lede && <p className="fd-lede">{lede}</p>}
        {children}
      </div>
      <SpikeRaster className="fd-phead-raster" seed={kicker.length} />
    </section>
  );
}

function StatusTag({ lang, status }: { lang: Lang; status: Status }) {
  return <span className={`fd-st fd-st-${status} fd-mono`}>{STATUS_LABEL[lang][status]}</span>;
}

function LevelTag({ lang, level }: { lang: Lang; level: Level }) {
  return <span className={`fd-lv fd-lv-${level === "physical" ? "physical" : level} fd-mono`}>{LEVELS.find((l) => l.id === level)!.name[lang]}</span>;
}

function RecordTable({ lang }: { lang: Lang }) {
  return (
    <table className="fd-record">
      <caption className="fd-mono">{t(lang, "Track record to date", "現時点の実績")}</caption>
      <tbody>
        {RECORD.map((r) => (
          <tr key={r.item.en}>
            <th scope="row">{r.item[lang]}</th>
            <td>{r.value[lang]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Fujie Denko",
  alternateName: ["FUJIE DENKO", "藤江電工"],
  description: IDENTITY.en,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/fd-logo.png`,
  email: CONTACT_EMAIL,
  knowsAbout: DOMAINS.map((d) => d.name.en),
  sameAs: SOCIAL.map((s) => s.href),
  founder: { "@type": "Person", name: "Naoto Fujie", url: "https://www.painstitute.io" },
  parentOrganization: { "@type": "Organization", name: SELLER.nameEn, alternateName: SELLER.name },
};

/* ═══ Home ═══════════════════════════════════════════════════════════════ */
/** Concept images and line-up products shown on the home page. */
const concept = (slug: string) => PRODUCTS.find((p) => p.slug === slug)!;
const HOME_CONCEPTS = [
  "flexible-tactile-patch", "robotic-fingertip-module", "exchangeable-pad-gripper", "tactile-pad-array-interface",
  "tactile-robotic-hand", "forearm-interface-system", "instrumented-sensor-vest", "system-family",
];

function Film({ id, src, title, caption }: { id: string; src: string; title: string; caption: string }) {
  return (
    <section id={id} className="fd-film" aria-labelledby={`${id}-h`}>
      <div className="fd-wrap">
        <h2 id={`${id}-h`} className="fd-film-h">{title}</h2>
        <figure className="fd-film-frame">
          <video controls muted playsInline preload="none" poster={`/video/${src}-poster.jpg`} aria-labelledby={`${id}-h`} aria-describedby={`${id}-cap`}>
            <source src={`/video/${src}-720p.mp4`} type="video/mp4" />
          </video>
          <figcaption id={`${id}-cap`} className="fd-mono">{caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function HomePage({ lang }: { lang: Lang }) {
  const ja = lang === "ja";
  return (
    <Shell lang={lang} page="home" jsonld={[ORG_JSONLD]}>
      {!ja && <HashRedirect />}
      <section className="fd-sxhero" aria-labelledby="fd-hero-h">
        <div className="fd-wrap">
          <p className="fd-mono fd-sxhero-k">
            <span>FUJIE DENKO / 藤江電工</span>
            <span>{t(lang, "Deep-tech development", "ディープテック開発")}</span>
            <span>{t(lang, "Stage: research & development", "段階：研究開発")}</span>
          </p>
          <div className="fd-sxhero-row">
            <h1 id="fd-hero-h" className="fd-sxhero-h">
              <span className="fd-sxhero-l">{ja ? <>ニューロモルフィック<wbr />工学、</> : "Neuromorphic engineering,"}</span>{" "}
              <span className="fd-sxhero-r">{ja ? <>生体電子工学、<wbr />異種神経システム。</> : "bioelectronics, and heterogeneous neural systems."}</span>
            </h1>
            <figure className="fd-sxframe fd-sxhero-fig">
              <Image
                src={concept("fingertip-skin-sleeve").image}
                alt={t(lang, "Concept visualization of a thin clear tactile sleeve on a fingertip, with metal pads, gold traces, and a small readout board", "金属パッド、金の配線、小型読み出し基板を備え、指先に装着した薄い透明な触覚スリーブの完成予想CG")}
                placeholder="blur"
                priority
                decoding="sync"
                sizes="(max-width: 960px) 100vw, 560px"
              />
              <figcaption className="fd-mono">{t(lang, "Concept visualization · not a built device", "完成予想CG · 実機の写真ではありません")}</figcaption>
            </figure>
          </div>
          <div className="fd-sxhero-foot">
            <p className="fd-sxhero-lede">{IDENTITY[lang]}</p>
            <div>
              <p className="fd-body">
                {t(
                  lang,
                  "Fujie Denko aims to take technology at the boundary of neural computation and electronics from research seed to product: device design, prototyping, manufacturing, funding, and sales. Today the work is at the research and development stage; no product has been released yet.",
                  "Fujie Denkoは、神経計算と電子工学の境界にある技術を、研究シーズから装置設計・試作・製造・資金調達・販売まで一貫して事業化することを目指しています。現在は研究開発段階にあり、発売済みの製品はまだありません。",
                )}
              </p>
              <div className="fd-actions">
                <Link href={path(lang, "technology")} className="fd-btn fd-btn-primary">{t(lang, "Technology domains", "技術領域を見る")}</Link>
                <Link href={path(lang, "partnerships")} className="fd-btn fd-btn-ghost">{t(lang, "Partner with us", "事業連携について")}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Film
        id="lineup-film"
        src="fd-promo"
        title={t(lang, "The FD concepts on film", "映像で見るFDの構想")}
        caption={t(lang, "All devices shown are concept visualizations · Not built, not tested, not for sale", "映像の装置はすべて完成予想CGです · 未製作・未試験・非売品")}
      />

      {/* Products */}
      <section className="fd-section" aria-labelledby="fd-prod-h">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">{t(lang, "PRODUCTS", "製品開発")}</p>
          <div className="fd-rhead">
            <h2 id="fd-prod-h" className="fd-h2">{t(lang, "Products in development", "開発中の製品")}</h2>
            <p className="fd-body">{t(lang, "Design concepts with target specifications and prices. Nothing is for sale yet.", "仕様と価格は目標値の設計構想です。販売中の製品はまだありません。")}</p>
          </div>
          <ul className="fd-lgrid fd-sxprod">
            {LINEUP.filter((p) => p.image).map((p) => <li key={p.slug}><LineupCard lang={lang} p={p} /></li>)}
          </ul>
          <p className="fd-legend fd-mono"><Link href={path(lang, "lineup")}>{t(lang, `All ${LINEUP.length} products →`, `全${LINEUP.length}製品を見る →`)}</Link></p>
          <h3 className="fd-sxconcepts-h">{t(lang, "Concept images", "コンセプト画像")}</h3>
          <ProductGrid products={HOME_CONCEPTS.map(concept)} />
          <p className="fd-legend fd-mono"><Link href="/products">{t(lang, "All concept images →", "コンセプト画像をすべて見る（英語）→")}</Link></p>
        </div>
      </section>

      <Film
        id="snn-film"
        src="fd-snn"
        title={t(lang, "Spikes, not frames", "フレームではなく、スパイクで")}
        caption={t(lang, "Device images are concept renderings, not built devices · Signal scenes are toy-simulation illustrations, not measured data · Hardware validation pending", "装置は完成予想CGで、実機ではありません · 信号の場面は簡易シミュレーションによる図解で、実測データではありません · ハードウェア検証は未実施")}
      />

      {/* Figures: counted from the site's own data, never estimates */}
      <section className="fd-sxstats" aria-label={t(lang, "Fujie Denko in figures", "数字で見るFujie Denko")}>
        <div className="fd-wrap">
          <dl className="fd-sxstats-list">
            <div><dt className="fd-mono">{t(lang, "Technology domains", "技術領域")}</dt><dd>{DOMAINS.length}</dd></div>
            <div><dt className="fd-mono">{t(lang, "Products in development", "開発中の製品")}</dt><dd>{LINEUP.length}</dd></div>
            <div><dt className="fd-mono">{t(lang, "Products released", "発売済みの製品")}</dt><dd>0</dd></div>
            <div><dt className="fd-mono">{t(lang, "Hardware implemented", "実装済みハードウェア")}</dt><dd>0</dd></div>
          </dl>
          <p className="fd-mono fd-sxstats-note">{t(lang, "As of December 2026. Zero means zero: nothing here is a sales or manufacturing record.", "2026年12月時点。0は文字どおり0で、販売・製造の実績はまだありません。")}</p>
        </div>
      </section>

      {/* Where we stand */}
      <section className="fd-section fd-section-tint" aria-labelledby="fd-now-h">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">{t(lang, "STATUS", "現状")}</p>
          <h2 id="fd-now-h" className="fd-h2">{t(lang, "Where we stand", "現在の段階")}</h2>
          <ol className="fd-stage3">
            <li>
              <StatusTag lang={lang} status="current" />
              <h3 className="fd-h3">{t(lang, "Research and design", "研究と設計")}</h3>
              <p>{t(lang, "Computational experiments on spiking neural networks and embodied sensing, research publications, and design studies for research devices.", "スパイキングニューラルネットワークと身体性センシングの計算機実験、論文の公開、研究装置の設計検討を行っています。")}</p>
            </li>
            <li>
              <StatusTag lang={lang} status="development" />
              <h3 className="fd-h3">{t(lang, "Research devices", "研究装置")}</h3>
              <p>{t(lang, "An electronic-skin research patch, an embodied SNN research interface, and a sensor reconfiguration test platform. Designed; none built yet.", "電子皮膚研究パッチ、身体性SNN研究インターフェース、センサー再構成試験系。設計段階で、いずれも未試作です。")}</p>
            </li>
            <li>
              <StatusTag lang={lang} status="planned" />
              <h3 className="fd-h3">{t(lang, "Commercialization", "事業化")}</h3>
              <p>{t(lang, "Joint research, licensing, prototyping, manufacturing, funding, and sales. Not started yet; the plan is set out on the Commercialization page.", "共同研究、ライセンス、試作、製造、資金調達、販売。いずれも未着手で、計画を「事業化」ページに示しています。")}</p>
            </li>
          </ol>
        </div>
      </section>

      {/* Domains */}
      <section className="fd-section" aria-labelledby="fd-dom-h">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">{t(lang, "TECHNOLOGY", "技術領域")}</p>
          <div className="fd-rhead">
            <h2 id="fd-dom-h" className="fd-h2">{t(lang, "Nine technology domains", "9つの技術領域")}</h2>
            <p className="fd-body">{t(lang, "Each domain is labelled with the stage the work has actually reached.", "各領域には、実際に到達している段階を表示しています。")}</p>
          </div>
          <ol className="fd-domgrid">
            {DOMAINS.map((d, i) => (
              <li key={d.id}>
                <Link href={`${path(lang, "technology")}#${d.id}`} className="fd-dom">
                  <span className="fd-mono fd-dom-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="fd-dom-name">{d.name[lang]}</span>
                  <span className="fd-mono fd-dom-stage">{STAGE_LABEL[lang][d.stage]}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* R&D + publication */}
      <section className="fd-section fd-section-ink" aria-labelledby="fd-rd-h">
        <div className="fd-wrap fd-split">
          <div>
            <p className="fd-label fd-mono">{t(lang, "RESEARCH AND DEVELOPMENT", "研究開発")}</p>
            <h2 id="fd-rd-h" className="fd-dir-h">{t(lang, "Every result carries its evidence level.", "すべての成果に、エビデンス・レベルを明示します。")}</h2>
            <p className="fd-dir-body">
              {t(lang, "Theory, synthetic experiments, analysis of measured records, and hardware are kept apart. Implemented hardware: none yet.", "理論、合成実験、既存計測データの解析、ハードウェアを区別して示します。実装済みハードウェアはまだありません。")}
            </p>
            <Link href={path(lang, "research")} className="fd-btn fd-btn-invert">{t(lang, "Research and development", "研究開発を見る")}</Link>
          </div>
          <a href={FEATURED.href} className="fd-hero-paper fd-paper-dark" target="_blank" rel="noopener noreferrer">
            <span className="fd-mono fd-hero-paper-k">{t(lang, "Latest publication", "最新の論文")} · {FEATURED.date[lang]}</span>
            <span className="fd-hero-paper-t">{FEATURED.short}</span>
            <span className="fd-mono fd-hero-paper-l">{t(lang, "Read on", "掲載先：")} {FEATURED.host} <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </section>

      {/* Business activities */}
      <section className="fd-section" aria-labelledby="fd-biz-h">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">{t(lang, "COMMERCIALIZATION", "事業化")}</p>
          <div className="fd-rhead">
            <h2 id="fd-biz-h" className="fd-h2">{t(lang, "Business activities", "事業内容")}</h2>
            <p className="fd-body">{t(lang, "What Fujie Denko does today and what it plans to do, labelled separately.", "現在行っていることと、今後行う計画を区別して示します。")}</p>
          </div>
          <ul className="fd-actlist">
            {ACTIVITIES.map((a) => (
              <li key={a.name.en}>
                <span className="fd-act-name">{a.name[lang]}</span>
                <StatusTag lang={lang} status={a.status} />
              </li>
            ))}
          </ul>
          <p className="fd-legend fd-mono"><Link href={path(lang, "commercialization")}>{t(lang, "Details and track record →", "詳細と現時点の実績 →")}</Link></p>
        </div>
      </section>

      {/* Partnerships teaser */}
      <section className="fd-section fd-section-tint" aria-labelledby="fd-pt-h">
        <div className="fd-wrap fd-split">
          <div>
            <p className="fd-label fd-mono">{t(lang, "PARTNERSHIPS", "事業連携")}</p>
            <h2 id="fd-pt-h" className="fd-h2">{t(lang, "From university research to products", "大学の研究成果を、製品へ")}</h2>
            <p className="fd-body">
              {t(lang, "Research institutions bring the technology seed. Fujie Denko carries product design, prototyping, manufacturing, funding, sales, and international expansion, with returns to the institution through licences and royalties under consideration.", "研究機関が技術シーズを、Fujie Denkoが製品設計・試作・製造・資金調達・販売・国際展開を担う連携モデルです。ライセンスやロイヤリティーによる研究機関への収益還元を検討します。")}
            </p>
            <div className="fd-actions">
              <Link href={path(lang, "partnerships")} className="fd-btn fd-btn-primary">{t(lang, "The partnership model", "連携モデルを見る")}</Link>
            </div>
          </div>
          <ol className="fd-flowv fd-mono">
            {MODEL_STEPS.map((s, i) => (
              <li key={s.title.en}><span>{String(i + 1).padStart(2, "0")}</span>{s.title[lang]}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* Two organizations */}
      <section className="fd-section" aria-labelledby="fd-org-h">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">{t(lang, "ORGANIZATION", "組織")}</p>
          <h2 id="fd-org-h" className="fd-h2">{t(lang, "Theory at P/A Institute, engineering at Fujie Denko", "理論はP/A Institute、工学はFujie Denko")}</h2>
          <OrgSplit lang={lang} />
        </div>
      </section>

      <ContactCta lang={lang} />
    </Shell>
  );
}

function OrgSplit({ lang }: { lang: Lang }) {
  return (
    <div className="fd-orgs">
      {ORGS.map((o) => (
        <div key={o.name} className={`fd-org${o.name === "Fujie Denko" ? " fd-org-fd" : ""}`}>
          <p className="fd-mono fd-org-role">{o.role[lang]}</p>
          <h3 className="fd-org-name">{o.name}</h3>
          <ul>
            {o.scope[lang].map((s) => <li key={s}>{s}</li>)}
          </ul>
          {o.name === "P/A Institute" && (
            <a href={PA_INSTITUTE.href} className="fd-org-link" target="_blank" rel="noopener noreferrer">
              {t(lang, "Visit P/A Institute", "P/A Instituteのサイトへ")} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

export function ContactCta({ lang }: { lang: Lang }) {
  return (
    <section className="fd-section fd-section-tint" aria-labelledby="fd-cta-h">
      <div className="fd-wrap fd-cta">
        <div>
          <h2 id="fd-cta-h" className="fd-h2">{t(lang, "Researchers, universities, technology transfer offices, and investors", "研究者・大学・技術移転機関・投資家の皆様へ")}</h2>
          <p className="fd-body">{t(lang, "Write to us about joint research, technology seeds, licensing, or investment.", "共同研究、技術シーズ、ライセンス、投資についてお気軽にご連絡ください。")}</p>
        </div>
        <Link href={path(lang, "contact")} className="fd-btn fd-btn-primary">{NAV_LABEL[lang].contact}</Link>
      </div>
    </section>
  );
}

/* ═══ Technology ═════════════════════════════════════════════════════════ */
export function TechnologyPage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang} page="technology">
      <PageHead
        kicker={t(lang, "TECHNOLOGY", "技術領域")}
        title={t(lang, "Technology domains", "技術領域")}
        lede={t(lang, "The nine domains in which Fujie Denko carries out research and development and intends to commercialize technology.", "Fujie Denkoが研究開発を行い、技術の事業化を目指す9つの領域です。")}
      />
      <section className="fd-section" aria-label={t(lang, "Domains", "領域一覧")}>
        <div className="fd-wrap">
          <dl className="fd-stagekey fd-mono">
            {(Object.keys(STAGE_LABEL.en) as (keyof typeof STAGE_LABEL.en)[]).map((s) => (
              <div key={s}><dt className={`fd-sk fd-sk-${s}`} aria-hidden="true" /><dd>{STAGE_LABEL[lang][s]}</dd></div>
            ))}
            <div><dt className="fd-sk fd-sk-none" aria-hidden="true" /><dd>{t(lang, "Implemented hardware: none yet", "実装済みハードウェア：なし")}</dd></div>
          </dl>
          <ol className="fd-domlist">
            {DOMAINS.map((d, i) => (
              <li key={d.id} id={d.id} className="fd-domrow">
                <span className="fd-mono fd-dom-no">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="fd-domrow-h">{d.name[lang]}</h2>
                <p className="fd-body">{d.body[lang]}</p>
                <span className={`fd-mono fd-stagepill fd-sk-${d.stage}`}>{STAGE_LABEL[lang][d.stage]}</span>
              </li>
            ))}
          </ol>
          <p className="fd-legend fd-mono">
            {t(lang, "Research behind each domain: ", "各領域の研究内容：")}
            <Link href={path(lang, "research")}>{NAV_LABEL[lang].research} →</Link>
          </p>
        </div>
      </section>
      <ContactCta lang={lang} />
    </Shell>
  );
}

/* ═══ Research and Development ═══════════════════════════════════════════ */
export function ResearchPage({ lang }: { lang: Lang }) {
  const ja = lang === "ja";
  const article = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: FEATURED.title,
    author: { "@type": "Person", name: FEATURED.author },
    sourceOrganization: { "@type": "Organization", name: FEATURED.org },
    datePublished: FEATURED.iso,
    url: FEATURED.href,
    abstract: FEATURED.summary.en.join(" "),
  };
  const diagrams = [PatchDiagram, SnnDiagram, ReconfigDiagram];
  return (
    <Shell lang={lang} page="research" jsonld={[article]}>
      <PageHead
        kicker={t(lang, "RESEARCH AND DEVELOPMENT", "研究開発")}
        title={t(lang, "Research and development", "研究開発")}
        lede={t(lang, "Publications, research projects, and research devices. Every item carries one evidence level, and negative results are reported within the range actually tested.", "論文、研究プロジェクト、研究装置。すべての項目にエビデンス・レベルを1つ付し、否定的な結果も実際に検証した範囲で報告します。")}
      />

      <section id="publications" className="fd-section" aria-labelledby="fd-pub-h">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">01 / {t(lang, "PUBLICATIONS", "論文")}</p>
          <h2 id="fd-pub-h" className="fd-h2">{t(lang, "Research publications", "研究論文")}</h2>
          <article className="fd-paper" aria-labelledby="fd-paper-h" lang="en">
            <div className="fd-paper-meta fd-mono">
              <span className="fd-paper-flag">{t(lang, "Latest publication", "最新の論文")}</span>
              <span><time dateTime={FEATURED.iso}>{FEATURED.date[lang]}</time></span>
              <span>{FEATURED.host}</span>
            </div>
            <div className="fd-paper-main">
              <h3 id="fd-paper-h" className="fd-paper-h">{FEATURED.title}</h3>
              <dl className="fd-paper-by">
                <div><dt className="fd-mono">{t(lang, "Author", "著者")}</dt><dd>{FEATURED.author}</dd></div>
                <div><dt className="fd-mono">{t(lang, "Research organization", "研究組織")}</dt><dd>{FEATURED.org}</dd></div>
              </dl>
              {FEATURED.summary[lang].map((s) => <p key={s} className="fd-body" lang={lang}>{s}</p>)}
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
                <h3 className="fd-paper-sm-h" lang="en">{p.title}</h3>
                <p className="fd-mono fd-paper-sm-sub" lang="en">{p.subtitle}</p>
                <p className="fd-body">{p.body[lang]}</p>
                <p className="fd-mono fd-paper-sm-st">{t(lang, "Public copy not yet linked", "公開版へのリンクは準備中")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="projects" className="fd-section fd-section-tint" aria-labelledby="fd-res-h">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">02 / {t(lang, "RESEARCH PROJECTS", "研究プロジェクト")}</p>
          <h2 id="fd-res-h" className="fd-h2">{t(lang, "Research projects", "研究プロジェクト")}</h2>
          <ol className="fd-rlist">
            {PROJECTS.map((r, i) => (
              <li key={r.id} className="fd-ritem">
                <div className="fd-ritem-meta fd-mono">
                  <span>{t(lang, "Research", "研究")} {String(i + 1).padStart(2, "0")}</span>
                  <span className="fd-ritem-id">{r.id}{r.date ? ` — ${r.date[lang]}` : ""}</span>
                </div>
                <div className="fd-ritem-main">
                  <h3 className="fd-ritem-h" lang="en">{r.title}</h3>
                  <ul className="fd-chips fd-mono" aria-label={t(lang, "Topics", "テーマ")} lang="en">
                    {r.scope.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
                <div className="fd-ritem-status">
                  <LevelTag lang={lang} level={r.level} />
                  <p>{r.status[lang]}</p>
                  {r.note && <p className="fd-ritem-note">{r.note[lang]}</p>}
                </div>
              </li>
            ))}
          </ol>
          <p className="fd-legend fd-mono">{t(lang, "Papers are linked once a public copy is available.", "公開版が利用可能になり次第、論文へのリンクを掲載します。")}</p>
        </div>
      </section>

      <section id="development" className="fd-section" aria-labelledby="fd-dev-h">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">03 / {t(lang, "RESEARCH DEVICES", "研究装置")}</p>
          <div className="fd-rhead">
            <h2 id="fd-dev-h" className="fd-h2">{t(lang, "Experimental hardware in design", "設計中の実験装置")}</h2>
            <p className="fd-body">{t(lang, "Three research devices are designed as proposed physical experiments. None has been built, so none is listed as implemented. The figures are diagrams.", "3種の研究装置を、提案段階の物理実験として設計しています。いずれも未試作のため、実装済みとしては掲載していません。図はすべて模式図です。")}</p>
          </div>
          <ul className="fd-devs">
            {DEVICES.map((d, i) => {
              const D = diagrams[i];
              return (
                <li key={d.name} className="fd-dev">
                  <figure className="fd-dev-fig">
                    <D label={`${t(lang, "Diagram", "模式図")}: ${d.name}`} />
                    <figcaption className="fd-mono">{t(lang, "Diagram", "模式図")}</figcaption>
                  </figure>
                  <h3 className="fd-dev-h" lang="en">{d.name}</h3>
                  <p className="fd-dev-body">{d.body[lang]}</p>
                  <ul className="fd-chips fd-mono" aria-label={t(lang, "Research topics", "研究テーマ")} lang="en">
                    {d.topics.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                  <dl className="fd-dev-status">
                    <dt className="fd-mono">{t(lang, "Status", "状況")}</dt>
                    <dd>{d.status[lang]}</dd>
                  </dl>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="evidence" className="fd-section fd-section-tint" aria-labelledby="fd-met-h">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">04 / {t(lang, "EVIDENCE LEVELS", "エビデンス・レベル")}</p>
          <h2 id="fd-met-h" className="fd-h2">{t(lang, "Where each result stands", "各成果の到達段階")}</h2>
          <div className="fd-ev-split">
            <table className="fd-ev">
              <caption className="fd-mono">{t(lang, "Evidence levels · current items", "エビデンス・レベル · 現在の項目")}</caption>
              <tbody>
                {LEVELS.map((l) => {
                  const items = [
                    ...PROJECTS.filter((r) => r.level === l.id).map((r) => r.id),
                    ...DEVICES.filter((d) => d.level === l.id).map((d) => d.name),
                  ];
                  return (
                    <tr key={l.id}>
                      <th scope="row"><LevelTag lang={lang} level={l.id} /><span className="fd-ev-note">{l.note[lang]}</span></th>
                      <td>{items.length ? items.join(" · ") : <span className="fd-ev-none">{t(lang, "None yet", "なし")}</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="fd-open">
              <h3 className="fd-h3">{t(lang, "Not demonstrated, not claimed", "未実証のため主張しないこと")}</h3>
              <ul>
                {NOT_CLAIMED[lang].map((n) => <li key={n}>{n}</li>)}
              </ul>
              <p className="fd-note">{t(lang, "These remain open research questions.", "これらは未解決の研究課題です。")}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="themes" className="fd-section" aria-labelledby="fd-th-h">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">05 / {t(lang, "RESEARCH AGENDA", "研究テーマ")}</p>
          <h2 id="fd-th-h" className="fd-h2">{t(lang, "Research agenda", "研究テーマ")}</h2>
          <ol className="fd-core" lang="en">
            {THEMES.map((c, i) => (
              <li key={c}><span className="fd-mono">{String(i + 1).padStart(2, "0")}</span>{c}</li>
            ))}
          </ol>
          <p className="fd-legend fd-mono">
            {ja ? "以前の研究映像とコンセプト図は " : "Earlier films and concept visualizations are kept in the "}
            <Link href="/products">{ja ? "コンセプト・アーカイブ（英語）" : "Concept Archive"} →</Link>
          </p>
        </div>
      </section>
    </Shell>
  );
}

/* ═══ Commercialization ══════════════════════════════════════════════════ */
export function CommercializationPage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang} page="commercialization">
      <PageHead
        kicker={t(lang, "COMMERCIALIZATION", "事業化")}
        title={t(lang, "Commercialization", "事業化")}
        lede={t(lang, "Fujie Denko's business covers the path from a technology seed to a product on the market. Each activity below is marked as current activity, R&D concept, or future plan.", "Fujie Denkoの事業は、技術シーズから市場に出る製品までの道のりを対象とします。以下の各活動には「現在の活動」「研究開発構想」「将来の計画」のいずれかを表示しています。")}
      />
      <section className="fd-section" aria-labelledby="fd-act-h">
        <div className="fd-wrap">
          <h2 id="fd-act-h" className="fd-h2">{t(lang, "Business activities", "事業内容")}</h2>
          <ol className="fd-acts">
            {ACTIVITIES.map((a, i) => (
              <li key={a.name.en} className="fd-act">
                <span className="fd-mono fd-dom-no">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="fd-act-h">{a.name[lang]}</h3>
                  <p className="fd-body">{a.body[lang]}</p>
                </div>
                <div className="fd-act-st">
                  <StatusTag lang={lang} status={a.status} />
                  <p>{a.note[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="fd-section fd-section-tint" aria-labelledby="fd-rec-h">
        <div className="fd-wrap fd-split">
          <div>
            <h2 id="fd-rec-h" className="fd-h2">{t(lang, "Track record to date", "現時点の実績")}</h2>
            <p className="fd-body">{t(lang, "Fujie Denko is at the research and development stage. Nothing in the list on the right has happened yet, and this site does not present any of it as achieved.", "Fujie Denkoは研究開発段階にあります。右の項目はいずれもまだ実績がなく、本サイトでもこれらを既成事実として扱いません。")}</p>
            <p className="fd-body">{t(lang, "This table will be updated when an agreement, licence, build, funding round, or sale actually takes place.", "契約、ライセンス、試作、資金調達、販売が実際に成立した時点で、この表を更新します。")}</p>
          </div>
          <RecordTable lang={lang} />
        </div>
      </section>
      <ContactCta lang={lang} />
    </Shell>
  );
}

/* ═══ Partnerships ═══════════════════════════════════════════════════════ */
export function PartnershipsPage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang} page="partnerships">
      <PageHead
        kicker={t(lang, "PARTNERSHIPS", "事業連携")}
        title={t(lang, "Research and commercialization partnerships", "研究・事業化連携")}
        lede={t(lang, "A partnership model for technology seeds from universities and research institutes: the institution brings the science, Fujie Denko carries product design, prototyping, manufacturing, funding, sales, and international expansion.", "大学・研究機関の技術シーズを対象とする連携モデルです。研究機関が科学的成果を、Fujie Denkoが製品設計・試作・製造・資金調達・販売・国際展開を担います。")}
      />
      <section className="fd-section" aria-labelledby="fd-mdl-h">
        <div className="fd-wrap">
          <h2 id="fd-mdl-h" className="fd-h2">{t(lang, "The model", "連携モデル")}</h2>
          <ol className="fd-model">
            {MODEL_STEPS.map((s, i) => (
              <li key={s.title.en}>
                <span className="fd-mono fd-model-no">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="fd-h3">{s.title[lang]}</h3>
                <p className="fd-body">{s.body[lang]}</p>
              </li>
            ))}
          </ol>
          <p className="fd-notice">
            {t(lang, "This is the model Fujie Denko proposes. Terms are agreed case by case in writing. No partnership under this model has been concluded yet.", "これはFujie Denkoが提案する連携モデルです。条件は案件ごとに書面で合意します。現時点で、このモデルによる連携の締結実績はありません。")}
          </p>
        </div>
      </section>
      <section className="fd-section fd-section-tint" aria-labelledby="fd-roles-h">
        <div className="fd-wrap">
          <h2 id="fd-roles-h" className="fd-h2">{t(lang, "Who does what", "役割分担")}</h2>
          <div className="fd-roles">
            {ROLES.map((r) => (
              <div key={r.side.en} className="fd-role">
                <h3 className="fd-h3">{r.side[lang]}</h3>
                <ul>{r.items[lang].map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fd-section" aria-labelledby="fd-inq-h">
        <div className="fd-wrap">
          <h2 id="fd-inq-h" className="fd-h2">{t(lang, "Inquiries", "お問い合わせ窓口")}</h2>
          <ul className="fd-inq">
            {INQUIRY.map((q) => (
              <li key={q.id}>
                <a href={`${path(lang, "contact")}?type=${q.id}`} className="fd-inq-card">
                  <span className="fd-inq-h">{q.label[lang]}</span>
                  <span className="fd-body">{q.who[lang]}</span>
                  <span className="fd-mono fd-inq-go">{t(lang, "Contact →", "問い合わせる →")}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}

/* ═══ About ══════════════════════════════════════════════════════════════ */
export function AboutPage({ lang }: { lang: Lang }) {
  const ja = lang === "ja";
  const rows: [string, React.ReactNode][] = [
    [t(lang, "Brand", "ブランド名"), "Fujie Denko（藤江電工）"],
    [t(lang, "Operating entity (legal name)", "運営法人（登記上の名称）"), ja ? SELLER.name : `${SELLER.nameEn} (${SELLER.name})`],
    [t(lang, "Representative", "代表者"), SELLER.representative],
    [t(lang, "Location", "所在地"), ja ? SELLER.address : SELLER.addressEn],
    [t(lang, "Business", "事業内容"), IDENTITY[lang]],
    [t(lang, "Stage", "現在の段階"), t(lang, "Research and development. No product released yet.", "研究開発段階。発売済みの製品はありません。")],
    [t(lang, "Contact", "連絡先"), <a key="m" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>],
  ];
  return (
    <Shell lang={lang} page="about">
      <PageHead kicker={t(lang, "ABOUT", "会社概要")} title={t(lang, "About Fujie Denko", "Fujie Denkoについて")} lede={IDENTITY[lang]} />
      <section className="fd-section" aria-labelledby="fd-co-h">
        <div className="fd-wrap fd-split">
          <div>
            <h2 id="fd-co-h" className="fd-h2">{t(lang, "Company information", "会社情報")}</h2>
            <p className="fd-body">
              {t(lang, `Fujie Denko is a brand name, not a registered company name. The legal entity that operates it is ${SELLER.nameEn} (${SELLER.name}).`, `Fujie Denko（藤江電工）はブランド名であり、登記上の法人名ではありません。運営する法人は${SELLER.name}です。`)}
            </p>
            <p className="fd-legend fd-mono"><Link href={LEGAL_PATH}>{t(lang, "Legal notice →", "特定商取引法に基づく表記（英語）→")}</Link></p>
          </div>
          <table className="fd-record fd-corp">
            <tbody>
              {rows.map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section id="pa-institute" className="fd-section fd-section-tint" aria-labelledby="fd-pa-h">
        <div className="fd-wrap">
          <h2 id="fd-pa-h" className="fd-h2">{t(lang, "Fujie Denko and P/A Institute", "Fujie DenkoとP/A Institute")}</h2>
          <p className="fd-body fd-maxw">
            {t(lang, "The two organizations have separate roles. P/A Institute builds the theory and formulates experimental propositions; Fujie Denko implements them in engineering, designs experimental equipment, and develops and commercializes technology.", "両組織の役割は明確に分かれています。P/A Instituteが理論を構築し実験命題を定式化し、Fujie Denkoがそれを工学的に実装し、実験装置を設計し、技術開発と事業化を行います。")}
          </p>
          <OrgSplit lang={lang} />
        </div>
      </section>
      <section id="founder" className="fd-section" aria-labelledby="fd-fo-h">
        <div className="fd-wrap fd-about">
          <div>
            <h2 id="fd-fo-h" className="fd-h2">{t(lang, "Founder", "創業者")}</h2>
            <p className="fd-body">
              {t(lang, "Naoto Fujie is a theorist and philosophical author, founder of P/A Institute, and representative of Godo Kaisha TERRA. His theoretical work is published through P/A Institute and Plato Design Lab.", "Naoto Fujieは理論家・哲学的著者であり、P/A Instituteの創設者、合同会社TERRAの代表者です。理論研究はP/A InstituteおよびPlato Design Labを通じて公開しています。")}
            </p>
            <ul className="fd-founder-links">
              {FOUNDER_LINKS.map((l) => (
                <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          </div>
          <aside className="fd-about-person" aria-label={t(lang, "Founder", "創業者")}>
            <p className="fd-about-name">Naoto Fujie</p>
            <p className="fd-about-meta">{t(lang, "Founder of P/A Institute · Representative, Godo Kaisha TERRA", "P/A Institute 創設者 · 合同会社TERRA 代表")}</p>
          </aside>
        </div>
      </section>
      <section id="foundation" className="fd-section fd-section-tint" aria-labelledby="fd-fnd-h">
        <div className="fd-wrap">
          <h2 id="fd-fnd-h" className="fd-h2">{t(lang, "Research foundation", "研究の理論的基盤")}</h2>
          <p className="fd-body fd-maxw">{t(lang, "Theoretical programmes developed at P/A Institute that Fujie Denko's engineering draws on.", "Fujie Denkoの工学が依拠する、P/A Instituteで展開された理論プログラムです。")}</p>
          <ul className="fd-found" lang="en">
            {FOUNDATION.map((f) => (
              <li key={f.name}>
                {f.href ? <a href={f.href} target="_blank" rel="noopener noreferrer">{f.name} <span aria-hidden="true">↗</span></a> : f.name}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactCta lang={lang} />
    </Shell>
  );
}

/* ═══ Contact ════════════════════════════════════════════════════════════ */
export function ContactPage({ lang }: { lang: Lang }) {
  const ja = lang === "ja";
  return (
    <Shell lang={lang} page="contact">
      <PageHead
        kicker={t(lang, "CONTACT", "お問い合わせ")}
        title={t(lang, "Contact", "お問い合わせ")}
        lede={t(lang, "For researchers, universities, technology transfer offices, investors, and general inquiries. We reply by email.", "研究者、大学・研究機関、技術移転機関、投資家の皆様、その他のお問い合わせを受け付けています。メールでご返信します。")}
      />
      <section className="fd-section" aria-labelledby="fd-form-h">
        <div className="fd-wrap fd-split fd-contact-split">
          <div>
            <h2 id="fd-form-h" className="fd-h2">{t(lang, "Inquiry form", "お問い合わせフォーム")}</h2>
            <ContactForm
              to={CONTACT_EMAIL}
              options={INQUIRY.map((q) => ({ id: q.id, label: q.label[lang] }))}
              text={{
                type: t(lang, "Inquiry type", "お問い合わせの種類"),
                name: t(lang, "Name", "お名前"),
                org: t(lang, "Organization", "ご所属"),
                orgHint: t(lang, "(optional)", "（任意）"),
                email: t(lang, "Email", "メールアドレス"),
                message: t(lang, "Message", "お問い合わせ内容"),
                submit: t(lang, "Open in email app", "メールアプリで送信する"),
                note: t(lang, "Submitting opens your email app with the message filled in; you send it from there. The form itself stores and transmits nothing.", "送信ボタンを押すと、入力内容を記入したメールがお使いのメールアプリで開きます。そこから送信してください。フォーム自体は情報を保存・送信しません。"),
                required: t(lang, "Please fill in your name, email, and message.", "お名前、メールアドレス、お問い合わせ内容をご入力ください。"),
                invalidEmail: t(lang, "Please check the email address.", "メールアドレスをご確認ください。"),
                opened: t(lang, "Your email app should now be open. If it did not open, write to us directly at the address shown.", "メールアプリが開きます。開かない場合は、記載のアドレスへ直接ご連絡ください。"),
              }}
            />
          </div>
          <aside className="fd-contact-box">
            <p className="fd-mono fd-footer-h">{t(lang, "Email", "メール")}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="fd-email-big">{CONTACT_EMAIL}</a>
            <p className="fd-mono fd-footer-h">{t(lang, "Who to write about what", "ご用件別の窓口")}</p>
            <ul className="fd-contact-routes">
              {INQUIRY.map((q) => <li key={q.id}><strong>{q.label[lang]}</strong> — {q.who[lang]}</li>)}
            </ul>
            <SocialLinks />
            <p className="fd-footer-meta">
              {ja ? `運営：${SELLER.name}（東京都世田谷区）` : `Operated by ${SELLER.nameEn} (${SELLER.name}), Setagaya, Tokyo.`}
            </p>
          </aside>
        </div>
      </section>
    </Shell>
  );
}
