// import "./discover.css";
// import founderPortrait from "../Image/Confident Indian Professional at Desk.png";
// import fatherPortrait from "../Image/fatherimage.jpg";

// const discoverImages = {
//   hero: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=90",
//   partners: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
//   assets: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
//   foundation: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
//   portrait: founderPortrait,
//   father: fatherPortrait,
// };

// // Replace with the real contact address before publishing
// const CONTACT_EMAIL = "your-email@example.com";

// const nav = [
//   ["About", "#about"],
//   ["Journey", "#journey"],
//   ["Ventures", "#ventures"],
//   ["Partners", "#programme"],
//   ["Global", "#global"],
//   ["Foundation", "#foundation"],
// ];

// const stats = [
//   ["2000", "Family business legacy begins"],
//   ["13,000+", "Active broker network partners"],
//   ["₹400 Cr", "Reported valuation at PPU Group acquisition"],
//   ["AED 500", "Entry point for fractional real estate"],
// ];

// const values = [
//   ["Enterprise", "A Marwari business family background that shaped an early understanding of entrepreneurship."],
//   ["Relationships", "Trust and international collaboration at the heart of a long-term family business journey."],
//   ["Resilience", "A journey that has evolved across industries, institutions and countries."],
//   ["Long-term Value", "Build, create value, and strategically move forward toward the next opportunity."],
// ];

// const journey = [
//   ["1981", "Traditional Roots", "Born and raised in Rajasthan, India, into a Marwari business family deeply rooted in enterprise, relationships, resilience and long-term value creation. His early exposure to the family's traditional business environment gave him an understanding of entrepreneurship from an early age."],
//   ["2000", "Building the Next Chapter", "The entrepreneurial journey began with the vision and initiative of Dr. Nittin K.A.'s father, who laid the foundation of the family's business legacy. A joint venture with RAS Canada established early foundations that later contributed to the growth of ONEX Empire and ONEX Development across Canada and India."],
//   ["2008", "Entering Education", "Dr. Nittin K.A. expanded into the education sector, establishing the PPU Group of Colleges, including PPIMT, PPIPS, PPIFT, PPCE and Parnami Global School (PGS). It marked a transition from building businesses to building future generations."],
//   ["2010", "A Global Real Estate Vision", "He relocated to Toronto, Canada, to lead and expand his real estate business across international markets, developing ONEX Development and strengthening its presence across Canada, India and the UAE."],
//   ["2015", "Strategic Transition", "The Mrs. Prannath Parnami Trust acquired the PPU Group of Colleges at a reported valuation of ₹400 crore, the successful transition of an institution built through years of entrepreneurial vision and development."],
//   ["2025", "Digital Assets", "OneX Assets: a VARA-licensed digital asset platform based in Dubai, covering asset trading, tokenized gold and fractional real estate ownership."],
// ];

// const colleges = ["PPIMT", "PPIPS", "PPIFT", "PPCE", "Parnami Global School"];

// const ventures = [
//   {
//     no: "01",
//     name: "ONEX Properties",
//     tag: "Global Real Estate Brokerage",
//     image: discoverImages.hero,
//     text: "A technology-driven global real estate brokerage founded to connect property opportunities, investors and real estate professionals across international markets.",
//     points: [
//       "Technology-first approach with deep market expertise",
//       "Built to operate seamlessly across borders",
//       "Access to opportunities once fragmented across regions, languages and regulatory systems",
//       "Global HQ in Canada, operational hub in Dubai",
//     ],
//   },
//   {
//     no: "02",
//     name: "ONEX Partners",
//     tag: "Real Estate Affiliate Network",
//     image: discoverImages.partners,
//     text: "A technology-driven affiliate network that enables agents, brokers and independent referrers worldwide to earn by directing international buyers toward high-ticket Dubai property developments.",
//     points: [
//       "Extension of the ONEX Properties global brokerage",
//       "No need to relocate or hold local licensing",
//       "ONEX Partnerships Portal manages the referral ecosystem",
//       "13,000+ active broker network partners",
//     ],
//   },
//   {
//     no: "03",
//     name: "ONEX Assets",
//     tag: "Digital Asset Platform",
//     image: discoverImages.assets,
//     text: "A VARA-licensed digital asset platform headquartered in Dubai, with a presence extending to India and Canada.",
//     points: [
//       "Asset trading and tokenized gold",
//       "Fractional real estate ownership",
//       "Blockchain technology, including the XDC Network",
//       "Premium real estate investment from as little as AED 500",
//     ],
//   },
// ];

// const pillars = [
//   ["Build Locally, Scale Globally", "Build your business your way with the support of a global brand, a collaborative community and scalable systems tailored for success in any market."],
//   ["More Than Commission", "Grow your income and impact through equity opportunities and performance-based rewards that recognize leadership, collaboration and long-term value creation."],
//   ["Elevate Through Innovation", "An AI-powered platform simplifies onboarding, marketing, transactions and payouts, so you can focus on clients, growth and your brand."],
// ];

// const pipeline = [
//   ["Referral", "Partners direct international buyers to Dubai developments."],
//   ["Lead", "The dedicated CRM application tracks every lead."],
//   ["Transaction", "Partners get full visibility into their pipeline."],
//   ["Payout", "Payouts are tracked through to the closed deal."],
// ];

// const causes = [
//   "Community Welfare",
//   "Rural Computer Education",
//   "Environmental Activities",
//   "Raktdaan",
//   "Sight",
//   "Pride of Athletes",
// ];

// function Heading({ label, title, text }: { label: string; title: string; text?: string }) {
//   return (
//     <div className="reveal mb-16 max-w-3xl">
//       <p className="mb-5 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.4em] text-[#c9a24a]">
//         <span className="h-px w-12 bg-[#c9a24a]" />
//         {label}
//       </p>
//       <h2 className="font-[family-name:var(--serif)] text-4xl font-semibold leading-tight sm:text-6xl">{title}</h2>
//       {text && <p className="mt-6 text-lg leading-relaxed opacity-70">{text}</p>}
//     </div>
//   );
// }

// export default function Page() {
//   return (
//     <main className="discover-page overflow-x-clip font-[family-name:var(--sans)] antialiased">
//       <section id="top" className="legacy-hero">
//         <img className="legacy-hero-background" src={discoverImages.hero} alt="" />
//         <div className="legacy-hero-shade" />
//         <img
//           className="legacy-hero-father"
//           src={discoverImages.father}
//           alt="Portrait of Dr. Nittin K.A.'s father"
//         />
//         <div className="legacy-hero-content">
//           <p className="legacy-eyebrow">A family story · ONEX Empire</p>
//           <h1>Growing<br /><em>Legacies</em></h1>
//           <p className="legacy-hero-copy">
//             The entrepreneurial journey of Dr. Nittin K.A. began with his father’s vision—a foundation that continues to shape the future.
//           </p>
//           <a className="legacy-down-link" href="#about" aria-label="Scroll to discover the story">
//             <span>Discover the story</span>
//             <span className="legacy-down-icon" aria-hidden="true">↓</span>
//           </a>
//         </div>
//         <span className="legacy-hero-index" aria-hidden="true">01 / THE BEGINNING</span>
//       </section>

//       <section className="legacy-intro" id="about">
//         <p className="legacy-eyebrow">Honouring the past. Building what comes next.</p>
//         <h2>A legacy shaped by<br /><em>generations of enterprise.</em></h2>
//         <p>
//           A family business legacy, an early understanding of entrepreneurship and a vision to build across borders. Discover the milestones that shaped Dr. Nittin K.A.’s journey.
//         </p>
//         <a href="#journey" className="legacy-intro-link">Explore the timeline <span aria-hidden="true">↓</span></a>
//       </section>

//       {/* Stats */}
//       <section className="discover-stats mx-auto grid max-w-7xl gap-px px-6 py-24 sm:grid-cols-2 lg:grid-cols-4">
//         {stats.map(([value, label]) => (
//           <div key={label} className="reveal border-l border-[#c9a24a]/40 px-8 py-6">
//             <p className="gold font-[family-name:var(--serif)] text-5xl font-bold">{value}</p>
//             <p className="mt-3 text-sm text-[#56534d]">{label}</p>
//           </div>
//         ))}
//       </section>

//       {/* Journey */}
//       <section id="journey" className="scroll-mt-20 bg-white py-32 text-[#191919]">
//         <div className="mx-auto max-w-6xl px-6">
//           <Heading label="The Journey" title="From Rajasthan to a global enterprise" />
//           <nav className="legacy-year-nav" aria-label="Jump to a year in the journey">
//             {journey.map(([year]) => (
//               <a key={year} href={`#year-${year}`}>{year}</a>
//             ))}
//           </nav>
//           <ol className="relative border-l border-[#c9a24a]/50">
//             {journey.map(([year, title, text]) => (
//               <li id={`year-${year}`} key={year} className="reveal relative grid gap-4 pb-20 pl-10 last:pb-0 md:grid-cols-[240px_1fr]">
//                 <span className="absolute -left-[7px] top-5 h-3.5 w-3.5 rounded-full bg-[#c9a24a] ring-8 ring-[#f4efe4]" />
//                 <p className="font-[family-name:var(--serif)] text-6xl font-bold text-[#8a6a22]">{year}</p>
//                 <div>
//                   <h3 className="font-[family-name:var(--serif)] text-3xl font-semibold">{title}</h3>
//                   <p className="mt-4 text-lg leading-relaxed text-[#141826]/70">{text}</p>
//                 </div>
//               </li>
//             ))}
//           </ol>
//         </div>
//       </section>

//       <section className="legacy-founder">
//         <div className="legacy-founder-image-wrap">
//           <img src={discoverImages.father} alt="Portrait of Dr. Nittin K.A.'s father" loading="lazy" />
//           <span>THE FOUNDATION</span>
//         </div>
//         <div className="legacy-founder-copy">
//           <p className="legacy-eyebrow">The story begins with family</p>
//           <h2>A vision that became<br /><em>a lasting foundation.</em></h2>
//           <p>
//             The entrepreneurial journey began with the vision and initiative of Dr. Nittin K.A.’s father, who laid the foundation of the family’s business legacy. A joint venture with RAS Canada established early foundations that later contributed to ONEX Empire and ONEX Development across Canada and India.
//           </p>
//           <span className="legacy-founder-caption">A father’s vision. A family’s continuing journey.</span>
//         </div>
//       </section>

