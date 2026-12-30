// // app/foundation/page.jsx
// import Footer from "../_components/Footer";
// import Navbar from "../_components/Navbar/page";

// const site = (name) => `https://www.nittinka.com/images/${name}.png`;
// const stock = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=800`;

// export const metadata = {
//   title: "Foundation | Dr. Nittin K.A.",
//   description: "ONEX Foundation: community welfare, education, health and social activities.",
// };

// const programs = [
//   { title: "One for One", images: [stock("1594498653385-d5172c532c00")], text: "Brand-new shoes for school and play, in sizes from toddlers to teens. More than 10,000 pairs have been donated to children who need them most." },
//   { title: "NGO Social Activities", images: [stock("1488521787991-ed7bbaae773c")], text: "Community outreach that brings support directly to the people and places that need it." },
//   { title: "COVID Relief", images: [stock("1584483766114-2cea6facdf57")], text: "Free oxygen cylinders and concentrators, ration kits, cooked meals, PPE kits, N-95 masks, nutrition supplements and bedding kits." },
//   { title: "The Gift of Sight", images: [stock("1576091160550-2173dba999ef"), stock("1581056771107-24ca5f033842"), site("a16")], text: "Free eye check-up camps with the V&U Foundation in cities, towns and rural areas, with free medicines and prescription glasses." },
//   { title: "Pride of Paralympic Athletes", images: [site("a19"), site("a7")], text: "Support for Paralympic players to improve their game, meet the challenges of practice and keep going." },
//   { title: "Laptop Distribution", images: [stock("1497633762265-9d179a990aa6")], text: "Laptops for needy and meritorious girl students under the Beti Bachao, Beti Padhao campaign." },
//   { title: "The Gift of Education", images: [stock("1503676260728-1c00da094a0b")], text: "Education opens minds and empowers people. V&U helps train school staff and educate poor children and women." },
//   { title: "The Gift of Blood Donation", images: [site("a17"), site("a18")], text: "To give blood is to give life. Regular blood donation camps and drives across India, at times in partnership with the Indian Red Cross." },
//   { title: "Scholarship Program", images: [site("a11")], text: "The Shri Ram Dan Kathuria Scholarship supports higher education, including study abroad, with 300 students receiving scholarships." },
// ];

// const awards = [
//   { title: "Asia-Pacific Award", year: "2011", image: site("a6"), text: "Best Sports Science Technology, Hong Kong." },
//   { title: "Creative Design Award", year: "2015", image: site("a8"), text: "Sports Design & Science Technology, presented by Councillor Mr. Intaj Khan, Australia." },
//   { title: "Thailand's Export Award", year: "2016", image: site("a7"), text: "Thai government recognition for outstanding performance by exporters." },
//   { title: "WSA MAGIC TRADE Award", year: "2017", image: site("a5"), text: "Recognition for new footwear showcased at WSA@MAGIC, Las Vegas." },
// ];

