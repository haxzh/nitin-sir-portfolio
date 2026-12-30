
// // app/leadership/page.jsx
// import sirPortrait from "../../_assets/Image/Confident Indian Professional at Desk.png";
// import leadershipPortrait from "../../_assets/Image/leadership.png";
// import assetsCard from "../../_assets/Image/onex-assets-card.jpg";
// import partnersImage from "../../_assets/Image/onex-partners.jpg";
// import foundationPoster from "../../_assets/Image/onex-foundation.jpg";

// const unsplash = (id, width = 1400) =>
//   `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=85`;

// export const metadata = {
//   title: "Leadership | Dr. Nittin K.A.",
//   description: "Dr. Nittin K.A., Co-Founder & CEO of ONEX Empire: journey, ventures, roles and social work.",
// };

// const stats = [
//   { value: "13,000+", label: "Broker network partners" },
//   { value: "10+", label: "Countries of operation" },
//   { value: "3", label: "Core markets: Canada, India, UAE" },
// ];

// const story = [
//   "Every enterprise has a beginning, and Dr. Nittin K.A.'s began at home. Born in 1981 and raised in Rajasthan, he grew up in a Marwari business family where enterprise was part of everyday life. From an early age he saw that lasting success rests on relationships, resilience and patience as much as on profit.",
//   "In 2000, a new chapter opened. His father laid the foundation of the family business, and a joint venture with RAS Canada gave it an international outlook. What started as a family venture became the base for something far larger.",
//   "In 2008, Dr. Nittin turned to education and established the PPU Group of Colleges, creating a platform for students and future professionals. Two years later he relocated to Toronto to expand the real estate business across borders. In 2015, the PPU Group was acquired by the Mrs. Prannath Parnami Trust, marking the successful transition of an institution built over years.",
//   "Today, as Co-Founder and CEO of ONEX Empire, he brings traditional business values together with technology and a global view. His journey spans real estate, education, fashion manufacturing, hospitality and digital assets. Through it all runs one principle: build, create value and move forward to the next opportunity.",
// ];

// const journey = [
//   { year: "1981", title: "Traditional roots", text: "Born in 1981 and raised in Rajasthan in a Marwari business family, he learned early to value enterprise, relationships and long-term thinking." },
//   { year: "2000", title: "Building the next chapter", text: "His father laid the foundation of the family business. A joint venture with RAS Canada created the early base for later growth in Canada and India." },
//   { year: "2008", title: "Entering education", text: "He established the PPU Group of Colleges, including PPIMT, PPIPS, PPIFT, PPCE and Parnami Global School." },
//   { year: "2010", title: "A global real estate vision", text: "He relocated to Toronto to lead and expand the real estate business across international markets." },
//   { year: "2015", title: "Strategic transition", text: "Mrs. Prannath Parnami Trust acquired the PPU Group of Colleges at a reported valuation of ₹400 crore." },
//   { year: "2025", title: "Digital assets", text: "ONEX Assets, a Dubai-based digital asset platform, extends the group into tokenized gold and fractional real estate." },
// ];

// const businessRoles = [
//   "Member, Food Corporation of India, Government of India",
//   "Young Leaders, BRICS Chamber of Commerce & Industry",
//   "Member, Federation of Indian Export Organisations",
//   "Member, Haryana Chapter of Summit India",
//   "Member, Confederation of Indian Footwear Industries",
//   "Member, Pharmaceutical Export Promotion Council of India",
//   "Secretary, MRS Parnami Education Society",
// ];

// const socialRoles = [
//   "Chairman, V&U Medical Foundation",
//   "Vice Chairman, Prannath Parnami Foundation",
//   "Secretary, Vasudev Kutumbkam Foundation",
//   "Secretary, JVG Foundation",
//   "Secretary, Siyaram Seva Dhaam Foundation",
//   "General Secretary, Pranami Goshala Trust, Haryana",
//   "President, Lions Club, Hisar",
// ];

// const causes = [
//   "Community Welfare",
//   "Rural Computer Education",
//   "Environmental Activities",
//   "Raktdaan (Blood Donation)",
//   "Sight",
//   "Pride of Athletes",
// ];

// const values = [
//   ["Enterprise", "A Marwari business family background that shaped an early understanding of entrepreneurship."],
//   ["Relationships", "Trust and international collaboration at the heart of a long-term family business journey."],
//   ["Resilience", "A journey that has evolved across industries, institutions and countries."],
//   ["Long-term Value", "Build, create value, and strategically move forward toward the next opportunity."],
// ];

// const industries = ["Real Estate", "Brokerage", "Education", "Fashion Manufacturing", "Hospitality", "Digital Assets"];

// const ecosystem = [
//   {
//     name: "ONEX Properties",
//     tag: "Global Real Estate Brokerage",
//     image: unsplash("1600596542815-ffad4c1539a9"),
//     text: "A technology-driven global real estate brokerage founded to connect property opportunities, investors and real estate professionals across international markets.",
//     points: ["Technology-first approach with deep market expertise", "Built to operate seamlessly across borders", "Access to opportunities once fragmented across regions, languages and regulatory systems", "Global HQ in Canada, operational hub in Dubai"],
//   },
//   {
//     name: "ONEX Partners",
//     tag: "Real Estate Affiliate Network",
//     image: partnersImage.src,
//     fit: "lp-image-contain",
//     text: "A technology-driven affiliate network that enables agents, brokers and independent referrers worldwide to earn by directing international buyers toward high-ticket Dubai property developments.",
//     points: ["Extension of the ONEX Properties global brokerage", "No need to relocate or hold local licensing", "ONEX Partnerships Portal manages the referral ecosystem", "13,000+ active broker network partners"],
//   },
//   {
//     name: "ONEX Assets",
//     tag: "Digital Asset Platform",
//     image: assetsCard.src,
//     fit: "lp-image-contain lp-image-white",
//     text: "A VARA-licensed digital asset platform headquartered in Dubai, with a presence extending to India and Canada.",
//     points: ["Asset trading and tokenized gold", "Fractional real estate ownership", "Blockchain technology, including the XDC Network", "Premium real estate investment from as little as AED 500"],
//   },
// ];