//       <section id="profile" className="discover-profile mx-auto grid max-w-7xl scroll-mt-24 items-start gap-16 bg-white px-6 py-28 text-[#191919] lg:grid-cols-2">
//         <div className="reveal relative">
//           <div className="absolute -bottom-5 -right-5 h-full w-full rounded-[2rem] border border-[#c9a24a]/50" />
//           <img src={discoverImages.portrait} alt="Portrait of Dr. Nittin K.A." className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top" />
//         </div>
//         <div>
//           <Heading label="About" title="A new generation of global entrepreneur" />
//           <div className="reveal -mt-6 space-y-6 text-lg leading-relaxed text-[#4b4b4b]">
//             <p>Dr. Nittin K.A. represents leaders who combine traditional business values with innovation, technology and an international outlook.</p>
//             <p>His entrepreneurial journey spans multiple industries, including real estate development and brokerage, education, fashion manufacturing, hospitality and emerging digital asset solutions.</p>
//           </div>
//           <div className="mt-12 grid gap-6 sm:grid-cols-2">
//             {values.map(([title, text]) => (
//               <div key={title} className="reveal rounded-2xl border border-[#c9a24a]/30 bg-white p-6">
//                 <h3 className="font-[family-name:var(--serif)] text-2xl text-[#9b762c]">{title}</h3>
//                 <p className="mt-3 text-sm leading-relaxed text-[#5c5c5c]">{text}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Education */}
//       <section className="discover-education mx-auto max-w-7xl bg-white px-6 py-32 text-center text-[#191919]">
//         <p className="reveal text-xs uppercase tracking-[0.4em] text-[#c9a24a]">PPU Group of Colleges · 2008–2015</p>
//         <h2 className="reveal mt-6 font-[family-name:var(--serif)] text-4xl font-semibold sm:text-6xl">Building future generations</h2>
//         <p className="reveal mx-auto mt-6 max-w-2xl text-lg text-[#555]">A strong institutional platform for students and future professionals.</p>
//         <div className="mt-14 flex flex-wrap justify-center gap-4">
//           {colleges.map((c) => (
//             <span key={c} className="reveal rounded-full border border-[#c9a24a]/40 px-8 py-4 font-[family-name:var(--serif)] text-2xl">{c}</span>
//           ))}
//         </div>
//       </section>

//       {/* Ventures */}
//       <section id="ventures" className="discover-ventures mx-auto max-w-7xl scroll-mt-24 bg-white px-6 py-24 text-[#191919]">
//         <Heading label="Ventures" title="The ONEX ecosystem" text="Real estate, partnerships and digital assets, connected across international markets." />
//         <div className="space-y-32">
//           {ventures.map((v, i) => (
//             <article key={v.name} className="reveal grid items-center gap-14 lg:grid-cols-2">
//               <div className={`group overflow-hidden rounded-[2rem] border border-[#c9a24a]/25 ${i % 2 ? "lg:order-2" : ""}`}>
//                 <img src={v.image} alt={v.name} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
//               </div>
//               <div>
//                 <p className="gold font-[family-name:var(--serif)] text-7xl font-bold">{v.no}</p>
//                 <p className="mt-4 text-xs uppercase tracking-[0.35em] text-[#76613a]">{v.tag}</p>
//                 <h3 className="mt-3 font-[family-name:var(--serif)] text-5xl font-semibold">{v.name}</h3>
//                 <p className="mt-6 text-lg leading-relaxed text-[#4b4b4b]">{v.text}</p>
//                 <ul className="mt-8 divide-y divide-[#191919]/10 border-y border-[#191919]/10">
//                   {v.points.map((p) => (
//                     <li key={p} className="flex gap-4 py-4 text-[#292929]">
//                       <span className="text-[#c9a24a]">✦</span>
//                       {p}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>

//       {/* Partners programme */}
//       <section id="programme" className="discover-programme mt-24 scroll-mt-20 bg-[#f7f5ef] py-32 text-[#191919]">
//         <div className="mx-auto max-w-7xl px-6">
//           <Heading label="ONEX Partners Programme" title="Your Future, Unlocked with ONEX" text="A borderless model built for agents. With global reach, multiple income streams and powerful virtual tools, ONEX gives you the freedom to grow your business your way, anywhere." />
//           <div className="grid gap-6 lg:grid-cols-3">
//             {pillars.map(([title, text], i) => (
//               <div key={title} className="reveal rounded-3xl border border-[#c9a24a]/30 bg-white p-10 text-[#191919] transition hover:-translate-y-2 hover:border-[#c9a24a]">
//                 <p className="gold font-[family-name:var(--serif)] text-5xl">0{i + 1}</p>
//                 <h3 className="mt-8 font-[family-name:var(--serif)] text-3xl font-semibold">{title}</h3>
//                 <p className="mt-4 leading-relaxed text-[#555]">{text}</p>
//               </div>
//             ))}
//           </div>
//           <h3 className="reveal mt-24 font-[family-name:var(--serif)] text-4xl">From first referral to closed deal</h3>
//           <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//             {pipeline.map(([title, text], i) => (
//               <div key={title} className="reveal border-t border-[#c9a24a]/50 pt-6">
//                 <p className="text-xs tracking-[0.3em] text-[#c9a24a]">STEP {i + 1}</p>
//                 <h4 className="mt-3 text-xl font-semibold">{title}</h4>
//                 <p className="mt-2 text-sm leading-relaxed text-[#555]">{text}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Global */}
//       <section id="global" className="discover-global mx-auto max-w-7xl scroll-mt-24 bg-white px-6 py-32 text-[#191919]">
//         <Heading label="Global Structure" title="Three countries, one vision" />
//         <div className="grid gap-6 lg:grid-cols-3">
//           {[
//             ["Canada", "Global Headquarters", "A stable, internationally trusted base anchoring corporate governance, operations and international strategy."],
//             ["Dubai, UAE", "Operational Hub", "Major operational hub and global brand launch centre, driving regional growth and expansion into the wider Middle East."],
//             ["India", "Roots & Presence", "Where the journey began, with a continuing presence through ONEX Development and ONEX Assets."],
//           ].map(([country, role, text]) => (
//             <div key={country} className="reveal flex min-h-80 flex-col justify-end rounded-3xl border border-[#c9a24a]/30 bg-[radial-gradient(circle_at_top_right,rgba(201,162,74,0.12),transparent_60%)] p-10">
//               <p className="text-xs uppercase tracking-[0.35em] text-[#87651f]">{role}</p>
//               <h3 className="mt-3 font-[family-name:var(--serif)] text-5xl font-semibold">{country}</h3>
//               <p className="mt-4 leading-relaxed text-[#555]">{text}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Foundation */}
//       <section id="foundation" className="scroll-mt-20 bg-white py-32 text-[#191919]">
//         <div className="mx-auto max-w-7xl px-6">
//           <div className="grid gap-16 lg:grid-cols-2">
//             <div>
//               <Heading label="ONEX Foundation" title="6 Causes. 10,000+ Lives Changed." text="Established to address pressing gaps facing underserved communities: limited access to digital skills, inadequate community support systems and the growing need for environmental stewardship." />
//               <ul className="grid gap-4 sm:grid-cols-2">
//                 {causes.map((cause, i) => (
//                   <li key={cause} className="reveal rounded-2xl border border-[#141826]/15 bg-white/60 p-6">
//                     <span className="text-sm text-[#8a6a22]">0{i + 1}</span>
//                     <p className="mt-2 font-[family-name:var(--serif)] text-2xl font-semibold">{cause}</p>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//             <img src={discoverImages.foundation} alt="ONEX Foundation community work" className="reveal h-full min-h-96 w-full rounded-[2rem] object-cover" />
//           </div>
//         </div>
//       </section>

//       {/* Contact */}
//       <section id="contact" className="scroll-mt-20 px-6 py-40 text-center">
//         <h2 className="reveal mx-auto max-w-4xl font-[family-name:var(--serif)] text-5xl font-semibold leading-tight sm:text-7xl">
//           Build Locally. <span className="gold">Scale Globally.</span>
//         </h2>
//         <p className="reveal mx-auto mt-8 max-w-xl text-lg text-[#555]">Connect with the ONEX Empire team about partnerships and opportunities.</p>
//         <a href={`mailto:${CONTACT_EMAIL}`} className="reveal mt-10 inline-block rounded-full bg-gradient-to-r from-[#f1dc9d] to-[#b38d37] px-10 py-5 font-semibold text-black">Get in Touch</a>
//       </section>

//       {/* Footer */}
//       <footer className="discover-footer border-t border-[#191919]/10 bg-white px-6 py-16 text-[#191919]">
//         <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row">
//           <div>
//             <p className="font-[family-name:var(--serif)] text-3xl">Dr. Nittin K.A.</p>
//             <p className="mt-2 text-sm text-[#666]">Co-Founder &amp; CEO, ONEX Empire</p>
//           </div>
//           <nav className="flex flex-wrap gap-6 text-sm text-[#555]">
//             {nav.map(([name, href]) => (
//               <a key={href} href={href} className="hover:text-[#e3c372]">{name}</a>
//             ))}
//           </nav>
//         </div>
//         <p className="mx-auto mt-12 max-w-7xl text-xs text-[#777]">© 2026 ONEX Empire. All rights reserved.</p>
//       </footer>
//     </main>
//   );
// }


// import { useEffect, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from "react";
// import founderPortrait from "../Image/Confident Indian Professional at Desk.png";
// import fatherPortrait from "../Image/fatherimage.jpg";

// /* ───────────────────────── Images ───────────────────────── */

// const unsplash = (id: string, width = 1400) =>
//   `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=85`;

// const images = {
//   hero: unsplash("1512453979798-5ea266f8880c", 2400), // Dubai skyline
//   rajasthan: unsplash("1599661046289-e31897846e41"), // Jaipur
//   enterprise: unsplash("1486406146926-c627a92ad1ab"), // Glass towers
//   education: unsplash("1523240795612-9a054b0db644"), // Students
//   toronto: unsplash("1517935706615-2717063c2225"), // Toronto
//   boardroom: unsplash("1556761175-b413da4baf72"), // Business meeting
//   digital: unsplash("1639762681485-074b7f938ba0"), // Digital network
//   property: unsplash("1600596542815-ffad4c1539a9"), // Luxury property
//   dubai: unsplash("1518684079-3c830dcef090"), // Dubai
//   india: unsplash("1524492412937-b28074a5d7da"), // India
//   foundation: unsplash("1488521787991-ed7bbaae773c"), // Community
// };

// /* ───────────────────────── Content ───────────────────────── */

