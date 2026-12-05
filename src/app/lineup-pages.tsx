import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Shell, PageHead, ContactCta, t } from "./corp";
import { type Lang, path } from "./i18n";
import { LINEUP, type LineupProduct } from "./lineup";
import { ObserveDiagram, SkinLayersDiagram, SnnCoreDiagram, SomaDiagram, TouchDiagram } from "./visuals";
import { SITE_URL } from "./site";
import "./lineup.css";

export const lineupHref = (lang: Lang, slug: string) => `${path(lang, "lineup")}/${slug}`;

export function lineupMeta(lang: Lang, p: LineupProduct): Metadata {
  const title = `${p.name} — ${p.tagline[lang]} | Fujie Denko`;
  const description = `${p.summary[lang]} ${t(lang, "Product design concept; prototype validation pending.", "製品設計構想の段階で、試作による検証は未実施です。")}`;
  const url = `${SITE_URL}${lineupHref(lang, p.slug)}`;
  const image = p.image
    ? { url: p.image.src, width: p.image.width, height: p.image.height, alt: p.imageAlt[lang] }
    : { url: "/og-image.png", width: 1200, height: 630, alt: "Fujie Denko" };
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: { en: `${SITE_URL}${lineupHref("en", p.slug)}`, ja: `${SITE_URL}${lineupHref("ja", p.slug)}`, "x-default": `${SITE_URL}${lineupHref("en", p.slug)}` },
    },
    openGraph: { type: "website", url, siteName: "Fujie Denko", title, description, locale: lang === "ja" ? "ja_JP" : "en_US", images: [image] },
    twitter: { card: "summary_large_image", site: "@fujiedenko", creator: "@fujiedenko", title, description, images: [image] },
  };
}

function ConceptCaption({ lang }: { lang: Lang }) {
  return (
    <figcaption className="fd-mono">
      {t(lang, "Product concept rendering · not a built product · prototype validation pending", "製品完成予想図 · 実在の製品ではありません · 試作による検証は未実施")}
    </figcaption>
  );
}

function ProductFigure({ lang, p, className, sizes, priority }: { lang: Lang; p: LineupProduct; className: string; sizes: string; priority?: boolean }) {
  if (!p.image) {
    return (
      <figure className={className}>
        {p.slug === "fd-skin-01" ? (
          <SkinLayersDiagram label={t(lang, `Layer diagram of ${p.name}`, `${p.name}の層構造の模式図`)} />
        ) : p.slug === "fd-observe" ? (
          <ObserveDiagram label={t(lang, `Diagram of ${p.name}: a hub, four nodes, and a shared timeline`, `${p.name}の模式図：ハブ、4個のノード、共通タイムライン`)} />
        ) : p.slug === "fd-soma" ? (
          <SomaDiagram label={t(lang, `Diagram of ${p.name} worn on the forearm`, `前腕に装着した${p.name}の模式図`)} />
        ) : p.slug === "fd-snn-core" ? (
          <SnnCoreDiagram label={t(lang, `Diagram of ${p.name} and its connected devices`, `${p.name}と接続機器の模式図`)} />
        ) : (
          <TouchDiagram label={t(lang, `Diagram of ${p.name}`, `${p.name}の模式図`)} />
        )}
        <figcaption className="fd-mono">{t(lang, "Diagram · product image to be added", "模式図 · 製品画像は追加予定")}</figcaption>
      </figure>
    );
  }
  return (
    <figure className={className}>
      <Image src={p.image} alt={p.imageAlt[lang]} placeholder="blur" priority={priority} sizes={sizes} />
      <ConceptCaption lang={lang} />
    </figure>
  );
}