// const partnerPillars = [
//   ["Build Locally, Scale Globally", "Build your business your way with the support of a global brand, a collaborative community and scalable systems tailored for success in any market."],
//   ["More Than Commission", "Grow your income and impact through equity opportunities and performance-based rewards that recognize leadership, collaboration and long-term value creation."],
//   ["Elevate Through Innovation", "An AI-powered platform simplifies onboarding, marketing, transactions and payouts, so you can focus on clients, growth and your brand."],
// ];

// const partnerFlow = [
//   ["Referral", "Partners direct international buyers to Dubai developments."],
//   ["Lead", "The dedicated CRM application tracks every lead."],
//   ["Transaction", "Partners get full visibility into their pipeline."],
//   ["Payout", "Payouts are tracked through to the closed deal."],
// ];

// const css = `
// .lp { --black: #000; --gold: #b8934a; --white: #fff; --section-space: clamp(48px, 6vw, 80px); background: var(--white); color: var(--black); line-height: 1.65; }
// .lp * { box-sizing: border-box; }
// .lp h1, .lp h2, .lp h3, .lp p { margin: 0; }
// .lp-wrap { width: min(1180px, calc(100% - 40px)); margin: 0 auto; }
// .lp-hero { --nav: 82px; font-family: 'Segoe UI', system-ui, Arial, sans-serif; position: relative; isolation: isolate; overflow: hidden; height: calc(100svh - var(--nav)); min-height: 520px; background: radial-gradient(ellipse 55% 85% at 76% 58%, #15508c 0%, transparent 70%), linear-gradient(100deg, #050f22 0%, #08203f 52%, #0b2a52 100%); color: #fff; }
// .lp-hero-shape { position: absolute; z-index: -1; right: 2%; bottom: -6%; width: min(60vw, 900px); height: 90%; fill: #3f83c9; opacity: .13; }
// .lp-hero-inner { position: relative; width: min(1260px, calc(100% - 48px)); height: 100%; margin: 0 auto; }
// .lp-hero-head { position: relative; z-index: 2; width: fit-content; padding-top: clamp(40px, 12vh, 130px); }
// .lp-hero-head::before, .lp-hero-head::after { content: ""; position: absolute; height: 7px; background: var(--gold); transform: rotate(-25deg); transform-origin: right center; }
// .lp-hero-head::before { right: calc(100% + 36px); top: calc(100% - 68px); width: 50vw; }
// .lp-hero-head::after { right: 0; top: 8px; width: 120px; }
// .lp .lp-hero h1 { margin: 0; color: var(--gold); font-size: clamp(4.5rem, min(11vw, 22vh), 11rem); font-weight: 800; line-height: .9; letter-spacing: -.02em; font-variant-numeric: lining-nums; }
// .lp .lp-hero-title { margin-top: 12px; font-size: clamp(1.9rem, 3.8vw, 3.5rem); line-height: 1.15; }
// .lp-hero-identity { position: absolute; z-index: 2; left: 0; bottom: clamp(32px, 9vh, 96px); }
// .lp-hero-identity strong { font-weight: 700; display: block; color: var(--gold); font-size: clamp(1.6rem, 2.8vw, 2.5rem); line-height: 1.2; letter-spacing: .06em; }
// .lp-hero-identity span { display: block; margin-top: 4px; font-size: clamp(1rem, 1.4vw, 1.35rem); }
// .lp-hero-portrait { position: absolute; right: 0; bottom: 0; display: block; width: 56%; height: calc(100% - 24px); object-fit: contain; object-position: center bottom; }
// .lp-eyebrow { color: var(--gold); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; }
// .lp h1 { font-size: clamp(2.6rem, 6vw, 4.8rem); line-height: 1.05; margin: 16px 0; }
// .lp-role { font-size: 1.15rem; margin-bottom: 24px !important; }
// .lp-lead { max-width: 640px; }
// .lp-photo { aspect-ratio: 4 / 5; width: 100%; object-fit: cover; border: 1px solid var(--gold); }
// .lp-stats { display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 1px solid var(--gold); }
// .lp-stat { padding: 32px 16px; text-align: center; }
// .lp-stat strong { display: block; font-size: 2.2rem; color: var(--gold); }
// .lp-section { padding-block: var(--section-space); }
// .lp-stats + .lp-section { padding-top: 0; border-top: 0; }
// .lp-section + .lp-section:not(.lp-alt) { padding-top: 0; }
// .lp-alt { border-top: 1px solid var(--gold); }
// .lp h2 { font-size: clamp(1.8rem, 3.5vw, 2.8rem); color: var(--black); margin: 8px 0 40px; line-height: 1.15; }
// .lp .lp-story p:not(.lp-eyebrow) { max-width: 820px; font-size: 1.15rem; margin-bottom: 22px; }
// .lp-row { display: grid; grid-template-columns: 120px 260px 1fr; gap: 28px; padding: 28px 0; border-top: 1px solid var(--gold); }
// .lp-row strong { color: var(--gold); font-size: 1.5rem; }
// .lp-row p, .lp-card p { color: var(--black); }
// .lp-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
// .lp-card { padding: 32px; border: 1px solid var(--gold); border-top-width: 3px; }
// .lp-card h3 { color: var(--black); margin-bottom: 12px; }
// .lp-card a { display: inline-block; margin-top: 18px; color: var(--black); font-weight: 700; }
// .lp-roles { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
// .lp-roles h3 { color: var(--black); margin-bottom: 12px; }
// .lp-roles ul { list-style: none; margin: 0; padding: 0; }
// .lp-roles li { padding: 14px 0; border-bottom: 1px solid var(--gold); }
// .lp-causes { display: flex; flex-wrap: wrap; gap: 12px; list-style: none; margin: 32px 0 0; padding: 0; }
// .lp-causes li { border: 1px solid var(--gold); padding: 10px 20px; }
// .lp-cta { background: var(--white); color: var(--black); border-top: 1px solid var(--gold); text-align: center; padding: var(--section-space) 20px; }
// .lp-cta h2 { color: var(--black); }
// .lp-cta a { display: inline-block; background: var(--gold); color: var(--black); padding: 14px 32px; text-decoration: none; font-weight: 700; }
// .lp-founder-grid, .lp-foundation-grid { display: grid; grid-template-columns: .9fr 1.1fr; gap: clamp(36px, 7vw, 96px); align-items: center; }
// .lp-founder-frame, .lp-foundation-frame { position: relative; margin: 0; }
// .lp-founder-frame::before, .lp-foundation-frame::before { content: ""; position: absolute; inset: 20px -18px -18px 20px; border: 1px solid var(--gold); }
// .lp-founder-frame img { position: relative; display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center top; }
// .lp-founder-caption { position: relative; margin-top: 26px; text-align: center; font-size: 1.3rem; font-weight: 600; }
// .lp-founder-caption small { display: block; color: var(--gold); font-size: .72rem; letter-spacing: .14em; text-transform: uppercase; }
// .lp-founder-copy h2 { margin: 12px 0 24px; }
// .lp-founder-copy h2 em { color: var(--gold); }
// .lp-founder-copy p:not(.lp-eyebrow) { margin-top: 14px; font-size: 1.05rem; }
// .lp-values { display: grid; grid-template-columns: repeat(4, 1fr); margin: 0; padding-top: 0; border-top: 0; list-style: none; }
// .lp-values li { padding: 8px 22px 0; border-left: 1px solid var(--gold); }
// .lp-values li:first-child { padding-left: 0; border-left: 0; }
// .lp-values h3 { margin-bottom: 12px; font-family: Georgia, serif; font-size: 1.5rem; }
// .lp-values p { font-size: .9rem; }
// .lp-industries { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px 28px; margin: 0 auto; padding: 24px 0; border-top: 1px solid var(--gold); list-style: none; color: var(--gold); font-family: Georgia, serif; font-size: 1.2rem; font-style: italic; }
// .lp-section-heading { max-width: 760px; margin-bottom: 52px; }
// .lp-section-heading h2 { margin-bottom: 18px; }
// .lp-section-heading > p:last-child { max-width: 640px; font-size: 1.05rem; }
// .lp-venture { display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(32px, 6vw, 80px); align-items: center; margin-top: var(--section-space); }
// .lp-venture:first-of-type { margin-top: 0; }
// .lp-venture:nth-of-type(even) { grid-template-columns: .9fr 1.1fr; }
// .lp-venture:nth-of-type(even) .lp-venture-image { order: 2; }
// .lp-venture-image { overflow: hidden; aspect-ratio: 5 / 4; border: 1px solid var(--gold); background: #f7f5f0; }
// .lp-venture-image img { display: block; width: 100%; height: 100%; object-fit: cover; }
// .lp-venture-image.lp-image-contain img { object-fit: contain; }
// .lp-venture-image.lp-image-white { background: #fff; }
// .lp-venture h3 { margin: 12px 0 16px; font-size: clamp(2rem, 4vw, 3.5rem); }
// .lp-venture-copy > p:not(.lp-eyebrow) { font-size: 1rem; }
// .lp-venture ul { margin: 24px 0 0; padding: 0; border-top: 1px solid var(--gold); list-style: none; }
// .lp-venture li { padding: 13px 0; border-bottom: 1px solid var(--gold); }
// .lp-venture li::before { content: "◆"; margin-right: 12px; color: var(--gold); font-size: .65rem; }
// .lp-program-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
// .lp-program-card { padding: 36px 30px; border: 1px solid var(--gold); }
// .lp-program-card span { color: var(--gold); font-family: Georgia, serif; font-size: 2.8rem; }
// .lp-program-card h3 { margin: 28px 0 14px; font-size: 1.6rem; }
// .lp-program-card p { font-size: .95rem; }
// .lp-flow-title { margin: 76px 0 28px !important; }
// .lp-flow { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin: 0; padding: 0; list-style: none; }
// .lp-flow li { padding-top: 24px; border-top: 1px solid var(--gold); }
// .lp-flow small { color: var(--gold); font-weight: 700; letter-spacing: .16em; }
// .lp-flow h3 { margin: 8px 0; font-size: 1.5rem; }
// .lp-foundation-grid { grid-template-columns: 1.1fr .9fr; }
// .lp-foundation-grid h2 em { color: var(--gold); }
// .lp-foundation-grid > div > p:not(.lp-eyebrow) { font-size: 1.05rem; }
// .lp-foundation-causes { display: grid; grid-template-columns: repeat(2, 1fr); margin: 24px 0 0; padding: 0; border-top: 1px solid var(--gold); list-style: none; }
// .lp-foundation-causes li { padding: 18px 12px 18px 0; border-bottom: 1px solid var(--gold); font-family: Georgia, serif; font-size: 1.25rem; }
// .lp-foundation-causes small { display: block; margin-bottom: 5px; color: var(--gold); font-family: Arial, sans-serif; font-size: .7rem; }
// .lp-foundation-frame img { position: relative; display: block; width: 100%; height: auto; }
// @media (max-width: 860px) {
//   .lp-hero { --nav: 68px; min-height: 620px; }
//   .lp-hero-inner { width: calc(100% - 32px); }
//   .lp-hero-head { padding-top: 40px; }
//   .lp-hero-head::before { display: none; }
//   .lp-hero-head::after { top: 14px; right: -40px; width: 80px; }
//   .lp-hero-portrait { width: 100%; height: 56%; }
//   .lp-hero-identity { bottom: 0; left: -16px; right: -16px; padding: 56px 16px 24px; background: linear-gradient(transparent, #050f22 65%); }
//   .lp-hero-shape { width: 100%; right: -10%; height: 65%; }
//   .lp-row { grid-template-columns: 1fr; gap: 8px; }
//   .lp-photo { max-width: 360px; }
//   .lp-founder-grid, .lp-foundation-grid, .lp-venture, .lp-venture:nth-of-type(even) { grid-template-columns: 1fr; }
//   .lp-venture:nth-of-type(even) .lp-venture-image { order: 0; }
//   .lp-values, .lp-program-cards, .lp-flow { grid-template-columns: repeat(2, 1fr); }
//   .lp-values li:nth-child(odd) { border-left: 0; padding-left: 0; }
//   .lp-industries { justify-content: center; }
// }
// @media (max-width: 560px) {
//   .lp-values, .lp-program-cards, .lp-flow, .lp-foundation-causes { grid-template-columns: 1fr; }
//   .lp-values li { padding-left: 0; border-left: 0; }
//   .lp-values li + li { margin-top: 18px; }
// }
// `;

