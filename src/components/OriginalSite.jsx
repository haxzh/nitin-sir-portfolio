import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Globe2, Mail, MapPin, Menu,
  X, ChevronRight, Building2, GraduationCap, Hotel, Award, Users,
  BriefcaseBusiness, HeartHandshake, ShieldCheck, Phone, ExternalLink, Search, ChevronDown
} from "lucide-react";
import heroFallbackImage from "../assets/hero.png";
import {
  profile, pillars, ventures, canadaProjects, indiaProjects, uaeProjects,
  academyPrograms, hospitalityBrands, hubs, impactInitiatives, awards
} from "../data/portfolioData";

const ORIGINAL = "https://www.nittinka.com";
const portrait = ORIGINAL + "/images/Nitinsir.png";
const fallbackPortrait = heroFallbackImage;

function Photo({ src, alt, className = "", fallback = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={"photo " + className}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={(event) => {
            if (fallback && event.currentTarget.src !== fallback) {
              event.currentTarget.src = fallback;
            } else {
              setFailed(true);
            }
          }}
        />
      ) : (
        <div className="photo-fallback" aria-label={alt}>
          <span>DR. NITTIN K.A.</span>
        </div>
      )}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [ventureMenuOpen, setVentureMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const links = [
    ["ABOUT", "/about"],
    ["BLOG", "/blog"],
    ["CONTACT", "/contact"]
  ];
  const ventureLinks = [
    ["ALL VENTURES", "/ventures"],
    ["DEVELOPMENT & PROJECTS", "/ventures#development"],
    ["ONEX ACADEMY", "/ventures/academy"],
    ["PROPERTIES", "/ventures/properties"],
    ["MARKET SERVICES", "/ventures/services"],
    ["FOUNDATION", "/ventures/foundation"],
    ["BPTX", "/ventures#bptx"],
    ["HOMEX", "/ventures#homex"]
  ];

  useEffect(() => {
    document.body.classList.toggle("nav-open", open || searchOpen);
    return () => document.body.classList.remove("nav-open");
  }, [open, searchOpen]);

  const submitSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;
    window.location.href = "/search?q=" + encodeURIComponent(query);
  };

  return (
    <header className="site-header original-header">
      <a className="original-brand" href="/" aria-label="Dr. Nittin K.A. home">
        <strong>DR. NITTIN <span>K.A.</span></strong>
        <small>PERSONAL BRAND</small>
      </a>
      <div className="original-header-actions">
        <nav className="original-nav" aria-label="Main navigation">
          <a className={path === "/about" ? "active" : ""} aria-current={path === "/about" ? "page" : undefined} href="/about">ABOUT</a>
          <div className="original-nav-dropdown">
            <a className={path.startsWith("/ventures") ? "active" : ""} aria-current={path.startsWith("/ventures") ? "page" : undefined} href="/ventures">VENTURES</a>
            <button
              className="original-dropdown-toggle"
              type="button"
              aria-label={ventureMenuOpen ? "Close Ventures menu" : "Open Ventures menu"}
              aria-expanded={ventureMenuOpen}
              onClick={() => setVentureMenuOpen(!ventureMenuOpen)}
            >
              <ChevronDown size={13}/>
            </button>
            {ventureMenuOpen && (
              <div className="original-dropdown-menu is-open">
                {ventureLinks.map(([label, href]) => (
                  <a href={href} key={href} onClick={() => setVentureMenuOpen(false)}>{label}</a>
                ))}
              </div>
            )}
          </div>
          {links.slice(1).map(([label, href]) => (
            <a
              className={path === href ? "active" : ""}
              aria-current={path === href ? "page" : undefined}
              href={href}
              key={href}
            >{label}</a>
          ))}
        </nav>
        <button className="original-search-button" type="button" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}>
          {searchOpen ? <X size={19}/> : <Search size={19}/>}
        </button>
        <button className="original-mobile-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>
      {searchOpen && (
        <form className="original-search-panel" onSubmit={submitSearch} role="search">
          <input
            aria-label="Search the website"
            placeholder="Search pages and ventures..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            autoFocus
            required
          />
          <button type="submit" aria-label="Submit search"><Search size={17}/></button>
        </form>
      )}
      {open && (
        <nav className="original-mobile-nav" aria-label="Mobile navigation">
          <a href="/" onClick={() => setOpen(false)}>HOME<ArrowUpRight size={15}/></a>
          <a href="/about" onClick={() => setOpen(false)}>ABOUT<ArrowUpRight size={15}/></a>
          <a href="/ventures" onClick={() => setOpen(false)}>ALL VENTURES<ArrowUpRight size={15}/></a>
          {ventureLinks.slice(1).map(([label, href]) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={15}/></a>
          ))}
          <a href="/blog" onClick={() => setOpen(false)}>BLOG<ArrowUpRight size={15}/></a>
          <a href="/contact" onClick={() => setOpen(false)}>CONTACT<ArrowUpRight size={15}/></a>
        </nav>
      )}
    </header>
  );
}

function SectionEyebrow({ children, light = false }) {
  return <span className={"eyebrow" + (light ? " light" : "")}>{children}</span>;
}

