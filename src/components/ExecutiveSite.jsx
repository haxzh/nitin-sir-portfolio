import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, MapPin, Globe2,
  Building2, GraduationCap, Hotel, HeartHandshake, Award, Mail,
  ExternalLink, ChevronRight, Plus
} from "lucide-react";
import {
  profile, pillars, ventures, canadaProjects, indiaProjects, uaeProjects,
  academyPrograms, hospitalityBrands, hubs, impactInitiatives, awards
} from "../data/portfolioData";

const navItems = [
  ["Profile", "#profile"],
  ["Ventures", "#ventures"],
  ["Global reach", "#global"],
  ["Impact", "#impact"],
  ["Recognition", "#recognition"],
];

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-is-open", open);
    return () => document.body.classList.remove("nav-is-open");
  }, [open]);

  return (
    <header className={scrolled ? "executive-nav nav-solid" : "executive-nav"}>
      <a href="#home" className="nav-brand" onClick={() => setOpen(false)}>
        <span className="nav-monogram">N<span>K</span></span>
        <span><strong>DR. NITTIN K.A.</strong><small>BUILDING GLOBAL LEGACIES</small></span>
      </a>
      <nav className="desktop-links" aria-label="Main navigation">
        {navItems.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
      </nav>
      <a className="nav-inquiry" href="#contact">Business enquiries <ArrowUpRight size={14} /></a>
      <button className="nav-mobile-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-drawer" initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }} transition={{ duration: 0.28 }} aria-label="Mobile navigation">
            <span className="drawer-kicker">EXPLORE THE PORTFOLIO</span>
            {[["Home", "#home"], ...navItems, ["Projects", "#projects"], ["Education", "#education"], ["Hospitality", "#hospitality"], ["Contact", "#contact"]].map(([label, href]) => (
              <a href={href} key={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={16} /></a>
            ))}
            <small>DR. NITTIN K.A. · ONEX GROUP</small>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="exec-hero" id="home">
      <div className="hero-noise" />
      <div className="hero-giant-type" aria-hidden="true">ONEX</div>
      <div className="hero-copy">
        <span className="eyebrow-line"><i /> ENTREPRENEURSHIP · LEADERSHIP · GLOBAL VISION</span>
        <p className="hero-name">DR. NITTIN K.A.</p>
        <h1>Building a<br /><em>global legacy.</em></h1>
        <p className="hero-intro">A visionary entrepreneur shaping opportunities across real estate, education and hospitality — connecting people, markets and ideas through ONEX Group.</p>
        <div className="hero-buttons">
          <a className="gold-button" href="#profile">Discover his story <ArrowUpRight size={16} /></a>
          <a className="quiet-link" href="#ventures">Explore the ventures <ArrowRight size={15} /></a>
        </div>
        <div className="hero-signature">
          <span>COFOUNDER & CEO</span><i /><span>ONEX GROUP</span><i /><span>GLOBAL BUSINESS LEADER</span>
        </div>
      </div>
      <div className="hero-portrait-shell">
        <div className="portrait-orbit orbit-one" />
        <div className="portrait-orbit orbit-two" />
        <img src={profile.portrait} alt="Dr. Nittin K.A., Cofounder and CEO of ONEX Group" fetchPriority="high" />
        <div className="portrait-vertical">VISION · AMBITION · LEGACY</div>
        <div className="portrait-stamp"><span>NK</span><small>GLOBAL<br />LEADERSHIP</small></div>
      </div>
      <div className="hero-bottomline">
        <a href="#profile"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        <span className="hero-bottomnote">A DIVERSIFIED BUSINESS ECOSYSTEM</span>
        <span className="hero-counter">01 <i /> 06</span>
      </div>
    </section>
  );
}