// export default function LeadershipPage() {
//   return (
//     <main className="lp">
//       <style dangerouslySetInnerHTML={{ __html: css }} />

//       <section className="lp-hero">
//         <svg className="lp-hero-shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
//           <path d="M4 0h28l18 30L68 0h28L64 50l32 50H68L50 70 32 100H4l32-50z" />
//         </svg>
//         <div className="lp-hero-inner">
//           <div className="lp-hero-head">
//             <h1>2027</h1>
//             <p className="lp-hero-title">The Road Ahead</p>
//           </div>
//           <img className="lp-hero-portrait" src={leadershipPortrait.src} alt="Dr. Nittin K.A. in a beige jacket" />
//           <div className="lp-hero-identity">
//             <strong>Dr. Nittin K.A.</strong>
//             <span>Co-Founder &amp; CEO, ONEX Empire</span>
//           </div>
//         </div>
//       </section>

//       <section className="lp-wrap lp-stats">
//         {stats.map((stat) => (
//           <div className="lp-stat" key={stat.label}>
//             <strong>{stat.value}</strong>
//             <span>{stat.label}</span>
//           </div>

//         ))}
//       </section>


     
// {/* 
//       <section className="lp-section">
//         <div className="lp-wrap">
//           <p className="lp-eyebrow">The Journey</p>
//           <h2>From family roots to a global enterprise</h2>
//           {journey.map((item) => (
//             <article className="lp-row" key={item.year}>
//               <strong>{item.year}</strong>
//               <h3>{item.title}</h3>
//               <p>{item.text}</p>
//             </article>
//           ))}
//         </div>
//       </section> */}