// // Replace with the real contact address before publishing
// const CONTACT_EMAIL = "your-email@example.com";

// const nav = [
//   ["About", "#about"],
//   ["Journey", "#journey"],
//   ["Ventures", "#ventures"],
//   ["Partners", "#programme"],
//   ["Global", "#global"],
//   ["Foundation", "#foundation"],
// ];

// const stats = [
//   ["2000", "Family business legacy begins"],
//   ["13,000+", "Active broker network partners"],
//   ["₹400 Cr", "Reported valuation at PPU Group acquisition"],
//   ["AED 500", "Entry point for fractional real estate"],
// ];

// const values = [
//   ["Enterprise", "A Marwari business family background that shaped an early understanding of entrepreneurship."],
//   ["Relationships", "Trust and international collaboration at the heart of a long-term family business journey."],
//   ["Resilience", "A journey that has evolved across industries, institutions and countries."],
//   ["Long-term Value", "Build, create value, and strategically move forward toward the next opportunity."],
// ];

// const journey = [
//   { year: "1981", title: "Traditional Roots", image: images.rajasthan, text: "Born and raised in Rajasthan, India, into a Marwari business family deeply rooted in enterprise, relationships, resilience and long-term value creation. His early exposure to the family's traditional business environment gave him an understanding of entrepreneurship from an early age." },
//   { year: "2000", title: "Building the Next Chapter", image: images.enterprise, text: "The entrepreneurial journey began with the vision and initiative of Dr. Nittin K.A.'s father, who laid the foundation of the family's business legacy. A joint venture with RAS Canada established early foundations that later contributed to the growth of ONEX Empire and ONEX Development across Canada and India." },
//   { year: "2008", title: "Entering Education", image: images.education, text: "Dr. Nittin K.A. expanded into the education sector, establishing the PPU Group of Colleges, including PPIMT, PPIPS, PPIFT, PPCE and Parnami Global School (PGS). It marked a transition from building businesses to building future generations." },
//   { year: "2010", title: "A Global Real Estate Vision", image: images.toronto, text: "He relocated to Toronto, Canada, to lead and expand his real estate business across international markets, developing ONEX Development and strengthening its presence across Canada, India and the UAE." },
//   { year: "2015", title: "Strategic Transition", image: images.boardroom, text: "The Mrs. Prannath Parnami Trust acquired the PPU Group of Colleges at a reported valuation of ₹400 crore, the successful transition of an institution built through years of entrepreneurial vision and development." },
//   { year: "2025", title: "Digital Assets", image: images.digital, text: "OneX Assets: a VARA-licensed digital asset platform based in Dubai, covering asset trading, tokenized gold and fractional real estate ownership." },
// ];

// const colleges = ["PPIMT", "PPIPS", "PPIFT", "PPCE", "Parnami Global School"];

// const ventures = [
//   {
//     name: "ONEX Properties",
//     tag: "Global Real Estate Brokerage",
//     image: images.property,
//     text: "A technology-driven global real estate brokerage founded to connect property opportunities, investors and real estate professionals across international markets.",
//     points: ["Technology-first approach with deep market expertise", "Built to operate seamlessly across borders", "Access to opportunities once fragmented across regions, languages and regulatory systems", "Global HQ in Canada, operational hub in Dubai"],
//   },
//   {
//     name: "ONEX Partners",
//     tag: "Real Estate Affiliate Network",
//     image: images.boardroom,
//     text: "A technology-driven affiliate network that enables agents, brokers and independent referrers worldwide to earn by directing international buyers toward high-ticket Dubai property developments.",
//     points: ["Extension of the ONEX Properties global brokerage", "No need to relocate or hold local licensing", "ONEX Partnerships Portal manages the referral ecosystem", "13,000+ active broker network partners"],
//   },
//   {
//     name: "ONEX Assets",
//     tag: "Digital Asset Platform",
//     image: images.digital,
//     text: "A VARA-licensed digital asset platform headquartered in Dubai, with a presence extending to India and Canada.",
//     points: ["Asset trading and tokenized gold", "Fractional real estate ownership", "Blockchain technology, including the XDC Network", "Premium real estate investment from as little as AED 500"],
//   },
// ];

// const pillars = [
//   ["Build Locally, Scale Globally", "Build your business your way with the support of a global brand, a collaborative community and scalable systems tailored for success in any market."],
//   ["More Than Commission", "Grow your income and impact through equity opportunities and performance-based rewards that recognize leadership, collaboration and long-term value creation."],
//   ["Elevate Through Innovation", "An AI-powered platform simplifies onboarding, marketing, transactions and payouts, so you can focus on clients, growth and your brand."],
// ];

// const pipeline = [
//   ["Referral", "Partners direct international buyers to Dubai developments."],
//   ["Lead", "The dedicated CRM application tracks every lead."],
//   ["Transaction", "Partners get full visibility into their pipeline."],
//   ["Payout", "Payouts are tracked through to the closed deal."],
// ];

// const locations = [
//   { country: "Canada", role: "Global Headquarters", image: images.toronto, text: "A stable, internationally trusted base anchoring corporate governance, operations and international strategy." },
//   { country: "Dubai, UAE", role: "Operational Hub", image: images.dubai, text: "Major operational hub and global brand launch centre, driving regional growth and expansion into the wider Middle East." },
//   { country: "India", role: "Roots & Presence", image: images.india, text: "Where the journey began, with a continuing presence through ONEX Development and ONEX Assets." },
// ];

// const causes = ["Community Welfare", "Rural Computer Education", "Environmental Activities", "Raktdaan", "Sight", "Pride of Athletes"];

// /* ───────────────────────── Styles ───────────────────────── */

// const STYLES = `
// @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700;800&display=swap');

// html { scroll-behavior: smooth; }

// .lg {
//   --header: 82px; /* height of your fixed site header */
//   --black: #ffffff;
//   --panel: #13110d;
//   --ivory: #f5f0e6;
//   --ink: #1b1813;
//   --gold: #c9a45c;
//   --gold-dark: #85651f;
//   --serif: 'Cormorant Garamond', Georgia, serif;
//   --ease: cubic-bezier(0.16, 1, 0.3, 1);
//   padding-top: var(--header);
//   overflow-x: clip;
//   background: var(--black);
//   color: var(--ink);
//   font-family: 'Manrope', system-ui, sans-serif;
//   line-height: 1.7;
//   -webkit-font-smoothing: antialiased;
// }
// .lg *, .lg *::before, .lg *::after { box-sizing: border-box; }
// .lg h1, .lg h2, .lg h3, .lg h4 { margin: 0; font-family: var(--serif); font-weight: 500; line-height: 1.05; text-wrap: balance; color: inherit; }
// .lg p, .lg ul, .lg ol { margin: 0; padding: 0; }
// .lg ul, .lg ol { list-style: none; }
// .lg img { display: block; max-width: 100%; }
// .lg a { color: inherit; text-decoration: none; }
// .lg :focus-visible { outline: 2px solid var(--gold); outline-offset: 4px; }
// .lg section[id] { scroll-margin-top: var(--header); }
// .lg .wrap { width: min(1240px, 100% - 40px); margin-inline: auto; }
// .lg .section { padding-block: clamp(80px, 10vw, 150px); }
// .lg .light { background: var(--ivory); color: var(--ink); }
// .lg .dark { background: var(--black); color: var(--ivory); }

// .lg .media { overflow: hidden; background: linear-gradient(135deg, #2b2416, #0f0d09 60%, #3a2f18); }
// .lg .media img { width: 100%; height: 100%; object-fit: cover; transition: transform 1.2s var(--ease); }
// .lg .zoom:hover .media img { transform: scale(1.07); }

// .lg .kicker { display: flex; align-items: center; gap: 14px; font-size: 11px; font-weight: 800; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold-dark); }
// .lg .kicker::before { content: ""; width: 40px; height: 1px; background: currentColor; }
// .lg .dark .kicker { color: var(--gold); }
// .lg .heading { max-width: 800px; margin-bottom: 64px; }
// .lg .heading h2 { margin-top: 22px; font-size: clamp(42px, 6vw, 80px); letter-spacing: -0.02em; }
// .lg .heading > p:not(.kicker) { max-width: 620px; margin-top: 22px; opacity: 0.72; font-size: 17px; }
// .lg em { font-style: italic; color: var(--gold); }

// .lg .btn { display: inline-flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 32px; border: 1px solid var(--gold); font-size: 11px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; transition: background-color .3s, color .3s, transform .3s var(--ease); }
// .lg .btn:hover { transform: translateY(-3px); }
// .lg .btn-gold { background: linear-gradient(110deg, #ecd69b, #b8903f); border-color: transparent; color: #14100a; }
// .lg .btn-line:hover { background: var(--gold); color: #14100a; }

// /* Hero */
// .lg .hero { position: relative; isolation: isolate; display: flex; align-items: center; min-height: calc(100svh - var(--header)); padding-block: 72px 112px; }
// .lg .hero-bg { position: absolute; inset: 0; z-index: -2; }
// .lg .hero-bg img { animation: lg-zoom 14s var(--ease) both; }
// .lg .hero::after { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, rgba(9,8,6,.96), rgba(9,8,6,.78) 50%, rgba(9,8,6,.4)), linear-gradient(0deg, var(--black), transparent 45%); }
// .lg .hero-grid { display: grid; grid-template-columns: 1.15fr .85fr; align-items: center; gap: 64px; }
// .lg .hero h1 { margin-block: 28px; font-size: clamp(68px, 10vw, 148px); line-height: .88; letter-spacing: -0.035em; }
// .lg .hero h1 em { display: block; padding-left: .5em; }
// .lg .hero-copy { max-width: 500px; color: rgba(245,240,230,.76); font-size: 17px; }
// .lg .actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 40px; }
// .lg .portrait { width: min(360px, 100%); margin: 0 auto; text-align: center; }
// .lg .portrait .media { padding: 12px; border: 1px solid rgba(201,164,92,.55); background: var(--panel); }
// .lg .portrait .media img { width: 100%; height: auto; }
// .lg .portrait figcaption { margin-top: 18px; font-family: var(--serif); font-size: 22px; font-style: italic; color: var(--gold); }

// /* Stats */
// .lg .stats { display: grid; grid-template-columns: repeat(4, 1fr); border-block: 1px solid rgba(201,164,92,.28); }
// .lg .stats li { padding: 44px 28px; border-left: 1px solid rgba(201,164,92,.18); }
// .lg .stats li:first-child { border-left: 0; }
// .lg .stats strong { display: block; font-family: var(--serif); font-size: clamp(40px, 4.4vw, 62px); font-weight: 500; line-height: 1; color: var(--gold); }
// .lg .stats span { display: block; margin-top: 12px; font-size: 13px; opacity: .7; }

