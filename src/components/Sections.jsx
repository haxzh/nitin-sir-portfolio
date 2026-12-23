import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Building2, GraduationCap, Globe2, MapPin, Blocks, ChartNoAxesCombined, ShieldCheck, Award, X, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import {
  pillars, ventures, canadaProjects, indiaProjects, uaeProjects, academyPrograms,
  hospitalityBrands, hubs, impactInitiatives, awards, articles, gallery
} from "../data/portfolioData";

function Reveal({ children, className = "" }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, ease: "easeOut" }}>{children}</motion.div>;
}

export function About() {
  return <section className="about-section section-pad" id="about">
    <Reveal className="about-photo"><img src="https://www.nittinka.com/images/Nitinsir.png" alt="Dr. Nittin K.A." loading="lazy" /><span>THE LEGACY · 01</span></Reveal>
    <Reveal className="about-copy"><SectionHeading eyebrow="THE VISIONARY BEHIND ONEX GROUP" title={<>A journey of vision,<br /><em>leadership & excellence.</em></>} />
      <p className="lead-copy">Dr. Nittin K.A. is an entrepreneur and global business leader with a career spanning more than two decades.</p>
      <p>ONEX Group was founded in Canada with a vision to create a globally trusted enterprise built on excellence, innovation and long-term value. The group reports operations in more than 10 countries, with major presence in Canada, India and the UAE.</p>
      <p>His work brings together three core pillars — Real Estate, Education and Hospitality — with an emphasis on trust, integrity, opportunity and value that lasts.</p>
      <a className="text-link gold-link" href="https://www.nittinka.com/about" target="_blank" rel="noreferrer">Read the full biography <ExternalLink size={15} /></a>
      <div className="about-stats"><div><strong>20<span>+</span></strong><small>Years of experience</small></div><div><strong>10<span>+</span></strong><small>Countries in reported reach</small></div><div><strong>03</strong><small>Core business pillars</small></div></div>
    </Reveal>
  </section>;
}

export function Ventures() {
  return <section className="ventures-section section-pad" id="ventures">
    <div className="section-overline"><span>THE GLOBAL ENTERPRISE</span><span>01 — STRATEGIC PORTFOLIO</span></div>
    <SectionHeading eyebrow="ONE X EMPIRE" title={<>One vision.<br /><em>Multiple industries.</em></>} text="A diversified portfolio of global enterprises driving innovation and excellence across Real Estate, Education, Hospitality and beyond." />
    <div className="pillar-grid">{pillars.map((p) => <a className="pillar-card" href={"#" + p.id} key={p.id}><img src={p.image} alt="" loading="lazy" /><div className="image-overlay" /><span className="pillar-number">{p.number}</span><div className="pillar-copy"><small>{p.line}</small><h3>{p.title}</h3><p>{p.description}</p><span className="circle-arrow"><ArrowUpRight size={18} /></span></div></a>)}</div>
    <div className="venture-intro"><div><span className="eyebrow">THE VENTURE NETWORK</span><h3>Distinct strengths.<br /><em>One connected vision.</em></h3></div><p>Explore the ventures and business verticals presented across the ONEX Group ecosystem.</p></div>
    <div className="venture-grid">{ventures.map((v, i) => <a className="venture-row" href={v.target} key={v.name}><span className="venture-no">0{i + 1}</span><div className="venture-thumb"><img src={v.image} alt="" loading="lazy" /></div><div className="venture-text"><h4>{v.name}</h4><small>{v.category}</small><p>{v.description}</p></div><ArrowUpRight className="venture-arrow" size={18} /></a>)}</div>
  </section>;
}

export function GlobalPresence() {
  return <section className="global-section section-pad" id="global">
    <div className="global-heading"><SectionHeading eyebrow="GLOBAL FOOTPRINT" title={<>A worldwide<br /><em>perspective.</em></>} text="Connecting markets, partners and opportunities through a cross-border business ecosystem." /><div className="global-stat"><Globe2 size={26} /><strong>10<span>+</span></strong><small>INTERNATIONAL<br />MARKETS</small></div></div>
    <div className="world-visual"><div className="world-grid" /><div className="world-watermark">ONEX</div><div className="world-point point-dubai"><i /> DUBAI <small>UAE</small></div><div className="world-point point-toronto"><i /> TORONTO <small>CANADA</small></div><div className="world-point point-delhi"><i /> DELHI / NCR <small>INDIA</small></div><div className="world-note">ONE NETWORK · MANY MARKETS</div></div>
    <div className="hub-grid">{hubs.map((hub) => <article className="hub-card" key={hub.city}><span className="hub-code">{hub.code}</span><div><small>{hub.role}</small><h3>{hub.city}</h3><p>{hub.country}</p><span>{hub.detail}</span></div><MapPin size={17} /></article>)}</div>
  </section>;
}

