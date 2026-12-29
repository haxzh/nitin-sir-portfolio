// import founderPortrait from "../Image/Confident Indian Professional at Desk.png";

// const pillars = [
//   {
//     label: "REAL ESTATE",
//     icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7" /><path d="M5 9.5V21h14V9.5" /><path d="M9 21v-6h6v6" /></svg>,
//   },
//   {
//     label: "EDUCATION",
//     icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3.5 2.7 8.5 2.7 12 0v-5" /><path d="M22 9v6" /></svg>,
//   },
//   {
//     label: "HOSPITALITY",
//     icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1m-3 6v-3" /></svg>,
//   },
// ];

// export default function LeadershipProfile({ id = "profile" }) {
//   return (
//     <section className="chairman-message" id={id}>
//       <div className="chairman-copy">
//         <span className="chairman-kicker">A MESSAGE FROM THE CHAIRMAN</span>
//         <h2>Visionary<br /><em>Leadership</em></h2>
//         <p>ONEX Group was founded in Canada with a vision to create a globally trusted enterprise built on excellence, innovation, and long-term value. Today, we proudly operate in more than 10 countries, with a major presence in Canada, India, and the UAE.</p>
//         <div className="chairman-pillars-note">Our three core pillars — Real Estate, Education, and Hospitality</div>
//         <div className="chairman-pillars" aria-label="Our core business pillars">
//           {pillars.map(({ label, icon }) => (
//             <div className="chairman-pillar" key={label}>
//               <span>{icon}</span>
//               <small>{label}</small>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="chairman-photo">
//         <img src={founderPortrait.src} alt="Dr. Nittin K.A. seated at his desk" loading="lazy" />
//         <div className="chairman-nameplate">
//           <strong>Dr. Nittin K.A.</strong>
//           <small>COFOUNDER &amp; CEO</small>
//         </div>
//       </div>
//     </section>
//   );
// }
// app/leadership/page.jsx
import Link from "next/link";
import founderPortrait from "../Image/Confident Indian Professional at Desk.png";

export const metadata = {
  title: "Leadership | Dr. Nittin K.A.",
  description: "Dr. Nittin K.A., Co-Founder & CEO of ONEX Empire: journey, ventures, roles and social work.",
};

const stats = [
  { value: "13,000+", label: "Broker network partners" },
  { value: "10+", label: "Countries of operation" },
  { value: "3", label: "Core markets: Canada, India, UAE" },
];

const story = [
  "Every enterprise has a beginning, and Dr. Nittin K.A.'s began at home. Born in 1981 and raised in Rajasthan, he grew up in a Marwari business family where enterprise was part of everyday life. From an early age he saw that lasting success rests on relationships, resilience and patience as much as on profit.",
  "In 2000, a new chapter opened. His father laid the foundation of the family business, and a joint venture with RAS Canada gave it an international outlook. What started as a family venture became the base for something far larger.",
  "In 2008, Dr. Nittin turned to education and established the PPU Group of Colleges, creating a platform for students and future professionals. Two years later he relocated to Toronto to expand the real estate business across borders. In 2015, the PPU Group was acquired by the Mrs. Prannath Parnami Trust, marking the successful transition of an institution built over years.",
  "Today, as Co-Founder and CEO of ONEX Empire, he brings traditional business values together with technology and a global view. His journey spans real estate, education, fashion manufacturing, hospitality and digital assets. Through it all runs one principle: build, create value and move forward to the next opportunity.",
];

const journey = [
  { year: "1981", title: "Traditional roots", text: "Born in 1981 and raised in Rajasthan in a Marwari business family, he learned early to value enterprise, relationships and long-term thinking." },
  { year: "2000", title: "Building the next chapter", text: "His father laid the foundation of the family business. A joint venture with RAS Canada created the early base for later growth in Canada and India." },
  { year: "2008", title: "Entering education", text: "He established the PPU Group of Colleges, including PPIMT, PPIPS, PPIFT, PPCE and Parnami Global School." },
  { year: "2010", title: "A global real estate vision", text: "He relocated to Toronto to lead and expand the real estate business across international markets." },
  { year: "2015", title: "Strategic transition", text: "Mrs. Prannath Parnami Trust acquired the PPU Group of Colleges at a reported valuation of ₹400 crore." },
  { year: "2025", title: "Digital assets", text: "ONEX Assets, a Dubai-based digital asset platform, extends the group into tokenized gold and fractional real estate." },
];