// /* Intro */
// .lg .intro { text-align: center; }
// .lg .intro .kicker { justify-content: center; }
// .lg .intro h2 { margin-block: 30px; font-size: clamp(44px, 6.6vw, 96px); }
// .lg .intro em, .lg .light h2 em { color: var(--gold-dark); }
// .lg .intro > div > p:not(.kicker) { max-width: 640px; margin: 0 auto 40px; font-size: 18px; color: #5d564a; }

// /* Journey */
// .lg .years { display: flex; overflow-x: auto; margin-bottom: 72px; border-block: 1px solid rgba(201,164,92,.25); scrollbar-width: none; }
// .lg .years a { flex: 1 0 96px; padding: 18px; text-align: center; font-family: var(--serif); font-size: 23px; opacity: .55; transition: opacity .3s, color .3s, box-shadow .3s; }
// .lg .years a.on, .lg .years a:hover { opacity: 1; color: var(--gold); box-shadow: inset 0 -2px var(--gold); }
// .lg .story { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(40px, 7vw, 100px); }
// .lg .stage { position: sticky; top: calc(var(--header) + 32px); align-self: start; height: min(620px, calc(100vh - var(--header) - 64px)); }
// .lg .stage .media { position: absolute; inset: 0; opacity: 0; transition: opacity .9s; }
// .lg .stage .media.on { opacity: 1; }
// .lg .stage::after { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(9,8,6,.85), transparent 55%); }
// .lg .stage b { position: absolute; z-index: 1; left: 36px; bottom: 12px; font-family: var(--serif); font-size: clamp(80px, 10vw, 150px); font-weight: 500; line-height: 1; color: var(--ivory); }
// .lg .chapter { display: flex; flex-direction: column; justify-content: center; min-height: 70vh; opacity: .35; transition: opacity .5s; }
// .lg .chapter.on { opacity: 1; }
// .lg .chapter .media { display: none; }
// .lg .chapter span { font-family: var(--serif); font-size: 30px; color: var(--gold); }
// .lg .chapter h3 { margin-block: 14px 20px; font-size: clamp(34px, 4vw, 54px); }
// .lg .chapter p { max-width: 520px; color: rgba(245,240,230,.74); }

// /* Founder */
// .lg .split { display: grid; grid-template-columns: .9fr 1.1fr; align-items: center; gap: clamp(48px, 8vw, 120px); }
// .lg .framed { position: relative; }
// .lg .framed::before { content: ""; position: absolute; inset: 28px -24px -24px 28px; border: 1px solid var(--gold); }
// .lg .framed .media { position: relative; aspect-ratio: 4 / 5; }
// .lg .framed img { object-position: center top; }
// .lg .framed .mono { aspect-ratio: auto; width: min(420px, 100%); }
// .lg .framed .mono img { height: auto; }
// .lg .framed:has(.mono) { width: min(420px, 100%); justify-self: center; }
// .lg .split h2 { margin-block: 26px; font-size: clamp(40px, 5.2vw, 72px); }
// .lg .split .body { margin-bottom: 18px; color: #5d564a; font-size: 17px; }
// .lg blockquote { margin: 32px 0 0; padding-top: 24px; border-top: 1px solid rgba(133,101,31,.35); font-family: var(--serif); font-size: 28px; font-style: italic; line-height: 1.3; color: var(--gold-dark); }

// /* Values */
// .lg .values { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 120px; border-top: 1px solid rgba(27,24,19,.16); }
// .lg .values li { padding: 36px 26px 0; border-left: 1px solid rgba(27,24,19,.12); }
// .lg .values li:first-child { border-left: 0; padding-left: 0; }
// .lg .values h3 { margin-bottom: 14px; font-size: 32px; }
// .lg .values p { font-size: 14px; color: #635c50; }

// /* Education */
// .lg .edu { position: relative; isolation: isolate; text-align: center; }
// .lg .edu > .media { position: absolute; inset: 0; z-index: -1; }
// .lg .edu > .media img { opacity: .25; }
// .lg .edu .kicker { justify-content: center; }
// .lg .edu h2 { margin-block: 24px; font-size: clamp(44px, 6.4vw, 88px); }
// .lg .chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: 48px !important; }
// .lg .chips li { padding: 16px 32px; border: 1px solid rgba(201,164,92,.5); background: rgba(9,8,6,.65); font-family: var(--serif); font-size: 25px; }

// /* Ventures */
// .lg .venture { display: grid; grid-template-columns: 1.1fr .9fr; align-items: center; gap: clamp(32px, 6vw, 88px); margin-top: 112px; }
// .lg .venture:first-of-type { margin-top: 0; }
// .lg .venture .media { aspect-ratio: 5 / 4; }
// .lg .venture:nth-of-type(even) { grid-template-columns: .9fr 1.1fr; }
// .lg .venture:nth-of-type(even) > .media { order: 2; }
// .lg .venture h3 { margin-block: 14px 18px; font-size: clamp(40px, 4.6vw, 66px); }
// .lg .venture .body { color: #5d564a; }
// .lg .venture ul { margin-top: 30px; border-top: 1px solid rgba(27,24,19,.14); }
// .lg .venture li { display: flex; gap: 16px; padding-block: 15px; border-bottom: 1px solid rgba(27,24,19,.14); font-size: 14px; font-weight: 500; }
// .lg .venture li::before { content: "◆"; font-size: 9px; color: var(--gold-dark); padding-top: 3px; }

// /* Programme */
// .lg .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
// .lg .card { padding: 48px 38px; background: linear-gradient(160deg, #1b1812, var(--panel)); border: 1px solid rgba(201,164,92,.22); transition: transform .5s var(--ease), border-color .5s; }
// .lg .card:hover { transform: translateY(-10px); border-color: var(--gold); }
// .lg .card span { font-family: var(--serif); font-size: 56px; line-height: 1; color: var(--gold); }
// .lg .card h3 { margin-block: 40px 16px; font-size: 34px; }
// .lg .card p { font-size: 14px; color: rgba(245,240,230,.68); }
// .lg .flow-title { margin-block: 104px 40px !important; font-size: clamp(32px, 3.6vw, 48px); }
// .lg .flow { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
// .lg .flow li { position: relative; padding-top: 34px; border-top: 1px solid rgba(201,164,92,.4); }
// .lg .flow li::before { content: ""; position: absolute; top: -6px; left: 0; width: 11px; height: 11px; background: var(--gold); transform: rotate(45deg); }
// .lg .flow small { font-size: 10px; letter-spacing: .28em; color: var(--gold); }
// .lg .flow h4 { margin-block: 8px; font-size: 30px; }
// .lg .flow p { font-size: 14px; opacity: .65; }

// /* Global */
// .lg .places { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
// .lg .place { position: relative; display: flex; align-items: flex-end; min-height: 540px; color: var(--ivory); }
// .lg .place > .media { position: absolute; inset: 0; }
// .lg .place::after { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(9,8,6,.95), rgba(9,8,6,.35) 55%, transparent); }
// .lg .place > div:last-child { position: relative; z-index: 1; padding: 34px; }
// .lg .place small { font-size: 10px; font-weight: 800; letter-spacing: .28em; text-transform: uppercase; color: var(--gold); }
// .lg .place h3 { margin-block: 10px 12px; font-size: 48px; }
// .lg .place p { font-size: 14px; opacity: .82; }

// /* Foundation */
// .lg .causes { display: grid; grid-template-columns: repeat(2, 1fr); margin-top: -16px !important; border-top: 1px solid rgba(27,24,19,.16); }
// .lg .causes li { padding: 24px 12px 24px 0; border-bottom: 1px solid rgba(27,24,19,.16); font-family: var(--serif); font-size: 24px; line-height: 1.2; }
// .lg .causes small { display: block; margin-bottom: 8px; font-family: 'Manrope', sans-serif; font-size: 11px; color: var(--gold-dark); }

// /* Contact and footer */
// .lg .contact { position: relative; isolation: isolate; text-align: center; }
// .lg .contact > .media { position: absolute; inset: 0; z-index: -1; }
// .lg .contact > .media img { opacity: .22; }
// .lg .contact h2 { font-size: clamp(52px, 8.4vw, 124px); }
// .lg .contact h2 em { display: block; }
// .lg .contact p { max-width: 520px; margin: 30px auto 40px; opacity: .75; }
// .lg footer { padding-block: 72px 36px; border-top: 1px solid rgba(201,164,92,.25); }
// .lg .foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 32px; }
// .lg .foot strong { display: block; font-family: var(--serif); font-size: 42px; font-weight: 500; line-height: 1.1; }
// .lg .foot nav { display: flex; flex-wrap: wrap; align-items: center; gap: 28px; font-size: 13px; }
// .lg footer a:hover { color: var(--gold); }
// .lg .copy { margin-top: 56px !important; font-size: 12px; opacity: .5; }

// .lg .reveal { opacity: 0; transform: translateY(36px); transition: opacity .9s var(--ease), transform .9s var(--ease); }
// .lg .reveal.in { opacity: 1; transform: none; }
// .lg .card.reveal.in:hover { transform: translateY(-10px); }
// @keyframes lg-zoom { from { transform: scale(1.14); } to { transform: scale(1); } }

// @media (max-width: 960px) {
//   .lg { --header: 68px; }
//   .lg .hero-grid, .lg .split, .lg .venture, .lg .venture:nth-of-type(even) { grid-template-columns: 1fr; }
//   .lg .venture:nth-of-type(even) > .media { order: 0; }
//   .lg .portrait { margin-top: 24px; width: min(340px, 90%); }
//   .lg .stats, .lg .values, .lg .flow { grid-template-columns: repeat(2, 1fr); }
//   .lg .stats li:nth-child(odd) { border-left: 0; }
//   .lg .values li:nth-child(odd) { border-left: 0; padding-left: 0; }
//   .lg .values li:nth-child(n+3) { margin-top: 36px; }
//   .lg .story, .lg .cards, .lg .places { grid-template-columns: 1fr; }
//   .lg .stage { display: none; }
//   .lg .chapter { min-height: 0; margin-bottom: 64px; opacity: 1; }
//   .lg .chapter .media { display: block; aspect-ratio: 4 / 3; margin-bottom: 22px; }
//   .lg .place { min-height: 420px; }
// }
// @media (max-width: 560px) {
//   .lg .hero h1 { font-size: clamp(58px, 19vw, 90px); }
//   .lg .stats li { padding: 28px 14px; }
//   .lg .values, .lg .flow, .lg .causes { grid-template-columns: 1fr; }
//   .lg .values li { padding-left: 0; border-left: 0; }
//   .lg .values li:nth-child(n+2) { margin-top: 32px; }
// }
// @media (prefers-reduced-motion: reduce) {
//   html { scroll-behavior: auto; }
//   .lg *, .lg *::before, .lg *::after { animation: none !important; transition: none !important; }
//   .lg .reveal { opacity: 1; transform: none; }
// }
// `;