export function RealEstate() {
  const [region, setRegion] = useState("Canada");
  return <section className="realestate-section section-pad" id="real-estate">
    <Reveal className="realestate-top"><div><span className="eyebrow">01 / REAL ESTATE & DEVELOPMENT</span><h2>Shaping spaces.<br /><em>Creating value.</em></h2></div><p>Property development, residential communities and strategic real estate opportunities across Canada, India and the UAE.</p></Reveal>
    <div className="realestate-feature"><img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90" alt="Contemporary city architecture" loading="lazy" /><div><span>ONEX DEVELOPMENT · ONEX PROPERTIES</span><h3>Built around<br />long-term value.</h3><p>Real estate development and advisory services across the property lifecycle, from feasibility to investment strategy.</p><a href="#contact">Discuss a partnership <ArrowUpRight size={16} /></a></div></div>
    <div className="project-browser"><div className="project-browser-head"><div><span className="eyebrow">SELECTED DEVELOPMENTS</span><h3>Across <em>markets.</em></h3></div><div className="region-tabs">{["Canada", "India", "UAE"].map((name) => <button type="button" onClick={() => setRegion(name)} className={region === name ? "active" : ""} key={name}>{name}</button>)}</div></div>
      {region === "Canada" && <div className="canada-list">{canadaProjects.map((name, i) => <div className="project-line" key={name}><span>CA / {String(i + 1).padStart(2, "0")}</span><strong>{name}</strong><Building2 size={15} /></div>)}</div>}
      {region === "India" && <div className="project-cards">{indiaProjects.map((p) => <article className="project-card" key={p.name}><span>INDIA · RESIDENTIAL</span><h4>{p.name}</h4><p>{p.location}</p><b>{p.status}</b><small>{p.detail}</small></article>)}</div>}
      {region === "UAE" && <div className="project-cards">{uaeProjects.map((p) => <article className="project-card" key={p.name}><span>UAE · DEVELOPMENT</span><h4>{p.name}</h4><p>{p.location}</p><b>{p.status}</b><small>{p.detail}</small></article>)}</div>}
    </div>
  </section>;
}

export function Education() {
  return <section className="education-section section-pad" id="education">
    <div className="education-image"><img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1500&q=85" alt="Students learning together" loading="lazy" /><div><span>02 / EDUCATION</span><h3>Knowledge opens<br /><em>new horizons.</em></h3><p>ONEX Academy · Vocatech</p></div></div>
    <div className="education-content"><SectionHeading eyebrow="EDUCATION · FUTURE SKILLS" title={<>Empowering the<br /><em>next generation.</em></>} text="Global learning opportunities, practical knowledge and future-ready skills that connect education with opportunity." />
      <div className="education-brands"><div><GraduationCap /><strong>ONEX ACADEMY</strong><small>Professional learning programmes</small></div><div><span className="vocatech-mark">V.</span><strong>VOCATECH</strong><small>AI-driven learning & transformation</small></div></div>
      <div className="education-stats"><div><strong>180+</strong><small>Participants trained in 2025</small></div><div><strong>10+</strong><small>Batches completed</small></div></div>
      <span className="eyebrow">FEATURED PROGRAMMES</span><div className="program-list">{academyPrograms.map((p, i) => <article className="program-row" key={p.name}><span>0{i + 1}</span><div><h5>{p.name}</h5><p>{p.detail}</p><small>{p.duration} · {p.level}</small></div><ArrowUpRight size={17} /></article>)}</div>
      <p className="fine-print">Programme formats and outcomes are summarised from the official ONEX Ventures website.</p>
    </div>
  </section>;
}

export function Hospitality() {
  return <section className="hospitality-section section-pad" id="hospitality">
    <SectionHeading eyebrow="03 / HOSPITALITY" title={<>Experiences that<br /><em>stay with you.</em></>} text="A hospitality portfolio bringing together hotels, dining and entertainment experiences." />
    <div className="hospitality-feature"><img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=90" alt="Resort pool and hotel architecture" loading="lazy" /><div><span>SEVEN SEAS HOTEL · DUBAI</span><h3>Hospitality,<br /><em>reimagined.</em></h3><p>The official ventures page describes a four-star Dubai hotel with 317 rooms, five dining outlets, a pool, banquet facilities and a club.</p></div></div>
    <div className="hospitality-grid">{hospitalityBrands.map((b, i) => <article className="hospitality-item" key={b.name}><img src={b.image} alt="" loading="lazy" /><span>0{i + 1}</span><div><h4>{b.name}</h4><small>{b.location}</small></div></article>)}</div>
    <p className="fine-print">Brand names and locations are reproduced from the official ventures portfolio. Individual property details should be confirmed before publication.</p>
  </section>;
}