const ventures = [
  { name: "ONEX Properties", href: "https://onexproperty.com", text: "A technology-driven global real estate brokerage, headquartered in Canada with an operational hub in Dubai." },
  { name: "ONEX Partners", text: "A referral programme that lets agents, brokers and independent referrers worldwide take part in the Dubai property market." },
  { name: "ONEX Assets", href: "https://onexassets.com", text: "A VARA-licensed platform for asset trading, tokenized gold and fractional real estate ownership." },
];

const businessRoles = [
  "Member, Food Corporation of India, Government of India",
  "Young Leaders, BRICS Chamber of Commerce & Industry",
  "Member, Federation of Indian Export Organisations",
  "Member, Haryana Chapter of Summit India",
  "Member, Confederation of Indian Footwear Industries",
  "Member, Pharmaceutical Export Promotion Council of India",
  "Secretary, MRS Parnami Education Society",
];

const socialRoles = [
  "Chairman, V&U Medical Foundation",
  "Vice Chairman, Prannath Parnami Foundation",
  "Secretary, Vasudev Kutumbkam Foundation",
  "Secretary, JVG Foundation",
  "Secretary, Siyaram Seva Dhaam Foundation",
  "General Secretary, Pranami Goshala Trust, Haryana",
  "President, Lions Club, Hisar",
];

const causes = [
  "Community Welfare",
  "Rural Computer Education",
  "Environmental Activities",
  "Raktdaan (Blood Donation)",
  "Sight",
  "Pride of Athletes",
];

const css = `
.lp { --black: #000; --gold: #b8934a; --white: #fff; background: var(--white); color: var(--black); line-height: 1.65; }
.lp * { box-sizing: border-box; }
.lp h1, .lp h2, .lp h3, .lp p { margin: 0; }
.lp-wrap { width: min(1180px, calc(100% - 40px)); margin: 0 auto; }
.lp-hero { background: var(--white); color: var(--black); border-bottom: 1px solid var(--gold); padding: 140px 0 72px; }
.lp-hero-grid { display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 64px; align-items: center; }
.lp-eyebrow { color: var(--gold); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; }
.lp h1 { font-size: clamp(2.6rem, 6vw, 4.8rem); line-height: 1.05; margin: 16px 0; }
.lp-role { font-size: 1.15rem; margin-bottom: 24px !important; }
.lp-lead { max-width: 640px; }
.lp-photo { aspect-ratio: 4 / 5; width: 100%; object-fit: cover; border: 1px solid var(--gold); }
.lp-stats { display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 1px solid var(--gold); }
.lp-stat { padding: 32px 16px; text-align: center; }
.lp-stat strong { display: block; font-size: 2.2rem; color: var(--gold); }
.lp-section { padding: 88px 0; }
.lp-alt { border-top: 1px solid var(--gold); }
.lp h2 { font-size: clamp(1.8rem, 3.5vw, 2.8rem); color: var(--black); margin: 8px 0 40px; line-height: 1.15; }
.lp .lp-story p:not(.lp-eyebrow) { max-width: 820px; font-size: 1.15rem; margin-bottom: 22px; }
.lp-row { display: grid; grid-template-columns: 120px 260px 1fr; gap: 28px; padding: 28px 0; border-top: 1px solid var(--gold); }
.lp-row strong { color: var(--gold); font-size: 1.5rem; }
.lp-row p, .lp-card p { color: var(--black); }
.lp-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.lp-card { padding: 32px; border: 1px solid var(--gold); border-top-width: 3px; }
.lp-card h3 { color: var(--black); margin-bottom: 12px; }
.lp-card a { display: inline-block; margin-top: 18px; color: var(--black); font-weight: 700; }
.lp-roles { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
.lp-roles h3 { color: var(--black); margin-bottom: 12px; }
.lp-roles ul { list-style: none; margin: 0; padding: 0; }
.lp-roles li { padding: 14px 0; border-bottom: 1px solid var(--gold); }
.lp-causes { display: flex; flex-wrap: wrap; gap: 12px; list-style: none; margin: 32px 0 0; padding: 0; }
.lp-causes li { border: 1px solid var(--gold); padding: 10px 20px; }
.lp-cta { background: var(--white); color: var(--black); border-top: 1px solid var(--gold); text-align: center; padding: 72px 20px; }
.lp-cta h2 { color: var(--black); }
.lp-cta a { display: inline-block; background: var(--gold); color: var(--black); padding: 14px 32px; text-decoration: none; font-weight: 700; }
@media (max-width: 860px) {
  .lp-hero-grid, .lp-cards, .lp-roles, .lp-stats { grid-template-columns: 1fr; }
  .lp-row { grid-template-columns: 1fr; gap: 8px; }
  .lp-section { padding: 56px 0; }
  .lp-photo { max-width: 360px; }
}
`;

