import "./discover.css";
import founderPortrait from "../Image/Confident Indian Professional at Desk.png";
import fatherPortrait from "../Image/fatherimage.jpg";

const discoverImages = {
  hero: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=90",
  partners: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
  assets: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
  foundation: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
  portrait: founderPortrait,
  father: fatherPortrait,
};

// Replace with the real contact address before publishing
const CONTACT_EMAIL = "your-email@example.com";

const nav = [
  ["About", "#about"],
  ["Journey", "#journey"],
  ["Ventures", "#ventures"],
  ["Partners", "#programme"],
  ["Global", "#global"],
  ["Foundation", "#foundation"],
];

const stats = [
  ["2000", "Family business legacy begins"],
  ["13,000+", "Active broker network partners"],
  ["₹400 Cr", "Reported valuation at PPU Group acquisition"],
  ["AED 500", "Entry point for fractional real estate"],
];

const values = [
  ["Enterprise", "A Marwari business family background that shaped an early understanding of entrepreneurship."],
  ["Relationships", "Trust and international collaboration at the heart of a long-term family business journey."],
  ["Resilience", "A journey that has evolved across industries, institutions and countries."],
  ["Long-term Value", "Build, create value, and strategically move forward toward the next opportunity."],
];

const journey = [
  ["1981", "Traditional Roots", "Born and raised in Rajasthan, India, into a Marwari business family deeply rooted in enterprise, relationships, resilience and long-term value creation. His early exposure to the family's traditional business environment gave him an understanding of entrepreneurship from an early age."],
  ["2000", "Building the Next Chapter", "The entrepreneurial journey began with the vision and initiative of Dr. Nittin K.A.'s father, who laid the foundation of the family's business legacy. A joint venture with RAS Canada established early foundations that later contributed to the growth of ONEX Empire and ONEX Development across Canada and India."],
  ["2008", "Entering Education", "Dr. Nittin K.A. expanded into the education sector, establishing the PPU Group of Colleges, including PPIMT, PPIPS, PPIFT, PPCE and Parnami Global School (PGS). It marked a transition from building businesses to building future generations."],
  ["2010", "A Global Real Estate Vision", "He relocated to Toronto, Canada, to lead and expand his real estate business across international markets, developing ONEX Development and strengthening its presence across Canada, India and the UAE."],
  ["2015", "Strategic Transition", "The Mrs. Prannath Parnami Trust acquired the PPU Group of Colleges at a reported valuation of ₹400 crore, the successful transition of an institution built through years of entrepreneurial vision and development."],
  ["2025", "Digital Assets", "OneX Assets: a VARA-licensed digital asset platform based in Dubai, covering asset trading, tokenized gold and fractional real estate ownership."],
];

const colleges = ["PPIMT", "PPIPS", "PPIFT", "PPCE", "Parnami Global School"];

const ventures = [
  {
    no: "01",
    name: "ONEX Properties",
    tag: "Global Real Estate Brokerage",
    image: discoverImages.hero,
    text: "A technology-driven global real estate brokerage founded to connect property opportunities, investors and real estate professionals across international markets.",
    points: [
      "Technology-first approach with deep market expertise",
      "Built to operate seamlessly across borders",
      "Access to opportunities once fragmented across regions, languages and regulatory systems",
      "Global HQ in Canada, operational hub in Dubai",
    ],
  },
  {
    no: "02",
    name: "ONEX Partners",
    tag: "Real Estate Affiliate Network",
    image: discoverImages.partners,
    text: "A technology-driven affiliate network that enables agents, brokers and independent referrers worldwide to earn by directing international buyers toward high-ticket Dubai property developments.",
    points: [
      "Extension of the ONEX Properties global brokerage",
      "No need to relocate or hold local licensing",
      "ONEX Partnerships Portal manages the referral ecosystem",
      "13,000+ active broker network partners",
    ],
  },
  {
    no: "03",
    name: "ONEX Assets",
    tag: "Digital Asset Platform",
    image: discoverImages.assets,
    text: "A VARA-licensed digital asset platform headquartered in Dubai, with a presence extending to India and Canada.",
    points: [
      "Asset trading and tokenized gold",
      "Fractional real estate ownership",
      "Blockchain technology, including the XDC Network",
      "Premium real estate investment from as little as AED 500",
    ],
  },
];