function IntroStatement() {
  return (
    <section className="intro-statement" id="profile">
      <div className="statement-top"><span>01 / THE VISION</span><span>DR. NITTIN K.A. · PERSONAL BRAND</span></div>
      <div className="statement-layout">
        <Reveal className="statement-main">
          <span className="eyebrow">A FOUNDER'S PERSPECTIVE</span>
          <h2>Business is the platform.<br /><em>Legacy is the purpose.</em></h2>
        </Reveal>
        <Reveal className="statement-side" delay={0.12}>
          <p>Dr. Nittin K.A. is a business leader whose entrepreneurial journey spans more than two decades. As Cofounder & CEO of ONEX Group, he brings together diverse ventures with a shared commitment to growth, innovation and lasting value.</p>
          <p>Founded in Canada, ONEX Group reports a presence across 10+ international markets, with major presence in Canada, India and the UAE.</p>
          <a href="https://www.nittinka.com/about" target="_blank" rel="noreferrer" className="underlined-link">Read the official biography <ExternalLink size={13} /></a>
        </Reveal>
      </div>
      <div className="statement-stats">
        <div><strong>20<span>+</span></strong><small>YEARS OF EXPERIENCE</small></div>
        <div><strong>10<span>+</span></strong><small>INTERNATIONAL MARKETS</small></div>
        <div><strong>03</strong><small>CORE BUSINESS PILLARS</small></div>
        <p>One vision, expressed across industries and borders.</p>
      </div>
    </section>
  );
}

