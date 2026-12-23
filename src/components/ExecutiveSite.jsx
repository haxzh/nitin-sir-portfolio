import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, ExternalLink, MapPin, Menu, X, Mail
} from "lucide-react";
import {
  profile, pillars, ventures, canadaProjects, indiaProjects, uaeProjects,
  academyPrograms, hospitalityBrands, hubs, impactInitiatives, awards
} from "../data/portfolioData";

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.13 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 35);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("site-menu-open", open);
    return () => document.body.classList.remove("site-menu-open");
  }, [open]);

  const links = [["Profile", "#profile"], ["ONEX Group", "#group"], ["Ventures", "#ventures"], ["Projects", "#projects"], ["Impact", "#impact"]];

  return (
    <header className={scrolled ? "lux-header is-scrolled" : "lux-header"}>
      <a className="lux-brand" href="#home" aria-label="Dr. Nittin K.A. home" onClick={() => setOpen(false)}>
        <span className="lux-monogram">N<span>K</span></span>
        <span className="lux-brand-text"><strong>DR. NITTIN K.A.</strong><small>BUILDING GLOBAL LEGACIES</small></span>
      </a>
      <nav className="lux-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
      </nav>
      <a className="lux-header-cta" href="#contact">Enquire <ArrowUpRight size={14} /></a>
      <button type="button" className="lux-menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav className="lux-mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .22 }} aria-label="Mobile navigation">
            {[["Home", "#home"], ...links, ["Global presence", "#global"], ["Recognition", "#recognition"], ["Contact", "#contact"]].map(([label, href]) => (
              <a href={href} key={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={15} /></a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="lux-hero" id="home">
      <div className="hero-content-lux">
        <div className="hero-overline"><span /> ENTREPRENEUR · COFOUNDER & CEO · GLOBAL LEADER</div>
        <p className="hero-intro-label">A PERSONAL PROFILE</p>
        <h1>Dr. Nittin<br /><em>K.A.</em></h1>
        <div className="hero-rule" />
        <p className="hero-statement">Building global legacies<br />through visionary leadership.</p>
        <p className="hero-copy-lux">A global business leader shaping opportunities across real estate, education and hospitality — connecting people, markets and ideas through ONEX Group.</p>
        <div className="hero-action-row">
          <a className="lux-button" href="#profile">Explore his story <ArrowUpRight size={15} /></a>
          <a className="lux-text-link" href="#group">Discover ONEX Group <ArrowRight size={14} /></a>
        </div>
        <div className="hero-footnote-lux"><span>FOUNDED IN CANADA</span><i /><span>10+ INTERNATIONAL MARKETS</span></div>
      </div>
      <div className="hero-image-lux">
        <div className="hero-image-backdrop" />
        <img src={profile.portrait} alt="Dr. Nittin K.A., Cofounder and CEO of ONEX Group" fetchPriority="high" />
        <div className="hero-image-caption"><span>01</span><span>THE FOUNDER</span></div>
        <div className="hero-image-side">VISION · ENTERPRISE · LEGACY</div>
      </div>
      <div className="hero-bottom"><a href="#profile">SCROLL TO EXPLORE <ArrowDown size={13} /></a><span>ONEX GROUP · GLOBAL BUSINESS ECOSYSTEM</span><span>01 / 09</span></div>
    </section>
  );
}

function ProfileSection() {
  return (
    <section className="profile-lux" id="profile">
      <div className="lux-section-label"><span>01 / THE FOUNDER</span><span>DR. NITTIN K.A.</span></div>
      <div className="profile-lux-grid">
        <Reveal className="profile-title">
          <span className="small-gold-label">THE VISIONARY BEHIND ONEX GROUP</span>
          <h2>Business is the platform.<br /><em>Legacy is the purpose.</em></h2>
        </Reveal>
        <Reveal className="profile-narrative" delay={.12}>
          <p className="profile-lead">A journey shaped by more than two decades of entrepreneurship, leadership and global development.</p>
          <p>Dr. Nittin K.A. is Cofounder & CEO of ONEX Group, founded in Canada with a vision to create a globally trusted enterprise built on excellence, innovation and long-term value.</p>
          <p>The group reports a presence in more than 10 countries, with major presence in Canada, India and the UAE. Its work brings together real estate, education and hospitality, alongside a wider network of business ventures.</p>
          <a className="gold-underline" href="https://www.nittinka.com/about" target="_blank" rel="noreferrer">Explore the full biography <ExternalLink size={13} /></a>
        </Reveal>
      </div>
      <div className="profile-principles">
        <div><span>01</span><strong>Transparency</strong><small>Over promises</small></div>
        <div><span>02</span><strong>Relationships</strong><small>Over transactions</small></div>
        <div><span>03</span><strong>Sustainable growth</strong><small>Over short-term success</small></div>
        <blockquote>“Building opportunities, empowering individuals and creating long-term value.”</blockquote>
      </div>
    </section>
  );
}

function GroupSection() {
  return (
    <section className="group-lux" id="group">
      <div className="group-lux-heading">
        <div><span className="small-gold-label">02 / THE GLOBAL ENTERPRISE</span><h2>One vision.<br /><em>Three core pillars.</em></h2></div>
        <p>ONEX Group is a diversified business ecosystem focused on excellence, innovation and sustainable global growth.</p>
      </div>
      <div className="pillar-lux-grid">
        {pillars.map((pillar, index) => (
          <a className={"pillar-lux pillar-lux-" + index} href={index === 0 ? "#projects" : index === 1 ? "#education" : "#hospitality"} key={pillar.id}>
            <img src={pillar.image} alt="" loading="lazy" />
            <div className="pillar-lux-overlay" />
            <span className="pillar-lux-number">{pillar.number} / 03</span>
            <div className="pillar-lux-info"><small>{pillar.line}</small><h3>{pillar.title}</h3><p>{pillar.description}</p></div>
            <ArrowUpRight className="pillar-lux-arrow" size={18} />
          </a>
        ))}
      </div>
      <div className="group-lux-signoff"><span>THE ONEX PHILOSOPHY</span><p>Development meets integrity. Education meets opportunity. <em>Business meets responsibility.</em></p><a href="https://www.nittinka.com/" target="_blank" rel="noreferrer">Visit official website <ExternalLink size={13} /></a></div>
    </section>
  );
}

function VenturesSection() {
  const [active, setActive] = useState(0);
  const venture = ventures[active];
  return (
    <section className="ventures-lux" id="ventures">
      <div className="lux-section-label"><span>03 / STRATEGIC PORTFOLIO</span><span>THE ONEX ECOSYSTEM</span></div>
      <div className="ventures-lux-heading"><h2>A portfolio built<br />for <em>what comes next.</em></h2><p>Explore the ventures and business verticals presented across the ONEX Group ecosystem.</p></div>
      <div className="venture-lux-browser">
        <div className="venture-lux-list" role="tablist" aria-label="ONEX ventures">
          {ventures.map((item, index) => (
            <button type="button" role="tab" aria-selected={active === index} className={active === index ? "venture-lux-tab active" : "venture-lux-tab"} key={item.name} onClick={() => setActive(index)}>
              <span>{String(index + 1).padStart(2, "0")}</span><strong>{item.name}</strong><small>{item.category}</small><ArrowUpRight size={14} />
            </button>
          ))}
        </div>
        <div className="venture-lux-showcase" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div key={venture.name} className="venture-lux-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }}>
              <img src={venture.image} alt="" loading="lazy" />
              <div className="venture-lux-panel-copy"><span>ONEX VENTURE / {String(active + 1).padStart(2, "0")}</span><h3>{venture.name}</h3><p>{venture.description}</p><a href={venture.target || "#contact"}>Explore this venture <ArrowRight size={14} /></a></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function GlobalSection() {
  return (
    <section className="global-lux" id="global">
      <div className="global-lux-head"><span className="small-gold-label">04 / GLOBAL FOOTPRINT</span><h2>Local understanding.<br /><em>International ambition.</em></h2><p>Founded in Canada, ONEX Group connects regional expertise with international opportunities across more than 10 markets.</p></div>
      <div className="global-lux-locations">
        {hubs.map((hub, index) => (
          <article className="global-lux-location" key={hub.city}>
            <span className="location-index">0{index + 1}</span>
            <span className="location-code">{hub.code}</span>
            <div><small>{hub.role}</small><h3>{hub.city}</h3><p>{hub.country}</p><span>{hub.detail}</span></div>
            <MapPin size={17} />
          </article>
        ))}
      </div>
      <div className="global-lux-summary"><strong>10<sup>+</sup></strong><span>COUNTRIES IN REPORTED GLOBAL REACH</span><i /><p>Canada · United Arab Emirates · India</p></div>
    </section>
  );
}

function ProjectsSection() {
  const [region, setRegion] = useState("Canada");
  const items = region === "Canada"
    ? canadaProjects.map((name) => ({ name, detail: "Development portfolio · Canada" }))
    : region === "India"
      ? indiaProjects.map((item) => ({ name: item.name, detail: item.location + " · " + item.status }))
      : uaeProjects.map((item) => ({ name: item.name, detail: item.location + " · " + item.status }));

  return (
    <section className="projects-lux" id="projects">
      <div className="projects-lux-photo"><img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=90" alt="Modern architectural development" loading="lazy" /><div><span>ONEX DEVELOPMENT</span><h3>Shaping the places<br />of tomorrow.</h3></div></div>
      <div className="projects-lux-content"><span className="small-gold-label">05 / REAL ESTATE & DEVELOPMENT</span><h2>Creating value<br /><em>across markets.</em></h2><p>Selected projects and locations listed in the official ONEX ventures portfolio.</p>
        <div className="projects-tabs" role="tablist" aria-label="Project regions">{["Canada", "India", "UAE"].map((name) => <button type="button" role="tab" aria-selected={region === name} className={region === name ? "active" : ""} onClick={() => setRegion(name)} key={name}>{name}</button>)}</div>
        <div className="projects-lux-list">{items.map((item, index) => <div className="projects-lux-row" key={item.name}><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{item.name}</strong><small>{item.detail}</small></div><ArrowUpRight size={14} /></div>)}</div>
        <a className="gold-underline" href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer">View official ventures portfolio <ExternalLink size={13} /></a>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="education-lux" id="education">
      <div className="education-lux-image"><img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1400&q=85" alt="Professional education environment" loading="lazy" /><span>06 / EDUCATION</span><div><small>ONEX ACADEMY · VOCATECH</small><h3>Knowledge is<br /><em>an investment.</em></h3></div></div>
      <div className="education-lux-content"><span className="small-gold-label">EDUCATION · FUTURE SKILLS</span><h2>Equip people<br />for <em>what's next.</em></h2><p>ONEX Academy and Vocatech focus on practical learning, AI-driven training and industry-ready skills for a global workforce.</p>
        <div className="education-lux-stats"><div><strong>180<sup>+</sup></strong><small>PARTICIPANTS TRAINED IN 2025</small></div><div><strong>10<sup>+</sup></strong><small>BATCHES COMPLETED</small></div></div>
        <div className="education-lux-courses">{academyPrograms.map((course, index) => <div key={course.name}><span>0{index + 1}</span><div><strong>{course.name}</strong><small>{course.duration} · {course.level}</small></div><ArrowUpRight size={14} /></div>)}</div>
        <a className="gold-underline" href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer">Explore ONEX Academy <ExternalLink size={13} /></a>
      </div>
    </section>
  );
}

function HospitalitySection() {
  return (
    <section className="hospitality-lux" id="hospitality">
      <div className="hospitality-lux-heading"><div><span className="small-gold-label">07 / HOSPITALITY</span><h2>More than a stay.<br /><em>A lasting experience.</em></h2></div><p>The hospitality portfolio brings together hotels, dining and entertainment brands across markets.</p></div>
      <div className="hospitality-lux-feature"><img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=90" alt="Luxury hotel and hospitality environment" loading="lazy" /><div><span>FEATURED PROPERTY · DUBAI, UAE</span><h3>Seven Seas<br />Hotel</h3><p>Four-star hotel · 317 rooms · Five dining outlets</p><small>Also listed in the portfolio: Al Bustan Hotel, Nesrine Hammamet, Geoffrey's Resto Bar, Rockafellas Club, OVO English Club, Nafas Al Balad, Salt Restaurant and Express Punjabi Dhaba.</small></div></div>
      <div className="hospitality-lux-strip">{hospitalityBrands.map((brand, index) => <div key={brand.name}><span>0{index + 1}</span><strong>{brand.name}</strong><small>{brand.location}</small></div>)}</div>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="impact-lux" id="impact">
      <div className="impact-lux-heading"><span className="small-gold-label">08 / ONEX FOUNDATION</span><h2>Success is greater<br />when it is <em>shared.</em></h2><p>Initiatives published by ONEX Foundation centre on education, healthcare access, inclusion and opportunity.</p></div>
      <div className="impact-lux-feature"><div className="impact-lux-image"><img src={impactInitiatives[0].image} alt="Community support initiative" loading="lazy" /><span>ONE FOR ONE · 10,000+ PAIRS OF SHOES</span></div><div className="impact-lux-quote"><span>THE PURPOSE BEHIND THE PROGRESS</span><h3>Growth should<br />reach <em>everyone.</em></h3><p>From shoe donations and scholarships to health camps, digital literacy, blood donation and support for athletes, the foundation's initiatives aim to create pathways for communities.</p></div></div>
      <div className="impact-lux-list">{impactInitiatives.slice(1).map((item, index) => <div key={item.title}><span>0{index + 2}</span><div><strong>{item.title}</strong><small>{item.category}</small><p>{item.detail}</p></div></div>)}</div>
    </section>
  );
}

function RecognitionSection() {
  return (
    <section className="recognition-lux" id="recognition">
      <div className="recognition-lux-head"><span className="small-gold-label">09 / INTERNATIONAL RECOGNITION</span><h2>Milestones that<br /><em>mark the journey.</em></h2><p>Selected awards and recognitions listed in the official portfolio.</p></div>
      <div className="recognition-lux-list">{awards.map((award, index) => <article key={award.year}><span>0{index + 1}</span><strong>{award.year}</strong><div><h3>{award.title}</h3><p>{award.detail}</p></div><ArrowUpRight size={15} /></article>)}</div>
      <a className="gold-underline" href="https://www.nittinka.com/" target="_blank" rel="noreferrer">Explore official profile <ExternalLink size={13} /></a>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [notice, setNotice] = useState("");
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setNotice("Please complete all fields.");
      return;
    }
    const subject = encodeURIComponent("Business enquiry from " + form.name);
    const body = encodeURIComponent("Name: " + form.name + "\nEmail: " + form.email + "\n\n" + form.message);
    window.location.href = "mailto:contact@drnittin.com?subject=" + subject + "&body=" + body;
    setNotice("Your email application will open with the enquiry prepared. Please send it from your email client.");
  };

  return (
    <section className="contact-lux" id="contact">
      <div className="contact-lux-copy"><span className="small-gold-label">LET'S CONNECT</span><h2>Begin a conversation.<br /><em>Build something lasting.</em></h2><p>For business partnerships, global developments and professional enquiries, connect with the ONEX team.</p><a href="mailto:contact@drnittin.com" className="contact-lux-email"><Mail size={16} /> contact@drnittin.com <ArrowUpRight size={14} /></a><div className="contact-lux-location"><MapPin size={15} /><span>GLOBAL HEADQUARTERS<br /><strong>Dubai, United Arab Emirates</strong></span></div></div>
      <form className="contact-lux-form" onSubmit={submit}><span>BUSINESS ENQUIRY</span><label>Your name<input name="name" value={form.name} onChange={update} placeholder="Full name" autoComplete="name" /></label><label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" /></label><label>Message<textarea name="message" rows="4" value={form.message} onChange={update} placeholder="How can we work together?" /></label><button type="submit" className="lux-button">Prepare enquiry <ArrowUpRight size={15} /></button>{notice && <p className="contact-notice" role="status">{notice}</p>}<small>This form prepares an email in your mail application. It does not submit to a website server.</small></form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="lux-footer"><div className="footer-upper"><a href="#home" className="footer-monogram">N<span>K</span></a><div><strong>DR. NITTIN K.A.</strong><small>BUILDING GLOBAL LEGACIES</small></div><p>Visionary entrepreneur · Cofounder & CEO, ONEX Group</p><a href="https://www.nittinka.com/" target="_blank" rel="noreferrer">OFFICIAL WEBSITE <ExternalLink size={12} /></a></div><div className="footer-lower"><span>© {new Date().getFullYear()} DR. NITTIN K.A. PERSONAL BRAND. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP <ArrowUpRight size={12} /></a></div></footer>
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
        <EducationSection />
        <HospitalitySection />
        <ImpactSection />
        <RecognitionSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