export function Innovation() {
  return <section className="innovation-section section-pad" id="innovation">
    <div className="innovation-copy"><SectionHeading eyebrow="BUSINESS SERVICES · TECHNOLOGY" title={<>Where enterprise<br /><em>meets innovation.</em></>} text="A portfolio of advisory services and technology-led concepts that support business growth and modern property markets." />
      <div className="innovation-list"><div><Blocks /><span><strong>BPTX · REAL ESTATE TOKENISATION</strong><small>Blockchain-powered fractional ownership concepts and a digital property marketplace. The source website describes illustrative returns as projections, not guarantees.</small></span></div><div><ChartNoAxesCombined /><span><strong>STRATEGIC CONSULTING</strong><small>Feasibility studies, highest-and-best-use analysis, competitive market research and portfolio optimisation.</small></span></div><div><ShieldCheck /><span><strong>GLOBAL BUSINESS SERVICES</strong><small>Marketing, global events, advisory and cross-border business support.</small></span></div></div>
      <a className="text-link gold-link" href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer">Explore the ventures <ExternalLink size={15} /></a>
    </div>
    <div className="innovation-visual"><div className="innovation-ring ring-one" /><div className="innovation-ring ring-two" /><div className="innovation-core"><b>BPTX</b><small>PROPERTY<br />TECHNOLOGY</small></div><span>DIGITAL · CONNECTED · GLOBAL</span></div>
  </section>;
}

export function Foundation() {
  return <section className="foundation-section section-pad" id="foundation">
    <div className="foundation-heading"><SectionHeading eyebrow="ONEX FOUNDATION · SOCIAL IMPACT" title={<>Progress measured<br /><em>in people.</em></>} text="The foundation initiatives shared on the official website focus on education, healthcare access, inclusion and community opportunity." /><p>A legacy is not only what is built. It is also the lives supported along the way.</p></div>
    <div className="impact-grid">{impactInitiatives.map((item, i) => <article className="impact-card" key={item.title}><div className="impact-image"><img src={item.image} alt="" loading="lazy" /><span>0{i + 1}</span></div><div><small>{item.category}</small><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div>
  </section>;
}

export function Awards() {
  return <section className="awards-section section-pad" id="awards">
    <div className="awards-heading"><SectionHeading eyebrow="INTERNATIONAL RECOGNITION" title={<>A record of<br /><em>recognition.</em></>} text="Selected awards and recognitions listed in the official portfolio." /><div className="award-seal"><Award size={30} /><span>EXCELLENCE<br />RECOGNISED</span></div></div>
    <div className="award-timeline">{awards.map((a) => <article className="award-entry" key={a.year}><span className="award-year">{a.year}</span><div><span>INTERNATIONAL RECOGNITION</span><h3>{a.title}</h3><p>{a.detail}</p></div><ArrowUpRight size={18} /></article>)}</div>
    <p className="fine-print">Awards are listed as published by the official website. Supporting certificates and event records should be checked before formal reuse.</p>
  </section>;
}

export function Insights() {
  return <section className="insights-section section-pad" id="insights">
    <div className="insights-heading"><SectionHeading eyebrow="GLOBAL INSIGHTS · THE GAZETTE" title={<>Ideas for a<br /><em>changing world.</em></>} text="Business insights, leadership perspectives and global-market themes published on the official Gazette." /><a className="text-link gold-link" href="https://www.nittinka.com/blog" target="_blank" rel="noreferrer">Visit the Gazette <ExternalLink size={15} /></a></div>
    <div className="article-grid">{articles.map((a, i) => <a className="article-card" href="https://www.nittinka.com/blog" target="_blank" rel="noreferrer" key={a.title}><div><span>{a.category}</span><time>{a.date}</time></div><h3>{a.title}</h3><div className="article-link"><span>READ INSIGHT</span><ArrowUpRight size={17} /></div></a>)}</div>
  </section>;
}

export function Gallery() {
  const [active, setActive] = useState(null);
  return <section className="gallery-section section-pad" id="gallery">
    <div className="gallery-heading"><SectionHeading eyebrow="MOMENTS & MILESTONES" title={<>The work. The people.<br /><em>The journey.</em></>} text="A visual selection representing leadership, ventures, learning and community." /><span>SELECTED VISUALS / 06</span></div>
    <div className="gallery-grid">{gallery.map((g, i) => <button type="button" className={"gallery-item gallery-item-" + i} key={g.title} onClick={() => setActive(g)} aria-label={"View " + g.title}><img src={g.image} alt={g.title} loading="lazy" /><span><small>{g.category}</small><strong>{g.title}</strong><ArrowUpRight size={17} /></span></button>)}</div>
    {active && <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}><button type="button" aria-label="Close gallery" onClick={() => setActive(null)}><X /></button><img src={active.image} alt={active.title} /><p>{active.title} · {active.category}</p></div>}
    <p className="fine-print">Business and property images are illustrative editorial imagery unless identified as official portrait photography.</p>
  </section>;
}
