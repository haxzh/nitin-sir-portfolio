"use client";

import { useEffect, useState, type CSSProperties } from "react";

const Blog_STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Manrope:wght@400;500;600;700;800&display=swap');

html { scroll-behavior: smooth; }
html, body { overflow-x: clip; }
::selection { background: rgba(169, 130, 50, 0.25); }

.Blog-page {
  --gutter: clamp(20px, 5vw, 72px);
  --serif: 'Cormorant Garamond', Georgia, serif;
  --sans: 'Manrope', system-ui, sans-serif;
  --night: #0f0e0c;
  --gold-text: color-mix(in srgb, var(--gold) 80%, #000);
  --gold-soft: color-mix(in srgb, var(--gold) 55%, #fff);
  --line: color-mix(in srgb, var(--ink) 13%, transparent);
  --muted: color-mix(in srgb, var(--ink) 64%, var(--paper));
  --tint: color-mix(in srgb, var(--gold) 7%, var(--paper));
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  min-height: 100vh;
  padding-top: 82px;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  -webkit-font-smoothing: antialiased;
}
.Blog-page *, .Blog-page *::before, .Blog-page *::after { box-sizing: border-box; }
.Blog-page a { color: inherit; text-decoration: none; }
.Blog-page :focus-visible { outline: 2px solid var(--gold); outline-offset: 4px; }
.Blog-page h1, .Blog-page h2, .Blog-page h3 {
  margin: 0;
  font-family: var(--serif);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.015em;
  text-wrap: balance;
  overflow-wrap: break-word;
}
.Blog-page p { margin: 0; text-wrap: pretty; }
.Blog-page img { display: block; max-width: 100%; }
.Blog-page button, .Blog-page input { font: inherit; }
.Blog-wrap { width: 100%; max-width: 1360px; margin-inline: auto; padding-inline: var(--gutter); }

.Blog-kicker {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--gold-text);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}
.Blog-kicker::before { content: ""; width: 36px; height: 1px; background: currentColor; }

/* Hero */
.Blog-hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: min(760px, calc(100svh - 82px));
  overflow: hidden;
  background: var(--night);
  color: #fff;
  isolation: isolate;
}
.Blog-hero > img, .Blog-hero > video {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 18%;
  animation: Blog-zoom 2.4s var(--ease) both;
}
.Blog-hero::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(to top, rgba(15,14,12,0.96) 0%, rgba(15,14,12,0.55) 45%, rgba(15,14,12,0.25) 100%),
    linear-gradient(to right, rgba(15,14,12,0.6), transparent 70%);
}
.Blog-hero-inner { padding-top: 96px; padding-bottom: 56px; animation: Blog-rise 1s var(--ease) both; }
.Blog-hero .Blog-kicker { color: var(--gold-soft); }
.Blog-page .Blog-hero h1 {
  max-width: 11ch;
  margin-top: 20px;
  font-size: clamp(64px, 11vw, 168px);
  line-height: 0.9;
}
.Blog-hero-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin-top: 40px;
  padding-top: 32px;
  border-top: 1px solid rgba(255,255,255,0.22);
}
.Blog-lead { max-width: 42ch; color: rgba(255,255,255,0.82); font-size: clamp(16px, 1.5vw, 20px); line-height: 1.6; }
.Blog-page .Blog-button {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  min-height: 52px;
  padding: 0 28px;
  border-radius: 999px;
  background: var(--gold);
  color: var(--night);
  font-size: 13px;
  font-weight: 800;
  transition: transform 300ms var(--ease), box-shadow 300ms var(--ease);
}
.Blog-button:hover { transform: translateY(-2px); box-shadow: 0 14px 34px -12px var(--gold); }