//       <section className="lp-section lp-alt">
//         <div className="lp-wrap">
//           {/* <div className="lp-founder-grid">
//             <figure className="lp-founder-frame">
//               <img src={sirPortrait.src} alt="Portrait of Dr. Nittin K.A." />
//               <figcaption className="lp-founder-caption">
//                 Dr. Nittin K.A.
//                 <small>Co-Founder &amp; CEO, ONEX Empire</small>
//               </figcaption>
//             </figure>
//             <div className="lp-founder-copy">
//               <p className="lp-eyebrow">Carrying it forward</p>
//               <h2>A new generation of <em>global entrepreneur</em></h2>
//               <p>Dr. Nittin K.A. represents leaders who combine traditional business values with innovation, technology and an international outlook.</p>
//               <p>His entrepreneurial journey spans multiple industries, including real estate development and brokerage, education, fashion manufacturing, hospitality and emerging digital asset solutions.</p>
//             </div>
//           </div> */}
//           <ul className="lp-values">
//             {values.map(([title, text]) => (
//               <li key={title}><h3>{title}</h3><p>{text}</p></li>
//             ))}
//           </ul>
//         </div>
//         <div>
//         <ul className="lp-wrap lp-industries" aria-label="Industries">
//           {industries.map((industry) => <li key={industry}>{industry}</li>)}
//         </ul>
//         </div>
//       </section>
//        <section className="lp-section">
//         <div className="lp-wrap lp-story">
//           <p className="lp-eyebrow">His Story</p>
//           <h2>Built on roots, driven by vision</h2>
//           {story.map((para) => <p key={para}>{para}</p>)}
//         </div>
//       </section>