function PageHero({ kicker, title, subtitle, image = "" }) {
  return (
    <section className="page-hero">
      {image && <Photo src={image} alt="" className="page-hero-image" />}
      <div className="page-hero-shade" />
      <div className="page-hero-content">
        <SectionEyebrow>{kicker}</SectionEyebrow>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <span className="page-hero-scroll">SCROLL TO EXPLORE <ArrowDown size={14} /></span>
    </section>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const join = (event) => {
    event.preventDefault();
    const body = encodeURIComponent("Please add " + email + " to the ONEX updates list.");
    window.location.href = "mailto:contact@drnittin.com?subject=Newsletter%20subscription&body=" + body;
  };
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="original-brand footer-original-brand" href="/" aria-label="Dr. Nittin K.A. home">
            <strong>DR. NITTIN <span>K.A.</span></strong>
            <small>PERSONAL BRAND</small>
          </a>
          <p>Visionary entrepreneur and leader committed to global development and excellence across industries.</p>
        </div>
        <div className="footer-links"><h3>Quick Links</h3><a href="/about">About Dr. Nittin</a><a href="/ventures">Global Ventures</a><a href="/blog">Business Insights</a><a href="/contact">Get In Touch</a></div>
        <div className="footer-links"><h3>Empire</h3><a href="/ventures/properties">Luxury Properties</a><a href="/ventures/academy">ONEX Academy</a><a href="/ventures/services">Market Services</a><a href="/ventures/foundation">The Foundation</a></div>
        <div className="footer-newsletter"><h3>Connect</h3><p>Stay updated with the latest visionary insights and projects.</p><form onSubmit={join}><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" aria-label="Email address" /><button type="submit">JOIN <ArrowUpRight size={14} /></button></form><small>Newsletter requests open your email application.</small></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} DR. NITTIN K.A. PERSONAL BRAND. ALL RIGHTS RESERVED.</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [notice, setNotice] = useState("");
  const submit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent("Website enquiry from " + form.name);
    const body = encodeURIComponent("Name: " + form.name + "\nEmail: " + form.email + "\n\n" + form.message);
    setNotice("Your email application will open with the enquiry prepared. Please send it from your email client.");
    window.location.href = "mailto:contact@drnittin.com?subject=" + subject + "&body=" + body;
  };
  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" autoComplete="name" /></label>
      <label>Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@example.com" autoComplete="email" /></label>
      <label>Message<textarea required rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your message" /></label>
      <button className="gold-button" type="submit">SEND MESSAGE <ArrowUpRight size={15} /></button>
      {notice && <p className="form-note" role="status">{notice}</p>}
    </form>
  );
}

function ContactBand() {
  return (
    <section className="connect-band">
      <div className="connect-copy"><SectionEyebrow>CONNECT</SectionEyebrow><h2>Start a <em>Conversation.</em></h2><p>Whether you're interested in visionary partnerships, global developments, or speaking engagements, let's connect.</p><a href="mailto:contact@drnittin.com"><Mail size={17} /> contact@drnittin.com <ArrowUpRight size={15} /></a><span><MapPin size={16} /> GLOBAL HEADQUARTERS · DUBAI, UAE</span></div>
      <ContactForm />
    </section>
  );
}