// const css = `
// .fd { background: #fff; color: #000; line-height: 1.65; }
// .fd * { box-sizing: border-box; }
// .fd h1, .fd h2, .fd h3, .fd p { margin: 0; color: inherit; }
// .fd img { display: block; width: 100%; object-fit: cover; }
// .fd-wrap { width: min(1200px, calc(100% - 40px)); margin: 0 auto; }
// .fd-hero { padding: 140px 0 80px; display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
// .fd .fd-eyebrow { color: #b8934a; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase; }
// .fd h1 { font-size: clamp(2.6rem, 6vw, 4.8rem); line-height: 1.05; margin: 16px 0 22px; }
// .fd h2 { font-size: clamp(2rem, 4vw, 3rem); line-height: 1.15; margin: 10px 0 40px; }
// .fd em { color: #b8934a; }
// .fd-hero img { aspect-ratio: 4 / 3; border: 1px solid #b8934a; }
// .fd-section { padding: 80px 0; border-top: 1px solid #b8934a; }
// .fd-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
// .fd-card { border: 1px solid #b8934a; }
// .fd-photos { display: flex; gap: 2px; }
// .fd-photos img { flex: 1; min-width: 0; height: 220px; }
// .fd-body { padding: 24px; }
// .fd h3 { font-size: 1.35rem; margin-bottom: 10px; }
// .fd-yatra { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: start; }
// .fd-yatra p { margin-bottom: 16px; }
// .fd-yatra > div > img { aspect-ratio: 4 / 3; }
// .fd-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
// .fd-pair img { aspect-ratio: 4 / 3; }
// .fd-awards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
// .fd-awards article { border: 1px solid #b8934a; }
// .fd-awards img { aspect-ratio: 3 / 4; }
// @media (max-width: 960px) {
//   .fd-hero, .fd-yatra { grid-template-columns: 1fr; }
//   .fd-grid, .fd-awards { grid-template-columns: repeat(2, 1fr); }
//   .fd-hero { padding-top: 110px; }
// }
// @media (max-width: 600px) { .fd-grid, .fd-awards { grid-template-columns: 1fr; } .fd-section { padding: 56px 0; } }
// `;

// export default function FoundationPage() {
//   return (
//     <>
//       <Navbar />
//       <main className="fd">
//         <style dangerouslySetInnerHTML={{ __html: css }} />

//         <section className="fd-wrap fd-hero">
//           <div>
//             <p className="fd-eyebrow">ONEX Foundation</p>
//             <h1>Empowering <em>Futures</em></h1>
//             <p>
//               ONEX Foundation is dedicated to humanitarian work and community development,
//               empowering underserved communities through education, innovation and opportunity.
//             </p>
//           </div>
//           <img src={site("foundation")} alt="Empowering Futures" />
//         </section>

//         <section className="fd-section">
//           <div className="fd-wrap">
//             <p className="fd-eyebrow">You</p>
//             <h2>Corporate Social <em>Responsibility</em></h2>
//             <div className="fd-grid">
//               {programs.map((program) => (
//                 <article className="fd-card" key={program.title}>
//                   <div className="fd-photos">
//                     {program.images.map((src) => <img key={src} src={src} alt={program.title} loading="lazy" />)}
//                   </div>
//                   <div className="fd-body">
//                     <h3>{program.title}</h3>
//                     <p>{program.text}</p>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>

//         <section className="fd-section">
//           <div className="fd-wrap">
//             <p className="fd-eyebrow">Social Activities</p>
//             <h2>Shiksha <em>Yatra</em></h2>
//             <div className="fd-yatra">
//               <div>
//                 <p>
//                   Education is a fundamental right of every citizen. Inspired by the vision of
//                   Swami Shri Sadanand Ji Maharaj, the Prannath Parnami Foundation began Shiksha
//                   Yatra in February 2013.
//                 </p>
//                 <p>
//                   Digitally equipped buses carry volunteers and instructors to remote villages,
//                   bringing free computer awareness to people at their doorstep, with a special
//                   focus on children.
//                 </p>
//                 <p>
//                   Classes cover computer basics, MS Word, PowerPoint, Excel and the internet.
//                   Participants receive a free learning kit, and village representatives learn to
//                   use the internet for government schemes, market rates, jobs, health and travel
//                   information.
//                 </p>
//               </div>
//               <div>
//                 <img src={site("a9")} alt="Shiksha Yatra" loading="lazy" />
//                 <div className="fd-pair">
//                   <img src={site("a12")} alt="Shiksha Yatra computer class" loading="lazy" />
//                   <img src={site("a11")} alt="Shiksha Yatra participants" loading="lazy" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         <section className="fd-section">
//           <div className="fd-wrap">
//             <p className="fd-eyebrow">Recognition</p>
//             <h2>International Awards &amp; <em>Recognitions</em></h2>
//             <div className="fd-awards">
//               {awards.map((award) => (
//                 <article key={award.title}>
//                   <img src={award.image} alt={`${award.title} ${award.year}`} loading="lazy" />
//                   <div className="fd-body">
//                     <p className="fd-eyebrow">{award.year}</p>
//                     <h3>{award.title}</h3>
//                     <p>{award.text}</p>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </>
//   );
// }
// app/foundation/page.jsx
import Footer from "../_components/Footer";
import Navbar from "../_components/Navbar/page";