//       <section className="lp-section">
//         <div className="lp-wrap">
//           <p className="lp-eyebrow">Positions</p>
//           <h2>Roles in industry and society</h2>
//           <div className="lp-roles">
//             <div>
//               <h3>Industry &amp; Trade</h3>
//               <ul>{businessRoles.map((role) => <li key={role}>{role}</li>)}</ul>
//             </div>
//             <div>
//               <h3>Social Leadership</h3>
//               <ul>{socialRoles.map((role) => <li key={role}>{role}</li>)}</ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="lp-section lp-alt">
//         <div className="lp-wrap" id="ventures">
//           <div className="lp-section-heading">
//             <p className="lp-eyebrow">Ventures</p>
//             <h2>The ONEX <em>ecosystem</em></h2>
//             <p>Real estate, partnerships and digital assets, connected across international markets.</p>
//           </div>
//           {ecosystem.map((venture, index) => (
//             <article className="lp-venture" key={venture.name}>
//               <div className={`lp-venture-image ${venture.fit || ""}`}>
//                 <img src={venture.image} alt={venture.name} loading="lazy" />
//               </div>
//               <div className="lp-venture-copy">
//                 <p className="lp-eyebrow">0{index + 1} · {venture.tag}</p>
//                 <h3>{venture.name}</h3>
//                 <p>{venture.text}</p>
//                 <ul>
//                   {venture.points.map((point) => <li key={point}>{point}</li>)}
//                 </ul>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>

     

      

//       <section className="lp-section lp-alt">
//         <div className="lp-wrap lp-foundation-grid" id="foundation">
//           <div>
//             <p className="lp-eyebrow">ONEX Foundation</p>
//             <h2>6 Causes. <em>10,000+ Lives Changed.</em></h2>
//             <p>Established to address pressing gaps facing underserved communities: limited access to digital skills, inadequate community support systems and the growing need for environmental stewardship.</p>
//             <ul className="lp-foundation-causes">
//               {causes.map((cause, index) => (
//                 <li key={cause}><small>0{index + 1}</small>{cause}</li>
//               ))}
//             </ul>
//           </div>
//           <figure className="lp-foundation-frame">
//             <img src={foundationPoster.src} alt="ONEX Foundation: 6 causes, 10,000+ lives changed" loading="lazy" />
//           </figure>
//         </div>
//       </section>
//        <section className="lp-section">
//         <div className="lp-wrap">
//           <div className="lp-section-heading">
//             <p className="lp-eyebrow">ONEX Partners Programme</p>
//             <h2>Your Future, <em>Unlocked with ONEX</em></h2>
//             <p>A borderless model built for agents. With global reach, multiple income streams and powerful virtual tools, ONEX gives you the freedom to grow your business your way, anywhere.</p>
//           </div>
//           <div className="lp-program-cards">
//             {partnerPillars.map(([title, text], index) => (
//               <article className="lp-program-card" key={title}>
//                 <span>0{index + 1}</span>
//                 <h3>{title}</h3>
//                 <p>{text}</p>
//               </article>
//             ))}
//           </div>
//           <h2 className="lp-flow-title">From first referral to closed deal</h2>
//           <ol className="lp-flow">
//             {partnerFlow.map(([title, text], index) => (
//               <li key={title}>
//                 <small>STEP {index + 1}</small>
//                 <h3>{title}</h3>
//                 <p>{text}</p>
//               </li>
//             ))}
//           </ol>
//         </div>
//       </section>

//       <section className="lp-cta">
//         <h2>Building global legacies</h2>
//         {/* <Link href="/#contact">Get in touch ↗</Link> */}
//       </section>
//     </main>
//   );
// }

// app/leadership/page.jsx
import sirPortrait from "../../_assets/Image/Confident Indian Professional at Desk.png";
import leadershipPortrait from "../../_assets/Image/leadership.png";
import assetsCard from "../../_assets/Image/onex-assets-card.jpg";
import partnersImage from "../../_assets/Image/onex-partners.jpg";
import foundationPoster from "../../_assets/Image/onex-foundation.jpg";