function Pillars() {
  const icons = [<Building2 />, <GraduationCap />, <Hotel />];
  return (
    <section className="pillars-section">
      <div className="section-heading"><SectionEyebrow>THE THREE PILLARS</SectionEyebrow><h2>Built on purpose.<br /><em>Driven by progress.</em></h2><p>Our three core pillars — Real Estate, Education, and Hospitality — drive our commitment to quality, growth, and meaningful impact.</p></div>
      <div className="pillars-grid">
        {pillars.map((item, i) => <article className="pillar-card" key={item.id}><Photo src={item.image} alt={item.title} /><div className="pillar-overlay" /><div className="pillar-content"><span>0{i + 1} / {item.title.toUpperCase()}</span><div className="pillar-icon">{icons[i]}</div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}
      </div>
    </section>
  );
}

function HomePage() {
  const homePortfolio = [
    ["ONEX Academy", "Empowering the next generation of leaders through cutting-edge educational platforms.", "/ventures/academy", "academy"],
    ["Real Estate", "Transforming skylines with premium residential and commercial developments globally.", "/ventures", "estate"],
    ["Business Services", "Innovative solutions in tokenization, marketplace, and strategic consulting.", "/ventures/services", "services"],
    ["Global Verticals", "Diversified operations across 10+ countries including UAE, Canada, and India.", "/ventures", "global"],
    ["ONEX Foundation", "Commitment to social impact, community development, and humanitarian excellence.", "/ventures/foundation", "foundation"],
    ["Secure Investments", "Building a legacy of trust and financial growth for partners worldwide.", "/ventures#bptx", "investment"]
  ];
  return (
    <>
      <section className="home-hero original-home-hero" id="home">
        <div className="original-hero-content">
          <p className="original-hero-kicker">VISIONARY <span>•</span> ENTREPRENEUR <span>•</span> LEADER</p>
          <h1><span>DR. NITTIN</span><em>K.A.</em></h1>
          <p className="original-hero-description">Redefining global development through visionary leadership and<br className="desktop-break"/> unwavering excellence. Building empires that stand the test of time.</p>
          <div className="original-hero-actions">
            <a className="original-gold-pill" href="#enterprise">EXPLORE THE VISION</a>
            <a className="original-dark-pill" href="/about">READ BIOGRAPHY</a>
          </div>
          <a className="original-scroll" href="#enterprise">SCROLL <ArrowDown size={13}/></a>
        </div>
      </section>
      <section className="enterprise-section" id="enterprise">
        <div className="enterprise-head"><SectionEyebrow>THE GLOBAL ENTERPRISE</SectionEyebrow><h2>ONE X <em>EMPIRE</em></h2><p>A diversified portfolio of industry-leading ventures, committed to excellence and sustainable global growth.</p></div>
        <div className="enterprise-profile">
          <Photo src={portrait} alt="Dr. Nittin K.A., Cofounder and CEO" fallback={fallbackPortrait} />
          <div><SectionEyebrow>DR. NITTIN K.A.</SectionEyebrow><h3>Visionary<br /><em>Leadership</em></h3><p>ONEX Group was founded in Canada with a vision to create a globally trusted enterprise built on excellence, innovation, and long-term value. Today, we proudly operate in more than 10 countries, with major presence in Canada, India, and the UAE.</p><a className="line-link" href="/about">READ FULL BIOGRAPHY <ArrowUpRight size={14} /></a></div>
        </div>
        <Pillars />
        <div className="enterprise-statement"><p>Drive our commitment to quality, growth, and meaningful impact. From developing premium properties to empowering future leaders and delivering world-class hospitality experiences, we focus on building value that lasts.</p><strong>At ONEX Group, we are not just expanding businesses — we are building a global legacy based on trust, integrity, and opportunity.</strong></div>
      </section>
      <section className="portfolio-section">
        <div className="section-heading"><SectionEyebrow>STRATEGIC PORTFOLIO</SectionEyebrow><h2>The <em>Ventures</em></h2><p>Exploring the diverse ecosystem of ONEX Group's global enterprises and innovative breakthroughs.</p></div>
        <div className="portfolio-grid">
          {homePortfolio.map(([name, description, href, cls], i) => <a className={"portfolio-item " + cls} href={href} key={name}><span>0{i + 1}</span><div><h3>{name}</h3><p>{description}</p><b>EXPLORE VENTURE <ArrowUpRight size={15} /></b></div></a>)}
        </div>
        <a className="gold-button portfolio-more" href="/ventures">EXPLORE ALL VENTURES <ArrowRight size={15} /></a>
      </section>
      <section className="footprint-section">
        <div className="section-heading"><SectionEyebrow>GLOBAL FOOTPRINT</SectionEyebrow><h2>Active <em>Operations</em></h2></div>
        <div className="footprint-grid">
          {hubs.map((hub, i) => <article className="footprint-card" key={hub.city}><span>0{i + 1} / {hub.code}</span><h3>{hub.city}</h3><p>{hub.country}</p><b>{hub.role}</b><small>{hub.detail}</small><a href="/ventures">EXPLORE REGION <ArrowUpRight size={14} /></a></article>)}
        </div>
        <div className="market-total"><strong>10<sup>+</sup></strong><span>GLOBAL MARKETS<br />UNDER DEVELOPMENT</span></div>
      </section>
      <ContactBand />
    </>
  );
}

function AboutPage() {
  const verticals = [
    ["DEVELOPMENT", "Real Estate Development", <Building2 />],
    ["HIGHER EDUCATION", "Professional Training", <GraduationCap />],
    ["VOCATECH / ACADEMY", "AI & Career Learning", <BriefcaseBusiness />],
    ["SEVEN SEAS", "Luxury Hospitality", <Hotel />],
    ["PROPERTIES", "Asset Management", <Building2 />],
    ["BPTX", "Tokenization", <Globe2 />],
    ["MARKETING", "Global Events", <Users />],
    ["HOMEX", "Vacation Homes", <Hotel />],
    ["CONSULTANCY", "Advisory Services", <BriefcaseBusiness />],
    ["FOUNDATION", "Social Impact", <HeartHandshake />]
  ];
  return (
    <>
      <PageHero kicker="DR. NITTIN K.A. · PERSONAL PROFILE" title={<>The <em>Visionary</em></>} subtitle="Discover the journey, the values, and the unwavering commitment to excellence that defines Dr. Nittin K.A." />
      <section className="about-lead">
        <Photo src={portrait} alt="Dr. Nittin K.A." fallback={fallbackPortrait} />
        <div><SectionEyebrow>DR. NITTIN K.A. · COFOUNDER & CEO</SectionEyebrow><h2>Visionary<br /><em>Leadership</em></h2><p>ONEX Group was founded in Canada with a vision to create a globally trusted enterprise built on excellence, innovation, and long-term value. Today, we proudly operate in more than 10 countries, with major presence in Canada, India, and the UAE.</p><h4>Our three core pillars — Real Estate, Education, and Hospitality</h4><div className="about-pillar-tags"><span>REAL ESTATE</span><span>EDUCATION</span><span>HOSPITALITY</span></div><p>Drive our commitment to quality, growth, and meaningful impact. From developing premium properties to empowering future leaders and delivering world-class hospitality experiences, we focus on building value that lasts.</p><strong>At ONEX Group, we are not just expanding businesses — we are building a global legacy based on trust, integrity, and opportunity.</strong></div>
      </section>
      <section className="legacy-section">
        <div className="section-heading"><SectionEyebrow>THE LEGACY</SectionEyebrow><h2>A Journey of<br /><em>Excellence & Vision.</em></h2><p>Dr. Nittin K.A. is not just an entrepreneur; he is a visionary who sees potential where others see obstacles. With a career spanning over two decades, he has been at the forefront of transformative developments that redefine skylines and lifestyles.</p></div>
        <div className="legacy-stats"><article><strong>20<sup>+</sup></strong><h3>Years</h3><p>Of leadership excellence across multiple continents.</p></article><article><Globe2 /><h3>Global Reach</h3><p>Leading projects in UAE, Canada, and India.</p></article><article><ShieldCheck /><h3>Innovation</h3><p>Pioneering new standards in real estate development.</p></article></div>
      </section>
      <section className="testimonial-section">
        <div className="testimonial-image"><Photo src={ORIGINAL + "/images/found2.png"} alt="Sangram Singh" fallback="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85" /><span>PORTRAIT</span></div>
        <div className="testimonial-copy"><SectionEyebrow>20+ YEARS OF PROVEN SUCCESS</SectionEyebrow><blockquote>“It is an honor to be associated with OneX Group, a brand that stands for more than business — it stands for belief, trust, and sustainable growth. What makes OneX truly different is its unified vision across all verticals — OneX Development, OneX Properties, OneX Academy, and OneX Foundation. This is a group building opportunities, empowering individuals, and creating long-term value. As a Brand Ambassador, I proudly represent an empire that believes in: Transparency over promises; Relationships over transactions; Sustainable growth over short-term success. OneX is creating a global ecosystem where development meets integrity, education meets opportunity, and business meets social responsibility. I am proud to be part of a movement that is not only shaping skylines — but shaping futures.”</blockquote><h3>Sangram Singh</h3><span>ONEX BRAND AMBASSADOR</span></div>
      </section>
      <section className="verticals-section">
        <div className="section-heading"><SectionEyebrow>ONEX GROUP VERTICALS</SectionEyebrow><h2>A Global Ecosystem<br /><em>of Excellence</em></h2></div>
        <div className="verticals-grid">{verticals.map((v, i) => <article key={v[0]}><span>0{i + 1}</span><div className="vertical-icon">{v[2]}</div><h3>{v[0]}</h3><p>{v[1]}</p></article>)}</div>
      </section>
    </>
  );
}

function GlobalVenturesIntro() {
  return (
    <section className="ventures-global">
      <div className="section-heading"><SectionEyebrow>GLOBAL FOOTPRINT</SectionEyebrow><h2>A Worldwide <em>Legacy.</em></h2><p>A strategic portfolio of global enterprises driving innovation and excellence across Real Estate, Education, Hospitality, and beyond.</p></div>
      <div className="world-regions"><article><b>UAE</b><span>Luxury Developments</span></article><article><b>CANADA</b><span>Innovative Infrastructure</span></article><article><b>INDIA</b><span>Visionary Real Estate</span></article></div>
      <div className="reach-block"><div><SectionEyebrow>GLOBAL NETWORK</SectionEyebrow><h2>Global<br /><em>Reach</em></h2><p>Expanding across borders with a powerful ecosystem of agents, partners, and global opportunities.</p><div className="flag-row">{["🇨🇦","🇦🇪","🇮🇳","🇬🇧","🇺🇸","🇦🇺"].map((f,i)=><span key={i}>{f}</span>)}</div></div><div className="reach-cards"><article><Globe2 /><h3>Global Presence</h3><p>Operate across 10+ international markets with a strong ecosystem of partners, enabling seamless cross-border collaboration and expansion.</p></article><article><ArrowUpRight /><h3>Powerful Referral Network</h3><p>Leverage a worldwide referral network that allows you to generate and receive high-quality leads across regions.</p></article><article><Users /><h3>Global Community of Experts</h3><p>Connect with experienced professionals, share insights, and grow within a trusted global community.</p></article></div></div>
    </section>
  );
}

function DevelopmentSection() {
  const benefits = [["High ROI","Strong investment returns."],["Freehold","Full ownership rights."],["Amenities","Luxury lifestyle."],["Growth","Prime locations."],["Trusted","Reliable brand."],["Location","Strategic areas."],["Compliance","Fully regulated."],["Luxury","Premium design."],["Mortgage","Flexible plans."]];
  return (
    <section className="venture-section development-section" id="development">
      <div className="venture-section-heading"><SectionEyebrow>01 / REAL ESTATE</SectionEyebrow><h2>ONEX <em>Development</em></h2><p>Creating world-class infrastructure and premium real estate opportunities.</p></div>
      <div className="development-feature"><Photo src="https://www.nittinka.com/images/architec2.png" alt="Modern high rise architecture" /><div><SectionEyebrow>WHY ONEX DEVELOPMENTS</SectionEyebrow><h3>Designed for growth, stability, and premium real estate investment outcomes.</h3><div className="benefit-grid">{benefits.map((b,i)=><article key={b[0]}><b>0{i+1}</b><h4>{b[0]}</h4><p>{b[1]}</p></article>)}</div></div></div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="venture-section projects-section" id="projects">
      <div className="section-heading"><SectionEyebrow>SELECTED DEVELOPMENTS</SectionEyebrow><h2>Projects <em>in Canada</em></h2><p>Key locations and selected developments listed in the ONEX portfolio.</p></div>
      <div className="projects-layout"><div className="project-names"><h3>Key Locations</h3>{canadaProjects.slice(0,8).map((p,i)=><div key={p}><span>0{i+1}</span>{p}</div>)}</div><div className="project-feature-grid"><article><Photo src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=1200" alt="St. Ignace Golf Club development image" /><h3>ST. Ignace Golf Club</h3><p>Premium golf development near Moncton with high investment potential.</p></article><article><Photo src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200" alt="Propeller of Moncton development image" /><h3>Propeller Of Moncton</h3><p>Prime commercial plaza opposite airport with shops & restaurant.</p></article></div></div>
      <div className="other-developments"><h3>Other Developments</h3><div>{["Queen’s Castle","Cunard Street","Water Street","Downtown Hub","Skyline Tower"].map((p,i)=><article key={p}><span>0{i+1}</span><h4>{p}</h4></article>)}</div></div>
      <div className="regional-projects"><article><SectionEyebrow>PROJECT IN</SectionEyebrow><h2>INDIA</h2><p>OneX RAS Development Pvt. Ltd. is a real estate and construction company headquartered in Delhi. The journey began in 2004, with multiple multi-story housing projects.</p>{indiaProjects.map((p)=><div className="regional-project" key={p.name}><h3>{p.name}</h3><span>{p.location}</span><p>{p.status}{p.detail ? " · " + p.detail : ""}</p></div>)}</article><div className="india-project-visual"><Photo src="https://www.nittinka.com/images/h1.png" alt="OneX RAS India project" /><Photo src="https://www.nittinka.com/images/h2.png" alt="OneX RAS residential project" /><Photo src="https://www.nittinka.com/images/burhR.png" alt="India development project" /></div></div>
      <div className="uae-projects"><div className="section-heading"><SectionEyebrow>PROJECT IN UAE</SectionEyebrow><h2>Premium Developments <em>Across UAE</em></h2></div><div className="uae-grid">{uaeProjects.map((p)=><article key={p.name}><Photo src={p.image} alt={p.name} /><div><h3>{p.name}</h3><b>{p.status} · {p.location}</b><p>{p.detail}</p></div></article>)}</div></div>
    </section>
  );
}

function AcademySection() {
  return (
    <section className="venture-section academy-section" id="academy">
      <div className="academy-hero"><Photo src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800" alt="Education and training" /><div><SectionEyebrow>ONE-X ACADEMY</SectionEyebrow><h2>Upskill your<br /><em>career</em></h2><p>We are committed to empowering the next generation with global learning opportunities, practical knowledge, and future-ready skills.</p></div></div>
      <div className="section-heading"><SectionEyebrow>ONEX ACADEMY COURSES</SectionEyebrow><h2>Industry-focused <em>programs</em></h2><p>Designed to build practical expertise and global career opportunities.</p></div>
      <div className="course-grid">{academyPrograms.map((course,i)=><article key={course.name}><Photo src={course.image} alt={course.name} className="course-photo" /><span>0{i+1} / COURSE</span><h3>{course.name}</h3><p>{course.detail}</p>{course.outcome && <p className="course-outcome"><strong>Outcome:</strong> {course.outcome}</p>}<div><small>FORMAT</small><b>{course.format || (i===3 ? "Dubai Tour + Class" : "Video + Live + Webinar + Tools")}</b></div><div><small>LEVEL</small><b>{course.level}</b></div><div><small>DURATION</small><b>{course.duration}</b></div></article>)}</div>
      <Photo src="https://www.nittinka.com/images/g1.png" alt="ONEX Academy team" className="academy-team-photo" />
      <div className="academy-stats"><article><strong>180+</strong><span>Participants Trained in 2025</span></article><article><strong>7.2M AED</strong><span>Total Commissions Earned</span></article><article><strong>Expert Training Programs</strong><span>Delivered</span></article><article><strong>10+</strong><span>Batches Completed</span></article></div>
    </section>
  );
}

function PropertiesSection() {
  return (
    <section className="venture-section properties-section" id="properties">
      <div className="properties-hero"><Photo src="https://www.nittinka.com/images/Architech.png" alt="Dubai skyline architecture" /><div><SectionEyebrow>ONE-X PROPERTIES</SectionEyebrow><h2>Real estate.<br /><em>Reimagined.</em></h2><p>We focus on developing premium residential, commercial, and mixed-use spaces that redefine quality living and smart investments.</p></div></div>
      <div className="properties-copy"><SectionEyebrow>ABOUT · ONEX PROPERTIES</SectionEyebrow><h2>Trusted advisors.<br /><em>Long-term partners.</em></h2><p>At OneX Properties, we are not just property consultants — we are trusted advisors and long-term partners in your investment journey.</p><p>Headquartered in Canada with a major operational hub in Dubai, UAE, OneX Properties is an international real estate brokerage and investment firm specializing in residential and commercial sales, luxury off-plan investments, and high-growth property opportunities.</p><p>We don't focus only on closing deals. We focus on understanding each client's goals and guiding them toward the right investment and the right future. With deep expertise in the Dubai real estate market and a strong network of leading developers, OneX Properties has built a reputation for delivering consistent results and long-term value.</p><p>Through our innovative affiliate-based partnership model, professional advisory team, and global reach, we proudly serve investors and homebuyers across the UAE, Canada, and international markets.</p><p>As we continue to expand across the GCC, the Indian Subcontinent, Southeast Asia, and beyond, our mission remains simple: <strong>to create smart property opportunities and lasting wealth for our clients worldwide.</strong></p></div>
      <div className="properties-stats"><article><strong>20+</strong><span>Years on the Global and Dubai Market</span></article><article><strong>10+</strong><span>Markets worldwide</span></article><article><strong>13,000+</strong><span>Agents globally</span></article></div>
      <div className="people-section"><div><SectionEyebrow>PEOPLE BEHIND ONEX PROPERTIES</SectionEyebrow><h2>People make<br /><em>the difference.</em></h2><p>At OneX Properties, we have 100+ multilingual real estate consultants trained to advise, not sell. We guide clients toward smart, secure investments aligned with their goals.</p><p>Founded by Mr Nittin K.A, the company brings 20+ years of global experience across Canada, Dubai, and international markets. Backed by top developers, financial experts, and legal advisors, we leverage real-time market insights to deliver high-value investment opportunities.</p><strong>Not just a broker — a strategic partner for global investors.</strong></div><Photo src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1300&q=85" alt="Global real estate team" /></div>
    </section>
  );
}

function EntertainmentConsulting() {
  const reasons = ["Global Network: Our extensive connections ensure access to the best talent and resources in the industry.","Expertise: Our team of seasoned professionals brings a wealth of experience and creativity to every project.","Quality: We are committed to delivering high-quality entertainment that captivates and inspires audiences.","Customisation: We tailor our services to meet your specific needs, creating bespoke entertainment solutions that exceed expectations."];
  const services = ["Conducting Feasibility Studies","Highest & Best Use Studies","Competitive Market Analysis","Portfolio Optimization","Investment Strategy Development","Market Research & Insights"];
  return (
    <>
      <section className="venture-section entertainment-section" id="entertainment"><div><SectionEyebrow>ONE-X ENTERTAINMENT</SectionEyebrow><h2>Experiences that<br /><em>bring people together.</em></h2><h3>Why Choose ONEX Entertainment?</h3><div className="reason-list">{reasons.map((r,i)=><p key={r}><b>0{i+1}</b>{r}</p>)}</div></div><div className="entertainment-photos"><Photo src="https://www.nittinka.com/images/sa7.png" alt="Live event" /><Photo src="https://www.nittinka.com/images/3.png" alt="Entertainment event" /></div></section>
      <section className="venture-section consulting-section" id="services"><div className="section-heading"><SectionEyebrow>ONE-X CONSULTING SERVICES & ADVISORY</SectionEyebrow><h2>Strategic Real Estate <em>Solutions</em></h2><p>Driving value through expertise & innovation. We provide expert advisory services to governments, developers, and investors across the real estate lifecycle. From large-scale mixed-use developments to site-specific feasibility studies, our solutions are tailored to maximize long-term value and efficiency.</p></div><div className="consulting-intro"><SectionEyebrow>OUR EXPERTISE</SectionEyebrow><h3>Real Estate Analysis & Strategic Advisory</h3><p>We help clients navigate complex real estate landscapes through data-driven insights, feasibility assessments, and strategic planning. Our services are designed to maximize value and reduce risk across all stages of development.</p></div><div className="consulting-grid">{services.map((s,i)=><article key={s}><span>0{i+1}</span><h4>{s}</h4><ArrowUpRight size={17} /></article>)}</div></section>
    </>
  );
}

function VocatechSection() {
  const differentiators = [["Hands-On Learning","70% practical labs, projects & tools."],["Customisation","Tailored programs for institutions & learners."],["Post-Training Support","Mentorship & community ecosystem."],["Industry Curriculum","Built from real AI implementation experience."]];
  return <section className="venture-section vocatech-section" id="vocatech"><div className="vocatech-hero"><Photo src="https://www.nittinka.com/images/market.png" alt="Digital learning and artificial intelligence" /><div><SectionEyebrow>FUTURE OF LEARNING</SectionEyebrow><h2>VOCATECH</h2><p>Empowering skills for a global workforce through AI-driven training, innovation, and real-world expertise.</p><span>SCROLL ↓</span></div></div><div className="vocatech-copy"><SectionEyebrow>ABOUT COMPANY</SectionEyebrow><h3>Vocatech Overview</h3><p>Vocatech, powered by Braincruise, is a next-generation learning and transformation company focused on building future-ready skills. We combine AI-driven education, mentorship, and consulting to empower individuals, institutions, and enterprises in a rapidly evolving digital landscape.</p><h3>Courses / Programs</h3><div className="course-tags">{["Artificial Intelligence","Real Estate Business","Healthcare Training","Business Management","70+ More Courses"].map(x=><span key={x}>{x}</span>)}</div><h3>Key Differentiators</h3><div className="differentiator-grid">{differentiators.map(d=><article key={d[0]}><h4>{d[0]}</h4><p>{d[1]}</p></article>)}</div><Photo src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000" alt="AI-powered education and learning systems" className="vocatech-ai-visual" /><p className="vocatech-ai-caption">Transforming education with AI-powered learning systems and real-world applications.</p></div></section>;
}

function HospitalitySection() {
  return <section className="venture-section hospitality-section" id="hospitality"><div className="hospitality-hero"><Photo src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800" alt="Luxury hotel" /><div><SectionEyebrow>SEVEN SEAS</SectionEyebrow><h2>Luxury <em>Hotel</em></h2><p className="stars">★★★★★</p><blockquote>“We craft unforgettable experiences where luxury meets timeless elegance and world-class hospitality.”</blockquote><h3>Experience Luxury Redefined</h3><p>Located in the heart of the city, Seven Seas Hotel offers premium suites, fine dining, and unmatched hospitality tailored for global travelers.</p><div className="hotel-stats"><span><b>Luxury</b> Rooms</span><span><b>5★</b> Rating</span><span><b>24/7</b> Service</span></div></div></div><div className="section-heading"><SectionEyebrow>OUR BRANDS</SectionEyebrow><h2>Global Hospitality <em>Portfolio</em></h2><p>Whether you're launching your first hotel or scaling a global hospitality business, Seven Tree Hotels provides the brand strength, operational excellence, and global recognition to help you succeed.</p></div><div className="hospitality-grid">{hospitalityBrands.map((b,i)=><article key={b.name}><Photo src={b.image} alt={b.name} /><h3>{b.name}{b.location && b.location !== "Hospitality portfolio" ? ", " + b.location : ""}</h3></article>)}</div></section>;
}

function BptxSection() {
  return <section className="venture-section bptx-section" id="bptx"><div className="bptx-top"><div><SectionEyebrow>BLOCKCHAIN PLATFORM</SectionEyebrow><h2>BPTX</h2><h3>Real Estate Tokenization</h3><p>Unlock liquidity in real estate through blockchain-powered fractional ownership. Invest, trade, and manage properties with transparency, security, and efficiency.</p></div><Photo src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600" alt="Modern property for real estate tokenization" /></div><div className="yield-card"><Photo src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=400" alt="Studio apartment" /><div><span>STUDIO APARTMENT · SAMPLE FIGURES AS SHOWN ON SOURCE SITE</span><div className="yield-values"><article><b>7.44%</b><small>Yield</small></article><article><b>5.98%</b><small>Net</small></article><article><b>47.85%</b><small>Return</small></article></div></div></div><div className="marketplace-block"><div><SectionEyebrow>MARKETPLACE</SectionEyebrow><h3>The BPTX Marketplace</h3><p>Buy and sell property tokens 24/7 with seamless access to Dubai’s real estate market. Fractional ownership allows you to invest without purchasing entire properties.</p><strong>Start from AED 2,000</strong><strong>8–12% Estimated Return</strong><small>*Estimated returns are projections and not guaranteed.</small></div><div className="marketplace-features">{["Fractional Ownership","Blockchain Powered","24/7 Trading","Transparent Records","Digital Real Estate","Secure & Regulated","Easy Transactions","Simplified Investing"].map((v,i)=><span key={v}>0{i+1} · {v}</span>)}</div></div><div className="bptx-why"><SectionEyebrow>WHY CHOOSE BPTX</SectionEyebrow><div className="bptx-why-grid"><article><h4>Digital Real Estate</h4><p>Combining traditional property with blockchain innovation.</p></article><article><h4>Secure &amp; Regulated</h4><p>Built within a trusted and compliant environment.</p></article><article><h4>Easy Transactions</h4><p>Buy, hold, and sell seamlessly in one platform.</p></article><article><h4>Simplified Investing</h4><p>No complex paperwork or delays.</p></article></div></div><div className="token-explainer"><h3>What Is a Token?</h3><p>A token represents fractional ownership in a property, enabling investors to own small shares securely on blockchain.</p><blockquote>“If a property is divided into 1,000,000 tokens, each token represents a fraction of ownership.”</blockquote><div><span>Liquidity</span><span>Accessibility</span><span>Transparency</span><span>Diversification</span></div></div></section>;
}

function HomexSection() {
  return <section className="venture-section homex-section" id="homex"><div><SectionEyebrow>HOME X</SectionEyebrow><h2>Vacation <em>Homes</em></h2><p>Transform your property into a premium vacation destination with seamless management and global reach.</p><p>List your property globally and maximize your rental income with AI-powered pricing insights.</p></div><Photo src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200" alt="Luxury vacation home" /></section>;
}

function FoundationSection() {
  return <section className="venture-section foundation-section" id="foundation"><div className="foundation-intro"><div><SectionEyebrow>SOCIAL IMPACT INITIATIVE</SectionEyebrow><h2>ONE-X <em>Foundation</em></h2><p>Empowering communities through education, innovation, and opportunity. ONE-X Foundation is dedicated to building a future where talent meets access and dreams turn into reality.</p></div><Photo src={ORIGINAL + "/images/foundation.png"} alt="Empowering futures" fallback="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85" /></div><div className="impact-grid">{impactInitiatives.map((item,i)=><article key={item.title}><span>0{i+1} / {item.category}</span><Photo src={item.image} alt={item.title} /><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div><div className="shiksha-section"><SectionEyebrow>SOCIAL ACTIVITIES</SectionEyebrow><h3>SHIKSHA YATRA</h3><Photo src={ORIGINAL + "/images/a9.png"} alt="Shiksha Yatra main social activity" fallback="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1300&q=85" /><div className="shiksha-gallery"><Photo src={ORIGINAL + "/images/a12.png"} alt="Shiksha Yatra field activity" /><Photo src={ORIGINAL + "/images/a11.png"} alt="Shiksha Yatra education activity" /></div><h4>Free Computer Awareness At Your Door By Prannath Parnami Foundation</h4><p>Education is a fundamental right of all citizens of India. Our revered Swami Shri Sadanandji Maharaj believes that we must do everything possible to educate the masses.</p><p>The syllabus includes Computer basics, MS-Word, PowerPoint, Excel, and internet usage. The journey began in February 2013 to empower rural children.</p></div></section>;
}

function AwardsSection() {
  const images = [ORIGINAL + "/images/a6.png", ORIGINAL + "/images/a8.png", ORIGINAL + "/images/a7.png", ORIGINAL + "/images/a5.png"];
  return <section className="venture-section awards-section" id="awards"><div className="section-heading"><SectionEyebrow>INTERNATIONAL AWARDS & RECOGNITIONS</SectionEyebrow><h2>My Priority <em>Nation First</em></h2></div><div className="awards-grid">{awards.map((a,i)=><article key={a.year}><Photo src={images[i]} alt={a.title} fallback={["https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1569517282132-25d22f4573e6?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1568219656418-15dd8f6de8c0?auto=format&fit=crop&w=900&q=85"][i]} /><span>DR NITTIN K.A. RECEIVING · {a.year}</span><h3>{a.title}</h3><p>{a.detail}</p></article>)}</div></section>;
}

function VenturesPage() {
  return <>
    <PageHero kicker="ONEX GROUP · GLOBAL ENTERPRISES" title={<>The <em>Ventures</em></>} subtitle="A strategic portfolio of global enterprises driving innovation and excellence across Real Estate, Education, Hospitality, and beyond." />
    <GlobalVenturesIntro />
    <DevelopmentSection />
    <ProjectsSection />
    <AcademySection />
    <PropertiesSection />
    <EntertainmentConsulting />
    <VocatechSection />
    <HospitalitySection />
    <BptxSection />
    <HomexSection />
    <FoundationSection />
    <AwardsSection />
  </>;
}

function PropertiesPage() {
  return <>
    <PageHero kicker="ONEX GROUP · PROPERTY PORTFOLIO" title={<>The <em>Properties</em></>} subtitle="Redefining luxury living and hospitality with iconic developments that stand at the intersection of innovation and comfort." />
    <HospitalitySection />
    <VocatechSection />
  </>;
}

function ConsultingOnlySection() {
  const services = [
    "Conducting Feasibility Studies",
    "Highest & Best Use Studies",
    "Competitive Market Analysis",
    "Portfolio Optimization",
    "Investment Strategy Development",
    "Market Research & Insights"
  ];
  return (
    <section className="venture-section consulting-section">
      <div className="section-heading">
        <SectionEyebrow>ONE-X CONSULTING SERVICES &amp; ADVISORY</SectionEyebrow>
        <h2>Strategic Real Estate <em>Solutions</em></h2>
        <p>Driving value through expertise &amp; innovation. We provide expert advisory services to governments, developers, and investors across the real estate lifecycle. From large-scale mixed-use developments to site-specific feasibility studies, our solutions are tailored to maximize long-term value and efficiency.</p>
      </div>
      <div className="consulting-intro">
        <SectionEyebrow>OUR EXPERTISE</SectionEyebrow>
        <h3>Real Estate Analysis &amp; Strategic Advisory</h3>
        <p>We help clients navigate complex real estate landscapes through data-driven insights, feasibility assessments, and strategic planning. Our services are designed to maximize value and reduce risk across all stages of development.</p>
      </div>
      <div className="consulting-grid">
        {services.map((service, index) => <article key={service}><span>0{index + 1}</span><h4>{service}</h4><ArrowUpRight size={17} /></article>)}
      </div>
    </section>
  );
}

function VocatechHeroOnly() {
  return (
    <section className="venture-section vocatech-section">
      <div className="vocatech-hero">
        <Photo src="https://www.nittinka.com/images/market.png" alt="Digital learning and artificial intelligence" />
        <div>
          <SectionEyebrow>FUTURE OF LEARNING</SectionEyebrow>
          <h2>VOCATECH</h2>
          <p>Empowering skills for a global workforce through AI-driven training, innovation, and real-world expertise.</p>
          <p>Bridging the gap between technology and talent by delivering industry-ready skills for tomorrow’s workforce.</p>
          <span>SCROLL</span>
        </div>
      </div>
    </section>
  );
}

function AcademyPage() {
  return <>
    <PageHero kicker="ONEX GROUP · EDUCATION" title={<>ONEX <em>Academy</em></>} subtitle="Pioneering the future of education and professional development with industry-leading courses and technical training." />
    <ConsultingOnlySection />
    <VocatechHeroOnly />
  </>;
}

function ServicesPage() {
  return <>
    <PageHero kicker="ONEX GROUP · ADVISORY" title={<>Market <em>Services</em></>} subtitle="Strategic consulting services and advisory for governments, developers, investors and enterprises." />
    <EntertainmentConsulting />
    <BptxSection />
  </>;
}

function FoundationPage() {
  return <>
    <PageHero kicker="ONEX GROUP · SOCIAL IMPACT" title={<>The <em>Foundation</em></>} subtitle="Empowering communities through education, innovation, and opportunity." />
    <FoundationSection />
    <AwardsSection />
  </>;
}

function ContactPage() {
  return <>
    <PageHero kicker="DR. NITTIN K.A. · CONTACT" title={<>Get in <em>Touch</em></>} subtitle="We welcome enquiries about business partnerships, global developments and speaking engagements." />
    <section className="contact-details"><article><Mail /><h3>Email Us</h3><p>Our team is here to help with any inquiries.</p><a href="mailto:contact@drnittin.com">contact@drnittin.com</a></article><article><Phone /><h3>Call Us</h3><p>Direct lines to our global offices.</p><span>+971 XX XXX XXXX</span><small>Phone number displayed as on the source website; please verify before publication.</small></article><article><MapPin /><h3>Visit Us</h3><p>Global headquarters in major cities.</p><span>Dubai, UAE | Toronto, CAN</span></article></section>
    <ContactBand />
    <section className="social-section"><SectionEyebrow>FOLLOW THE JOURNEY</SectionEyebrow><h2>Connect with <em>Dr. Nittin K.A.</em></h2><p>LinkedIn · Instagram · Twitter</p></section>
  </>;
}

function InsightsPage() {
  return <>
    <PageHero kicker="DR. NITTIN K.A. · INSIGHTS" title={<>Business <em>Insights</em></>} subtitle="Perspectives on global business, real estate, leadership and innovation." />
    <section className="insights-notice"><h2>Business Insights</h2><p>The original /blog page could not be retrieved during the public-site review. Its articles have not been invented or replaced. Add the original article export or source content to reproduce this section accurately.</p><a className="gold-button" href="/">RETURN HOME <ArrowRight size={15} /></a></section>
  </>;
}

const searchablePages = [
  { title: "Home", description: "Dr. Nittin K.A., ONEX Group, strategic portfolio and global footprint.", href: "/" , terms: "home founder personal brand vision empire" },
  { title: "About Dr. Nittin K.A.", description: "The Visionary, leadership story, legacy and ONEX Group verticals.", href: "/about", terms: "about biography profile 20 years sangram singh" },
  { title: "Global Ventures", description: "ONEX Development, global network and selected projects.", href: "/ventures", terms: "ventures development real estate projects canada india uae" },
  { title: "ONEX Academy", description: "Professional programs, training courses and future skills.", href: "/ventures/academy", terms: "academy education course real estate manager professional expert business gateway" },
  { title: "Properties", description: "ONEX Properties, Seven Seas and Vocatech.", href: "/ventures/properties", terms: "properties real estate property seven seas vocatech" },
  { title: "Market Services", description: "Consulting, advisory and BPTX services.", href: "/ventures/services", terms: "market services consulting advisory feasibility analysis bptx" },
  { title: "ONEX Foundation", description: "Community, education and social impact initiatives.", href: "/ventures/foundation", terms: "foundation social impact ngo shiksha yatra scholarship education" },
  { title: "BPTX", description: "Blockchain-enabled real estate tokenisation information.", href: "/ventures#bptx", terms: "bptx token blockchain property investment" },
  { title: "HOMEX", description: "Vacation homes and global property services.", href: "/ventures#homex", terms: "homex vacation homes property" },
  { title: "Contact", description: "Business enquiries and global contact information.", href: "/contact", terms: "contact email connect message enquiry" }
];

function SearchResultsPage() {
  const initialQuery = new URLSearchParams(window.location.search).get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const normalized = query.trim().toLowerCase();
  const results = normalized
    ? searchablePages.filter((item) => (item.title + " " + item.description + " " + item.terms).toLowerCase().includes(normalized))
    : [];
  const submit = (event) => {
    event.preventDefault();
    const value = query.trim();
    if (value) window.location.href = "/search?q=" + encodeURIComponent(value);
  };

  return (
    <>
      <PageHero kicker="DR. NITTIN K.A. · SEARCH" title={<>Search <em>the Website</em></>} subtitle="Find pages, ventures, projects and information across the website." />
      <section className="search-results-page">
        <form className="search-results-form" onSubmit={submit} role="search">
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages and ventures..." aria-label="Search query" />
          <button className="gold-button" type="submit"><Search size={15}/> SEARCH</button>
        </form>
        {normalized ? (
          <>
            <p className="search-result-count">{results.length} result{results.length === 1 ? "" : "s"} for “{initialQuery || query}”</p>
            {results.length ? (
              <div className="search-result-list">
                {results.map((item) => <a href={item.href} key={item.href}><div><h2>{item.title}</h2><p>{item.description}</p></div><ArrowUpRight size={17}/></a>)}
              </div>
            ) : <p className="search-empty">No matching pages found. Try searching for About, Ventures, Academy, Properties, Foundation or Contact.</p>}
          </>
        ) : <p className="search-empty">Enter a page, venture or topic to search.</p>}
        <a className="search-back-home" href="/">RETURN TO HOME <ArrowRight size={14}/></a>
      </section>
    </>
  );
}

export default function OriginalSite() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  useEffect(() => {
    const titles = {
      "/": "Dr. Nittin K.A. | Visionary Entrepreneur & Global Leader",
      "/about": "About Dr. Nittin K.A. | The Visionary Behind ONEX Group",
      "/ventures": "Global Ventures | Dr. Nittin K.A.",
      "/contact": "Contact Dr. Nittin K.A. | Global Business Inquiries",
      "/blog": "Business Insights | Dr. Nittin K.A.",
      "/search": "Search | Dr. Nittin K.A.",
      "/ventures/properties": "The Properties | Dr. Nittin K.A.",
      "/ventures/academy": "ONEX Academy | Dr. Nittin K.A.",
      "/ventures/services": "Market Services | Dr. Nittin K.A.",
      "/ventures/foundation": "The Foundation | Dr. Nittin K.A."
    };
    document.title = titles[path] || titles["/"];
    window.scrollTo(0, 0);
  }, [path]);
  let page;
  switch (path) {
    case "/about": page = <AboutPage />; break;
    case "/ventures": page = <VenturesPage />; break;
    case "/contact": page = <ContactPage />; break;
    case "/blog": page = <InsightsPage />; break;
    case "/search": page = <SearchResultsPage />; break;
    case "/ventures/properties": page = <PropertiesPage />; break;
    case "/ventures/academy": page = <AcademyPage />; break;
    case "/ventures/services": page = <ServicesPage />; break;
    case "/ventures/foundation": page = <FoundationPage />; break;
    default: page = <HomePage />;
  }
  return <div id="top"><Header /><main>{page}</main><Footer /></div>;
}