/* Featured */
.Blog-feature { padding-top: clamp(64px, 9vw, 128px); }
.Blog-feature-card {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  align-items: center;
  margin-top: 32px;
}
.Blog-media { display: block; overflow: hidden; background: var(--tint); }
.Blog-media img { width: 100%; height: 100%; object-fit: cover; transition: transform 900ms var(--ease); }
a:hover .Blog-media img { transform: scale(1.045); }
.Blog-feature-card .Blog-media { aspect-ratio: 5 / 4; border-radius: 4px; }
.Blog-feature-copy {
  position: relative;
  margin-left: -72px;
  padding: clamp(28px, 4vw, 56px);
  background: var(--paper);
  border-top: 3px solid var(--gold);
  box-shadow: 0 32px 70px -40px rgba(20,16,8,0.4);
}
.Blog-feature-copy time { color: var(--muted); font-size: 13px; }
.Blog-page .Blog-feature-copy h2 { margin: 16px 0 20px; font-size: clamp(36px, 4.4vw, 64px); }
.Blog-feature-copy > p { color: var(--muted); font-size: 17px; line-height: 1.7; }
.Blog-more {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-top: 28px;
  color: var(--gold-text);
  font-size: 13px;
  font-weight: 800;
}
.Blog-more span { transition: transform 300ms var(--ease); }
a:hover .Blog-more span { transform: translateX(6px); }

/* Content sections and gallery */
.Blog-section-switch {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  margin-top: 32px;
  padding: 14px 0;
  border-block: 1px solid var(--line);
  scrollbar-width: none;
}
.Blog-section-switch button {
  flex: none;
  min-height: 42px;
  padding: 0 20px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}
.Blog-section-switch button:hover { border-color: var(--gold); color: var(--ink); }
.Blog-section-switch button.is-active { background: var(--ink); color: var(--paper); }
.Blog-gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 48px;
}
.Blog-gallery-card {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: var(--tint);
  cursor: pointer;
  text-align: left;
}
.Blog-gallery-card::after {
  position: absolute;
  inset: 35% 0 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.78));
  content: "";
}
.Blog-gallery-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 650ms var(--ease);
}
.Blog-gallery-card:hover img { transform: scale(1.04); }
.Blog-gallery-card-title {
  position: absolute;
  z-index: 1;
  right: 18px;
  bottom: 16px;
  left: 18px;
  color: #fff;
  font-size: clamp(15px, 1.5vw, 20px);
  font-weight: 700;
  line-height: 1.3;
  overflow-wrap: break-word;
}
.Blog-gallery-dialog-backdrop {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(8, 8, 8, 0.78);
}
.Blog-gallery-dialog {
  width: min(1120px, 100%);
  max-height: calc(100vh - 48px);
  overflow: auto;
  padding: clamp(20px, 4vw, 36px);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  box-shadow: 0 30px 90px rgba(0,0,0,0.35);
}
.Blog-gallery-dialog-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}
.Blog-page .Blog-gallery-dialog-header h2 { margin-top: 12px; font-size: clamp(30px, 4vw, 50px); }
.Blog-gallery-dialog-close {
  flex: none;
  min-height: 42px;
  padding: 0 16px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}
.Blog-gallery-viewer {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr) 48px;
  align-items: center;
  gap: 16px;
}
.Blog-gallery-viewer img {
  width: 100%;
  height: min(58vh, 620px);
  object-fit: contain;
  background: var(--tint);
}
.Blog-gallery-viewer-control {
  width: 48px;
  height: 48px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--paper);
  color: var(--ink);
  font-size: 24px;
  cursor: pointer;
}
.Blog-gallery-viewer-control:hover { border-color: var(--gold); color: var(--gold-text); }
.Blog-gallery-viewer-control:disabled { opacity: 0.4; cursor: not-allowed; }
.Blog-gallery-counter {
  margin-top: 12px !important;
  color: var(--muted);
  font-size: 13px;
  text-align: center;
}
.Blog-gallery-read {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: 24px;
  padding: 0 18px;
  background: var(--gold);
  color: #fff !important;
  font-size: 13px;
  font-weight: 800;
}

