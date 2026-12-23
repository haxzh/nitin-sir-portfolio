import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, ExternalLink, MapPin, Menu, X, Mail
} from "lucide-react";
import {
  profile, pillars, ventures, canadaProjects, indiaProjects, uaeProjects,
  academyPrograms, hospitalityBrands, hubs, impactInitiatives, awards
} from "../data/portfolioData";

const navLinks = [
  ["Profile", "#profile"],
  ["ONEX Group", "#group"],
  ["Ventures", "#ventures"],
  ["Global reach", "#global"],
  ["Recognition", "#recognition"],
];

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  return (
    <header className={scrolled ? "premium-header header-scrolled" : "premium-header"}>
      <a className="header-brand" href="#home" aria-label="Dr. Nittin K.A. home">
        <span className="brand-symbol">N<span>K</span></span>
        <span className="brand-wordmark"><strong>DR. NITTIN K.A.</strong><small>BUILDING GLOBAL LEGACIES</small></span>
      </a>
      <nav className="header-links" aria-label="Main navigation">
        {navLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <a className="header-contact" href="#contact">Start a conversation <ArrowUpRight size={14} /></a>
      <button className="header-menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} aria-label="Mobile navigation">
            {[["Home", "#home"], ...navLinks, ["Contact", "#contact"]].map(([label, href]) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={15} /></a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="premium-hero" id="home">
      <div className="hero-bg-mark" aria-hidden="true">N.</div>
      <div className="hero-copy">
        <div className="hero-kicker"><span /> ENTREPRENEUR · GLOBAL BUSINESS LEADER</div>
        <p className="hero-pretitle">A PERSONAL PROFILE</p>
        <h1>Dr. Nittin<br /><em>K.A.</em></h1>
        <div className="hero-gold-rule" />
        <h2>Vision beyond borders.<br />Leadership with purpose.</h2>
        <p className="hero-summary">Cofounder & CEO of ONEX Group. Building a global business ecosystem across real estate, education and hospitality — grounded in trust, innovation and long-term value.</p>
        <div className="hero-ctas">
          <a className="gold-cta" href="#profile">Explore his journey <ArrowUpRight size={16} /></a>
          <a className="plain-cta" href="#group">Discover ONEX Group</a>
        </div>
        <div className="hero-foot">
          <span>FOUNDED IN CANADA</span><i /><span>GLOBAL PRESENCE · 10+ COUNTRIES</span>
        </div>
      </div>
      <div className="hero-portrait">
        <div className="portrait-frame">
          <img src={profile.portrait} alt="Dr. Nittin K.A., Cofounder and CEO of ONEX Group" fetchPriority="high" />
        </div>
        <div className="portrait-label"><span>01</span><span>THE FOUNDER</span></div>
        <div className="portrait-vertical">VISION · ENTERPRISE · LEGACY</div>
      </div>
      <a className="hero-scroll" href="#profile"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      <div className="hero-bottom-index">DR. NITTIN K.A. <span>—</span> ONEX GROUP</div>
    </section>
  );
}

function ProfileSection() {
  return (
    <section className="profile-section" id="profile">
      <div className="section-meta"><span>01 / THE FOUNDER</span><span>DR. NITTIN K.A.</span></div>
      <div className="profile-layout">
        <Reveal className="profile-heading">
          <span className="section-kicker">A JOURNEY OF VISION</span>
          <h2>Building more<br />than businesses.<br /><em>Building belief.</em></h2>
        </Reveal>
        <Reveal className="profile-body" delay={0.12}>
          <p className="profile-lead">A global outlook shaped by more than two decades of enterprise, leadership and development.</p>
          <p>Dr. Nittin K.A. is a visionary entrepreneur and Cofounder & CEO of ONEX Group. Founded in Canada, ONEX was built around a simple ambition: create a globally trusted enterprise grounded in excellence, innovation and long-term value.</p>
          <p>Today, the group reports a presence in more than 10 countries, with major presence in Canada, India and the UAE. Its work brings together real estate, education and hospitality, with a wider ecosystem of business services and social initiatives.</p>
          <a className="editorial-link" href="https://www.nittinka.com/about" target="_blank" rel="noreferrer">Read the full biography <ExternalLink size={14} /></a>
        </Reveal>
      </div>
      <div className="profile-values">
        <div><span>01</span><strong>Transparency</strong><small>Over promises</small></div>
        <div><span>02</span><strong>Relationships</strong><small>Over transactions</small></div>
        <div><span>03</span><strong>Sustainable growth</strong><small>Over short-term success</small></div>
        <p>“We are not just expanding businesses — we are building a global legacy based on trust, integrity and opportunity.”</p>
      </div>
    </section>
  );
}

function GroupSection() {
  return (
    <section className="group-section" id="group">
      <div className="group-heading">
        <div><span className="section-kicker">02 / THE GLOBAL ENTERPRISE</span><h2>One group.<br /><em>Three pillars.</em></h2></div>
        <p>ONEX Group brings together specialised ventures under one shared vision: creating meaningful opportunities and lasting value across markets.</p>
      </div>
      <div className="pillar-showcase">
        {pillars.map((pillar, index) => (
          <a className={"pillar-panel pillar-panel-" + index} href={index === 0 ? "#projects" : index === 1 ? "#education" : "#hospitality"} key={pillar.id}>
            <img src={pillar.image} alt="" loading="lazy" />
            <div className="pillar-shade" />
            <div className="pillar-topline"><span>{pillar.number}</span><ArrowUpRight size={18} /></div>
            <div className="pillar-bottom"><small>{pillar.line}</small><h3>{pillar.title}</h3><p>{pillar.description}</p></div>
          </a>
        ))}
      </div>
      <div className="group-statement">
        <span>THE ONEX PHILOSOPHY</span>
        <p>Development meets integrity.<br />Education meets opportunity.<br /><em>Business meets responsibility.</em></p>
        <a href="https://www.nittinka.com/" target="_blank" rel="noreferrer">Explore the official profile <ArrowUpRight size={14} /></a>
      </div>
    </section>
  );
}

function VenturesSection() {
  const [active, setActive] = useState(0);
  const selected = ventures[active];
  return (
    <section className="ventures-section" id="ventures">
      <div className="section-meta"><span>03 / STRATEGIC PORTFOLIO</span><span>THE ONEX ECOSYSTEM</span></div>
      <div className="ventures-heading">
        <h2>Independent ventures.<br /><em>Shared ambition.</em></h2>
        <p>Explore the business verticals presented across the ONEX Group ecosystem.</p>
      </div>
      <div className="ventures-explorer">
        <div className="ventures-list" role="tablist" aria-label="ONEX ventures">
          {ventures.map((venture, index) => (
            <button key={venture.name} type="button" role="tab" aria-selected={active === index} className={active === index ? "venture-tab active" : "venture-tab"} onClick={() => setActive(index)}>
              <span>{String(index + 1).padStart(2, "0")}</span><strong>{venture.name}</strong><small>{venture.category}</small><ArrowUpRight size={15} />
            </button>
          ))}
        </div>
        <div className="venture-detail" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div key={selected.name} className="venture-detail-content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
              <img src={selected.image} alt="" loading="lazy" />
              <div className="venture-detail-copy"><span>ONEX VENTURE / {String(active + 1).padStart(2, "0")}</span><h3>{selected.name}</h3><p>{selected.description}</p><a href={selected.target || "#contact"}>Explore this vertical <ArrowRight size={14} /></a></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function GlobalSection() {
  return (
    <section className="global-section" id="global">
      <div className="global-title">
        <span className="section-kicker">04 / GLOBAL FOOTPRINT</span>
        <h2>Local knowledge.<br /><em>Worldwide ambition.</em></h2>
        <p>ONEX connects regional expertise with international opportunity through a network spanning more than 10 markets.</p>
      </div>
      <div className="global-regions">
        {hubs.map((hub, index) => (
          <article className="region-row" key={hub.city}>
            <span className="region-number">0{index + 1}</span>
            <span className="region-code">{hub.code}</span>
            <div className="region-name"><h3>{hub.city}</h3><small>{hub.country}</small></div>
            <div className="region-description"><span>{hub.role}</span><p>{hub.detail}</p></div>
            <MapPin size={17} />
          </article>
        ))}
      </div>
      <div className="global-total"><strong>10<span>+</span></strong><div><b>COUNTRIES</b><small>Reported international reach</small></div><p>Founded in Canada · Major presence in Canada, India and the UAE</p></div>
    </section>
  );
}

function ProjectsSection() {
  const [region, setRegion] = useState("Canada");
  const items = region === "Canada"
    ? canadaProjects.map((name) => ({ name, detail: "Development portfolio · Canada" }))
    : region === "India"
      ? indiaProjects.map((project) => ({ name: project.name, detail: project.location + " · " + project.status }))
      : uaeProjects.map((project) => ({ name: project.name, detail: project.location + " · " + project.status }));
  return (
    <section className="projects-section" id="projects">
      <div className="projects-image">
        <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=90" alt="Architect reviewing a development plan" loading="lazy" />
        <div className="projects-image-overlay" />
        <div className="projects-image-caption"><span>ONEX DEVELOPMENT</span><h3>Spaces that<br />shape tomorrow.</h3></div>
      </div>
      <div className="projects-content">
        <span className="section-kicker">05 / SELECTED DEVELOPMENTS</span>
        <h2>Creating value<br /><em>across markets.</em></h2>
        <p>Selected projects and locations published in the ONEX ventures portfolio.</p>
        <div className="region-tabs" role="tablist" aria-label="Project regions">
          {["Canada", "India", "UAE"].map((name) => <button type="button" role="tab" aria-selected={region === name} className={region === name ? "active" : ""} onClick={() => setRegion(name)} key={name}>{name}</button>)}
        </div>
        <div className="project-list">
          {items.map((item, index) => <div className="project-row" key={item.name}><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{item.name}</strong><small>{item.detail}</small></div><ArrowUpRight size={14} /></div>)}
        </div>
        <a className="editorial-link" href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer">View full ventures portfolio <ExternalLink size={14} /></a>
      </div>
    </section>
  );
}

function EducationHospitality() {
  return (
    <section className="business-sectors">
      <article className="sector-feature" id="education">
        <div className="sector-image"><img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1400&q=85" alt="Students collaborating in a classroom" loading="lazy" /></div>
        <div className="sector-content">
          <span className="section-kicker">06 / EDUCATION · FUTURE SKILLS</span>
          <h2>Knowledge is<br /><em>an investment.</em></h2>
          <p>ONEX Academy and Vocatech focus on practical learning, AI-driven training and industry-ready skills for a global workforce.</p>
          <div className="sector-metrics"><div><strong>180+</strong><small>Participants trained in 2025</small></div><div><strong>10+</strong><small>Batches completed</small></div></div>
          <div className="course-list">{academyPrograms.map((course, index) => <div className="course-row" key={course.name}><span>0{index + 1}</span><div><b>{course.name}</b><small>{course.duration} · {course.level}</small></div><ArrowUpRight size={14} /></div>)}</div>
          <a className="editorial-link" href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer">Explore ONEX Academy <ExternalLink size={14} /></a>
        </div>
      </article>
      <article className="sector-feature sector-reverse" id="hospitality">
        <div className="sector-image"><img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85" alt="Luxury hospitality property" loading="lazy" /></div>
        <div className="sector-content">
          <span className="section-kicker">07 / HOSPITALITY</span>
          <h2>Places to stay.<br /><em>Stories to remember.</em></h2>
          <p>The hospitality portfolio includes hotels, dining and entertainment brands across markets. Seven Seas Hotel in Dubai is described on the official ventures page as a four-star property with 317 rooms and five dining outlets.</p>
          <div className="hospitality-brands">
            {hospitalityBrands.map((brand) => <div key={brand.name}><span>{brand.name}</span><small>{brand.location}</small></div>)}
          </div>
          <a className="editorial-link" href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer">Explore hospitality ventures <ExternalLink size={14} /></a>
        </div>
      </article>
    </section>
  );
}

function ImpactRecognition() {
  return (
    <>
      <section className="impact-section" id="impact">
        <div className="impact-heading"><span className="section-kicker">08 / ONEX FOUNDATION</span><h2>Success is greater<br />when it is <em>shared.</em></h2><p>Community initiatives presented by ONEX Foundation focus on education, healthcare access, inclusion and opportunity.</p></div>
        <div className="impact-layout">
          <div className="impact-lead-image"><img src={impactInitiatives[0].image} alt="Children receiving community support" loading="lazy" /><span>ONE FOR ONE · 10,000+ PAIRS OF SHOES</span></div>
          <div className="impact-list">{impactInitiatives.slice(1).map((initiative, index) => <div key={initiative.title}><span>0{index + 2}</span><div><strong>{initiative.title}</strong><small>{initiative.category}</small><p>{initiative.detail}</p></div></div>)}</div>
        </div>
      </section>
      <section className="recognition-section" id="recognition">
        <div className="recognition-heading"><span className="section-kicker">09 / INTERNATIONAL RECOGNITION</span><h2>Recognition earned.<br /><em>Responsibility carried.</em></h2><p>Selected awards and recognitions listed in the official portfolio.</p></div>
        <div className="recognition-list">
          {awards.map((award, index) => <article key={award.year}><span>0{index + 1}</span><strong>{award.year}</strong><div><h3>{award.title}</h3><p>{award.detail}</p></div><ArrowUpRight size={16} /></article>)}
        </div>
      </section>
    </>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [notice, setNotice] = useState("");
  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setNotice("Please complete all fields before continuing.");
      return;
    }
    const subject = encodeURIComponent("Business enquiry from " + form.name);
    const body = encodeURIComponent("Name: " + form.name + "\nEmail: " + form.email + "\n\n" + form.message);
    window.location.href = "mailto:contact@drnittin.com?subject=" + subject + "&body=" + body;
    setNotice("Your email application will open with the enquiry prepared. Please send it from your email client.");
  };
  return (
    <section className="contact-section" id="contact">
      <div className="contact-main">
        <span className="section-kicker">LET'S CONNECT</span>
        <h2>Every great partnership<br />starts with <em>a conversation.</em></h2>
        <p>For business partnerships, global developments and professional enquiries, connect with the ONEX team.</p>
        <a href="mailto:contact@drnittin.com" className="contact-email"><Mail size={17} /> contact@drnittin.com <ArrowUpRight size={15} /></a>
        <div className="contact-location"><MapPin size={16} /><span>GLOBAL HEADQUARTERS<br /><strong>Dubai, UAE</strong></span></div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <span>BUSINESS ENQUIRY</span>
        <label>Name<input name="name" value={form.name} onChange={handleChange} placeholder="Your name" autoComplete="name" /></label>
        <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Your email" autoComplete="email" /></label>
        <label>Message<textarea name="message" rows="4" value={form.message} onChange={handleChange} placeholder="How can we work together?" /></label>
        <button type="submit" className="gold-cta">Prepare enquiry <ArrowUpRight size={15} /></button>
        {notice && <p className="form-notice" role="status">{notice}</p>}
        <small>This form prepares an email in your mail app. It does not submit directly to a server.</small>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="premium-footer">
      <div className="footer-brand-block"><span className="footer-monogram">N<span>K</span></span><div><strong>DR. NITTIN K.A.</strong><small>BUILDING GLOBAL LEGACIES</small></div><a href="#home">BACK TO TOP <ArrowUpRight size={13} /></a></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} DR. NITTIN K.A. PERSONAL BRAND. ALL RIGHTS RESERVED.</span><span>COFOUNDER & CEO · ONEX GROUP</span><a href="https://www.nittinka.com/" target="_blank" rel="noreferrer">OFFICIAL WEBSITE <ExternalLink size={12} /></a></div>
    </footer>
  );
}

export default function ExecutiveSite() {
  return (
    <>
      <a className="skip-link" href="#profile">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <ProfileSection />
        <GroupSection />
        <VenturesSection />
        <GlobalSection />
        <ProjectsSection />
        <EducationHospitality />
        <ImpactRecognition />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