/** Card used on the products list, home, and commercialization pages. */
export function LineupCard({ lang, p }: { lang: Lang; p: LineupProduct }) {
  return (
    <Link href={lineupHref(lang, p.slug)} className="fd-lcard">
      <ProductFigure lang={lang} p={p} className="fd-lcard-img" sizes="(max-width: 960px) 100vw, 560px" />
      <div className="fd-lcard-body">
        <p className="fd-mono fd-lcard-k">Product {p.no} · {p.code}</p>
        <h3 className="fd-lcard-h">{p.name}</h3>
        <p className="fd-lcard-tag">{p.tagline[lang]}</p>
        <dl className="fd-lcard-meta">
          <div><dt className="fd-mono">{t(lang, "Stage", "開発段階")}</dt><dd>{p.stage[lang]}</dd></div>
          <div><dt className="fd-mono">{t(lang, "Target price", "目標価格")}</dt><dd>{p.targetPrice[lang]}</dd></div>
        </dl>
        <span className="fd-mono fd-lcard-go">{t(lang, "View product →", "製品を見る →")}</span>
      </div>
    </Link>
  );
}

export function LineupList({ lang }: { lang: Lang }) {
  return (
    <ul className="fd-lgrid">
      {LINEUP.map((p) => (
        <li key={p.slug}><LineupCard lang={lang} p={p} /></li>
      ))}
    </ul>
  );
}

export function LineupPage({ lang }: { lang: Lang }) {
  return (
    <Shell lang={lang} page="lineup">
      <PageHead
        kicker={t(lang, "PRODUCTS", "製品開発")}
        title={t(lang, "Products in development", "開発中の製品")}
        lede={t(lang, "Products Fujie Denko is designing for research and commercialization. All are at the design-concept stage: specifications are targets, prices are target prices, and nothing is for sale yet.", "Fujie Denkoが研究用・事業化に向けて設計している製品です。いずれも設計構想の段階にあり、仕様は目標値、価格は目標価格です。販売中の製品はまだありません。")}
      />
      <section className="fd-section" aria-label={t(lang, "Products", "製品一覧")}>
        <div className="fd-wrap">
          <LineupList lang={lang} />
        </div>
      </section>
      <ContactCta lang={lang} />
    </Shell>
  );
}