import foundationPoster from "./images/onex-foundation.2682mlqywbpvf.jpg";
import foundationHero from "./images/foundation.png";
import a5Image from "./images/a5.png";
import a6Image from "./images/a6.png";
import a7Image from "./images/a7.png";
import a8Image from "./images/a8.png";
import a9Image from "./images/a9.png";
import a11Image from "./images/a11.png";
import a12Image from "./images/a12.png";
import a16Image from "./images/a16.png";
import a17Image from "./images/a17.png";
import a18Image from "./images/a18.png";
import a19Image from "./images/a19.png";

const localImages = {
  foundation: foundationHero.src,
  a5: a5Image.src,
  a6: a6Image.src,
  a7: a7Image.src,
  a8: a8Image.src,
  a9: a9Image.src,
  a11: a11Image.src,
  a12: a12Image.src,
  a16: a16Image.src,
  a17: a17Image.src,
  a18: a18Image.src,
  a19: a19Image.src,
};
const site = (name) => localImages[name];
const stock = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=800`;

export const metadata = {
  title: "Foundation | Dr. Nittin K.A.",
  description: "ONEX Foundation: community welfare, education, health and social activities.",
};

const causes = ["Community Welfare", "Rural Computer Education", "Environmental Activities", "Raktdaan", "Sight", "Pride of Athletes"];

const programs = [
  { title: "One for One", images: [stock("1594498653385-d5172c532c00")], text: "Brand-new shoes for school and play, in sizes from toddlers to teens. More than 10,000 pairs have been donated to children who need them most." },
  { title: "NGO Social Activities", images: [stock("1488521787991-ed7bbaae773c")], text: "Community outreach that brings support directly to the people and places that need it." },
  { title: "COVID Relief", images: [stock("1584483766114-2cea6facdf57")], text: "Free oxygen cylinders and concentrators, ration kits, cooked meals, PPE kits, N-95 masks, nutrition supplements and bedding kits." },
  { title: "The Gift of Sight", images: [stock("1576091160550-2173dba999ef"), stock("1581056771107-24ca5f033842"), site("a16")], text: "Free eye check-up camps with the V&U Foundation in cities, towns and rural areas, with free medicines and prescription glasses." },
  { title: "Pride of Paralympic Athletes", images: [site("a19"), site("a7")], text: "Support for Paralympic players to improve their game, meet the challenges of practice and keep going." },
  { title: "Laptop Distribution", images: [stock("1497633762265-9d179a990aa6")], text: "Laptops for needy and meritorious girl students under the Beti Bachao, Beti Padhao campaign." },
  { title: "The Gift of Education", images: [stock("1503676260728-1c00da094a0b")], text: "Education opens minds and empowers people. V&U helps train school staff and educate poor children and women." },
  { title: "The Gift of Blood Donation", images: [site("a17"), site("a18")], text: "To give blood is to give life. Regular blood donation camps and drives across India, at times in partnership with the Indian Red Cross." },
  { title: "Scholarship Program", images: [site("a11")], text: "The Shri Ram Dan Kathuria Scholarship supports higher education, including study abroad, with 300 students receiving scholarships." },
];

const awards = [
  { title: "Asia-Pacific Award", year: "2011", image: site("a6"), text: "Best Sports Science Technology, Hong Kong." },
  { title: "Creative Design Award", year: "2015", image: site("a8"), text: "Sports Design & Science Technology, presented by Councillor Mr. Intaj Khan, Australia." },
  { title: "Thailand's Export Award", year: "2016", image: site("a7"), text: "Thai government recognition for outstanding performance by exporters." },
  { title: "WSA MAGIC TRADE Award", year: "2017", image: site("a5"), text: "Recognition for new footwear showcased at WSA@MAGIC, Las Vegas." },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;700&display=swap');

.fd { --gold: #b8934a; --line: rgba(184,147,74,.38); --serif: 'Cormorant Garamond', Georgia, serif; --nav-height: 82px; --section-space: clamp(48px, 6vw, 80px); padding-top: var(--nav-height); background: #fff; color: #000; font-family: 'Manrope', system-ui, sans-serif; line-height: 1.75; overflow-x: clip; }
.fd * { box-sizing: border-box; }
.fd h1, .fd h2, .fd h3, .fd p, .fd blockquote { margin: 0; color: inherit; }
.fd h1, .fd h2, .fd h3 { font-family: var(--serif); font-weight: 500; text-wrap: balance; }
.fd img { display: block; width: 100%; height: 100%; object-fit: cover; }
.fd em { color: var(--gold); font-style: italic; }
.fd-wrap { width: min(1200px, 100% - 40px); margin-inline: auto; }
.fd .fd-eyebrow { display: inline-flex; align-items: center; gap: 14px; color: var(--gold); font-size: .7rem; font-weight: 700; letter-spacing: .32em; text-transform: uppercase; }
.fd-eyebrow::before { content: ""; width: 36px; height: 1px; background: currentColor; }

.fd-hero { display: grid; grid-template-columns: 1.05fr .95fr; gap: clamp(40px, 6vw, 96px); align-items: center; padding-block: var(--section-space); }
.fd h1 { font-size: clamp(3.8rem, 9vw, 8rem); line-height: .92; letter-spacing: -.025em; margin: 28px 0 32px; }
.fd h1 em { display: block; }
.fd-lead { max-width: 500px; font-size: 1.08rem; }
.fd .fd-btn { display: inline-block; margin-top: 40px; padding: 17px 36px; border: 1px solid var(--gold); color: #000; font-size: .72rem; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; text-decoration: none; transition: background .3s; }
.fd .fd-btn:hover, .fd .fd-btn:focus-visible { background: var(--gold); }
.fd-frame { position: relative; margin-right: 22px; aspect-ratio: 4 / 5; }
.fd-frame::before { content: ""; position: absolute; inset: 22px -22px -22px 22px; border: 1px solid var(--gold); }
.fd-frame img { position: relative; }

.fd-stats { display: grid; grid-template-columns: repeat(3, 1fr); border-block: 1px solid var(--line); text-align: center; }
.fd-stats div { padding: 44px 20px; }
.fd-stats div + div { border-left: 1px solid var(--line); }
.fd-stats strong { display: block; font-family: var(--serif); font-size: clamp(2.8rem, 5vw, 4.4rem); font-weight: 500; line-height: 1; color: var(--gold); }
.fd-stats span { display: block; margin-top: 10px; font-size: .72rem; letter-spacing: .2em; text-transform: uppercase; }

.fd-section { padding-block: var(--section-space); }
.fd-section:not(.fd-yatra-section) + .fd-section:not(.fd-yatra-section) { padding-top: 0; }
.fd-head { text-align: center; margin-bottom: 72px; }
.fd h2 { font-size: clamp(2.8rem, 5.6vw, 5rem); line-height: 1.02; margin-top: 20px; }

.fd-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 56px 26px; }
.fd-card { display: flex; flex-direction: column; counter-increment: card; }
.fd-grid { counter-reset: card; }
.fd-photos { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 3px; aspect-ratio: 4 / 5; overflow: hidden; }
.fd-photos img { min-width: 0; min-height: 0; transition: transform .9s cubic-bezier(.16,1,.3,1); }
.fd-photos:has(img:nth-child(2)) { grid-auto-flow: row; grid-template-columns: 1fr 1fr; grid-template-rows: 2fr 1fr; }
.fd-photos img:first-child:not(:only-child) { grid-column: 1 / -1; }
.fd-photos img:nth-child(2):last-child { grid-column: 1 / -1; }
.fd-card:hover img { transform: scale(1.06); }
.fd-body { padding-top: 24px; }
.fd-body::before { content: counter(card, decimal-leading-zero); display: block; padding-bottom: 12px; margin-bottom: 14px; border-bottom: 1px solid var(--line); color: var(--gold); font-family: var(--serif); font-size: 1.3rem; }
.fd h3 { font-size: 1.75rem; line-height: 1.15; margin-bottom: 10px; }
.fd-body p:not(.fd-eyebrow) { font-size: .9rem; }

.fd-card:first-child { grid-column: 1 / -1; display: grid; grid-template-columns: 1.4fr 1fr; gap: clamp(28px, 5vw, 72px); align-items: center; }
.fd-card:first-child .fd-photos { aspect-ratio: 16 / 10; }
.fd-card:first-child h3 { font-size: clamp(2.4rem, 4vw, 3.6rem); }
.fd-card:first-child p { font-size: 1.05rem; }

.fd-causes { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(40px, 6vw, 96px); align-items: center; }
.fd-causes h2 { margin-bottom: 26px; }
.fd-causes ol { display: grid; grid-template-columns: 1fr 1fr; column-gap: 24px; list-style: none; margin: 44px 0 0; padding: 0; border-top: 1px solid var(--line); }
.fd-causes li { padding: 24px 0; border-bottom: 1px solid var(--line); font-family: var(--serif); font-size: 1.55rem; line-height: 1.25; }
.fd-causes small { display: block; margin-bottom: 8px; color: var(--gold); font-family: 'Manrope', sans-serif; font-size: .7rem; }
.fd-poster { position: relative; margin-right: 22px; }
.fd-poster::before { content: ""; position: absolute; inset: 22px -22px -22px 22px; border: 1px solid var(--gold); }
.fd-poster img { position: relative; height: auto; }

.fd-yatra-section { border-block: 1px solid var(--line); }
.fd-yatra { display: grid; grid-template-columns: .9fr 1.1fr; gap: clamp(40px, 6vw, 96px); align-items: center; }
.fd-yatra h2 { margin-bottom: 36px; }
.fd-yatra p:not(.fd-eyebrow) { margin-bottom: 18px; }
.fd .fd-yatra blockquote { margin: 34px 0 0; padding-left: 24px; border-left: 2px solid var(--gold); font-family: var(--serif); font-size: 1.8rem; font-style: italic; line-height: 1.35; }
.fd-collage { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.fd-collage img { aspect-ratio: 1; }
.fd-collage img:first-child { grid-column: 1 / -1; aspect-ratio: 16 / 11; }

.fd-awards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 26px; }
.fd-awards article { border: 1px solid var(--line); padding: 14px; text-align: center; transition: border-color .4s, transform .4s; }
.fd-awards article:hover { border-color: var(--gold); transform: translateY(-8px); }
.fd-awards figure { margin: 0; aspect-ratio: 3 / 4; }
.fd-awards .fd-year { display: block; margin-top: 22px; font-family: var(--serif); font-size: 2.6rem; line-height: 1; color: var(--gold); }
.fd-awards h3 { font-size: 1.45rem; margin: 10px 0; }
.fd-awards p { font-size: .85rem; padding-bottom: 12px; }

@media (max-width: 1000px) {
  .fd-hero, .fd-causes, .fd-yatra, .fd-card:first-child { grid-template-columns: 1fr; }
  .fd-grid, .fd-awards { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 860px) {
  .fd { --nav-height: 68px; }
}
@media (max-width: 600px) {
  .fd-causes ol { grid-template-columns: 1fr; }
  .fd-grid, .fd-awards, .fd-stats { grid-template-columns: 1fr; }
  .fd-stats div + div { border-left: 0; border-top: 1px solid var(--line); }
}
@media (prefers-reduced-motion: reduce) { .fd * { transition: none !important; } }
`;