const unsplash = (id, width = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=85`;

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

const values = [
  ["Enterprise", "A Marwari business family background that shaped an early understanding of entrepreneurship."],
  ["Relationships", "Trust and international collaboration at the heart of a long-term family business journey."],
  ["Resilience", "A journey that has evolved across industries, institutions and countries."],
  ["Long-term Value", "Build, create value, and strategically move forward toward the next opportunity."],
];

const industries = ["Real Estate", "Brokerage", "Education", "Fashion Manufacturing", "Hospitality", "Digital Assets"];

const ecosystem = [
  {
    name: "ONEX Properties",
    tag: "Global Real Estate Brokerage",
    image: unsplash("1600596542815-ffad4c1539a9"),
    text: "A technology-driven global real estate brokerage founded to connect property opportunities, investors and real estate professionals across international markets.",
    points: ["Technology-first approach with deep market expertise", "Built to operate seamlessly across borders", "Access to opportunities once fragmented across regions, languages and regulatory systems", "Global HQ in Canada, operational hub in Dubai"],
  },
  {
    name: "ONEX Partners",
    tag: "Real Estate Affiliate Network",
    image: partnersImage.src,
    fit: "lp-image-contain",
    text: "A technology-driven affiliate network that enables agents, brokers and independent referrers worldwide to earn by directing international buyers toward high-ticket Dubai property developments.",
    points: ["Extension of the ONEX Properties global brokerage", "No need to relocate or hold local licensing", "ONEX Partnerships Portal manages the referral ecosystem", "13,000+ active broker network partners"],
  },
  {
    name: "ONEX Assets",
    tag: "Digital Asset Platform",
    image: assetsCard.src,
    fit: "lp-image-contain lp-image-white",
    text: "A VARA-licensed digital asset platform headquartered in Dubai, with a presence extending to India and Canada.",
    points: ["Asset trading and tokenized gold", "Fractional real estate ownership", "Blockchain technology, including the XDC Network", "Premium real estate investment from as little as AED 500"],
  },
];

const partnerPillars = [
  ["Build Locally, Scale Globally", "Build your business your way with the support of a global brand, a collaborative community and scalable systems tailored for success in any market."],
  ["More Than Commission", "Grow your income and impact through equity opportunities and performance-based rewards that recognize leadership, collaboration and long-term value creation."],
  ["Elevate Through Innovation", "An AI-powered platform simplifies onboarding, marketing, transactions and payouts, so you can focus on clients, growth and your brand."],
];

const partnerFlow = [
  ["Referral", "Partners direct international buyers to Dubai developments."],
  ["Lead", "The dedicated CRM application tracks every lead."],
  ["Transaction", "Partners get full visibility into their pipeline."],
  ["Payout", "Payouts are tracked through to the closed deal."],
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;700&display=swap');
.lp { --black: #000; --gold: #b8934a; --white: #fff; --line: rgba(184,147,74,.38); --serif: 'Cormorant Garamond', Georgia, serif; --section-space: clamp(56px, 7vw, 96px); background: var(--white); color: var(--black); font-family: 'Manrope', system-ui, sans-serif; line-height: 1.65; }
.lp * { box-sizing: border-box; }
.lp h1, .lp h2, .lp h3, .lp p { margin: 0; }
.lp-wrap { width: min(1180px, calc(100% - 40px)); margin: 0 auto; }
.lp-hero { --nav: 82px; font-family: 'Segoe UI', system-ui, Arial, sans-serif; position: relative; isolation: isolate; overflow: hidden; height: calc(100svh - var(--nav)); min-height: 520px; background: radial-gradient(ellipse 55% 85% at 76% 58%, #15508c 0%, transparent 70%), linear-gradient(100deg, #050f22 0%, #08203f 52%, #0b2a52 100%); color: #fff; }
.lp-hero-shape { position: absolute; z-index: -1; right: 2%; bottom: -6%; width: min(60vw, 900px); height: 90%; fill: #3f83c9; opacity: .13; }
.lp-hero-inner { position: relative; width: min(1260px, calc(100% - 48px)); height: 100%; margin: 0 auto; }
.lp-hero-head { position: relative; z-index: 2; width: fit-content; padding-top: clamp(40px, 12vh, 130px); }
.lp-hero-head::before, .lp-hero-head::after { content: ""; position: absolute; height: 7px; background: var(--gold); transform: rotate(-25deg); transform-origin: right center; }
.lp-hero-head::before { right: calc(100% + 36px); top: calc(100% - 68px); width: 50vw; }
.lp-hero-head::after { right: 0; top: 8px; width: 120px; }
.lp .lp-hero h1 { margin: 0; color: var(--gold); font-size: clamp(4.5rem, min(11vw, 22vh), 11rem); font-weight: 800; line-height: .9; letter-spacing: -.02em; font-variant-numeric: lining-nums; }
.lp .lp-hero-title { margin-top: 12px; font-size: clamp(1.9rem, 3.8vw, 3.5rem); line-height: 1.15; }
.lp-hero-identity { position: absolute; z-index: 2; left: 0; bottom: clamp(32px, 9vh, 96px); }
.lp-hero-identity strong { font-weight: 700; display: block; color: var(--gold); font-size: clamp(1.6rem, 2.8vw, 2.5rem); line-height: 1.2; letter-spacing: .06em; }
.lp-hero-identity span { display: block; margin-top: 4px; font-size: clamp(1rem, 1.4vw, 1.35rem); }
.lp-hero-portrait { position: absolute; right: 0; bottom: 0; display: block; width: 56%; height: calc(100% - 24px); object-fit: contain; object-position: center bottom; }
.lp ul, .lp ol { margin: 0; padding: 0; list-style: none; }
.lp h2, .lp h3 { font-family: var(--serif); font-weight: 600; color: var(--black); text-wrap: balance; }
.lp h2 { font-size: clamp(2.4rem, 4.4vw, 3.8rem); line-height: 1.08; margin: 14px 0 0; }
.lp h2 em { color: var(--gold); font-weight: 500; }
.lp-eyebrow { display: flex; align-items: center; gap: 14px; color: var(--gold); font-size: .72rem; font-weight: 700; letter-spacing: .28em; text-transform: uppercase; }
.lp-eyebrow::before { content: ""; width: 36px; height: 1px; background: currentColor; }
.lp-section { padding-block: var(--section-space); }
.lp-section + .lp-section { border-top: 1px solid var(--line); }
.lp-section-heading { max-width: 760px; margin: 0 auto 52px; text-align: center; }
.lp-section-heading .lp-eyebrow { justify-content: center; }
.lp-section-heading > p:last-child { margin-top: 18px; }

.lp-stats { display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 1px solid var(--line); text-align: center; }
.lp-stat { padding: 44px 16px; }
.lp-stat + .lp-stat { border-left: 1px solid var(--line); }
.lp-stat strong { display: block; font-family: var(--serif); font-size: clamp(2.8rem, 5vw, 4.2rem); font-weight: 600; line-height: 1; font-variant-numeric: lining-nums; color: var(--gold); }
.lp-stat span { display: block; margin-top: 12px; font-size: .72rem; letter-spacing: .18em; text-transform: uppercase; }

.lp .lp-values { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
.lp-values li { padding: 34px 28px; border: 1px solid var(--line); border-top: 3px solid var(--gold); text-align: center; }
.lp-values h3 { margin-bottom: 14px; font-size: 1.8rem; line-height: 1.15; }
.lp-values p { font-size: .9rem; }
.lp-industries-band { border-block: 1px solid var(--line); }
.lp .lp-industries { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px 28px; margin: 0 auto; padding: 26px 0; color: var(--gold); font-family: var(--serif); font-size: 1.45rem; font-style: italic; }
.lp-industries-band + .lp-section { border-top: 0; }

.lp-story { display: grid; grid-template-columns: .8fr 1.2fr; gap: clamp(36px, 7vw, 96px); align-items: start; }
.lp-story-text p { font-size: 1.06rem; }
.lp-story-text p + p { margin-top: 22px; }
.lp-story-text p:first-child { font-family: var(--serif); font-size: 1.7rem; line-height: 1.45; }

.lp-roles { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 48px; }
.lp-roles > div { border: 1px solid var(--line); border-top: 3px solid var(--gold); padding: 32px 36px 16px; }
.lp-roles h3 { margin-bottom: 12px; font-size: 1.9rem; }
.lp-roles li { padding: 15px 0; border-top: 1px solid var(--line); font-size: .95rem; }

.lp-venture { display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(32px, 6vw, 80px); align-items: center; margin-top: var(--section-space); }
.lp-venture:first-of-type { margin-top: 0; }
.lp-venture:nth-of-type(even) { grid-template-columns: .9fr 1.1fr; }
.lp-venture:nth-of-type(even) .lp-venture-image { order: 2; }
.lp-venture-image { overflow: hidden; aspect-ratio: 5 / 4; border: 1px solid var(--line); background: #fff; }
.lp-venture-image img { display: block; width: 100%; height: 100%; object-fit: cover; }
.lp-venture-image.lp-image-contain img { object-fit: contain; }
.lp-venture h3 { margin: 14px 0 16px; font-size: clamp(2.2rem, 4vw, 3.4rem); line-height: 1.1; }
.lp .lp-venture ul { margin-top: 26px; border-top: 1px solid var(--line); }
.lp-venture li { padding: 14px 0; border-bottom: 1px solid var(--line); font-size: .92rem; }
.lp-venture li::before { content: "◆"; margin-right: 12px; color: var(--gold); font-size: .6rem; }

.lp-foundation-grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(36px, 7vw, 96px); align-items: center; }
.lp-foundation-grid h2 { margin-bottom: 22px; }
.lp .lp-foundation-causes { display: grid; grid-template-columns: repeat(2, 1fr); column-gap: 24px; margin-top: 32px; border-top: 1px solid var(--line); }
.lp-foundation-causes li { padding: 20px 0; border-bottom: 1px solid var(--line); font-family: var(--serif); font-size: 1.45rem; line-height: 1.25; }
.lp-foundation-causes small { display: block; margin-bottom: 4px; color: var(--gold); font-family: 'Manrope', sans-serif; font-size: .7rem; }
.lp-foundation-frame { position: relative; margin: 0 18px 0 0; }
.lp-foundation-frame::before { content: ""; position: absolute; inset: 18px -18px -18px 18px; border: 1px solid var(--gold); }
.lp-foundation-frame img { position: relative; display: block; width: 100%; height: auto; }

.lp-program-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.lp-program-card { padding: 38px 32px; border: 1px solid var(--line); }
.lp-program-card span { color: var(--gold); font-family: var(--serif); font-size: 3.2rem; line-height: 1; }
.lp-program-card h3 { margin: 26px 0 14px; font-size: 1.8rem; line-height: 1.2; }
.lp-program-card p { font-size: .92rem; }
.lp .lp-flow-title { margin: 76px 0 36px; text-align: center; font-size: clamp(2rem, 3.4vw, 2.8rem); }
.lp .lp-flow { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.lp-flow li { padding-top: 24px; border-top: 1px solid var(--gold); }
.lp-flow small { color: var(--gold); font-weight: 700; letter-spacing: .16em; }
.lp-flow h3 { margin: 8px 0; font-size: 1.6rem; }
.lp-flow p { font-size: .9rem; }
.lp-cta { border-top: 1px solid var(--line); text-align: center; padding: var(--section-space) 20px; }
.lp .lp-cta h2 { margin: 0; }
@media (max-width: 860px) {
  .lp-hero { --nav: 68px; min-height: 620px; }
  .lp-hero-inner { width: calc(100% - 32px); }
  .lp-hero-head { padding-top: 40px; }
  .lp-hero-head::before { display: none; }
  .lp-hero-head::after { top: 14px; right: -40px; width: 80px; }
  .lp-hero-portrait { width: 100%; height: 56%; }
  .lp-hero-identity { bottom: 0; left: -16px; right: -16px; padding: 56px 16px 24px; background: linear-gradient(transparent, #050f22 65%); }
  .lp-hero-shape { width: 100%; right: -10%; height: 65%; }
  .lp-story, .lp-roles, .lp-foundation-grid, .lp-venture, .lp-venture:nth-of-type(even) { grid-template-columns: 1fr; }
  .lp-venture:nth-of-type(even) .lp-venture-image { order: 0; }
  .lp .lp-values, .lp .lp-flow, .lp-program-cards { grid-template-columns: repeat(2, 1fr); }
  .lp .lp-industries { justify-content: center; }
}
@media (max-width: 560px) {
  .lp .lp-values, .lp .lp-flow, .lp-program-cards, .lp .lp-foundation-causes, .lp-stats { grid-template-columns: 1fr; }
  .lp-stat { padding: 28px 16px; }
  .lp-stat + .lp-stat { border-left: 0; border-top: 1px solid var(--line); }
}
`;

export default function LeadershipPage() {
  return (
    <main className="lp">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section className="lp-hero">
        <svg className="lp-hero-shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M4 0h28l18 30L68 0h28L64 50l32 50H68L50 70 32 100H4l32-50z" />
        </svg>
        <div className="lp-hero-inner">
          <div className="lp-hero-head">
            <h1>2027</h1>
            <p className="lp-hero-title">The Road Ahead</p>
          </div>
          <img className="lp-hero-portrait" src={leadershipPortrait.src} alt="Dr. Nittin K.A. in a beige jacket" />
          <div className="lp-hero-identity">
            <strong>Dr. Nittin K.A.</strong>
            <span>Co-Founder &amp; CEO, ONEX Empire</span>
          </div>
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


     
{/* 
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
      </section> */}

      <section className="lp-section lp-alt">
        <div className="lp-wrap">
          {/* <div className="lp-founder-grid">
            <figure className="lp-founder-frame">
              <img src={sirPortrait.src} alt="Portrait of Dr. Nittin K.A." />
              <figcaption className="lp-founder-caption">
                Dr. Nittin K.A.
                <small>Co-Founder &amp; CEO, ONEX Empire</small>
              </figcaption>
            </figure>
            <div className="lp-founder-copy">
              <p className="lp-eyebrow">Carrying it forward</p>
              <h2>A new generation of <em>global entrepreneur</em></h2>
              <p>Dr. Nittin K.A. represents leaders who combine traditional business values with innovation, technology and an international outlook.</p>
              <p>His entrepreneurial journey spans multiple industries, including real estate development and brokerage, education, fashion manufacturing, hospitality and emerging digital asset solutions.</p>
            </div>
          </div> */}
          <ul className="lp-values">
            {values.map(([title, text]) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="lp-industries-band">
        <ul className="lp-wrap lp-industries" aria-label="Industries">
          {industries.map((industry) => <li key={industry}>{industry}</li>)}
        </ul>
      </div>
       <section className="lp-section">
        <div className="lp-wrap lp-story">
          <div>
            <p className="lp-eyebrow">His Story</p>
            <h2>Built on roots, driven by vision</h2>
          </div>
          <div className="lp-story-text">
            {story.map((para) => <p key={para}>{para}</p>)}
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
        <div className="lp-wrap" id="ventures">
          <div className="lp-section-heading">
            <p className="lp-eyebrow">Ventures</p>
            <h2>The ONEX <em>ecosystem</em></h2>
            <p>Real estate, partnerships and digital assets, connected across international markets.</p>
          </div>
          {ecosystem.map((venture, index) => (
            <article className="lp-venture" key={venture.name}>
              <div className={`lp-venture-image ${venture.fit || ""}`}>
                <img src={venture.image} alt={venture.name} loading="lazy" />
              </div>
              <div className="lp-venture-copy">
                <p className="lp-eyebrow">0{index + 1} · {venture.tag}</p>
                <h3>{venture.name}</h3>
                <p>{venture.text}</p>
                <ul>
                  {venture.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

     

      

      <section className="lp-section lp-alt">
        <div className="lp-wrap lp-foundation-grid" id="foundation">
          <div>
            <p className="lp-eyebrow">ONEX Foundation</p>
            <h2>6 Causes. <em>10,000+ Lives Changed.</em></h2>
            <p>Established to address pressing gaps facing underserved communities: limited access to digital skills, inadequate community support systems and the growing need for environmental stewardship.</p>
            <ul className="lp-foundation-causes">
              {causes.map((cause, index) => (
                <li key={cause}><small>0{index + 1}</small>{cause}</li>
              ))}
            </ul>
          </div>
          <figure className="lp-foundation-frame">
            <img src={foundationPoster.src} alt="ONEX Foundation: 6 causes, 10,000+ lives changed" loading="lazy" />
          </figure>
        </div>
      </section>
       <section className="lp-section">
        <div className="lp-wrap">
          <div className="lp-section-heading">
            <p className="lp-eyebrow">ONEX Partners Programme</p>
            <h2>Your Future, <em>Unlocked with ONEX</em></h2>
            <p>A borderless model built for agents. With global reach, multiple income streams and powerful virtual tools, ONEX gives you the freedom to grow your business your way, anywhere.</p>
          </div>
          <div className="lp-program-cards">
            {partnerPillars.map(([title, text], index) => (
              <article className="lp-program-card" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <h2 className="lp-flow-title">From first referral to closed deal</h2>
          <ol className="lp-flow">
            {partnerFlow.map(([title, text], index) => (
              <li key={title}>
                <small>STEP {index + 1}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="lp-cta">
        <h2>Building global legacies</h2>
        {/* <Link href="/#contact">Get in touch ↗</Link> */}
      </section>
    </main>
  );
}