const pillars = [
  ["Build Locally, Scale Globally", "Build your business your way with the support of a global brand, a collaborative community and scalable systems tailored for success in any market."],
  ["More Than Commission", "Grow your income and impact through equity opportunities and performance-based rewards that recognize leadership, collaboration and long-term value creation."],
  ["Elevate Through Innovation", "An AI-powered platform simplifies onboarding, marketing, transactions and payouts, so you can focus on clients, growth and your brand."],
];

const pipeline = [
  ["Referral", "Partners direct international buyers to Dubai developments."],
  ["Lead", "The dedicated CRM application tracks every lead."],
  ["Transaction", "Partners get full visibility into their pipeline."],
  ["Payout", "Payouts are tracked through to the closed deal."],
];

const causes = [
  "Community Welfare",
  "Rural Computer Education",
  "Environmental Activities",
  "Raktdaan",
  "Sight",
  "Pride of Athletes",
];

function Heading({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <div className="reveal mb-16 max-w-3xl">
      <p className="mb-5 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.4em] text-[#c9a24a]">
        <span className="h-px w-12 bg-[#c9a24a]" />
        {label}
      </p>
      <h2 className="font-[family-name:var(--serif)] text-4xl font-semibold leading-tight sm:text-6xl">{title}</h2>
      {text && <p className="mt-6 text-lg leading-relaxed opacity-70">{text}</p>}
    </div>
  );
}

