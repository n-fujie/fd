import Image from "next/image";
import Link from "next/link";
import fdMark from "../../public/fd-mark.png";
import MobileMenu from "./MobileMenu";
import "./social.css";
import { CONTACT_EMAIL, LEGAL_PATH, UPDATES_SUBJECT, SOCIAL, SELLER, PA_INSTITUTE, mailto } from "./site";
import { type Lang, NAV_LABEL, nav, path } from "./i18n";
import { IDENTITY } from "./content";
import { STAGE_LABEL, categoryName, isPurchasable, type Product, type Stage } from "./catalog";

/** Site-wide notice: latest publication. */
export function AnnounceBar({ lang = "en" }: { lang?: Lang }) {
  return (
    <div className="fd-announce">
      <div className="fd-wrap fd-mono">
        <Link href={`${path(lang, "research")}#publications`}>
          {lang === "ja" ? "新論文" : "New paper"}: Operational Nihilism and Subtractive Neural Development →
        </Link>
      </div>
    </div>
  );
}

/** Header. `alt` is the same page in the other language (English-only pages fall back to the Japanese home). */
export function SiteHeader({ lang = "en", alt }: { lang?: Lang; alt?: string }) {
  const items = nav(lang);
  const other = alt ?? (lang === "en" ? "/ja" : "/");
  return (
    <header className="fd-header">
      <div className="fd-wrap fd-header-inner">
        <Link href={path(lang, "home")} className="fd-brand" aria-label={lang === "ja" ? "Fujie Denko ホーム" : "Fujie Denko — home"}>
          <Image src={fdMark} alt="" className="fd-brand-mark" priority sizes="56px" />
          <span className="fd-brand-word">FUJIE DENKO</span>
        </Link>
        <nav aria-label={lang === "ja" ? "メインメニュー" : "Main"} className="fd-nav">
          <ul>
            {items.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="fd-header-cta">
          <a href={other} className="fd-lang" hrefLang={lang === "en" ? "ja" : "en"} lang={lang === "en" ? "ja" : "en"}>
            {lang === "en" ? "日本語" : "English"}
          </a>
          <MobileMenu items={[...items, { label: lang === "en" ? "日本語" : "English", href: other }]} label={lang === "ja" ? "メニュー" : "Menu"} />
        </div>
      </div>
    </header>
  );
}

/** Research-updates band shown above the footer. */
export function UpdatesBand({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  return (
    <section className="fd-updband" aria-labelledby="fd-upd-h">
      <div className="fd-wrap fd-updband-inner">
        <div>
          <h2 id="fd-upd-h" className="fd-h2s">{ja ? "研究開発の最新情報" : "Follow the research"}</h2>
          <p>
            {ja
              ? "研究ノート、実験の進捗、論文の公開をお知らせします。@fujiedenko をフォローするか、メールでお申し込みください。"
              : "Research notes, experiment status, and publications, posted as they happen. Follow @fujiedenko or ask to be told by email."}
          </p>
          <SocialLinks className="fd-social-band" />
        </div>
        <a href={mailto(UPDATES_SUBJECT)} className="fd-btn fd-btn-invert">{ja ? "メールで受け取る" : "Get updates"}</a>
      </div>
    </section>
  );
}

function SocialIcon({ id }: { id: "x" | "instagram" }) {
  if (id === "x") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="currentColor" d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.1 14.43Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Links to the official X and Instagram accounts. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`fd-social ${className}`} aria-label="FUJIE DENKO on social media">
      {SOCIAL.map((s) => (
        <li key={s.id}>
          <a href={s.href} target="_blank" rel="noopener noreferrer me" aria-label={`FUJIE DENKO on ${s.label} (${s.handle})`}>
            <SocialIcon id={s.id} />
            <span>{s.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter({ lang = "en" }: { lang?: Lang }) {
  const ja = lang === "ja";
  const L = NAV_LABEL[lang];
  return (
    <footer className="fd-footer">
      <div className="fd-wrap fd-footer-grid">
        <div className="fd-footer-brand">
          <p className="fd-footer-name">FUJIE DENKO</p>
          <p>{IDENTITY[lang]}</p>
          <p className="fd-footer-meta">
            {ja
              ? `Fujie Denko（藤江電工）は${SELLER.name}が運営するブランドです。`
              : `Fujie Denko (藤江電工) is a brand operated by ${SELLER.nameEn} (${SELLER.name}).`}
          </p>
          <p className="fd-mono fd-footer-meta">{ja ? "東京都世田谷区" : "Setagaya, Tokyo, Japan"}</p>
          <SocialLinks className="fd-social-footer" />
        </div>
        <nav aria-label={ja ? "企業情報" : "Company"} className="fd-footer-col">
          <p className="fd-mono fd-footer-h">{ja ? "企業情報" : "Company"}</p>
          <ul>
            {(["technology", "research", "commercialization", "partnerships", "about"] as const).map((k) => (
              <li key={k}><Link href={path(lang, k)}>{L[k]}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label={ja ? "資料" : "Resources"} className="fd-footer-col">
          <p className="fd-mono fd-footer-h">{ja ? "資料" : "Resources"}</p>
          <ul>
            <li><Link href={`${path(lang, "research")}#publications`}>{ja ? "論文" : "Publications"}</Link></li>
            <li><Link href="/products">{ja ? "コンセプト・アーカイブ（英語）" : "Concept archive"}</Link></li>
            <li><a href={PA_INSTITUTE.href}>P/A Institute ↗</a></li>
          </ul>
        </nav>
        <nav aria-label={ja ? "お問い合わせ" : "Contact"} className="fd-footer-col">
          <p className="fd-mono fd-footer-h">{L.contact}</p>
          <ul>
            <li><Link href={path(lang, "contact")}>{ja ? "お問い合わせフォーム" : "Contact form"}</Link></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
          </ul>
        </nav>
      </div>
      <div className="fd-wrap fd-footer-base fd-mono">
        <span>© 2026 {SELLER.nameEn}</span>
        <span className="fd-footer-legal">
          <Link href={LEGAL_PATH}>{ja ? "特定商取引法に基づく表記" : "Legal notice"}</Link>
          <Link href="/terms">{ja ? "販売条件" : "Terms of sale"}</Link>
          <Link href="/privacy">{ja ? "プライバシー" : "Privacy"}</Link>
        </span>
      </div>
    </footer>
  );
}

export function StageBadge({ stage }: { stage: Stage }) {
  return (
    <span className={`fd-stage fd-stage-${stage} fd-mono`}>
      <span className="fd-stage-dot" aria-hidden="true" />
      {STAGE_LABEL[stage]}
    </span>
  );
}

export function PriceLine({ product }: { product: Product }) {
  if (isPurchasable(product)) {
    return <span className="fd-price">{product.price}</span>;
  }
  return <span className="fd-price fd-price-na">Not yet for sale</span>;
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <li className="fd-pcard">
      <Link href={`/products/${product.slug}`} className="fd-pcard-link">
        <div className="fd-pcard-img">
          <Image
            src={product.image}
            alt={product.alt}
            placeholder="blur"
            priority={priority}
            sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 300px"
          />
          <StageBadge stage={product.stage} />
        </div>
        <div className="fd-pcard-body">
          <p className="fd-mono fd-pcard-cat">{categoryName(product.category)} · {product.ref}</p>
          <h3 className="fd-pcard-name">{product.name}</h3>
          <p className="fd-pcard-sum">{product.summary}</p>
          <p className="fd-pcard-foot">
            <PriceLine product={product} />
            <span className="fd-pcard-more" aria-hidden="true">View →</span>
          </p>
        </div>
      </Link>
    </li>
  );
}

export function ProductGrid({ products, priorityCount = 0 }: { products: Product[]; priorityCount?: number }) {
  return (
    <ul className="fd-pgrid">
      {products.map((p, i) => (
        <ProductCard key={p.slug} product={p} priority={i < priorityCount} />
      ))}
    </ul>
  );
}