/* Recognition reward gallery */
.Recognition-gallery { padding-top: 64px; padding-bottom: 112px; }
.Recognition-gallery-heading { max-width: 720px; margin-bottom: 40px; }
.Blog-page .Recognition-gallery-heading h1 { margin-top: 16px; font-size: clamp(44px, 7vw, 82px); }
.Recognition-gallery-heading > p:last-child { margin-top: 14px; color: var(--muted); font-size: 16px; line-height: 1.7; }
.Recognition-gallery-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
.Recognition-card {
  min-width: 0;
  overflow: hidden;
  border-radius: 10px;
  background: var(--paper);
  color: var(--ink);
  box-shadow: 0 16px 38px -28px rgba(20,16,8,0.42);
}
.Recognition-card img { width: 100%; aspect-ratio: 2.08 / 1; object-fit: cover; transition: transform 700ms var(--ease); }
.Recognition-card:hover img { transform: scale(1.035); }
.Recognition-card-copy { padding: 18px 22px 22px; }
.Recognition-card-copy p { color: var(--ink); font-size: 15px; line-height: 1.6; white-space: pre-line; }

/* Archive */
.Blog-archive { padding-top: clamp(72px, 10vw, 144px); padding-bottom: 128px; scroll-margin-top: 82px; }
.Blog-archive-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; }
.Blog-page .Blog-archive-head h2 { margin-top: 14px; font-size: clamp(44px, 6vw, 80px); }
.Blog-search {
  width: min(320px, 100%);
  height: 48px;
  padding: 0 20px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font-size: 14px;
}
.Blog-search:focus { border-color: var(--gold); }
.Blog-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 64px 32px; margin-top: 48px; }
.Blog-card { display: flex; flex-direction: column; min-width: 0; animation: Blog-rise 700ms var(--ease) both; }
.Blog-card .Blog-media { aspect-ratio: 4 / 3; border-radius: 4px; }
.Blog-card .Blog-media img { height: 100%; object-fit: cover; }
.Blog-card:hover .Blog-media img { transform: none; }
.Blog-card-copy { display: flex; flex: 1; flex-direction: column; padding-top: 22px; }
.Blog-meta { display: flex; flex-wrap: wrap; gap: 8px 16px; color: var(--muted); font-size: 12px; }
.Blog-meta strong { color: var(--gold-text); font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; }
.Blog-page .Blog-card h3 { margin: 14px 0 12px; font-size: 32px; transition: color 250ms; }
.Blog-card:hover h3 { color: var(--gold-text); }
.Blog-card-copy > p { color: var(--muted); font-size: 14px; line-height: 1.7; }
.Blog-card .Blog-more {
  align-self: flex-start;
  margin-top: auto;
  padding: 12px 18px;
  border-radius: 3px;
  background: var(--gold);
  color: #fff;
  transition: background-color 250ms;
}
.Blog-card:hover .Blog-more { background: var(--gold-text); }

.Blog-layout-list .Blog-list { grid-template-columns: minmax(0, 1fr); gap: 0; margin-top: 16px; }
.Blog-layout-list .Blog-card {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  align-items: center;
  gap: 40px;
  padding: 32px 0;
  border-bottom: 1px solid var(--line);
}
.Blog-layout-list .Blog-card-copy { padding: 0; }

.Blog-empty { padding: 80px 20px; text-align: center; color: var(--muted); }
.Blog-outline {
  display: block;
  min-height: 52px;
  margin: 72px auto 0;
  padding: 0 34px;
  border: 1px solid var(--ink);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
}
.Blog-outline:hover { background: var(--ink); color: var(--paper); }