export default function FoundationPage() {
  return (
    <>
      <Navbar />
      <main className="fd">
        <style dangerouslySetInnerHTML={{ __html: css }} />

        <section className="fd-wrap fd-hero">
          <div>
            <p className="fd-eyebrow">ONEX Foundation</p>
            <h1>Empowering <em>Futures</em></h1>
            <p className="fd-lead">
              ONEX Foundation is dedicated to humanitarian work and community development,
              empowering underserved communities through education, innovation and opportunity.
            </p>
            <a className="fd-btn" href="#programs">Explore our work ↓</a>
          </div>
          <div className="fd-frame">
            <img src={site("foundation")} alt="Empowering Futures" />
          </div>
        </section>

        <div className="fd-wrap fd-stats">
          <div><strong>10,000+</strong><span>Pairs of shoes donated</span></div>
          <div><strong>300</strong><span>Scholarship students</span></div>
          <div><strong>2013</strong><span>Shiksha Yatra begins</span></div>
        </div>

        <section className="fd-section">
          <div className="fd-wrap fd-causes">
            <div>
              <p className="fd-eyebrow">ONEX Foundation</p>
              <h2>6 Causes. <em>10,000+ Lives Changed.</em></h2>
              <p>
                Established to address pressing gaps facing underserved communities: limited
                access to digital skills, inadequate community support systems and the growing
                need for environmental stewardship.
              </p>
              <ol>
                {causes.map((cause, i) => (
                  <li key={cause}><small>0{i + 1}</small>{cause}</li>
                ))}
              </ol>
            </div>
            <div className="fd-poster">
              <img src={foundationPoster.src} alt="ONEX Foundation: 6 causes, 10,000+ lives changed" loading="lazy" />
            </div>
          </div>
        </section>

        <section className="fd-section" id="programs">
          <div className="fd-wrap">
            <header className="fd-head">
              <p className="fd-eyebrow">You</p>
              <h2>Corporate Social <em>Responsibility</em></h2>
            </header>
            <div className="fd-grid">
              {programs.map((program) => (
                <article className="fd-card" key={program.title}>
                  <div className="fd-photos">
                    {program.images.map((src) => <img key={src} src={src} alt={program.title} loading="lazy" />)}
                  </div>
                  <div className="fd-body">
                    <h3>{program.title}</h3>
                    <p>{program.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fd-section fd-yatra-section">
          <div className="fd-wrap">
            <div className="fd-yatra">
              <div>
                <p className="fd-eyebrow">Social Activities</p>
                <h2>Shiksha <em>Yatra</em></h2>
                <p>
                  Education is a fundamental right of every citizen. Inspired by the vision of
                  Swami Shri Sadanand Ji Maharaj, the Prannath Parnami Foundation began Shiksha
                  Yatra in February 2013.
                </p>
                <p>
                  Digitally equipped buses carry volunteers and instructors to remote villages,
                  bringing free computer awareness to people at their doorstep, with a special
                  focus on children.
                </p>
                <p>
                  Classes cover computer basics, MS Word, PowerPoint, Excel and the internet.
                  Participants receive a free learning kit, and village representatives learn to
                  use the internet for government schemes, market rates, jobs, health and travel
                  information.
                </p>
                <blockquote>Computer awareness, taken to the village doorstep.</blockquote>
              </div>
              <div className="fd-collage">
                <img src={site("a9")} alt="Shiksha Yatra" loading="lazy" />
                <img src={site("a12")} alt="Shiksha Yatra computer class" loading="lazy" />
                <img src={site("a11")} alt="Shiksha Yatra participants" loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        <section className="fd-section">
          <div className="fd-wrap">
            <header className="fd-head">
              <p className="fd-eyebrow">Recognition</p>
              <h2>International Awards &amp; <em>Recognitions</em></h2>
            </header>
            <div className="fd-awards">
              {awards.map((award) => (
                <article key={award.title}>
                  <figure><img src={award.image} alt={`${award.title} ${award.year}`} loading="lazy" /></figure>
                  <span className="fd-year">{award.year}</span>
                  <h3>{award.title}</h3>
                  <p>{award.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}