// /* ───────────────────────── Components ───────────────────────── */

// // A broken photo leaves the dark gold gradient instead of a broken-image icon
// const hideBroken = (event: SyntheticEvent<HTMLImageElement>) => {
//   event.currentTarget.style.visibility = "hidden";
// };

// function Media({ src, alt = "", className = "", eager = false }: { src: string; alt?: string; className?: string; eager?: boolean }) {
//   return (
//     <div className={`media ${className}`}>
//       <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} onError={hideBroken} />
//     </div>
//   );
// }

// function Heading({ label, title, text }: { label: string; title: ReactNode; text?: string }) {
//   return (
//     <div className="heading reveal">
//       <p className="kicker">{label}</p>
//       <h2>{title}</h2>
//       {text && <p>{text}</p>}
//     </div>
//   );
// }

// const delay = (index: number): CSSProperties => ({ transitionDelay: `${index * 90}ms` });

// export default function Page() {
//   const [active, setActive] = useState(0);

//   useEffect(() => {
//     const reveal = new IntersectionObserver(
//       (entries) =>
//         entries.forEach((entry) => {
//           if (!entry.isIntersecting) return;
//           entry.target.classList.add("in");
//           reveal.unobserve(entry.target);
//         }),
//       { threshold: 0.12 }
//     );
//     document.querySelectorAll(".lg .reveal").forEach((element) => reveal.observe(element));

//     // Tracks which chapter is in the middle of the screen
//     const chapters = new IntersectionObserver(
//       (entries) =>
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
//         }),
//       { rootMargin: "-45% 0px -45% 0px" }
//     );
//     document.querySelectorAll(".lg .chapter").forEach((element) => chapters.observe(element));

//     return () => {
//       reveal.disconnect();
//       chapters.disconnect();
//     };
//   }, []);

//   return (
//     <main className="lg">
//       <style>{STYLES}</style>

//       <section id="top" className="hero dark">
//         <Media src={images.hero} className="hero-bg" eager />
//         <div className="wrap hero-grid">
//           <div>
//             <p className="kicker">A family story · ONEX Empire</p>
//             <h1>Growing <em>Legacies</em></h1>
//             <p className="hero-copy">The entrepreneurial journey of Dr. Nittin K.A. began with his father’s vision, a foundation that continues to shape the future.</p>
//             <div className="actions">
//               <a className="btn btn-gold" href="#about">Discover the story <span aria-hidden="true">↓</span></a>
//               <a className="btn btn-line" href="#ventures">Our ventures</a>
//             </div>
//           </div>
//           {/* <figure className="portrait" style={{ marginBlock: 0 }}>
//             <Media src={fatherPortrait} alt="Portrait of Dr. Nittin K.A.'s father" eager />
//             <figcaption>Where it all began</figcaption>
//           </figure> */}
//         </div>
//       </section>

//       <div className="dark">
//         <ul className="wrap stats">
//           {stats.map(([value, label]) => (
//             <li key={label}><strong>{value}</strong><span>{label}</span></li>
//           ))}
//         </ul>
//       </div>

//       <section id="about" className="intro light section">
//         <div className="wrap reveal">
//           <p className="kicker">Honouring the past. Building what comes next.</p>
//           <h2>A legacy shaped by <br /><em>generations of enterprise.</em></h2>
//           <p>A family business legacy, an early understanding of entrepreneurship and a vision to build across borders. Discover the milestones that shaped Dr. Nittin K.A.’s journey.</p>
//           <a className="btn btn-line" href="#journey">Explore the timeline <span aria-hidden="true">↓</span></a>
//         </div>
//       </section>

//       <section id="journey" className="dark section">
//         <div className="wrap">
//           <Heading label="The Journey" title={<>From Rajasthan to a <em>global enterprise</em></>} />
//           <nav className="years" aria-label="Jump to a year in the journey">
//             {journey.map(({ year }, i) => (
//               <a key={year} href={`#year-${year}`} className={active === i ? "on" : ""}>{year}</a>
//             ))}
//           </nav>
//           <div className="story">
//             <div className="stage" aria-hidden="true">
//               {journey.map((item, i) => (
//                 <Media key={item.year} src={item.image} className={active === i ? "on" : ""} />
//               ))}
//               <b>{journey[active].year}</b>
//             </div>
//             <ol>
//               {journey.map((item, i) => (
//                 <li key={item.year} id={`year-${item.year}`} data-index={i} className={`chapter ${active === i ? "on" : ""}`} style={{ scrollMarginTop: "30vh" }}>
//                   <Media src={item.image} alt={item.title} />
//                   <span>{item.year}</span>
//                   <h3>{item.title}</h3>
//                   <p>{item.text}</p>
//                 </li>
//               ))}
//             </ol>
//           </div>
//         </div>
//       </section>

//       <section className="light section">
//         <div className="wrap split">
//           <div className="framed reveal">
//             <Media src={fatherPortrait} alt="Portrait of Dr. Nittin K.A.'s father" className="mono" />
//           </div>
//           <div className="reveal">
//             <p className="kicker">The story begins with family</p>
//             <h2>A vision that became <em>a lasting foundation.</em></h2>
//             <p className="body">The entrepreneurial journey began with the vision and initiative of Dr. Nittin K.A.’s father, who laid the foundation of the family’s business legacy. A joint venture with RAS Canada established early foundations that later contributed to ONEX Empire and ONEX Development across Canada and India.</p>
//             <blockquote>A father’s vision. A family’s continuing journey.</blockquote>
//           </div>
//         </div>
//       </section>

//       <section id="profile" className="light section" style={{ paddingTop: 0 }}>
//         <div className="wrap">
//           <div className="split">
//             <div className="reveal">
//               <p className="kicker">About</p>
//               <h2>A new generation of <em>global entrepreneur</em></h2>
//               <p className="body">Dr. Nittin K.A. represents leaders who combine traditional business values with innovation, technology and an international outlook.</p>
//               <p className="body">His entrepreneurial journey spans multiple industries, including real estate development and brokerage, education, fashion manufacturing, hospitality and emerging digital asset solutions.</p>
//             </div>
//             <div className="framed reveal">
//               <Media src={founderPortrait} alt="Portrait of Dr. Nittin K.A." />
//             </div>
//           </div>
//           <ul className="values">
//             {values.map(([title, text], i) => (
//               <li key={title} className="reveal" style={delay(i)}><h3>{title}</h3><p>{text}</p></li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       <section className="edu dark section">
//         <Media src={images.education} />
//         <div className="wrap reveal">
//           <p className="kicker">PPU Group of Colleges · 2008–2015</p>
//           <h2>Building future generations</h2>
//           <p>A strong institutional platform for students and future professionals.</p>
//           <ul className="chips">
//             {colleges.map((college) => <li key={college}>{college}</li>)}
//           </ul>
//         </div>
//       </section>

//       <section id="ventures" className="light section">
//         <div className="wrap">
//           <Heading label="Ventures" title={<>The ONEX <em>ecosystem</em></>} text="Real estate, partnerships and digital assets, connected across international markets." />
//           {ventures.map((venture, i) => (
//             <article key={venture.name} className="venture zoom reveal">
//               <Media src={venture.image} alt={venture.name} />
//               <div>
//                 <p className="kicker">0{i + 1} · {venture.tag}</p>
//                 <h3>{venture.name}</h3>
//                 <p className="body">{venture.text}</p>
//                 <ul>
//                   {venture.points.map((point) => <li key={point}>{point}</li>)}
//                 </ul>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>

//       <section id="programme" className="dark section">
//         <div className="wrap">
//           <Heading label="ONEX Partners Programme" title={<>Your Future, <em>Unlocked with ONEX</em></>} text="A borderless model built for agents. With global reach, multiple income streams and powerful virtual tools, ONEX gives you the freedom to grow your business your way, anywhere." />
//           <div className="cards">
//             {pillars.map(([title, text], i) => (
//               <div key={title} className="card reveal">
//                 <span>0{i + 1}</span>
//                 <h3>{title}</h3>
//                 <p>{text}</p>
//               </div>
//             ))}
//           </div>
//           <h3 className="flow-title reveal">From first referral to closed deal</h3>
//           <ol className="flow">
//             {pipeline.map(([title, text], i) => (
//               <li key={title} className="reveal" style={delay(i)}>
//                 <small>STEP {i + 1}</small>
//                 <h4>{title}</h4>
//                 <p>{text}</p>
//               </li>
//             ))}
//           </ol>
//         </div>
//       </section>

//       <section id="global" className="light section">
//         <div className="wrap">
//           <Heading label="Global Structure" title={<>Three countries, <em>one vision</em></>} />
//           <div className="places">
//             {locations.map((location, i) => (
//               <article key={location.country} className="place zoom reveal" style={delay(i)}>
//                 <Media src={location.image} alt={location.country} />
//                 <div>
//                   <small>{location.role}</small>
//                   <h3>{location.country}</h3>
//                   <p>{location.text}</p>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section id="foundation" className="light section" style={{ paddingTop: 0 }}>
//         <div className="wrap split">
//           <div>
//             <Heading label="ONEX Foundation" title={<>6 Causes. <em>10,000+ Lives Changed.</em></>} text="Established to address pressing gaps facing underserved communities: limited access to digital skills, inadequate community support systems and the growing need for environmental stewardship." />
//             <ul className="causes">
//               {causes.map((cause, i) => (
//                 <li key={cause} className="reveal"><small>0{i + 1}</small>{cause}</li>
//               ))}
//             </ul>
//           </div>
//           <div className="framed reveal">
//             <Media src={images.foundation} alt="ONEX Foundation community work" />
//           </div>
//         </div>
//       </section>