export default function Page() {
  return (
    <main className="discover-page overflow-x-clip bg-[#05070f] font-[family-name:var(--sans)] text-[#ece8df] antialiased">
      <header className="legacy-header">
        <div className="legacy-header-inner">
          <a href="#top" className="legacy-brand" aria-label="ONEX Empire home">
            <span className="legacy-brand-mark">O</span>
            <span>ONEX <small>EMPIRE</small></span>
          </a>
          <details className="legacy-menu">
            <summary aria-label="Open page navigation">
              <span />
              <span />
              <span />
            </summary>
            <nav aria-label="Discover page navigation">
              {nav.map(([name, href]) => (
                <a key={href} href={href}>{name}<span aria-hidden="true">↗</span></a>
              ))}
            </nav>
          </details>
        </div>
      </header>

      <section id="top" className="legacy-hero">
        <img className="legacy-hero-background" src={discoverImages.hero} alt="" />
        <div className="legacy-hero-shade" />
        <img
          className="legacy-hero-father"
          src={discoverImages.father}
          alt="Portrait of Dr. Nittin K.A.'s father"
        />
        <div className="legacy-hero-content">
          <p className="legacy-eyebrow">A family story · ONEX Empire</p>
          <h1>Growing<br /><em>Legacies</em></h1>
          <p className="legacy-hero-copy">
            The entrepreneurial journey of Dr. Nittin K.A. began with his father’s vision—a foundation that continues to shape the future.
          </p>
          <a className="legacy-down-link" href="#about" aria-label="Scroll to discover the story">
            <span>Discover the story</span>
            <span className="legacy-down-icon" aria-hidden="true">↓</span>
          </a>
        </div>
        <span className="legacy-hero-index" aria-hidden="true">01 / THE BEGINNING</span>
      </section>

      <section className="legacy-intro" id="about">
        <p className="legacy-eyebrow">Honouring the past. Building what comes next.</p>
        <h2>A legacy shaped by<br /><em>generations of enterprise.</em></h2>
        <p>
          A family business legacy, an early understanding of entrepreneurship and a vision to build across borders. Discover the milestones that shaped Dr. Nittin K.A.’s journey.
        </p>
        <a href="#journey" className="legacy-intro-link">Explore the timeline <span aria-hidden="true">↓</span></a>
      </section>

      {/* Stats */}
      <section className="mx-auto grid max-w-7xl gap-px px-6 py-24 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="reveal border-l border-[#c9a24a]/40 px-8 py-6">
            <p className="gold font-[family-name:var(--serif)] text-5xl font-bold">{value}</p>
            <p className="mt-3 text-sm text-white/60">{label}</p>
          </div>
        ))}
      </section>

      {/* Journey */}
      <section id="journey" className="scroll-mt-20 bg-[#f4efe4] py-32 text-[#141826]">
        <div className="mx-auto max-w-6xl px-6">
          <Heading label="The Journey" title="From Rajasthan to a global enterprise" />
          <nav className="legacy-year-nav" aria-label="Jump to a year in the journey">
            {journey.map(([year]) => (
              <a key={year} href={`#year-${year}`}>{year}</a>
            ))}
          </nav>
          <ol className="relative border-l border-[#c9a24a]/50">
            {journey.map(([year, title, text]) => (
              <li id={`year-${year}`} key={year} className="reveal relative grid gap-4 pb-20 pl-10 last:pb-0 md:grid-cols-[240px_1fr]">
                <span className="absolute -left-[7px] top-5 h-3.5 w-3.5 rounded-full bg-[#c9a24a] ring-8 ring-[#f4efe4]" />
                <p className="font-[family-name:var(--serif)] text-6xl font-bold text-[#8a6a22]">{year}</p>
                <div>
                  <h3 className="font-[family-name:var(--serif)] text-3xl font-semibold">{title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-[#141826]/70">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="legacy-founder">
        <div className="legacy-founder-image-wrap">
          <img src={discoverImages.father} alt="Portrait of Dr. Nittin K.A.'s father" loading="lazy" />
          <span>THE FOUNDATION</span>
        </div>
        <div className="legacy-founder-copy">
          <p className="legacy-eyebrow">The story begins with family</p>
          <h2>A vision that became<br /><em>a lasting foundation.</em></h2>
          <p>
            The entrepreneurial journey began with the vision and initiative of Dr. Nittin K.A.’s father, who laid the foundation of the family’s business legacy. A joint venture with RAS Canada established early foundations that later contributed to ONEX Empire and ONEX Development across Canada and India.
          </p>
          <span className="legacy-founder-caption">A father’s vision. A family’s continuing journey.</span>
        </div>
      </section>

      <section id="profile" className="mx-auto grid max-w-7xl scroll-mt-24 items-start gap-16 px-6 py-28 lg:grid-cols-2">
        <div className="reveal relative">
          <div className="absolute -bottom-5 -right-5 h-full w-full rounded-[2rem] border border-[#c9a24a]/50" />
          <img src={discoverImages.portrait} alt="Portrait of Dr. Nittin K.A." className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top" />
        </div>
        <div>
          <Heading label="About" title="A new generation of global entrepreneur" />
          <div className="reveal -mt-6 space-y-6 text-lg leading-relaxed text-white/70">
            <p>Dr. Nittin K.A. represents leaders who combine traditional business values with innovation, technology and an international outlook.</p>
            <p>His entrepreneurial journey spans multiple industries, including real estate development and brokerage, education, fashion manufacturing, hospitality and emerging digital asset solutions.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map(([title, text]) => (
              <div key={title} className="reveal rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="font-[family-name:var(--serif)] text-2xl text-[#e3c372]">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="mx-auto max-w-7xl px-6 py-32 text-center">
        <p className="reveal text-xs uppercase tracking-[0.4em] text-[#c9a24a]">PPU Group of Colleges · 2008–2015</p>
        <h2 className="reveal mt-6 font-[family-name:var(--serif)] text-4xl font-semibold sm:text-6xl">Building future generations</h2>
        <p className="reveal mx-auto mt-6 max-w-2xl text-lg text-white/60">A strong institutional platform for students and future professionals.</p>
        <div className="mt-14 flex flex-wrap justify-center gap-4">
          {colleges.map((c) => (
            <span key={c} className="reveal rounded-full border border-[#c9a24a]/40 px-8 py-4 font-[family-name:var(--serif)] text-2xl">{c}</span>
          ))}
        </div>
      </section>

      {/* Ventures */}
      <section id="ventures" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
        <Heading label="Ventures" title="The ONEX ecosystem" text="Real estate, partnerships and digital assets, connected across international markets." />
        <div className="space-y-32">
          {ventures.map((v, i) => (
            <article key={v.name} className="reveal grid items-center gap-14 lg:grid-cols-2">
              <div className={`group overflow-hidden rounded-[2rem] border border-white/10 ${i % 2 ? "lg:order-2" : ""}`}>
                <img src={v.image} alt={v.name} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div>
                <p className="gold font-[family-name:var(--serif)] text-7xl font-bold">{v.no}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.35em] text-white/50">{v.tag}</p>
                <h3 className="mt-3 font-[family-name:var(--serif)] text-5xl font-semibold">{v.name}</h3>
                <p className="mt-6 text-lg leading-relaxed text-white/70">{v.text}</p>
                <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                  {v.points.map((p) => (
                    <li key={p} className="flex gap-4 py-4 text-white/80">
                      <span className="text-[#c9a24a]">✦</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Partners programme */}
      <section id="programme" className="mt-24 scroll-mt-20 bg-gradient-to-b from-[#0c1230] to-[#05070f] py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Heading label="ONEX Partners Programme" title="Your Future, Unlocked with ONEX" text="A borderless model built for agents. With global reach, multiple income streams and powerful virtual tools, ONEX gives you the freedom to grow your business your way, anywhere." />
          <div className="grid gap-6 lg:grid-cols-3">
            {pillars.map(([title, text], i) => (
              <div key={title} className="reveal rounded-3xl border border-white/10 bg-white/[0.04] p-10 transition hover:-translate-y-2 hover:border-[#c9a24a]">
                <p className="gold font-[family-name:var(--serif)] text-5xl">0{i + 1}</p>
                <h3 className="mt-8 font-[family-name:var(--serif)] text-3xl font-semibold">{title}</h3>
                <p className="mt-4 leading-relaxed text-white/65">{text}</p>
              </div>
            ))}
          </div>
          <h3 className="reveal mt-24 font-[family-name:var(--serif)] text-4xl">From first referral to closed deal</h3>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pipeline.map(([title, text], i) => (
              <div key={title} className="reveal border-t border-[#c9a24a]/50 pt-6">
                <p className="text-xs tracking-[0.3em] text-[#c9a24a]">STEP {i + 1}</p>
                <h4 className="mt-3 text-xl font-semibold">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global */}
      <section id="global" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-32">
        <Heading label="Global Structure" title="Three countries, one vision" />
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            ["Canada", "Global Headquarters", "A stable, internationally trusted base anchoring corporate governance, operations and international strategy."],
            ["Dubai, UAE", "Operational Hub", "Major operational hub and global brand launch centre, driving regional growth and expansion into the wider Middle East."],
            ["India", "Roots & Presence", "Where the journey began, with a continuing presence through ONEX Development and ONEX Assets."],
          ].map(([country, role, text]) => (
            <div key={country} className="reveal flex min-h-80 flex-col justify-end rounded-3xl border border-[#c9a24a]/30 bg-[radial-gradient(circle_at_top_right,rgba(201,162,74,0.22),transparent_60%)] p-10">
              <p className="text-xs uppercase tracking-[0.35em] text-[#e3c372]">{role}</p>
              <h3 className="mt-3 font-[family-name:var(--serif)] text-5xl font-semibold">{country}</h3>
              <p className="mt-4 leading-relaxed text-white/65">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Foundation */}
      <section id="foundation" className="scroll-mt-20 bg-[#f4efe4] py-32 text-[#141826]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <Heading label="ONEX Foundation" title="6 Causes. 10,000+ Lives Changed." text="Established to address pressing gaps facing underserved communities: limited access to digital skills, inadequate community support systems and the growing need for environmental stewardship." />
              <ul className="grid gap-4 sm:grid-cols-2">
                {causes.map((cause, i) => (
                  <li key={cause} className="reveal rounded-2xl border border-[#141826]/15 bg-white/60 p-6">
                    <span className="text-sm text-[#8a6a22]">0{i + 1}</span>
                    <p className="mt-2 font-[family-name:var(--serif)] text-2xl font-semibold">{cause}</p>
                  </li>
                ))}
              </ul>
            </div>
            <img src={discoverImages.foundation} alt="ONEX Foundation community work" className="reveal h-full min-h-96 w-full rounded-[2rem] object-cover" />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 px-6 py-40 text-center">
        <h2 className="reveal mx-auto max-w-4xl font-[family-name:var(--serif)] text-5xl font-semibold leading-tight sm:text-7xl">
          Build Locally. <span className="gold">Scale Globally.</span>
        </h2>
        <p className="reveal mx-auto mt-8 max-w-xl text-lg text-white/60">Connect with the ONEX Empire team about partnerships and opportunities.</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="reveal mt-10 inline-block rounded-full bg-gradient-to-r from-[#f1dc9d] to-[#b38d37] px-10 py-5 font-semibold text-black">Get in Touch</a>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row">
          <div>
            <p className="font-[family-name:var(--serif)] text-3xl">Dr. Nittin K.A.</p>
            <p className="mt-2 text-sm text-white/50">Co-Founder &amp; CEO, ONEX Empire</p>
          </div>
          <nav className="flex flex-wrap gap-6 text-sm text-white/60">
            {nav.map(([name, href]) => (
              <a key={href} href={href} className="hover:text-[#e3c372]">{name}</a>
            ))}
          </nav>
        </div>
        <p className="mx-auto mt-12 max-w-7xl text-xs text-white/40">© 2026 ONEX Empire. All rights reserved.</p>
      </footer>
    </main>
  );
}