export function LineupDetailPage({ lang, p }: { lang: Lang; p: LineupProduct }) {
  const other: Lang = lang === "en" ? "ja" : "en";
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "ProductModel",
    name: p.name,
    model: p.code,
    description: p.summary.en,
    brand: { "@type": "Brand", name: "Fujie Denko" },
    ...(p.image ? { image: `${SITE_URL}${p.image.src}` } : {}),
  };
  return (
    <Shell lang={lang} page="lineup" altHref={lineupHref(other, p.slug)} jsonld={[jsonld]}>
      <nav className="fd-wrap fd-crumbs fd-mono" aria-label={t(lang, "Breadcrumb", "パンくずリスト")}>
        <Link href={path(lang, "home")}>{t(lang, "Home", "ホーム")}</Link><span aria-hidden="true">/</span>
        <Link href={path(lang, "lineup")}>{t(lang, "Products", "製品開発")}</Link><span aria-hidden="true">/</span>
        <span>{p.name}</span>
      </nav>

      <section className="fd-lhero" aria-labelledby="fd-lp-h">
        <div className="fd-wrap fd-lhero-grid">
          <div>
            <p className="fd-mono fd-lcard-k">Fujie Denko | Product {p.no}</p>
            <h1 id="fd-lp-h" className="fd-h1 fd-lhero-h">{p.name}</h1>
            <p className="fd-lhero-tag">{p.tagline[lang]}</p>
            <p className="fd-lede">{p.summary[lang]}</p>
            <div className="fd-lhero-status">
              <span className="fd-st fd-st-development fd-mono">{p.stage[lang]}</span>
              <span className="fd-st fd-st-planned fd-mono">{t(lang, "Not for sale", "未発売")}</span>
              {p.priority && <span className="fd-mono fd-lhero-pri">{t(lang, "Development priority", "製品化優先度")}: {p.priority}</span>}
            </div>
            <p className="fd-lhero-price">
              <span className="fd-mono">{t(lang, "Target price", "目標価格")}</span>
              <strong>{p.targetPrice[lang]}</strong>
            </p>
            <div className="fd-actions">
              <Link href={`${path(lang, "contact")}?type=general`} className="fd-btn fd-btn-primary">
                {t(lang, "Research and manufacturing partnerships", "研究・製造パートナーの相談")}
              </Link>
            </div>
          </div>
          <ProductFigure lang={lang} p={p} className="fd-lhero-fig" sizes="(max-width: 960px) 100vw, 640px" priority />
        </div>
      </section>

      <section className="fd-section fd-section-tint" aria-labelledby="fd-lp-basic">
        <div className="fd-wrap fd-split">
          <div>
            <h2 id="fd-lp-basic" className="fd-h2">{t(lang, "Overview", "基本項目")}</h2>
            <p className="fd-body">{t(lang, "Design targets for the planned product.", "計画中の製品の設計目標です。")}</p>
          </div>
          <table className="fd-record fd-corp">
            <tbody>
              {p.basics.map((b) => <tr key={b.k.en}><th scope="row">{b.k[lang]}</th><td>{b.v[lang]}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="fd-section" aria-labelledby="fd-lp-kit">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">01</p>
          <h2 id="fd-lp-kit" className="fd-h2">{t(lang, "What is in one kit", "製品1セットの内訳")}</h2>
          <table className="fd-ltable">
            <thead><tr><th scope="col">{t(lang, "Item", "構成品")}</th><th scope="col">{t(lang, "Qty", "数量")}</th><th scope="col">{t(lang, "Function", "機能")}</th></tr></thead>
            <tbody>
              {p.kit.map((k) => <tr key={k.item.en}><th scope="row">{k.item[lang]}</th><td className="fd-mono">{k.qty}</td><td>{k.role[lang]}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="fd-section fd-section-tint" aria-labelledby="fd-lp-spec">
        <div className="fd-wrap fd-split">
          <div>
            <p className="fd-label fd-mono">02</p>
            <h2 id="fd-lp-spec" className="fd-h2">{t(lang, "Target specifications", "目標仕様")}</h2>
            {p.specNotes[lang].map((n) => <p key={n} className="fd-notice fd-lnote">{n}</p>)}
          </div>
          <table className="fd-record fd-corp">
            <tbody>
              {p.specs.map((s) => <tr key={s.k.en}><th scope="row">{s.k[lang]}</th><td>{s.v[lang]}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      {p.layers && (
        <section className="fd-section" aria-labelledby="fd-lp-layers">
          <div className="fd-wrap">
            <h2 id="fd-lp-layers" className="fd-h2">{t(lang, "Internal structure", "内部構造")}</h2>
            <table className="fd-ltable">
              <thead><tr><th scope="col">{t(lang, "Layer", "層")}</th><th scope="col">{t(lang, "Component", "構成")}</th></tr></thead>
              <tbody>
                {p.layers.map((l) => <tr key={l.layer.en}><th scope="row">{l.layer[lang]}</th><td>{l.part[lang]}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {p.software && (
        <section className="fd-section" aria-labelledby="fd-lp-software">
          <div className="fd-wrap">
            <h2 id="fd-lp-software" className="fd-h2">{p.software.title[lang]}</h2>
            <p className="fd-lede">{p.software.lede[lang]}</p>
            <table className="fd-ltable">
              <thead><tr><th scope="col">{t(lang, "Function", "機能")}</th><th scope="col">{t(lang, "What it does", "内容")}</th></tr></thead>
              <tbody>
                {p.software.items.map((f) => <tr key={f.name}><th scope="row">{f.name}</th><td>{f.d[lang]}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {p.tables?.map((tb) => (
        <section key={tb.id} className="fd-section" aria-labelledby={`fd-lp-${tb.id}`}>
          <div className="fd-wrap">
            <h2 id={`fd-lp-${tb.id}`} className="fd-h2">{tb.title[lang]}</h2>
            {tb.lede && <p className="fd-lede">{tb.lede[lang]}</p>}
            <table className="fd-ltable">
              <thead><tr><th scope="col">{tb.head[0][lang]}</th><th scope="col">{tb.head[1][lang]}</th></tr></thead>
              <tbody>
                {tb.rows.map((row) => <tr key={row.a.en}><th scope="row">{row.a[lang]}</th><td>{row.b[lang]}</td></tr>)}
              </tbody>
            </table>
            {tb.note && <p className="fd-body fd-lnote">{tb.note[lang]}</p>}
          </div>
        </section>
      ))}

      {p.gallery && (
        <section className="fd-section" aria-labelledby="fd-lp-gallery">
          <div className="fd-wrap">
            <h2 id="fd-lp-gallery" className="fd-h2">{t(lang, "Renderings", "完成予想CG")}</h2>
            <div className="fd-lgallery">
              {p.gallery.map((g) => (
                <figure key={g.image.src} className="fd-lhero-fig">
                  <Image src={g.image} alt={g.alt[lang]} placeholder="blur" sizes="(max-width: 960px) 100vw, 560px" />
                  <figcaption className="fd-mono">{g.caption[lang]} · {t(lang, "not a built product", "実在の製品ではありません")}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="fd-section" aria-labelledby="fd-lp-use">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">03</p>
          <h2 id="fd-lp-use" className="fd-h2">{t(lang, "What it is designed to do", "何ができるか（設計上の用途）")}</h2>
          <ol className="fd-luses">
            {p.uses.map((u, i) => (
              <li key={u.t.en}>
                <span className="fd-mono fd-dom-no">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="fd-luse-h">{u.t[lang]}</h3>
                <p>{u.d[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fd-section fd-section-ink" aria-labelledby="fd-lp-flow">
        <div className="fd-wrap fd-split">
          <div>
            <p className="fd-label fd-mono">04</p>
            <h2 id="fd-lp-flow" className="fd-dir-h">{t(lang, "How it works", "作動原理")}</h2>
            <p className="fd-dir-body">{p.flowNote[lang]}</p>
          </div>
          <ol className="fd-lflow fd-mono">
            {p.flow[lang].map((f, i) => <li key={f}><span>{String(i + 1).padStart(2, "0")}</span>{f}</li>)}
          </ol>
        </div>
      </section>

      <section className="fd-section" aria-labelledby="fd-lp-new">
        <div className="fd-wrap">
          <p className="fd-label fd-mono">05</p>
          <h2 id="fd-lp-new" className="fd-h2">{t(lang, "What is new", "何が新しいか")}</h2>
          <p className="fd-body fd-maxw">{p.compareNote[lang]}</p>
          <table className="fd-ltable fd-lcompare">
            <thead><tr><th scope="col">{p.compareHead.left[lang]}</th><th scope="col">{p.compareHead.right[lang]}</th></tr></thead>
            <tbody>
              {p.compare.map((c) => <tr key={c.usual.en}><td>{c.usual[lang]}</td><td>{c.ours[lang]}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      {p.series && (
      <section className="fd-section fd-section-tint" aria-labelledby="fd-lp-series">
        <div className="fd-wrap fd-split">
          <div>
            <p className="fd-label fd-mono">06</p>
            <h2 id="fd-lp-series" className="fd-h2">{t(lang, "Planned series", "シリーズ展開（計画）")}</h2>
            <p className="fd-body">{t(lang, "Target configurations and target prices. None is for sale.", "構成と価格はいずれも目標値です。販売中のものはありません。")}</p>
          </div>
          <table className="fd-ltable">
            <thead><tr><th scope="col">{t(lang, "Model", "製品")}</th><th scope="col">{t(lang, "Configuration", "構成")}</th><th scope="col">{t(lang, "Target price", "目標価格")}</th></tr></thead>
            <tbody>
              {p.series!.map((s) => <tr key={s.name}><th scope="row">{s.name}</th><td>{s.config[lang]}</td><td className="fd-mono">{s.price[lang]}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>
      )}

      <section className="fd-section" aria-labelledby="fd-lp-pend">
        <div className="fd-wrap">
          <h2 id="fd-lp-pend" className="fd-h2">{t(lang, "Before release", "販売前に必要な検証")}</h2>
          <p className="fd-notice">{p.pending[lang]}</p>
          <p className="fd-legend fd-mono"><Link href={path(lang, "lineup")}>{t(lang, "← All products in development", "← 開発中の製品一覧")}</Link></p>
        </div>
      </section>

      <ContactCta lang={lang} />
    </Shell>
  );
}