export default function LeadershipPage() {
  return (
    <main className="lp">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section className="lp-hero">
        <div className="lp-wrap lp-hero-grid">
          <div>
            <p className="lp-eyebrow">Leadership</p>
            <h1>Dr. Nittin K.A.</h1>
            <p className="lp-role">Co-Founder &amp; CEO, ONEX Empire</p>
            <p className="lp-lead">
              An entrepreneur who combines traditional business values with innovation,
              technology and an international outlook, across real estate, education,
              fashion manufacturing, hospitality and digital assets.
            </p>
          </div>
          <img className="lp-photo" src={founderPortrait.src} alt="Dr. Nittin K.A. seated at his desk" />
        </div>
      </section>

      <section className="lp-wrap lp-stats">
        {stats.map((stat) => (
          <div className="lp-stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="lp-section">
        <div className="lp-wrap lp-story">
          <p className="lp-eyebrow">His Story</p>
          <h2>Built on roots, driven by vision</h2>
          {story.map((para) => <p key={para}>{para}</p>)}
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <p className="lp-eyebrow">The Journey</p>
          <h2>From family roots to a global enterprise</h2>
          {journey.map((item) => (
            <article className="lp-row" key={item.year}>
              <strong>{item.year}</strong>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lp-section lp-alt">
        <div className="lp-wrap">
          <p className="lp-eyebrow">Ventures</p>
          <h2>Leading ONEX Empire</h2>
          <div className="lp-cards">
            {ventures.map((venture) => (
              <article className="lp-card" key={venture.name}>
                <h3>{venture.name}</h3>
                <p>{venture.text}</p>
                {venture.href && (
                  <a href={venture.href} target="_blank" rel="noopener noreferrer">Visit website ↗</a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <p className="lp-eyebrow">Positions</p>
          <h2>Roles in industry and society</h2>
          <div className="lp-roles">
            <div>
              <h3>Industry &amp; Trade</h3>
              <ul>{businessRoles.map((role) => <li key={role}>{role}</li>)}</ul>
            </div>
            <div>
              <h3>Social Leadership</h3>
              <ul>{socialRoles.map((role) => <li key={role}>{role}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-section lp-alt">
        <div className="lp-wrap">
          <p className="lp-eyebrow">ONEX Foundation</p>
          <h2>Leadership that gives back</h2>
          <p>
            The Foundation works to close gaps in digital skills, community support and
            environmental care, built around six causes.
          </p>
          <ul className="lp-causes">
            {causes.map((cause) => <li key={cause}>{cause}</li>)}
          </ul>
        </div>
      </section>

      <section className="lp-cta">
        <h2>Building global legacies</h2>
        <Link href="/#contact">Get in touch ↗</Link>
      </section>
    </main>
  );
}