/* Article page */
.Blog-progress { position: fixed; top: 0; left: 0; z-index: 9999; height: 3px; background: var(--gold); }
.Blog-detail-head { max-width: 960px; padding-top: 64px; text-align: center; }
.Blog-back { display: inline-block; margin-bottom: 48px; color: var(--muted); font-size: 13px; font-weight: 700; }
.Blog-back:hover { color: var(--gold-text); }
.Blog-detail-head .Blog-meta { justify-content: center; align-items: center; }
.Blog-page .Blog-detail-head h1 { margin: 24px 0; font-size: clamp(44px, 7vw, 92px); line-height: 1; }
.Blog-standfirst { max-width: 56ch; margin-inline: auto !important; color: var(--muted); font-family: var(--serif); font-size: clamp(22px, 2.4vw, 28px); font-style: italic; line-height: 1.45; }
.Blog-cover { max-width: 1200px; margin-top: 56px; }
.Blog-cover img { width: 100%; max-height: 640px; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 4px; }
.Blog-body { max-width: 780px; padding-top: 64px; padding-bottom: 80px; }
.Blog-content { font-size: 18px; line-height: 1.85; overflow-wrap: break-word; }
.Blog-content > * + * { margin-top: 24px; }
.Blog-content > p:first-of-type::first-letter { float: left; margin: 8px 12px 0 0; color: var(--gold-text); font-family: var(--serif); font-size: 84px; line-height: 0.75; }
.Blog-content h2 { margin-top: 56px; font-size: 40px; }
.Blog-content h3 { margin-top: 40px; font-size: 30px; }
.Blog-content a { color: var(--gold-text); text-decoration: underline; }
.Blog-content img { height: auto; border-radius: 4px; }
.Blog-content blockquote { margin: 48px 0; padding: 8px 0 8px 28px; border-left: 3px solid var(--gold); font-family: var(--serif); font-size: 30px; font-style: italic; line-height: 1.35; }
.Blog-share { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-top: 56px; padding-top: 28px; border-top: 1px solid var(--line); }
.Blog-share .Blog-outline { min-height: 44px; margin: 0; padding: 0 22px; }
.Blog-related { padding-top: 80px; padding-bottom: 112px; border-top: 1px solid var(--line); }
.Blog-page .Blog-related h2 { margin-top: 14px; font-size: clamp(36px, 4vw, 56px); }

/* Footer */
.Blog-footer { padding: 88px 0 36px; background: var(--night); color: #fff; }
.Blog-footer .Blog-kicker { color: var(--gold-soft); }
.Blog-footer-name { margin-top: 20px !important; font-family: var(--serif); font-size: clamp(52px, 9vw, 128px); line-height: 0.95; }
.Blog-footer-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; margin-top: 56px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.18); color: rgba(255,255,255,0.65); font-size: 13px; }

@keyframes Blog-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes Blog-zoom { from { transform: scale(1.08); } to { transform: scale(1); } }

