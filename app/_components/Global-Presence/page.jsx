// app/global-presence/page.jsx
import Link from "next/link";

export const metadata = {
  title: "Global Presence | Dr. Nittin K.A.",
  description: "ONEX Group's presence across Canada, the UAE, India and other international markets.",
};

const stats = [
  { value: "10+", label: "Countries of operation" },
  { value: "13,000+", label: "Broker network partners" },
  { value: "3", label: "Core markets" },
];

const hubs = [
  {
    // code: "CA",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Toronto skyline beside Lake Ontario",
    role: "Global Headquarters",
    text: "A stable, internationally trusted base that anchors corporate governance, operations and international strategy.",
    points: ["Corporate governance", "International strategy", "ONEX Properties headquarters"],
  },
  {
    // code: "AE",
    country: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Dubai skyline at dusk",
    role: "Operational Hub",
    text: "The major operational hub and global brand launch centre, driving regional growth and expansion into the wider Middle East.",
    points: ["ONEX Assets headquarters", "Seven Seas Hotel", "Global brand launch centre"],
  },
  {
    // code: "IN",
    country: "India",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "The Taj Mahal in Agra, India",
    role: "Roots & Presence",
    text: "Where the journey began, with a continuing presence through ONEX Development and ONEX Assets.",
    points: ["Family business roots", "Education ventures", "ONEX Development"],
  },
];

const markets = ["Canada", "United Arab Emirates", "India", "United Kingdom", "Europe", "Nepal", "Bangladesh", "Thailand"];

const milestones = [
  { year: "2000", text: "A joint venture with RAS Canada creates the first international link." },
  { year: "2010", text: "Dr. Nittin K.A. relocates to Toronto to expand the real estate business." },
  { year: "2025", text: "ONEX Assets, headquartered in Dubai, extends the group into digital assets." },
];

const css = `
.gp { --nav-height: 82px; --section-space: clamp(48px, 6vw, 80px); padding-top: var(--nav-height); background: #fff; color: #000; line-height: 1.65; }
.gp * { box-sizing: border-box; }
.gp h1, .gp h2, .gp h3, .gp p { margin: 0; color: inherit; }
.gp-wrap { width: min(1200px, calc(100% - 40px)); margin: 0 auto; }
.gp-hero { padding-block: var(--section-space); text-align: center; }
.gp .gp-eyebrow { color: #b8934a; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase; }
.gp h1 { font-size: clamp(2.6rem, 7vw, 5.4rem); line-height: 1.05; margin: 18px 0 24px; }
.gp em { color: #b8934a; }
.gp-hero p:last-child { max-width: 620px; margin: 0 auto; font-size: 1.1rem; }
.gp-stats { display: grid; grid-template-columns: repeat(3, 1fr); border-block: 1px solid #b8934a; text-align: center; }
.gp-stats div { padding: 34px 16px; }
.gp-stats strong { display: block; font-size: 2.6rem; line-height: 1.2; color: #b8934a; }
.gp-section { padding-block: var(--section-space); }
.gp-section + .gp-section { padding-top: 0; }
.gp h2 { font-size: clamp(2rem, 4vw, 3rem); line-height: 1.15; margin: 10px 0 40px; }
.gp-hubs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.gp-hub { overflow: hidden; border: 1px solid #b8934a; }
.gp-hub-image { display: block; width: 100%; height: clamp(220px, 22vw, 280px); object-fit: cover; }
.gp-hub-content { padding: 28px 30px 30px; }
.gp-code { display: block; font-size: 3.6rem; font-weight: 300; line-height: 1; color: #b8934a; margin-bottom: 28px; }
.gp-hub h3 { font-size: 1.8rem; margin: 6px 0 14px; }
.gp-hub ul { list-style: none; margin: 24px 0 0; padding: 0; }
.gp-hub li { padding: 12px 0; border-top: 1px solid rgba(184,147,74,.4); }
.gp-markets { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; list-style: none; margin: 0; padding: 0; }
.gp-markets li { border: 1px solid #b8934a; padding: 24px 16px; text-align: center; font-weight: 700; }
.gp-row { display: grid; grid-template-columns: 140px 1fr; gap: 24px; padding: 26px 0; border-top: 1px solid rgba(184,147,74,.4); }
.gp-row strong { color: #b8934a; font-size: 1.6rem; line-height: 1.2; }
.gp-cta { text-align: center; padding: var(--section-space) 20px; border-top: 1px solid #b8934a; }
.gp-cta a { display: inline-block; background: #b8934a; color: #000; padding: 15px 34px; font-weight: 700; text-decoration: none; }
@media (max-width: 900px) {
  .gp-hubs { grid-template-columns: 1fr; }
  .gp-markets { grid-template-columns: repeat(2, 1fr); }
  .gp-stats { grid-template-columns: 1fr; }
}
@media (max-width: 860px) { .gp { --nav-height: 68px; } }
@media (max-width: 500px) { .gp-row { grid-template-columns: 1fr; gap: 8px; } }
`;

export default function GlobalPresencePage() {
  return (
    <main className="gp" id="home">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section className="gp-hero gp-wrap">
        <p className="gp-eyebrow">Global Presence</p>
        <h1>One vision, <em>many markets</em></h1>
        <p>Founded in Canada, with a major presence in Canada, India and the UAE, ONEX operates across international markets.</p>
      </section>

      <section className="gp-wrap gp-stats">
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="gp-section">
        <div className="gp-wrap">
          <p className="gp-eyebrow">Core Markets</p>
          <h2>Where we are anchored</h2>
          <div className="gp-hubs">
            {hubs.map((hub) => (
              <article className="gp-hub" key={hub.country}>
                <img
                  className="gp-hub-image"
                  src={hub.image}
                  alt={hub.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
                <div className="gp-hub-content">
                  <span className="gp-code" aria-hidden="true">{hub.code}</span>
                  <p className="gp-eyebrow">{hub.role}</p>
                  <h3>{hub.country}</h3>
                  <p>{hub.text}</p>
                  <ul>{hub.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gp-section">
        <div className="gp-wrap">
          <p className="gp-eyebrow">International Reach</p>
          <h2>Markets we serve</h2>
          <ul className="gp-markets">
            {markets.map((market) => <li key={market}>{market}</li>)}
          </ul>
        </div>
      </section>

      <section className="gp-section">
        <div className="gp-wrap">
          <p className="gp-eyebrow">Expansion</p>
          <h2>How the footprint grew</h2>
          {milestones.map((item) => (
            <div className="gp-row" key={item.year}>
              <strong>{item.year}</strong>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="gp-cta">
        <p className="gp-eyebrow">Partner with us</p>
        <h2>Build locally. <em>Scale globally.</em></h2>
        {/* <Link href="/#contact">Get in touch ↗</Link> */}
      </section>
    </main>
  );
}