function VenturesSection() {
  const [selected, setSelected] = useState(0);
  const current = ventures[selected];
  return (
    <section className="ventures-editorial" id="ventures">
      <div className="section-intro-row">
        <div><span className="eyebrow">02 / THE ONEX ECOSYSTEM</span><h2>One group.<br /><em>Many horizons.</em></h2></div>
        <p>A strategic portfolio of enterprises across real estate, education, hospitality, technology and social impact — built around a common ambition to create enduring value.</p>
      </div>
      <div className="pillar-mosaic">
        <a href="#projects" className="pillar-feature pillar-realestate">
          <img src={pillars[0].image} alt="Contemporary real estate architecture" loading="lazy" />
          <div className="pillar-image-shade" />
          <span className="pillar-index">01 / DEVELOPMENT</span>
          <div><small>BUILDING THE PLACES OF TOMORROW</small><h3>Real Estate</h3><p>Development · Properties · Advisory</p></div>
          <ArrowUpRight className="pillar-corner" size={21} />
        </a>
        <a href="#education" className="pillar-feature pillar-education">
          <img src={pillars[1].image} alt="Education and learning" loading="lazy" />
          <div className="pillar-image-shade" />
          <span className="pillar-index">02 / KNOWLEDGE</span>
          <div><small>INVESTING IN HUMAN POTENTIAL</small><h3>Education</h3><p>Academy · Vocational learning</p></div>
          <ArrowUpRight className="pillar-corner" size={20} />
        </a>
        <a href="#hospitality" className="pillar-feature pillar-hospitality">
          <img src={pillars[2].image} alt="Luxury hospitality property" loading="lazy" />
          <div className="pillar-image-shade" />
          <span className="pillar-index">03 / EXPERIENCES</span>
          <div><small>THE ART OF WELCOMING</small><h3>Hospitality</h3><p>Hotels · Dining · Experiences</p></div>
          <ArrowUpRight className="pillar-corner" size={20} />
        </a>
      </div>
      <div className="venture-index-area">
        <div className="venture-index-heading"><span className="eyebrow">THE VENTURE INDEX</span><span>SELECT A VENTURE TO EXPLORE</span></div>
        <div className="venture-index-grid">
          <div className="venture-index-list">
            {ventures.map((venture, index) => (
              <button type="button" key={venture.name} onMouseEnter={() => setSelected(index)} onFocus={() => setSelected(index)} onClick={() => setSelected(index)} className={selected === index ? "venture-select active" : "venture-select"}>
                <span>{String(index + 1).padStart(2, "0")}</span><strong>{venture.name}</strong><small>{venture.category}</small><ArrowUpRight size={15} />
              </button>
            ))}
          </div>
          <div className="venture-preview">
            <AnimatePresence mode="wait">
              <motion.div key={current.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .24 }}>
                <img src={current.image} alt="" loading="lazy" />
                <span>ONEX GROUP / {String(selected + 1).padStart(2, "0")}</span>
                <h3>{current.name}</h3>
                <p>{current.description}</p>
                <a href={current.target || "#contact"}>Explore this area <ArrowUpRight size={15} /></a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function GlobalSection() {
  return (
    <section className="global-editorial" id="global">
      <div className="global-copy">
        <span className="eyebrow">03 / GLOBAL FOOTPRINT</span>
        <h2>Local insight.<br /><em>Global perspective.</em></h2>
        <p>With a network of partners and operations across more than 10 markets, ONEX connects regional expertise with international opportunity.</p>
        <div className="global-hubs">
          {hubs.map((hub, index) => <div className="global-hub" key={hub.city}><span>0{index + 1}</span><div><strong>{hub.city}</strong><small>{hub.country} · {hub.role}</small><p>{hub.detail}</p></div><MapPin size={16} /></div>)}
        </div>
      </div>
      <div className="global-visual">
        <div className="global-visual-top"><span>ONEX / CONNECTED MARKETS</span><Globe2 size={17} /></div>
        <svg className="world-outline" viewBox="0 0 720 460" role="img" aria-label="Illustrative world map marking Canada, UAE and India">
          <g fill="rgba(203,174,119,.13)" stroke="rgba(217,187,135,.46)" strokeWidth="1.2">
            <path d="m78 95 22-24 43-9 34 13 25-7 26 17-8 26-24 8-4 28-31 18-7 29-31-7-11-23-29-7-14-29-22-10z"/>
            <path d="m181 211 28 6 18 23-8 38-19 30-12 48-23 42-19-30 11-42-13-36 13-41z"/>
            <path d="m314 90 29-20 43 3 19-12 49 18 8 22-29 8-14 26-35 1-19-17-24 8-28-13z"/>
            <path d="m354 159 34-16 34 18 12 37-16 42-5 52-28 41-27-26-14-54-13-38z"/>
            <path d="m432 112 39-15 33 8 24-14 49 16 28 26-13 24-46-3-25 21-31-9-27 12-28-23z"/>
            <path d="m510 206 41-15 33 23 8 44-25 27-32-12-29-34z"/>
            <path d="m587 330 26-12 31 14-9 22-33 6z"/>
            <path d="m272 74 17-10 12 7-9 17-16 3z"/>
          </g>
          <g fill="none" stroke="#d7b77e" strokeDasharray="4 7" strokeWidth="1.5" opacity=".8">
            <path d="M165 129 Q335 20 496 198"/>
            <path d="M165 129 Q390 60 550 139"/>
            <path d="M496 198 Q521 145 550 139"/>
          </g>
          <g fill="#e2c58c" stroke="#101b2b" strokeWidth="4">
            <circle cx="165" cy="129" r="7"/><circle cx="496" cy="198" r="7"/><circle cx="550" cy="139" r="7"/>
          </g>
        </svg>
        <div className="map-label map-canada"><i /> TORONTO <small>CANADA</small></div>
        <div className="map-label map-dubai"><i /> DUBAI <small>UAE</small></div>
        <div className="map-label map-india"><i /> DELHI / NCR <small>INDIA</small></div>
        <div className="global-visual-bottom"><strong>10<span>+</span></strong><span>INTERNATIONAL MARKETS<br />REPORTED PRESENCE</span></div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [region, setRegion] = useState("Canada");
  const projectItems = region === "Canada" ? canadaProjects.map((name) => ({ name, detail: "Canadian development portfolio" })) : region === "India" ? indiaProjects.map((item) => ({ name: item.name, detail: item.location + " · " + item.status })) : uaeProjects.map((item) => ({ name: item.name, detail: item.location + " · " + item.status }));
  return (
    <section className="projects-editorial" id="projects">
      <div className="projects-visual">
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=90" alt="Contemporary city buildings" loading="lazy" />
        <div className="projects-image-caption"><span>ONEX DEVELOPMENT</span><strong>Places that shape<br />the future.</strong></div>
      </div>
      <div className="projects-copy">
        <span className="eyebrow">04 / SELECTED DEVELOPMENTS</span>
        <h2>Creating value<br /><em>across markets.</em></h2>
        <p>Explore selected developments and locations listed in the official ONEX ventures portfolio.</p>
        <div className="region-switch" role="tablist" aria-label="Project regions">
          {["Canada", "India", "UAE"].map((name) => <button key={name} type="button" className={region === name ? "active" : ""} onClick={() => setRegion(name)} role="tab" aria-selected={region === name}>{name}</button>)}
        </div>
        <div className="project-list">
          {projectItems.map((item, index) => <div className="project-list-row" key={item.name}><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{item.name}</strong><small>{item.detail}</small></div><ArrowUpRight size={15} /></div>)}
        </div>
        <a href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer" className="underlined-link">View official ventures portfolio <ExternalLink size={13} /></a>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="education-editorial" id="education">
      <div className="education-photo">
        <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1400&q=90" alt="Students and educators in a learning environment" loading="lazy" />
        <span>05 / EDUCATION & FUTURE SKILLS</span>
        <div><small>ONEX ACADEMY · VOCATECH</small><strong>Knowledge<br />creates possibility.</strong></div>
      </div>
      <div className="education-copy">
        <span className="eyebrow">LEARNING FOR A CHANGING WORLD</span>
        <h2>Equip people<br /><em>for what's next.</em></h2>
        <p>ONEX Academy and Vocatech focus on practical learning, AI-driven training and industry-ready skills — connecting knowledge to real-world opportunity.</p>
        <div className="education-numbers"><div><strong>180<span>+</span></strong><small>PARTICIPANTS TRAINED<br />IN 2025</small></div><div><strong>10<span>+</span></strong><small>BATCHES<br />COMPLETED</small></div></div>
        <div className="course-lines">
          {academyPrograms.map((course, index) => <div className="course-line" key={course.name}><span>0{index + 1}</span><div><strong>{course.name}</strong><small>{course.duration} · {course.level}</small></div><ChevronRight size={17} /></div>)}
        </div>
        <a href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer" className="underlined-link">Explore learning ventures <ExternalLink size={13} /></a>
      </div>
    </section>
  );
}

function HospitalitySection() {
  return (
    <section className="hospitality-editorial" id="hospitality">
      <div className="hospitality-header">
        <div><span className="eyebrow">06 / HOSPITALITY</span><h2>Designed for<br /><em>the experience.</em></h2></div>
        <p>From hotels to dining and entertainment, the hospitality portfolio brings together places, people and experiences across markets.</p>
      </div>
      <div className="hospitality-feature">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=90" alt="Luxury hotel and resort" loading="lazy" />
        <div><span>FEATURED HOSPITALITY VENTURE</span><h3>Seven Seas<br />Hotel</h3><p>Dubai, UAE · 4-star hotel</p><small>The official ventures profile describes 317 rooms, five dining outlets, a pool, banquet facilities and a club.</small></div>
      </div>
      <div className="hospitality-brand-strip">{hospitalityBrands.map((brand, index) => <div className="hospitality-brand" key={brand.name}><span>0{index + 1}</span><strong>{brand.name}</strong><small>{brand.location}</small></div>)}</div>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="impact-editorial" id="impact">
      <div className="impact-heading"><span className="eyebrow">07 / ONEX FOUNDATION</span><h2>Growth with purpose.<br /><em>Progress with people.</em></h2><p>Community initiatives shared by ONEX Foundation focus on education, healthcare, access and opportunity.</p></div>
      <div className="impact-feature-row">
        <div className="impact-feature-image"><img src={impactInitiatives[0].image} alt="Community support initiative" loading="lazy" /><span>ONE FOR ONE / 10,000+ PAIRS OF SHOES</span></div>
        <div className="impact-feature-copy"><span className="eyebrow">A LEGACY OF CONTRIBUTION</span><h3>Opportunity should<br /><em>reach everyone.</em></h3><p>From shoe donations and scholarships to healthcare access, digital literacy, blood donation and support for athletes, the foundation's initiatives aim to create pathways for communities.</p><a href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer" className="underlined-link">Discover the foundation <ExternalLink size={13} /></a></div>
      </div>
      <div className="impact-index">{impactInitiatives.slice(1).map((item, index) => <div key={item.title}><span>0{index + 2}</span><div><strong>{item.title}</strong><small>{item.category}</small></div><Plus size={15} /></div>)}</div>
    </section>
  );
}

function RecognitionSection() {
  return (
    <section className="recognition-editorial" id="recognition">
      <div className="recognition-heading"><span className="eyebrow">08 / INTERNATIONAL RECOGNITION</span><h2>Milestones that<br /><em>mark the journey.</em></h2><p>Selected awards listed in Dr. Nittin K.A.'s official portfolio.</p></div>
      <div className="recognition-list">
        {awards.map((award, index) => <article className="recognition-row" key={award.year}><span className="recognition-no">0{index + 1}</span><strong className="recognition-year">{award.year}</strong><div><h3>{award.title}</h3><p>{award.detail}</p></div><Award size={19} /></article>)}
      </div>
      <p className="recognition-note">Award descriptions are based on the official website. Supporting certificates and event details should be confirmed before external publication.</p>
    </section>
  );
}

function JournalSection() {
  return (
    <section className="journal-editorial" id="journal">
      <span className="eyebrow">THE GAZETTE · BUSINESS INSIGHTS</span>
      <div className="journal-layout"><h2>Ideas move<br /><em>business forward.</em></h2><div><p>Explore perspectives on global business, real estate, innovation, leadership and the ideas shaping tomorrow's markets.</p><a href="https://www.nittinka.com/blog" target="_blank" rel="noreferrer" className="gold-button">Visit the Gazette <ArrowUpRight size={16} /></a></div></div>
      <div className="journal-bottom"><span>INSIGHTS · BUSINESS · LEADERSHIP</span><span>READ, REFLECT, REIMAGINE</span></div>
    </section>
  );
}

function ContactSection() {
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
    setNotice("Your email app should open with the enquiry prepared. Please send it from your email client.");
  };
  return (
    <section className="contact-editorial" id="contact">
      <div className="contact-left"><span className="eyebrow">LET'S START A CONVERSATION</span><h2>Good things<br />begin with <em>a conversation.</em></h2><p>For partnerships, global development opportunities and professional enquiries, connect with the ONEX team.</p><a href="mailto:contact@drnittin.com" className="contact-email"><Mail size={17} /> contact@drnittin.com <ArrowUpRight size={15} /></a><div className="contact-location"><MapPin size={16} /><span>GLOBAL HEADQUARTERS<br /><strong>Dubai, United Arab Emirates</strong></span></div></div>
      <form className="contact-form" onSubmit={submit}><label>YOUR NAME<input name="name" value={form.name} onChange={update} placeholder="Full name" autoComplete="name" /></label><label>EMAIL ADDRESS<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" /></label><label>YOUR MESSAGE<textarea name="message" rows="4" value={form.message} onChange={update} placeholder="Tell us about your enquiry..." /></label><button type="submit" className="gold-button">Prepare enquiry <ArrowUpRight size={16} /></button>{notice && <p className="form-notice" role="status">{notice}</p>}<small>This form prepares an email in your mail application; it does not submit to a web server.</small></form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="executive-footer">
      <div className="footer-top"><a href="#home" className="footer-monogram">N<span>K</span></a><div><strong>DR. NITTIN K.A.</strong><small>BUILDING GLOBAL LEGACIES</small></div><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} DR. NITTIN K.A. PERSONAL BRAND. ALL RIGHTS RESERVED.</span><span>COFOUNDER & CEO · ONEX GROUP</span><a href="https://www.nittinka.com/" target="_blank" rel="noreferrer">OFFICIAL WEBSITE <ExternalLink size={12} /></a></div>
    </footer>
  );
}

export default function ExecutiveSite() {
  return (
    <>
      <a className="skip-to-content" href="#profile">Skip to content</a>
      <Navigation />
      <main>
        <Hero />
        <IntroStatement />
        <VenturesSection />
        <GlobalSection />
        <ProjectsSection />
        <EducationSection />
        <HospitalitySection />
        <ImpactSection />
        <RecognitionSection />
        <JournalSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