@media (max-width: 960px) {
  .Blog-page { padding-top: 68px; }
  .Blog-hero { min-height: min(680px, calc(100svh - 68px)); }
  .Blog-feature-card { grid-template-columns: minmax(0, 1fr); }
  .Blog-feature-copy { margin: -48px 16px 0; }
  .Blog-list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 20px; }
  .Blog-gallery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .Blog-list { grid-template-columns: minmax(0, 1fr); }
  .Blog-gallery-grid, .Recognition-gallery-grid { grid-template-columns: minmax(0, 1fr); }
  .Blog-gallery-dialog-backdrop { padding: 12px; }
  .Blog-gallery-dialog { max-height: calc(100vh - 24px); }
  .Blog-gallery-dialog-header { gap: 12px; }
  .Blog-gallery-dialog-close { min-height: 38px; padding-inline: 10px; }
  .Blog-gallery-viewer { grid-template-columns: 36px minmax(0, 1fr) 36px; gap: 8px; }
  .Blog-gallery-viewer img { height: min(52vh, 480px); }
  .Blog-gallery-viewer-control { width: 36px; height: 36px; font-size: 20px; }
  .Blog-layout-list .Blog-card { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .Blog-search { width: 100%; }
  .Recognition-card img { aspect-ratio: 1.5 / 1; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .Blog-page *, .Blog-page *::before, .Blog-page *::after { animation: none !important; transition: none !important; }
}
`;

const PAGE_SIZE = 6;

type Article = {
  id: string;
  slug: string;
  title: string;
  category: string;
  section?: string;
  sections?: string[];
  date: string;
  excerpt: string;
  recognitionText?: string;
  galleryImages?: string[];
  image: string;
  content?: string;
  author?: string;
  tags?: string;
  featured?: boolean;
  status?: string;
};

const DEMO_ARTICLES: Article[] = [
  { id: "1", slug: "the-dna-of-a-global-empire", title: "The DNA of a Global Empire", category: "Insights", section: "Blog", date: "May 10, 2026", excerpt: "Leadership, enterprise and the long view behind a global business ecosystem.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85" },
  { id: "2", slug: "real-estate-tokenization-the-2026-shift", title: "Real Estate Tokenization: The 2026 Shift", category: "Business", section: "Blog", date: "May 12, 2026", excerpt: "How real assets are becoming more accessible to global investors.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" },
  { id: "3", slug: "education-equity-the-academys-mission", title: "Education Equity: The Academy's Mission", category: "Academy", section: "Blog", date: "May 15, 2026", excerpt: "Building learning opportunities that prepare the next generation.", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85" },
  { id: "4", slug: "philanthropy-as-a-strategic-pillar", title: "Philanthropy as a Strategic Pillar", category: "Foundation", section: "Blog", date: "May 18, 2026", excerpt: "A practical approach to creating measurable community impact.", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85" },
  { id: "5", slug: "strategic-consulting-in-emerging-hubs", title: "Strategic Consulting in Emerging Hubs", category: "Services", section: "Blog", date: "May 20, 2026", excerpt: "The decisions and relationships that shape international expansion.", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85" },
  { id: "6", slug: "the-art-of-visionary-patience", title: "The Art of Visionary Patience", category: "Leadership", section: "Blog", date: "May 22, 2026", excerpt: "Why durable leadership values conviction, timing and perspective.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85" },
];
const DEFAULT_SETTINGS = {
  eyebrow: "Global Insights",
  title: "The Gazette",
  subtitle: "Business insight and leadership from Dr. Nittin K.A.",
  heroImage: "/videos/videolatest.mp4",
  featureTitle: "The DNA of a Global Empire",
  featureText: "Leadership, enterprise and the long view behind a global business ecosystem.",
  showHero: true,
  showFeature: true,
  showArchive: true,
  paper: "#ffffff",
  ink: "#191919",
  gold: "#a98232",
  layout: "grid",
};

function createSlug(title = "") {
  return title
    .toLowerCase()
    .trim()
    .replace(/['â€™]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeArticles(posts) {
  return posts.map((article) => {
    const sections = Array.isArray(article.sections) && article.sections.length
      ? article.sections
      : [article.section || "Blog"];
    const galleryImages = Array.isArray(article.galleryImages) && article.galleryImages.length
      ? article.galleryImages
      : sections.some((section) => section === "Gallery" || section === "Reward") && article.image
        ? [article.image]
        : [];
    return {
      ...article,
      slug: article.slug || createSlug(article.title),
      section: article.section || "Blog",
      sections,
      galleryImages,
    };
  });
}

function getArticleSections(article: Article) {
  return article.sections?.length ? article.sections : [article.section || "Blog"];
}

function readingTime(html) {
  if (!html) return null;
  const words = html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

function ArticleCard({ article, index = 0, basePath = "/latest-news" }) {
  return (
    <a
      className="Blog-card"
      href={`${basePath}/${article.slug}`}
      style={{ animationDelay: `${(index % 3) * 90}ms` }}
    >
      <span className="Blog-media">
        <img src={article.image} alt={article.title} loading={index < 3 ? "eager" : "lazy"} />
      </span>
      <div className="Blog-card-copy">
        <div className="Blog-meta">
          <strong>{article.category}</strong>
          <time dateTime={article.date}>{article.date}</time>
        </div>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
        <span className="Blog-more">Read story <span aria-hidden="true">&rarr;</span></span>
      </div>
    </a>
  );
}

function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div className="Blog-progress" style={{ width: `${progress}%` }} aria-hidden="true" />;
}

function CopyLink() {
  const [label, setLabel] = useState("Copy link");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLabel("Link copied");
    } catch {
      setLabel("Copy from the address bar");
    }
  };

  return <button type="button" className="Blog-outline" onClick={copy}>{label}</button>;
}

function Footer() {
  return (
    <footer className="Blog-footer">
      <div className="Blog-wrap">
        <p className="Blog-kicker">Global Insights</p>
        <p className="Blog-footer-name">Dr. Nittin K.A.</p>
        <div className="Blog-footer-row">
          <span>The Gazette</span>
          <span>All Right Reserved @ 2026 Dr. Nittin K.A.</span>
        </div>
      </div>
    </footer>
  );
}

export default function RecognitionPage({ basePath = "/latest-news", detailSlug = null }) {
  const [activeSection, setActiveSection] = useState("Blog");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [openGallery, setOpenGallery] = useState<Article | null>(null);
  const [galleryImageIndex, setGalleryImageIndex] = useState(0);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [articles, setArticles] = useState<Article[]>(DEMO_ARTICLES);

  useEffect(() => {
    Promise.all([
      fetch("/api/blog").then((response) => response.ok ? response.json() : DEMO_ARTICLES),
      fetch("/api/blog/settings").then((response) => response.ok ? response.json() : DEFAULT_SETTINGS),
    ]).then(([serverPosts, serverSettings]) => {
      setArticles(serverPosts.length ? normalizeArticles(serverPosts) : DEMO_ARTICLES);
      setSettings({ ...DEFAULT_SETTINGS, ...serverSettings });
    }).catch(() => {
      setArticles(DEMO_ARTICLES);
      setSettings(DEFAULT_SETTINGS);
    });
  }, []);

  useEffect(() => {
    if (!openGallery) return undefined;
    const imageCount = (openGallery.galleryImages?.length ? openGallery.galleryImages : [openGallery.image]).filter(Boolean).length;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenGallery(null);
      if (event.key === "ArrowRight" && imageCount > 1) {
        setGalleryImageIndex((index) => (index + 1) % imageCount);
      }
      if (event.key === "ArrowLeft" && imageCount > 1) {
        setGalleryImageIndex((index) => (index - 1 + imageCount) % imageCount);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [openGallery]);

  const detailArticle = detailSlug
    ? articles.find((article) => article.slug === detailSlug || article.id === detailSlug)
    : null;

  const theme: CSSProperties & Record<"--paper" | "--ink" | "--gold", string> = {
    "--paper": settings.paper,
    "--ink": settings.ink,
    "--gold": settings.gold,
  };

  if (basePath === "/recognition") {
    const rewards = articles.filter((article) => getArticleSections(article).includes("Reward") && article.image);

    return (
      <main className="Blog-page" style={theme}>
        <style>{Blog_STYLES}</style>
        <section className="Blog-wrap Recognition-gallery">
          <div className="Recognition-gallery-heading">
            <p className="Blog-kicker">Recognition &amp; impact</p>
            <h1>Rewards that reflect our journey</h1>
            <p>Milestones and recognition made possible by the people and communities we work with.</p>
          </div>
          {rewards.length ? (
            <div className="Recognition-gallery-grid">
              {rewards.map((reward) => (
                <article className="Recognition-card" key={reward.id}>
                  <img src={reward.image} alt={reward.title} loading="lazy" />
                  {reward.recognitionText && (
                    <div className="Recognition-card-copy">
                      <p>{reward.recognitionText}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="Blog-empty">Recognition images will appear here when Reward content is published in the admin panel.</p>
          )}
        </section>
        <Footer />
      </main>
    );
  }

  if (detailSlug) {
    const related = detailArticle
      ? articles
          .filter((article) => article.id !== detailArticle.id)
          .sort((a, b) => Number(b.category === detailArticle.category) - Number(a.category === detailArticle.category))
          .slice(0, 3)
      : [];

    return (
      <main className="Blog-page" style={theme}>
        <style>{Blog_STYLES}</style>
        {detailArticle ? (
          <>
            <ReadingProgress />
            <article>
              <header className="Blog-wrap Blog-detail-head">
                <a className="Blog-back" href={basePath}>← Back to The Gazette</a>
                <div className="Blog-meta">
                  <strong>{detailArticle.category}</strong>
                  <time dateTime={detailArticle.date}>{detailArticle.date}</time>
                  {detailArticle.author && <span>{detailArticle.author}</span>}
                  {readingTime(detailArticle.content) && <span>{readingTime(detailArticle.content)}</span>}
                </div>
                <h1>{detailArticle.title}</h1>
                <p className="Blog-standfirst">{detailArticle.excerpt}</p>
              </header>
              <div className="Blog-wrap Blog-cover">
                <img src={detailArticle.image} alt={detailArticle.title} />
              </div>
              <div className="Blog-wrap Blog-body">
                {detailArticle.content ? (
                  <div className="Blog-content" dangerouslySetInnerHTML={{ __html: detailArticle.content }} />
                ) : (
                  <div className="Blog-content">
                    <p>This article explores the ideas, opportunities and leadership perspectives shaping the future of global enterprise.</p>
                  </div>
                )}
                <div className="Blog-share">
                  <span className="Blog-kicker">Share this story</span>
                  <CopyLink />
                </div>
              </div>
            </article>
            {related.length > 0 && (
              <section className="Blog-wrap Blog-related">
                <p className="Blog-kicker">Continue reading</p>
                <h2>More from The Gazette</h2>
                <div className="Blog-list">
                  {related.map((article, index) => <ArticleCard article={article} index={index} basePath={basePath} key={article.id} />)}
                </div>
              </section>
            )}
          </>
        ) : (
          <div className="Blog-wrap Blog-detail-head" style={{ paddingBottom: 120 }}>
            <h1>Story not found</h1>
            <a className="Blog-back" href={basePath}>← Back to The Gazette</a>
          </div>
        )}
        <Footer />
      </main>
    );
  }

  const blogArticles = articles.filter((article) => getArticleSections(article).includes("Blog"));
  const sectionArticles = activeSection === "Gallery"
    ? articles.filter((article) => {
        const sections = getArticleSections(article);
        return sections.includes("Gallery") || sections.includes("Reward");
      })
    : activeSection === "All"
      ? articles
      : articles.filter((article) => getArticleSections(article).includes(activeSection));
  const search = query.trim().toLowerCase();
  const matches = sectionArticles.filter((article) =>
    `${article.title} ${article.excerpt}`.toLowerCase().includes(search)
  );
  const openGalleryImages = openGallery
    ? (openGallery.galleryImages?.length ? openGallery.galleryImages : [openGallery.image])
        .filter((image): image is string => Boolean(image))
    : [];

  const featured = blogArticles.find((article) => article.title === settings.featureTitle);
  const featureImage = (featured || blogArticles[0])?.image;
  const FeatureTag = featured ? "a" : "div";
  const heroIsVideo = /\.mp4(?:$|[?#])/i.test(settings.heroImage);

  return (
    <main className={`Blog-page Blog-layout-${settings.layout}`} style={theme}>
      <style>{Blog_STYLES}</style>

      {settings.showHero && (
        <section className="Blog-hero" aria-labelledby="Blog-title">
          {heroIsVideo ? (
            <video autoPlay loop muted playsInline preload="metadata" aria-hidden="true">
              <source src={settings.heroImage} type="video/mp4" />
            </video>
          ) : (
            <img src={settings.heroImage} alt="" fetchPriority="high" />
          )}
          <div className="Blog-wrap Blog-hero-inner">
            <p className="Blog-kicker">{settings.eyebrow}</p>
            <h1 id="Blog-title">{settings.title}</h1>
            <div className="Blog-hero-bottom">
              <p className="Blog-lead">{settings.subtitle}</p>
              {settings.showArchive && (
                <a className="Blog-button" href="#archive">Browse the archive <span aria-hidden="true"></span></a>
              )}
            </div>
          </div>
        </section>
      )}

      {/* {activeSection === "Blog" && settings.showFeature && featureImage && (
        <section className="Blog-wrap Blog-feature" aria-labelledby="feature-title">
          <p className="Blog-kicker">Featured story</p>
          <FeatureTag className="Blog-feature-card" href={featured ? `${basePath}/${featured.slug}` : undefined}>
            <span className="Blog-media">
              <img src={featureImage} alt={settings.featureTitle} />
            </span>
            <div className="Blog-feature-copy">
              {featured && <time dateTime={featured.date}>{featured.date}</time>}
              <h2 id="feature-title">{settings.featureTitle}</h2>
              <p>{settings.featureText}</p>
              {featured && <span className="Blog-more">Read the feature <span aria-hidden="true">â†’</span></span>}
            </div>
          </FeatureTag>
        </section>
      )} */}

      {settings.showArchive && (
        <section className="Blog-wrap Blog-archive" id="archive" aria-labelledby="archive-title">
          <div className="Blog-archive-head">
            <div>
              <p className="Blog-kicker">Explore our content</p>
              <h2 id="archive-title">
                {activeSection === "All" ? "All content" : activeSection === "Blog" ? "The blog" : `${activeSection} archive`}
              </h2>
            </div>
            <input
              className="Blog-search"
              type="search"
              placeholder="Search stories"
              aria-label="Search stories"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setLimit(PAGE_SIZE);
              }}
            />
          </div>

          <div className="Blog-section-switch" role="tablist" aria-label="Content section">
            {["All", "Blog", "Article", "News", "Gallery"].map((section) => (
              <button
                type="button"
                role="tab"
                key={section}
                aria-selected={activeSection === section}
                className={activeSection === section ? "is-active" : ""}
                onClick={() => {
                  setActiveSection(section);
                  setLimit(PAGE_SIZE);
                }}
              >
                {section}
              </button>
            ))}
          </div>

          {matches.length > 0 ? (
            activeSection === "Gallery" ? (
              <div className="Blog-gallery-grid">
                {matches.slice(0, limit).map((article) => (
                  <button
                    type="button"
                    className="Blog-gallery-card"
                    aria-label={`Open ${article.title} photo album`}
                    onClick={() => {
                      setGalleryImageIndex(0);
                      setOpenGallery(article);
                    }}
                    key={article.id}
                  >
                    <img src={article.galleryImages?.[0] || article.image} alt="" loading="lazy" />
                    <span className="Blog-gallery-card-title">{article.title}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="Blog-list">
                {matches.slice(0, limit).map((article, index) => (
                  <ArticleCard article={article} index={index} basePath={basePath} key={article.id} />
                ))}
              </div>
            )
          ) : (
            <p className="Blog-empty">
              {activeSection === "All"
                ? "No content matches your search."
                : `No ${activeSection.toLowerCase()} content matches your search.`}
            </p>
          )}

          {matches.length > limit && (
            <button type="button" className="Blog-outline" onClick={() => setLimit(limit + PAGE_SIZE)}>
              Load more stories
            </button>
          )}
        </section>
      )}

      {openGallery && (
        <div
          className="Blog-gallery-dialog-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpenGallery(null);
          }}
        >
          <section
            className="Blog-gallery-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-dialog-title"
          >
            <div className="Blog-gallery-dialog-header">
              <div>
                <p className="Blog-kicker">Photo album</p>
                <h2 id="gallery-dialog-title">{openGallery.title}</h2>
              </div>
              <button type="button" className="Blog-gallery-dialog-close" onClick={() => setOpenGallery(null)}>
                Close album
              </button>
            </div>
            <div className="Blog-gallery-viewer">
              {openGalleryImages.length > 1 && (
                <button
                  type="button"
                  className="Blog-gallery-viewer-control"
                  aria-label="Previous photo"
                  onClick={() => setGalleryImageIndex((index) => (index - 1 + openGalleryImages.length) % openGalleryImages.length)}
                >
                  <span aria-hidden="true">‹</span>
                </button>
              )}
              {openGalleryImages[galleryImageIndex] && (
                <img
                  src={openGalleryImages[galleryImageIndex]}
                  alt={`${openGallery.title}, photo ${galleryImageIndex + 1} of ${openGalleryImages.length}`}
                />
              )}
              {openGalleryImages.length > 1 && (
                <button
                  type="button"
                  className="Blog-gallery-viewer-control"
                  aria-label="Next photo"
                  onClick={() => setGalleryImageIndex((index) => (index + 1) % openGalleryImages.length)}
                >
                  <span aria-hidden="true">›</span>
                </button>
              )}
            </div>
            {openGalleryImages.length > 1 && (
              <p className="Blog-gallery-counter" aria-live="polite">
                Photo {galleryImageIndex + 1} of {openGalleryImages.length}
              </p>
            )}
            <a className="Blog-gallery-read" href={`${basePath}/${openGallery.slug}`}>
              Read article
            </a>
          </section>
        </div>
      )}

      <Footer />
    </main>
  );
}