//       <section id="contact" className="contact dark section">
//         <Media src={images.dubai} />
//         <div className="wrap reveal">
//           <h2>Build Locally. <em>Scale Globally.</em></h2>
//           <p>Connect with the ONEX Empire team about partnerships and opportunities.</p>
//           <a className="btn btn-gold" href={`mailto:${CONTACT_EMAIL}`}>Get in Touch</a>
//         </div>
//       </section>

//       <footer className="dark">
//         <div className="wrap">
//           <div className="foot">
//             <div>
//               <strong>Dr. Nittin K.A.</strong>
//               <span>Co-Founder &amp; CEO, ONEX Empire</span>
//             </div>
//             <nav>
//               {nav.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
//             </nav>
//           </div>
//           <p className="copy">© 2026 ONEX Empire. All rights reserved.</p>
//         </div>
//       </footer>
//     </main>
//   );
// }


import { useEffect, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from "react";
import sirHero from "../Image/nittin-hero.jpg";
import sirPortrait from "../Image/nittin-portrait.jpg";
import assetsCard from "../Image/onex-assets-card.jpg";
import partnersImage from "../Image/onex-partners.jpg";
import foundationPoster from "../Image/onex-foundation.jpg";
import fatherPortrait from "../Image/fatherimage.jpg";

/* ───────────────────────── Images ───────────────────────── */

const unsplash = (id: string, width = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=85`;

const images = {
  hero: unsplash("1512453979798-5ea266f8880c", 2400), // Dubai skyline
  rajasthan: unsplash("1599661046289-e31897846e41"), // Jaipur
  enterprise: unsplash("1486406146926-c627a92ad1ab"), // Glass towers
  education: unsplash("1523240795612-9a054b0db644"), // Students
  toronto: unsplash("1517935706615-2717063c2225"), // Toronto
  boardroom: unsplash("1556761175-b413da4baf72"), // Business meeting
  digital: unsplash("1639762681485-074b7f938ba0"), // Digital network
  property: unsplash("1600596542815-ffad4c1539a9"), // Luxury property
  dubai: unsplash("1518684079-3c830dcef090"), // Dubai
  india: unsplash("1524492412937-b28074a5d7da"), // India
};

/* ───────────────────────── Content ───────────────────────── */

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

// const stats = [
//   ["2000", "Family business legacy begins"],
//   ["13,000+", "Active broker network partners"],
//   ["₹400 Cr", "Reported valuation at PPU Group acquisition"],
//   ["AED 500", "Entry point for fractional real estate"],
// ];

const values = [
  ["Enterprise", "A Marwari business family background that shaped an early understanding of entrepreneurship."],
  ["Relationships", "Trust and international collaboration at the heart of a long-term family business journey."],
  ["Resilience", "A journey that has evolved across industries, institutions and countries."],
  ["Long-term Value", "Build, create value, and strategically move forward toward the next opportunity."],
];

const journey = [
  { year: "1981", title: "Traditional Roots", image: images.rajasthan, text: "Born and raised in Rajasthan, India, into a Marwari business family deeply rooted in enterprise, relationships, resilience and long-term value creation. His early exposure to the family's traditional business environment gave him an understanding of entrepreneurship from an early age." },
  { year: "2000", title: "Building the Next Chapter", image: images.enterprise, text: "The entrepreneurial journey began with the vision and initiative of Dr. Nittin K.A.'s father, who laid the foundation of the family's business legacy. A joint venture with RAS Canada established early foundations that later contributed to the growth of ONEX Empire and ONEX Development across Canada and India." },
  { year: "2008", title: "Entering Education", image: images.education, text: "Dr. Nittin K.A. expanded into the education sector, establishing the PPU Group of Colleges, including PPIMT, PPIPS, PPIFT, PPCE and Parnami Global School (PGS). It marked a transition from building businesses to building future generations." },
  { year: "2010", title: "A Global Real Estate Vision", image: images.toronto, text: "He relocated to Toronto, Canada, to lead and expand his real estate business across international markets, developing ONEX Development and strengthening its presence across Canada, India and the UAE." },
  { year: "2015", title: "Strategic Transition", image: images.boardroom, text: "The Mrs. Prannath Parnami Trust acquired the PPU Group of Colleges at a reported valuation of ₹400 crore, the successful transition of an institution built through years of entrepreneurial vision and development." },
  { year: "2025", title: "Digital Assets", image: images.digital, text: "OneX Assets: a VARA-licensed digital asset platform based in Dubai, covering asset trading, tokenized gold and fractional real estate ownership." },
];

const industries = ["Real Estate", "Brokerage", "Education", "Fashion Manufacturing", "Hospitality", "Digital Assets"];

const colleges = ["PPIMT", "PPIPS", "PPIFT", "PPCE", "Parnami Global School"];

const ventures = [
  {
    name: "ONEX Properties",
    tag: "Global Real Estate Brokerage",
    image: images.property,
    fit: "",
    text: "A technology-driven global real estate brokerage founded to connect property opportunities, investors and real estate professionals across international markets.",
    points: ["Technology-first approach with deep market expertise", "Built to operate seamlessly across borders", "Access to opportunities once fragmented across regions, languages and regulatory systems", "Global HQ in Canada, operational hub in Dubai"],
  },
  {
    name: "ONEX Partners",
    tag: "Real Estate Affiliate Network",
    image: partnersImage,
    fit: "whole",
    text: "A technology-driven affiliate network that enables agents, brokers and independent referrers worldwide to earn by directing international buyers toward high-ticket Dubai property developments.",
    points: ["Extension of the ONEX Properties global brokerage", "No need to relocate or hold local licensing", "ONEX Partnerships Portal manages the referral ecosystem", "13,000+ active broker network partners"],
  },
  {
    name: "ONEX Assets",
    tag: "Digital Asset Platform",
    image: assetsCard,
    fit: "whole card-white",
    text: "A VARA-licensed digital asset platform headquartered in Dubai, with a presence extending to India and Canada.",
    points: ["Asset trading and tokenized gold", "Fractional real estate ownership", "Blockchain technology, including the XDC Network", "Premium real estate investment from as little as AED 500"],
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

const locations = [
  { country: "Canada", role: "Global Headquarters", image: images.toronto, text: "A stable, internationally trusted base anchoring corporate governance, operations and international strategy." },
  { country: "Dubai, UAE", role: "Operational Hub", image: images.dubai, text: "Major operational hub and global brand launch centre, driving regional growth and expansion into the wider Middle East." },
  { country: "India", role: "Roots & Presence", image: images.india, text: "Where the journey began, with a continuing presence through ONEX Development and ONEX Assets." },
];

const causes = ["Community Welfare", "Rural Computer Education", "Environmental Activities", "Raktdaan", "Sight", "Pride of Athletes"];

/* ───────────────────────── Styles ───────────────────────── */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700;800&display=swap');

html { scroll-behavior: smooth; }

.lg {
  --header: 82px; /* height of your fixed site header */
  --black: #090806;
  --panel: #13110d;
  --ivory: #f5f0e6;
  --ink: #1b1813;
  --gold: #c9a45c;
  --gold-dark: #85651f;
  --serif: 'Cormorant Garamond', Georgia, serif;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  padding-top: var(--header);
  overflow-x: clip;
  background: var(--black);
  color: var(--ink);
  font-family: 'Manrope', system-ui, sans-serif;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
}
.lg *, .lg *::before, .lg *::after { box-sizing: border-box; }
.lg h1, .lg h2, .lg h3, .lg h4 { margin: 0; font-family: var(--serif); font-weight: 500; line-height: 1.05; text-wrap: balance; color: inherit; }
.lg p, .lg ul, .lg ol { margin: 0; padding: 0; }
.lg ul, .lg ol { list-style: none; }
.lg img { display: block; max-width: 100%; }
.lg a { color: inherit; text-decoration: none; }
.lg :focus-visible { outline: 2px solid var(--gold); outline-offset: 4px; }
.lg section[id] { scroll-margin-top: var(--header); }
.lg .wrap { width: min(1240px, 100% - 40px); margin-inline: auto; }
.lg .section { padding-block: clamp(80px, 10vw, 150px); }
.lg .light { background: var(--ivory); color: var(--ink); }
.lg .dark { background: var(--black); color: var(--ivory); }

.lg .media { overflow: hidden; background: linear-gradient(135deg, #2b2416, #0f0d09 60%, #3a2f18); }
.lg .media img { width: 100%; height: 100%; object-fit: cover; transition: transform 1.2s var(--ease); }
.lg .zoom:hover .media img { transform: scale(1.07); }

.lg .kicker { display: flex; align-items: center; gap: 14px; font-size: 11px; font-weight: 800; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold-dark); }
.lg .kicker::before { content: ""; width: 40px; height: 1px; background: currentColor; }
.lg .dark .kicker { color: var(--gold); }
.lg .heading { max-width: 800px; margin-bottom: 64px; }
.lg .heading h2 { margin-top: 22px; font-size: clamp(42px, 6vw, 80px); letter-spacing: -0.02em; }
.lg .heading > p:not(.kicker) { max-width: 620px; margin-top: 22px; opacity: 0.72; font-size: 17px; }
.lg em { font-style: italic; color: var(--gold); }

.lg .btn { display: inline-flex; align-items: center; gap: 14px; min-height: 56px; padding: 0 32px; border: 1px solid var(--gold); font-size: 11px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; transition: background-color .3s, color .3s, transform .3s var(--ease); }
.lg .btn:hover { transform: translateY(-3px); }
.lg .btn-gold { background: linear-gradient(110deg, #ecd69b, #b8903f); border-color: transparent; color: #14100a; }
.lg .btn-line:hover { background: var(--gold); color: #14100a; }

/* Hero */
.lg .hero { position: relative; isolation: isolate; display: flex; align-items: center; min-height: calc(100svh - var(--header)); padding-block: 72px 112px; }
.lg .hero-bg { position: absolute; inset: 0; z-index: -2; }
.lg .hero-bg img { animation: lg-zoom 14s var(--ease) both; }
.lg .hero::after { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, rgba(9,8,6,.96), rgba(9,8,6,.78) 50%, rgba(9,8,6,.4)), linear-gradient(0deg, var(--black), transparent 45%); }
.lg .hero-grid { display: grid; grid-template-columns: 1.15fr .85fr; align-items: center; gap: 64px; }
.lg .hero h1 { margin-block: 28px; font-size: clamp(68px, 10vw, 148px); line-height: .88; letter-spacing: -0.035em; }
.lg .hero h1 em { display: block; padding-left: .5em; }
.lg .hero-copy { max-width: 500px; color: rgba(245,240,230,.76); font-size: 17px; }
.lg .actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 40px; }

/* Stats */
.lg .hero { padding-block: 40px 0; align-items: stretch; }
.lg .hero-grid { grid-template-columns: 1fr 1fr; gap: 32px; align-items: end; }
.lg .hero-text { align-self: center; padding-bottom: 56px; }
.lg .hero h1 { font-size: clamp(64px, 8.4vw, 132px); }
.lg .hero h1 em { padding-left: 0; }
.lg .hero-line { margin-bottom: 16px !important; font-family: var(--serif); font-size: clamp(26px, 2.6vw, 38px); font-style: italic; }
.lg .hero-person { justify-self: end; }
.lg .hero-person img { width: auto; height: auto; max-height: calc(100svh - var(--header) - 40px); -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent); mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent); animation: lg-rise 1.2s var(--ease) both; }
@keyframes lg-rise { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
.lg .industries { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px 32px; padding-block: 26px !important; border-top: 1px solid rgba(201,164,92,.4); font-family: var(--serif); font-size: 22px; font-style: italic; color: var(--gold); }
.lg .media.whole img { height: auto; }
.lg .framed .media.whole, .lg .venture .media.whole { aspect-ratio: auto; }
.lg .venture .media.card-white { background: #fff; }

.lg .stats { display: grid; grid-template-columns: repeat(4, 1fr); border-block: 1px solid rgba(201,164,92,.28); }
.lg .stats li { padding: 44px 28px; border-left: 1px solid rgba(201,164,92,.18); }
.lg .stats li:first-child { border-left: 0; }
.lg .stats strong { display: block; font-family: var(--serif); font-size: clamp(40px, 4.4vw, 62px); font-weight: 500; line-height: 1; color: var(--gold); }
.lg .stats span { display: block; margin-top: 12px; font-size: 13px; opacity: .7; }

/* Intro */
.lg .intro { text-align: center; }
.lg .intro .kicker { justify-content: center; }
.lg .intro h2 { margin-block: 30px; font-size: clamp(44px, 6.6vw, 96px); }
.lg .intro em, .lg .light h2 em { color: var(--gold-dark); }
.lg .intro > div > p:not(.kicker) { max-width: 640px; margin: 0 auto 40px; font-size: 18px; color: #5d564a; }

/* Journey */
.lg .years { display: flex; overflow-x: auto; margin-bottom: 72px; border-block: 1px solid rgba(201,164,92,.25); scrollbar-width: none; }
.lg .years a { flex: 1 0 96px; padding: 18px; text-align: center; font-family: var(--serif); font-size: 23px; opacity: .55; transition: opacity .3s, color .3s, box-shadow .3s; }
.lg .years a.on, .lg .years a:hover { opacity: 1; color: var(--gold); box-shadow: inset 0 -2px var(--gold); }
.lg .story { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(40px, 7vw, 100px); }
.lg .stage { position: sticky; top: calc(var(--header) + 32px); align-self: start; height: min(620px, calc(100vh - var(--header) - 64px)); }
.lg .stage .media { position: absolute; inset: 0; opacity: 0; transition: opacity .9s; }
.lg .stage .media.on { opacity: 1; }
.lg .stage::after { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(9,8,6,.85), transparent 55%); }
.lg .stage b { position: absolute; z-index: 1; left: 36px; bottom: 12px; font-family: var(--serif); font-size: clamp(80px, 10vw, 150px); font-weight: 500; line-height: 1; color: var(--ivory); }
.lg .chapter { display: flex; flex-direction: column; justify-content: center; min-height: 70vh; opacity: .35; transition: opacity .5s; }
.lg .chapter.on { opacity: 1; }
.lg .chapter .media { display: none; }
.lg .chapter span { font-family: var(--serif); font-size: 30px; color: var(--gold); }
.lg .chapter h3 { margin-block: 14px 20px; font-size: clamp(34px, 4vw, 54px); }
.lg .chapter p { max-width: 520px; color: rgba(245,240,230,.74); }

/* Founder */
.lg .split { display: grid; grid-template-columns: .9fr 1.1fr; align-items: center; gap: clamp(48px, 8vw, 120px); }
.lg .framed { position: relative; }
.lg .framed::before { content: ""; position: absolute; inset: 28px -24px -24px 28px; border: 1px solid var(--gold); }
.lg .framed .media { position: relative; aspect-ratio: 4 / 5; }
.lg .framed img { object-position: center top; }
.lg .framed .mono { aspect-ratio: auto; width: min(420px, 100%); }
.lg .framed .mono img { height: auto; }
.lg .framed:has(.mono) { width: min(420px, 100%); justify-self: center; }
.lg .split h2 { margin-block: 26px; font-size: clamp(40px, 5.2vw, 72px); }
.lg .split .body { margin-bottom: 18px; color: #5d564a; font-size: 17px; }
.lg blockquote { margin: 32px 0 0; padding-top: 24px; border-top: 1px solid rgba(133,101,31,.35); font-family: var(--serif); font-size: 28px; font-style: italic; line-height: 1.3; color: var(--gold-dark); }

/* Values */
.lg .values { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 120px; border-top: 1px solid rgba(27,24,19,.16); }
.lg .values li { padding: 36px 26px 0; border-left: 1px solid rgba(27,24,19,.12); }
.lg .values li:first-child { border-left: 0; padding-left: 0; }
.lg .values h3 { margin-bottom: 14px; font-size: 32px; }
.lg .values p { font-size: 14px; color: #635c50; }

/* Education */
.lg .edu { position: relative; isolation: isolate; text-align: center; }
.lg .edu > .media { position: absolute; inset: 0; z-index: -1; }
.lg .edu > .media img { opacity: .25; }
.lg .edu .kicker { justify-content: center; }
.lg .edu h2 { margin-block: 24px; font-size: clamp(44px, 6.4vw, 88px); }
.lg .chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: 48px !important; }
.lg .chips li { padding: 16px 32px; border: 1px solid rgba(201,164,92,.5); background: rgba(9,8,6,.65); font-family: var(--serif); font-size: 25px; }

/* Ventures */
.lg .venture { display: grid; grid-template-columns: 1.1fr .9fr; align-items: center; gap: clamp(32px, 6vw, 88px); margin-top: 112px; }
.lg .venture:first-of-type { margin-top: 0; }
.lg .venture .media { aspect-ratio: 5 / 4; }
.lg .venture:nth-of-type(even) { grid-template-columns: .9fr 1.1fr; }
.lg .venture:nth-of-type(even) > .media { order: 2; }
.lg .venture h3 { margin-block: 14px 18px; font-size: clamp(40px, 4.6vw, 66px); }
.lg .venture .body { color: #5d564a; }
.lg .venture ul { margin-top: 30px; border-top: 1px solid rgba(27,24,19,.14); }
.lg .venture li { display: flex; gap: 16px; padding-block: 15px; border-bottom: 1px solid rgba(27,24,19,.14); font-size: 14px; font-weight: 500; }
.lg .venture li::before { content: "◆"; font-size: 9px; color: var(--gold-dark); padding-top: 3px; }

/* Programme */
.lg .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.lg .card { padding: 48px 38px; background: linear-gradient(160deg, #1b1812, var(--panel)); border: 1px solid rgba(201,164,92,.22); transition: transform .5s var(--ease), border-color .5s; }
.lg .card:hover { transform: translateY(-10px); border-color: var(--gold); }
.lg .card span { font-family: var(--serif); font-size: 56px; line-height: 1; color: var(--gold); }
.lg .card h3 { margin-block: 40px 16px; font-size: 34px; }
.lg .card p { font-size: 14px; color: rgba(245,240,230,.68); }
.lg .flow-title { margin-block: 104px 40px !important; font-size: clamp(32px, 3.6vw, 48px); }
.lg .flow { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
.lg .flow li { position: relative; padding-top: 34px; border-top: 1px solid rgba(201,164,92,.4); }
.lg .flow li::before { content: ""; position: absolute; top: -6px; left: 0; width: 11px; height: 11px; background: var(--gold); transform: rotate(45deg); }
.lg .flow small { font-size: 10px; letter-spacing: .28em; color: var(--gold); }
.lg .flow h4 { margin-block: 8px; font-size: 30px; }
.lg .flow p { font-size: 14px; opacity: .65; }

/* Global */
.lg .places { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.lg .place { position: relative; display: flex; align-items: flex-end; min-height: 540px; color: var(--ivory); }
.lg .place > .media { position: absolute; inset: 0; }
.lg .place::after { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(9,8,6,.95), rgba(9,8,6,.35) 55%, transparent); }
.lg .place > div:last-child { position: relative; z-index: 1; padding: 34px; }
.lg .place small { font-size: 10px; font-weight: 800; letter-spacing: .28em; text-transform: uppercase; color: var(--gold); }
.lg .place h3 { margin-block: 10px 12px; font-size: 48px; }
.lg .place p { font-size: 14px; opacity: .82; }

/* Foundation */
.lg .causes { display: grid; grid-template-columns: repeat(2, 1fr); margin-top: -16px !important; border-top: 1px solid rgba(27,24,19,.16); }
.lg .causes li { padding: 24px 12px 24px 0; border-bottom: 1px solid rgba(27,24,19,.16); font-family: var(--serif); font-size: 24px; line-height: 1.2; }
.lg .causes small { display: block; margin-bottom: 8px; font-family: 'Manrope', sans-serif; font-size: 11px; color: var(--gold-dark); }

/* Contact and footer */
.lg .contact { position: relative; isolation: isolate; text-align: center; }
.lg .contact > .media { position: absolute; inset: 0; z-index: -1; }
.lg .contact > .media img { opacity: .22; }
.lg .contact h2 { font-size: clamp(52px, 8.4vw, 124px); }
.lg .contact h2 em { display: block; }
.lg .contact p { max-width: 520px; margin: 30px auto 40px; opacity: .75; }
.lg footer { padding-block: 72px 36px; border-top: 1px solid rgba(201,164,92,.25); }
.lg .foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 32px; }
.lg .foot strong { display: block; font-family: var(--serif); font-size: 42px; font-weight: 500; line-height: 1.1; }
.lg .foot nav { display: flex; flex-wrap: wrap; align-items: center; gap: 28px; font-size: 13px; }
.lg footer a:hover { color: var(--gold); }
.lg .copy { margin-top: 56px !important; font-size: 12px; opacity: .5; }

.lg .reveal { opacity: 0; transform: translateY(36px); transition: opacity .9s var(--ease), transform .9s var(--ease); }
.lg .reveal.in { opacity: 1; transform: none; }
.lg .card.reveal.in:hover { transform: translateY(-10px); }
@keyframes lg-zoom { from { transform: scale(1.14); } to { transform: scale(1); } }

@media (max-width: 960px) {
  .lg { --header: 68px; }
  .lg .hero-grid, .lg .split, .lg .venture, .lg .venture:nth-of-type(even) { grid-template-columns: 1fr; }
  .lg .venture:nth-of-type(even) > .media { order: 0; }
  .lg .hero-text { padding-bottom: 0; }
  .lg .hero-person { justify-self: center; }
  .lg .hero-person img { width: min(440px, 100%); max-height: none; }
  .lg .stats, .lg .values, .lg .flow { grid-template-columns: repeat(2, 1fr); }
  .lg .stats li:nth-child(odd) { border-left: 0; }
  .lg .values li:nth-child(odd) { border-left: 0; padding-left: 0; }
  .lg .values li:nth-child(n+3) { margin-top: 36px; }
  .lg .story, .lg .cards, .lg .places { grid-template-columns: 1fr; }
  .lg .stage { display: none; }
  .lg .chapter { min-height: 0; margin-bottom: 64px; opacity: 1; }
  .lg .chapter .media { display: block; aspect-ratio: 4 / 3; margin-bottom: 22px; }
  .lg .place { min-height: 420px; }
}
@media (max-width: 560px) {
  .lg .hero h1 { font-size: clamp(58px, 19vw, 90px); }
  .lg .stats li { padding: 28px 14px; }
  .lg .values, .lg .flow, .lg .causes { grid-template-columns: 1fr; }
  .lg .values li { padding-left: 0; border-left: 0; }
  .lg .values li:nth-child(n+2) { margin-top: 32px; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .lg *, .lg *::before, .lg *::after { animation: none !important; transition: none !important; }
  .lg .reveal { opacity: 1; transform: none; }
}
`;

/* ───────────────────────── Components ───────────────────────── */

// A broken photo leaves the dark gold gradient instead of a broken-image icon
const hideBroken = (event: SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.style.visibility = "hidden";
};

function Media({ src, alt = "", className = "", eager = false }: { src: string; alt?: string; className?: string; eager?: boolean }) {
  return (
    <div className={`media ${className}`}>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} onError={hideBroken} />
    </div>
  );
}

function Heading({ label, title, text }: { label: string; title: ReactNode; text?: string }) {
  return (
    <div className="heading reveal">
      <p className="kicker">{label}</p>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

const delay = (index: number): CSSProperties => ({ transitionDelay: `${index * 90}ms` });

export default function Page() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          reveal.unobserve(entry.target);
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".lg .reveal").forEach((element) => reveal.observe(element));

    // Tracks which chapter is in the middle of the screen
    const chapters = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll(".lg .chapter").forEach((element) => chapters.observe(element));

    return () => {
      reveal.disconnect();
      chapters.disconnect();
    };
  }, []);

  return (
    <main className="lg">
      <style>{STYLES}</style>

      <section id="top" className="hero dark">
        <Media src={images.hero} className="hero-bg" eager />
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="kicker">Co-Founder &amp; CEO · ONEX Empire</p>
            <h1>Dr. Nittin <em>K.A.</em></h1>
            <p className="hero-line">Growing Legacies</p>
            <p className="hero-copy">From a Marwari business family in Rajasthan to a global enterprise across real estate, education and digital assets.</p>
            <div className="actions">
              <a className="btn btn-gold" href="#about">Discover the story <span aria-hidden="true">↓</span></a>
              <a className="btn btn-line" href="#ventures">Our ventures</a>
            </div>
          </div>
          {/* <div className="hero-person">
            <img src={sirHero} alt="Dr. Nittin K.A. standing beside a car in Dubai" />
          </div> */}
        </div>
      </section>

      <div className="dark">
        <ul className="wrap industries" aria-label="Industries">
          {industries.map((industry) => <li key={industry}>{industry}</li>)}
        </ul>
      </div>

      {/* <div className="dark">
        <ul className="wrap stats">
          {stats.map(([value, label]) => (
            <li key={label}><strong>{value}</strong><span>{label}</span></li>
          ))}
        </ul>
      </div> */}

      <section id="about" className="intro light section">
        <div className="wrap reveal">
          <p className="kicker">Honouring the past. Building what comes next.</p>
          <h2>A legacy shaped by <br /><em>generations of enterprise.</em></h2>
          <p>A family business legacy, an early understanding of entrepreneurship and a vision to build across borders. Discover the milestones that shaped Dr. Nittin K.A.’s journey.</p>
          <a className="btn btn-line" href="#journey">Explore the timeline <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section id="journey" className="dark section">
        <div className="wrap">
          <Heading label="The Journey" title={<>From Rajasthan to a <em>global enterprise</em></>} />
          <nav className="years" aria-label="Jump to a year in the journey">
            {journey.map(({ year }, i) => (
              <a key={year} href={`#year-${year}`} className={active === i ? "on" : ""}>{year}</a>
            ))}
          </nav>
          <div className="story">
            <div className="stage" aria-hidden="true">
              {journey.map((item, i) => (
                <Media key={item.year} src={item.image} className={active === i ? "on" : ""} />
              ))}
              <b>{journey[active].year}</b>
            </div>
            <ol>
              {journey.map((item, i) => (
                <li key={item.year} id={`year-${item.year}`} data-index={i} className={`chapter ${active === i ? "on" : ""}`} style={{ scrollMarginTop: "30vh" }}>
                  <Media src={item.image} alt={item.title} />
                  <span>{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="light section">
        <div className="wrap split">
          <div className="framed reveal">
            <Media src={fatherPortrait} alt="Portrait of Dr. Nittin K.A.'s father" className="mono" />
          </div>
          <div className="reveal">
            <p className="kicker">The story begins with family</p>
            <h2>A vision that became <em>a lasting foundation.</em></h2>
            <p className="body">The entrepreneurial journey began with the vision and initiative of Dr. Nittin K.A.’s father, who laid the foundation of the family’s business legacy. A joint venture with RAS Canada established early foundations that later contributed to ONEX Empire and ONEX Development across Canada and India.</p>
            <blockquote>A father’s vision. A family’s continuing journey.</blockquote>
          </div>
        </div>
      </section>

      <section id="profile" className="light section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="split">
            <div className="reveal">
              <p className="kicker">About</p>
              <h2>A new generation of <em>global entrepreneur</em></h2>
              <p className="body">Dr. Nittin K.A. represents leaders who combine traditional business values with innovation, technology and an international outlook.</p>
              <p className="body">His entrepreneurial journey spans multiple industries, including real estate development and brokerage, education, fashion manufacturing, hospitality and emerging digital asset solutions.</p>
            </div>
            <div className="framed reveal">
              <Media src={sirPortrait} alt="Portrait of Dr. Nittin K.A." className="whole" />
            </div>
          </div>
          <ul className="values">
            {values.map(([title, text], i) => (
              <li key={title} className="reveal" style={delay(i)}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="edu dark section">
        <Media src={images.education} />
        <div className="wrap reveal">
          <p className="kicker">PPU Group of Colleges · 2008–2015</p>
          <h2>Building future generations</h2>
          <p>A strong institutional platform for students and future professionals.</p>
          <ul className="chips">
            {colleges.map((college) => <li key={college}>{college}</li>)}
          </ul>
        </div>
      </section>

      <section id="ventures" className="light section">
        <div className="wrap">
          <Heading label="Ventures" title={<>The ONEX <em>ecosystem</em></>} text="Real estate, partnerships and digital assets, connected across international markets." />
          {ventures.map((venture, i) => (
            <article key={venture.name} className="venture zoom reveal">
              <Media src={venture.image} alt={venture.name} className={venture.fit} />
              <div>
                <p className="kicker">0{i + 1} · {venture.tag}</p>
                <h3>{venture.name}</h3>
                <p className="body">{venture.text}</p>
                <ul>
                  {venture.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="programme" className="dark section">
        <div className="wrap">
          <Heading label="ONEX Partners Programme" title={<>Your Future, <em>Unlocked with ONEX</em></>} text="A borderless model built for agents. With global reach, multiple income streams and powerful virtual tools, ONEX gives you the freedom to grow your business your way, anywhere." />
          <div className="cards">
            {pillars.map(([title, text], i) => (
              <div key={title} className="card reveal">
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <h3 className="flow-title reveal">From first referral to closed deal</h3>
          <ol className="flow">
            {pipeline.map(([title, text], i) => (
              <li key={title} className="reveal" style={delay(i)}>
                <small>STEP {i + 1}</small>
                <h4>{title}</h4>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="global" className="light section">
        <div className="wrap">
          <Heading label="Global Structure" title={<>Three countries, <em>one vision</em></>} />
          <div className="places">
            {locations.map((location, i) => (
              <article key={location.country} className="place zoom reveal" style={delay(i)}>
                <Media src={location.image} alt={location.country} />
                <div>
                  <small>{location.role}</small>
                  <h3>{location.country}</h3>
                  <p>{location.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="foundation" className="light section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            <Heading label="ONEX Foundation" title={<>6 Causes. <em>10,000+ Lives Changed.</em></>} text="Established to address pressing gaps facing underserved communities: limited access to digital skills, inadequate community support systems and the growing need for environmental stewardship." />
            <ul className="causes">
              {causes.map((cause, i) => (
                <li key={cause} className="reveal"><small>0{i + 1}</small>{cause}</li>
              ))}
            </ul>
          </div>
          <div className="framed reveal">
            <Media src={foundationPoster} alt="ONEX Foundation: 6 causes, 10,000+ lives changed" className="whole" />
          </div>
        </div>
      </section>

      <section id="contact" className="contact dark section">
        <Media src={images.dubai} />
        <div className="wrap reveal">
          <h2>Build Locally. <em>Scale Globally.</em></h2>
          <p>Connect with the ONEX Empire team about partnerships and opportunities.</p>
          <a className="btn btn-gold" href={`mailto:${CONTACT_EMAIL}`}>Get in Touch</a>
        </div>
      </section>

      <footer className="dark">
        <div className="wrap">
          <div className="foot">
            <div>
              <strong>Dr. Nittin K.A.</strong>
              <span>Co-Founder &amp; CEO, ONEX Empire</span>
            </div>
            <nav>
              {nav.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
            </nav>
          </div>
          <p className="copy">© 2026 ONEX Empire. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}