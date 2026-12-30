// // // app/global-presence/page.jsx
// // import Link from "next/link";

// // export const metadata = {
// //   title: "Global Presence | Dr. Nittin K.A.",
// //   description: "ONEX Group's presence across Canada, the UAE, India and other international markets.",
// // };

// // const stats = [
// //   { value: "10+", label: "Countries of operation" },
// //   { value: "13,000+", label: "Broker network partners" },
// //   { value: "3", label: "Core markets" },
// // ];

// // const hubs = [
// //   {
// //     // code: "CA",
// //     country: "Canada",
// //     image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=85",
// //     imageAlt: "Toronto skyline beside Lake Ontario",
// //     role: "Global Headquarters",
// //     text: "A stable, internationally trusted base that anchors corporate governance, operations and international strategy.",
// //     points: ["Corporate governance", "International strategy", "ONEX Properties headquarters"],
// //   },
// //   {
// //     // code: "AE",
// //     country: "Dubai, UAE",
// //     image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
// //     imageAlt: "Dubai skyline at dusk",
// //     role: "Operational Hub",
// //     text: "The major operational hub and global brand launch centre, driving regional growth and expansion into the wider Middle East.",
// //     points: ["ONEX Assets headquarters", "Seven Seas Hotel", "Global brand launch centre"],
// //   },
// //   {
// //     // code: "IN",
// //     country: "India",
// //     image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85",
// //     imageAlt: "The Taj Mahal in Agra, India",
// //     role: "Roots & Presence",
// //     text: "Where the journey began, with a continuing presence through ONEX Development and ONEX Assets.",
// //     points: ["Family business roots", "Education ventures", "ONEX Development"],
// //   },
// // ];

// // const markets = ["Canada", "United Arab Emirates", "India", "United Kingdom", "Europe", "Nepal", "Bangladesh", "Thailand"];

// // const milestones = [
// //   { year: "2000", text: "A joint venture with RAS Canada creates the first international link." },
// //   { year: "2010", text: "Dr. Nittin K.A. relocates to Toronto to expand the real estate business." },
// //   { year: "2025", text: "ONEX Assets, headquartered in Dubai, extends the group into digital assets." },
// // ];

// // const css = `
// // .gp { --nav-height: 82px; --section-space: clamp(48px, 6vw, 80px); padding-top: var(--nav-height); background: #fff; color: #000; line-height: 1.65; }
// // .gp * { box-sizing: border-box; }
// // .gp h1, .gp h2, .gp h3, .gp p { margin: 0; color: inherit; }
// // .gp-wrap { width: min(1200px, calc(100% - 40px)); margin: 0 auto; }
// // .gp-hero { padding-block: var(--section-space); text-align: center; }
// // .gp .gp-eyebrow { color: #b8934a; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase; }
// // .gp h1 { font-size: clamp(2.6rem, 7vw, 5.4rem); line-height: 1.05; margin: 18px 0 24px; }
// // .gp em { color: #b8934a; }
// // .gp-hero p:last-child { max-width: 620px; margin: 0 auto; font-size: 1.1rem; }
// // .gp-stats { display: grid; grid-template-columns: repeat(3, 1fr); border-block: 1px solid #b8934a; text-align: center; }
// // .gp-stats div { padding: 34px 16px; }
// // .gp-stats strong { display: block; font-size: 2.6rem; line-height: 1.2; color: #b8934a; }
// // .gp-section { padding-block: var(--section-space); }
// // .gp-section + .gp-section { padding-top: 0; }
// // .gp h2 { font-size: clamp(2rem, 4vw, 3rem); line-height: 1.15; margin: 10px 0 40px; }
// // .gp-hubs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
// // .gp-hub { overflow: hidden; border: 1px solid #b8934a; }
// // .gp-hub-image { display: block; width: 100%; height: clamp(220px, 22vw, 280px); object-fit: cover; }
// // .gp-hub-content { padding: 28px 30px 30px; }
// // .gp-code { display: block; font-size: 3.6rem; font-weight: 300; line-height: 1; color: #b8934a; margin-bottom: 28px; }
// // .gp-hub h3 { font-size: 1.8rem; margin: 6px 0 14px; }
// // .gp-hub ul { list-style: none; margin: 24px 0 0; padding: 0; }
// // .gp-hub li { padding: 12px 0; border-top: 1px solid rgba(184,147,74,.4); }
// // .gp-markets { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; list-style: none; margin: 0; padding: 0; }
// // .gp-markets li { border: 1px solid #b8934a; padding: 24px 16px; text-align: center; font-weight: 700; }
// // .gp-row { display: grid; grid-template-columns: 140px 1fr; gap: 24px; padding: 26px 0; border-top: 1px solid rgba(184,147,74,.4); }
// // .gp-row strong { color: #b8934a; font-size: 1.6rem; line-height: 1.2; }
// // .gp-cta { text-align: center; padding: var(--section-space) 20px; border-top: 1px solid #b8934a; }
// // .gp-cta a { display: inline-block; background: #b8934a; color: #000; padding: 15px 34px; font-weight: 700; text-decoration: none; }
// // @media (max-width: 900px) {
// //   .gp-hubs { grid-template-columns: 1fr; }
// //   .gp-markets { grid-template-columns: repeat(2, 1fr); }
// //   .gp-stats { grid-template-columns: 1fr; }
// // }
// // @media (max-width: 860px) { .gp { --nav-height: 68px; } }
// // @media (max-width: 500px) { .gp-row { grid-template-columns: 1fr; gap: 8px; } }
// // `;

// // export default function GlobalPresencePage() {
// //   return (
// //     <main className="gp" id="home">
// //       <style dangerouslySetInnerHTML={{ __html: css }} />

// //       <section className="gp-hero gp-wrap">
// //         <p className="gp-eyebrow">Global Presence</p>
// //         <h1>One vision, <em>many markets</em></h1>
// //         <p>Founded in Canada, with a major presence in Canada, India and the UAE, ONEX operates across international markets.</p>
// //       </section>

// //       <section className="gp-wrap gp-stats">
// //         {stats.map((stat) => (
// //           <div key={stat.label}>
// //             <strong>{stat.value}</strong>
// //             <span>{stat.label}</span>
// //           </div>
// //         ))}
// //       </section>

// //       <section className="gp-section">
// //         <div className="gp-wrap">
// //           <p className="gp-eyebrow">Core Markets</p>
// //           <h2>Where we are anchored</h2>
// //           <div className="gp-hubs">
// //             {hubs.map((hub) => (
// //               <article className="gp-hub" key={hub.country}>
// //                 <img
// //                   className="gp-hub-image"
// //                   src={hub.image}
// //                   alt={hub.imageAlt}
// //                   loading="lazy"
// //                   decoding="async"
// //                 />
// //                 <div className="gp-hub-content">
// //                   <span className="gp-code" aria-hidden="true">{hub.code}</span>
// //                   <p className="gp-eyebrow">{hub.role}</p>
// //                   <h3>{hub.country}</h3>
// //                   <p>{hub.text}</p>
// //                   <ul>{hub.points.map((point) => <li key={point}>{point}</li>)}</ul>
// //                 </div>
// //               </article>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       <section className="gp-section">
// //         <div className="gp-wrap">
// //           <p className="gp-eyebrow">International Reach</p>
// //           <h2>Markets we serve</h2>
// //           <ul className="gp-markets">
// //             {markets.map((market) => <li key={market}>{market}</li>)}
// //           </ul>
// //         </div>
// //       </section>

// //       <section className="gp-section">
// //         <div className="gp-wrap">
// //           <p className="gp-eyebrow">Expansion</p>
// //           <h2>How the footprint grew</h2>
// //           {milestones.map((item) => (
// //             <div className="gp-row" key={item.year}>
// //               <strong>{item.year}</strong>
// //               <p>{item.text}</p>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       <section className="gp-cta">
// //         <p className="gp-eyebrow">Partner with us</p>
// //         <h2>Build locally. <em>Scale globally.</em></h2>
// //         {/* <Link href="/#contact">Get in touch ↗</Link> */}
// //       </section>
// //     </main>
// //   );
// // }


// const stats = [
//   { value: "10+", label: "Countries of operation" },
//   { value: "13,000+", label: "Active broker network partners" },
//   { value: "3", label: "Strategic global markets" },
// ];

// const hubs = [
//   {
//     id: "canada",
//     code: "CA",
//     country: "Canada",
//     image:
//       "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=85",
//     imageAlt: "Toronto skyline, Canada",
//     role: "Global Headquarters",
//     text:
//       "Canada anchors ONEX Properties' global headquarters, providing the foundation for corporate governance, international strategy and the group's global real estate vision.",
//     points: [
//       "ONEX Properties global headquarters",
//       "International business strategy",
//       "Corporate governance",
//       "Established international business roots",
//     ],
//   },
//   {
//     id: "dubai",
//     code: "AE",
//     country: "Dubai, UAE",
//     image:
//       "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
//     imageAlt: "Dubai skyline and Burj Khalifa",
//     role: "Global Operational Hub",
//     text:
//       "Dubai is the group's major operational hub and global brand launch centre. ONEX Assets is headquartered here, advancing digital assets, tokenized gold and fractional real estate ownership.",
//     points: [
//       "ONEX Assets headquarters",
//       "ONEX global brand launch centre",
//       "Digital asset and blockchain solutions",
//       "Middle East expansion",
//     ],
//   },
//   {
//     id: "india",
//     code: "IN",
//     country: "India",
//     image:
//       "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85",
//     imageAlt: "Taj Mahal, India",
//     role: "Entrepreneurial Roots",
//     text:
//       "India represents the entrepreneurial roots of Dr. Nittin K.A. and an important part of the group's development across education, real estate, manufacturing and social initiatives.",
//     points: [
//       "Family business legacy",
//       "PPU Group of Colleges",
//       "ONEX Development presence",
//       "Community and educational initiatives",
//     ],
//   },
// ];

// const markets = [
//   "Canada",
//   "United Kingdom",
//   "United Arab Emirates",
//   "Europe",
//   "India",
//   "Nepal",
//   "Bangladesh",
//   "Thailand",
// ];

// const milestones = [
//   {
//     year: "2000",
//     text:
//       "The entrepreneurial journey began with the family's business vision and a joint venture with RAS Canada.",
//   },
//   {
//     year: "2008",
//     text:
//       "Expansion into education with the establishment of the PPU Group of Colleges.",
//   },
//   {
//     year: "2010",
//     text:
//       "Dr. Nittin K.A. relocated to Toronto, Canada, to lead and expand the real estate business across international markets.",
//   },
//   {
//     year: "2015",
//     text:
//       "A strategic transition in the education business marked another important chapter in the entrepreneurial journey.",
//   },
//   {
//     year: "2025",
//     text:
//       "ONEX Assets emerged as a Dubai-based digital asset platform, extending the group's business ecosystem into emerging financial technologies.",
//   },
// ];

// const css = `
// .gp {
//   --nav-height: 82px;
//   --section-space: clamp(48px, 6vw, 80px);
//   padding-top: var(--nav-height);
//   background: #fff;
//   color: #000;
//   line-height: 1.65;
//   overflow: hidden;
// }

// .gp * { box-sizing: border-box; }

// .gp h1, .gp h2, .gp h3, .gp p {
//   margin: 0;
//   color: inherit;
// }

// .gp-wrap {
//   width: min(1200px, calc(100% - 40px));
//   margin: 0 auto;
// }

// .gp .gp-eyebrow {
//   color: #b8934a;
//   font-size: .75rem;
//   font-weight: 700;
//   letter-spacing: .24em;
//   text-transform: uppercase;
// }

// .gp-hero {
//   padding-block: clamp(72px, 9vw, 116px);
//   text-align: center;
// }

// .gp-hero .gp-eyebrow {
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 12px;
// }

// .gp-hero .gp-eyebrow::before,
// .gp-hero .gp-eyebrow::after {
//   width: 30px;
//   height: 1px;
//   background: currentColor;
//   content: "";
// }

// .gp h1 {
//   font-size: clamp(2.6rem, 7vw, 5.4rem);
//   line-height: 1.05;
//   letter-spacing: -.035em;
//   margin: 22px auto 26px;
//   max-width: 1100px;
// }

// .gp em { color: #b8934a; }

// .gp-hero p:last-child {
//   max-width: 620px;
//   margin: 0 auto;
//   font-size: 1.1rem;
//   line-height: 1.75;
//   color: #57534b;
// }

// .gp-stats {
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   border: 1px solid rgba(184,147,74,.55);
//   background: #151515;
//   color: #fff;
//   text-align: center;
// }

// .gp-stats div {
//   padding: 34px 16px;
// }

// .gp-stats div + div {
//   border-left: 1px solid rgba(255,255,255,.16);
// }

// .gp-stats strong {
//   display: block;
//   font-size: clamp(2rem, 4vw, 2.8rem);
//   line-height: 1.2;
//   color: #d3b06b;
// }

// .gp-stats span {
//   display: block;
//   margin-top: 8px;
//   color: rgba(255,255,255,.72);
//   font-size: .9rem;
// }

// .gp-section { padding-block: var(--section-space); }

// .gp-section + .gp-section { padding-top: 0; }

// .gp h2 {
//   font-size: clamp(2rem, 4vw, 3rem);
//   line-height: 1.15;
//   margin: 10px 0 40px;
// }

// /* PREMIUM INTERACTIVE WORLD MAP */

// .gp-map-section {
//   margin-block: var(--section-space);
//   padding: clamp(24px, 4vw, 48px);
//   border: 1px solid rgba(184,147,74,.28);
//   background: #f7f5f0;
// }

// .gp-map-heading {
//   text-align: center;
//   margin-bottom: 35px;
// }

// .gp-map-heading h2 { margin-bottom: 14px; }

// .gp-map-heading p:last-child {
//   max-width: 650px;
//   margin: auto;
// }

// .gp-map {
//   position: relative;
//   width: 100%;
//   min-height: 360px;
//   overflow: hidden;
//   border: 1px solid rgba(184,147,74,.3);
//   background: #fff;
//   box-shadow: 0 18px 40px rgba(24,20,12,.06);
//   isolation: isolate;
// }

// .gp-map-image {
//   display: block;
//   width: 100%;
//   height: auto;
//   min-height: 360px;
//   object-fit: contain;
//   opacity: .72;
//   filter: grayscale(1);
// }

// .gp-map-marker {
//   position: absolute;
//   z-index: 2;
//   transform: translate(-50%, -50%);
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   gap: 8px;
//   color: #000;
//   text-decoration: none;
// }

// .gp-map-dot {
//   position: relative;
//   width: 17px;
//   height: 17px;
//   border-radius: 50%;
//   background: #b8934a;
//   border: 3px solid #fff;
//   box-shadow: 0 0 0 2px #b8934a;
// }

// .gp-map-dot::after {
//   content: "";
//   position: absolute;
//   inset: -9px;
//   border: 1px solid #b8934a;
//   border-radius: 50%;
//   animation: gp-pulse 2s infinite;
// }

// @keyframes gp-pulse {
//   0% { transform: scale(.6); opacity: 1; }
//   100% { transform: scale(1.8); opacity: 0; }
// }

// .gp-map-label {
//   background: #fff;
//   border: 1px solid #b8934a;
//   padding: 7px 13px;
//   font-size: 12px;
//   font-weight: 700;
//   white-space: nowrap;
//   box-shadow: 0 5px 20px rgba(0,0,0,.08);
//   transition: background .3s, color .3s;
// }

// .gp-map-marker:hover .gp-map-label,
// .gp-map-marker:focus-visible .gp-map-label {
//   background: #b8934a;
//   color: #000;
// }

// .gp-map-marker:focus-visible {
//   outline: 2px solid #b8934a;
//   outline-offset: 5px;
// }

// .gp-map-canada { left: 24%; top: 34%; }
// .gp-map-dubai { left: 58%; top: 52%; }
// .gp-map-india { left: 69%; top: 48%; }

// .gp-map-caption {
//   display: flex;
//   justify-content: center;
//   flex-wrap: wrap;
//   gap: 30px;
//   padding: 20px;
//   border: 1px solid rgba(184,147,74,.3);
//   border-top: 0;
//   background: #fff;
//   font-size: 13px;
// }

// .gp-map-caption span::before {
//   content: "";
//   display: inline-block;
//   width: 8px;
//   height: 8px;
//   background: #b8934a;
//   border-radius: 50%;
//   margin-right: 8px;
// }

// /* GLOBAL HUB CARDS */

// .gp-hubs {
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 24px;
// }

// .gp-hub {
//   overflow: hidden;
//   border: 1px solid #b8934a;
//   background: #fff;
//   box-shadow: 0 10px 30px rgba(24,20,12,.04);
//   transition: transform .35s, box-shadow .35s;
//   scroll-margin-top: 110px;
// }

// .gp-hub:hover {
//   transform: translateY(-7px);
//   box-shadow: 0 18px 40px rgba(0,0,0,.09);
// }

// .gp-hub-image {
//   display: block;
//   width: 100%;
//   height: clamp(220px, 22vw, 280px);
//   object-fit: cover;
//   transition: transform .6s;
// }

// .gp-hub:hover .gp-hub-image {
//   transform: scale(1.04);
// }

// .gp-hub-content { padding: 28px 30px 30px; }

// .gp-code {
//   display: block;
//   font-size: 3.6rem;
//   font-weight: 300;
//   line-height: 1;
//   color: #b8934a;
//   margin-bottom: 28px;
// }

// .gp-hub h3 {
//   font-size: 1.8rem;
//   margin: 6px 0 14px;
// }

// .gp-hub ul {
//   list-style: none;
//   margin: 24px 0 0;
//   padding: 0;
// }

// .gp-hub li {
//   padding: 12px 0;
//   border-top: 1px solid rgba(184,147,74,.4);
// }

// /* INTERNATIONAL MARKETS */

// .gp-markets {
//   display: grid;
//   grid-template-columns: repeat(4, 1fr);
//   gap: 16px;
//   list-style: none;
//   margin: 0;
//   padding: 0;
// }

// .gp-markets li {
//   display: grid;
//   min-height: 78px;
//   place-items: center;
//   border: 1px solid rgba(184,147,74,.4);
//   background: #f8f6f1;
//   padding: 24px 16px;
//   text-align: center;
//   font-weight: 700;
//   transition: background .3s, border-color .3s, box-shadow .3s, transform .3s;
// }

// .gp-markets li:hover {
//   transform: translateY(-3px);
//   border-color: #b8934a;
//   background: #fff;
//   box-shadow: 0 12px 28px rgba(24,20,12,.07);
// }

// /* TIMELINE */

// .gp-row {
//   display: grid;
//   grid-template-columns: 140px 1fr;
//   align-items: center;
//   gap: 24px;
//   padding: 22px 18px;
//   border-top: 1px solid rgba(184,147,74,.4);
// }

// .gp-row strong {
//   padding: 9px 14px;
//   border-left: 2px solid #b8934a;
//   background: #f7f5f0;
//   color: #b8934a;
//   font-size: 1.6rem;
//   line-height: 1.2;
// }

// .gp-cta {
//   text-align: center;
//   margin-top: var(--section-space);
//   padding: clamp(56px, 8vw, 96px) 20px;
//   border-block: 1px solid rgba(184,147,74,.55);
//   background: #f7f5f0;
// }

// .gp-cta h2 {
//   margin: 12px 0 28px;
// }

// .gp-cta a {
//   display: inline-block;
//   background: #b8934a;
//   color: #000;
//   padding: 15px 34px;
//   font-weight: 700;
//   text-decoration: none;
//   transition: background .25s, transform .25s;
// }

// .gp-cta a:hover {
//   transform: translateY(-2px);
//   background: #c9a45c;
// }

// @media (max-width: 900px) {
//   .gp-hubs { grid-template-columns: 1fr; }
//   .gp-markets { grid-template-columns: repeat(2, 1fr); }
//   .gp-stats { grid-template-columns: 1fr; }
//   .gp-stats div + div {
//     border-top: 1px solid rgba(255,255,255,.16);
//     border-left: 0;
//   }
// }

// @media (max-width: 860px) {
//   .gp { --nav-height: 68px; }
// }

// @media (max-width: 600px) {
//   .gp-map { min-height: 230px; }
//   .gp-map-image { min-height: 230px; }
//   .gp-map-label { font-size: 10px; padding: 5px 7px; }
//   .gp-map-caption { gap: 12px; }
// }

// @media (max-width: 500px) {
//   .gp-row { grid-template-columns: 1fr; gap: 8px; }
// }
// `;

// export default function GlobalPresencePage() {
//   return (
//     <main className="gp" id="home">
//       <style dangerouslySetInnerHTML={{ __html: css }} />

//       {/* HERO */}

//       <section className="gp-hero gp-wrap">
//         <p className="gp-eyebrow">Global Presence</p>

//         <h1>
//           One vision, <em>many markets</em>
//         </h1>

//         <p>
//           From entrepreneurial roots in India to international
//           expansion across Canada and the UAE, ONEX connects
//           global opportunities through innovation, leadership
//           and a borderless business vision.
//         </p>
//       </section>

//       {/* STATS */}

//       <section className="gp-wrap gp-stats">
//         {stats.map((stat) => (
//           <div key={stat.label}>
//             <strong>{stat.value}</strong>
//             <span>{stat.label}</span>
//           </div>
//         ))}
//       </section>

//       {/* INTERACTIVE WORLD MAP */}

//       <section className="gp-map-section gp-wrap">
//         <div className="gp-map-heading">
//           <p className="gp-eyebrow">Our Global Network</p>

//           <h2>
//             Three markets. <em>One vision.</em>
//           </h2>

//           <p>
//             Explore the strategic locations shaping the
//             international presence of ONEX Empire.
//           </p>
//         </div>

//         <div className="gp-map">
//           <img
//             className="gp-map-image"
//             src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
//             alt="World map showing Canada, Dubai and India"
//           />

//           <a
//             href="#canada"
//             className="gp-map-marker gp-map-canada"
//             aria-label="Explore Canada global headquarters"
//           >
//             <span className="gp-map-dot" />
//             <span className="gp-map-label">Canada</span>
//           </a>

//           <a
//             href="#dubai"
//             className="gp-map-marker gp-map-dubai"
//             aria-label="Explore Dubai operational hub"
//           >
//             <span className="gp-map-dot" />
//             <span className="gp-map-label">Dubai, UAE</span>
//           </a>

//           <a
//             href="#india"
//             className="gp-map-marker gp-map-india"
//             aria-label="Explore India presence"
//           >
//             <span className="gp-map-dot" />
//             <span className="gp-map-label">India</span>
//           </a>
//         </div>

//         <div className="gp-map-caption">
//           <span>Canada · Global HQ</span>
//           <span>Dubai · Operational Hub</span>
//           <span>India · Entrepreneurial Roots</span>
//         </div>
//       </section>

//       {/* CORE MARKETS */}

//       <section className="gp-section">
//         <div className="gp-wrap">
//           <p className="gp-eyebrow">Core Markets</p>

//           <h2>Where we are anchored</h2>

//           <div className="gp-hubs">
//             {hubs.map((hub) => (
//               <article
//                 className="gp-hub"
//                 key={hub.id}
//                 id={hub.id}
//               >
//                 <img
//                   className="gp-hub-image"
//                   src={hub.image}
//                   alt={hub.imageAlt}
//                   loading="lazy"
//                   decoding="async"
//                 />

//                 <div className="gp-hub-content">
//                   <span className="gp-code" aria-hidden="true">
//                     {hub.code}
//                   </span>

//                   <p className="gp-eyebrow">{hub.role}</p>

//                   <h3>{hub.country}</h3>

//                   <p>{hub.text}</p>

//                   <ul>
//                     {hub.points.map((point) => (
//                       <li key={point}>{point}</li>
//                     ))}
//                   </ul>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* INTERNATIONAL REACH */}

//       <section className="gp-section">
//         <div className="gp-wrap">
//           <p className="gp-eyebrow">International Reach</p>

//           <h2>Markets we serve</h2>

//           <ul className="gp-markets">
//             {markets.map((market) => (
//               <li key={market}>{market}</li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       {/* TIMELINE */}

//       <section className="gp-section">
//         <div className="gp-wrap">
//           <p className="gp-eyebrow">Our Journey</p>

//           <h2>Building a global footprint</h2>

//           {milestones.map((item) => (
//             <div className="gp-row" key={item.year}>
//               <strong>{item.year}</strong>
//               <p>{item.text}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* CTA */}

//       <section className="gp-cta">
//         <p className="gp-eyebrow">Partner with us</p>

//         <h2>
//           Build locally. <em>Scale globally.</em>
//         </h2>

//         <a href="/#contact">
//           Get in touch ↗
//         </a>
//       </section>
//     </main>
//   );
// }

// app/global-presence/page.jsx

// Dotted world map (Natural Earth data, equirectangular projection)
const WORLD_DOTS = "M188 4h0M212 4h0M220 4h0M228 4h0M244 4h0M252 4h0M260 4h0M268 4h0M276 4h0M284 4h0M300 4h0M308 4h0M316 4h0M324 4h0M332 4h0M340 4h0M348 4h0M356 4h0M364 4h0M372 4h0M380 4h0M388 4h0M396 4h0M404 4h0M412 4h0M420 4h0M428 4h0M436 4h0M444 4h0M540 4h0M548 4h0M780 4h0M788 4h0M180 12h0M188 12h0M204 12h0M220 12h0M228 12h0M244 12h0M268 12h0M340 12h0M348 12h0M356 12h0M364 12h0M372 12h0M380 12h0M388 12h0M396 12h0M404 12h0M412 12h0M420 12h0M428 12h0M436 12h0M444 12h0M668 12h0M676 12h0M756 12h0M764 12h0M772 12h0M780 12h0M788 12h0M796 12h0M804 12h0M812 12h0M884 12h0M892 12h0M900 12h0M156 20h0M164 20h0M180 20h0M188 20h0M204 20h0M228 20h0M236 20h0M252 20h0M260 20h0M268 20h0M348 20h0M356 20h0M364 20h0M372 20h0M380 20h0M388 20h0M396 20h0M404 20h0M412 20h0M420 20h0M428 20h0M436 20h0M652 20h0M700 20h0M708 20h0M724 20h0M732 20h0M740 20h0M748 20h0M756 20h0M764 20h0M772 20h0M780 20h0M788 20h0M796 20h0M804 20h0M812 20h0M820 20h0M828 20h0M836 20h0M844 20h0M852 20h0M892 20h0M52 28h0M60 28h0M68 28h0M76 28h0M84 28h0M92 28h0M100 28h0M140 28h0M148 28h0M180 28h0M188 28h0M196 28h0M204 28h0M212 28h0M228 28h0M236 28h0M244 28h0M268 28h0M276 28h0M284 28h0M292 28h0M300 28h0M308 28h0M356 28h0M364 28h0M372 28h0M380 28h0M388 28h0M396 28h0M404 28h0M412 28h0M420 28h0M428 28h0M436 28h0M556 28h0M564 28h0M572 28h0M580 28h0M692 28h0M700 28h0M708 28h0M716 28h0M724 28h0M732 28h0M740 28h0M748 28h0M756 28h0M764 28h0M772 28h0M780 28h0M788 28h0M796 28h0M804 28h0M812 28h0M820 28h0M828 28h0M836 28h0M844 28h0M852 28h0M860 28h0M868 28h0M876 28h0M884 28h0M892 28h0M900 28h0M908 28h0M916 28h0M924 28h0M932 28h0M940 28h0M4 36h0M12 36h0M52 36h0M60 36h0M68 36h0M76 36h0M84 36h0M92 36h0M100 36h0M108 36h0M116 36h0M124 36h0M132 36h0M140 36h0M148 36h0M156 36h0M164 36h0M172 36h0M180 36h0M188 36h0M196 36h0M204 36h0M212 36h0M220 36h0M228 36h0M236 36h0M244 36h0M252 36h0M260 36h0M268 36h0M300 36h0M308 36h0M316 36h0M356 36h0M364 36h0M372 36h0M380 36h0M388 36h0M396 36h0M404 36h0M540 36h0M548 36h0M556 36h0M564 36h0M572 36h0M580 36h0M588 36h0M596 36h0M604 36h0M612 36h0M636 36h0M644 36h0M652 36h0M660 36h0M668 36h0M676 36h0M684 36h0M692 36h0M700 36h0M708 36h0M716 36h0M724 36h0M732 36h0M740 36h0M748 36h0M756 36h0M764 36h0M772 36h0M780 36h0M788 36h0M796 36h0M804 36h0M812 36h0M820 36h0M828 36h0M836 36h0M844 36h0M852 36h0M860 36h0M868 36h0M876 36h0M884 36h0M892 36h0M900 36h0M908 36h0M916 36h0M924 36h0M932 36h0M940 36h0M948 36h0M956 36h0M964 36h0M972 36h0M980 36h0M988 36h0M996 36h0M60 44h0M68 44h0M76 44h0M84 44h0M92 44h0M100 44h0M108 44h0M116 44h0M124 44h0M132 44h0M140 44h0M148 44h0M156 44h0M164 44h0M172 44h0M180 44h0M188 44h0M196 44h0M204 44h0M212 44h0M220 44h0M228 44h0M236 44h0M244 44h0M252 44h0M268 44h0M300 44h0M308 44h0M316 44h0M356 44h0M364 44h0M372 44h0M380 44h0M444 44h0M452 44h0M532 44h0M540 44h0M548 44h0M556 44h0M572 44h0M580 44h0M588 44h0M596 44h0M604 44h0M612 44h0M620 44h0M628 44h0M636 44h0M644 44h0M652 44h0M660 44h0M668 44h0M676 44h0M684 44h0M692 44h0M700 44h0M708 44h0M716 44h0M724 44h0M732 44h0M740 44h0M748 44h0M756 44h0M764 44h0M772 44h0M780 44h0M788 44h0M796 44h0M804 44h0M812 44h0M820 44h0M828 44h0M836 44h0M844 44h0M852 44h0M860 44h0M868 44h0M876 44h0M884 44h0M892 44h0M900 44h0M908 44h0M916 44h0M924 44h0M932 44h0M940 44h0M948 44h0M956 44h0M964 44h0M972 44h0M980 44h0M988 44h0M44 52h0M52 52h0M60 52h0M68 52h0M76 52h0M84 52h0M92 52h0M100 52h0M108 52h0M116 52h0M124 52h0M132 52h0M140 52h0M148 52h0M156 52h0M164 52h0M172 52h0M180 52h0M188 52h0M196 52h0M204 52h0M212 52h0M220 52h0M228 52h0M236 52h0M284 52h0M292 52h0M300 52h0M364 52h0M372 52h0M380 52h0M516 52h0M524 52h0M532 52h0M540 52h0M564 52h0M572 52h0M580 52h0M588 52h0M596 52h0M604 52h0M612 52h0M620 52h0M628 52h0M636 52h0M644 52h0M652 52h0M660 52h0M668 52h0M676 52h0M684 52h0M692 52h0M700 52h0M708 52h0M716 52h0M724 52h0M732 52h0M740 52h0M748 52h0M756 52h0M764 52h0M772 52h0M780 52h0M788 52h0M796 52h0M804 52h0M812 52h0M820 52h0M828 52h0M836 52h0M844 52h0M852 52h0M860 52h0M868 52h0M876 52h0M884 52h0M892 52h0M900 52h0M908 52h0M916 52h0M924 52h0M932 52h0M948 52h0M956 52h0M964 52h0M972 52h0M980 52h0M68 60h0M124 60h0M132 60h0M140 60h0M148 60h0M156 60h0M164 60h0M172 60h0M180 60h0M188 60h0M196 60h0M204 60h0M212 60h0M220 60h0M228 60h0M236 60h0M284 60h0M292 60h0M300 60h0M308 60h0M316 60h0M324 60h0M532 60h0M540 60h0M572 60h0M580 60h0M588 60h0M596 60h0M604 60h0M612 60h0M620 60h0M628 60h0M636 60h0M644 60h0M652 60h0M660 60h0M668 60h0M676 60h0M684 60h0M692 60h0M700 60h0M708 60h0M716 60h0M724 60h0M732 60h0M740 60h0M748 60h0M756 60h0M764 60h0M772 60h0M780 60h0M788 60h0M796 60h0M804 60h0M812 60h0M820 60h0M828 60h0M836 60h0M844 60h0M852 60h0M860 60h0M868 60h0M876 60h0M884 60h0M948 60h0M52 68h0M140 68h0M148 68h0M156 68h0M164 68h0M172 68h0M180 68h0M188 68h0M196 68h0M204 68h0M212 68h0M220 68h0M228 68h0M236 68h0M244 68h0M252 68h0M260 68h0M292 68h0M300 68h0M308 68h0M316 68h0M324 68h0M332 68h0M492 68h0M524 68h0M532 68h0M564 68h0M572 68h0M580 68h0M588 68h0M596 68h0M604 68h0M612 68h0M620 68h0M628 68h0M636 68h0M644 68h0M652 68h0M660 68h0M668 68h0M676 68h0M684 68h0M692 68h0M700 68h0M708 68h0M716 68h0M724 68h0M732 68h0M740 68h0M748 68h0M756 68h0M764 68h0M772 68h0M780 68h0M788 68h0M796 68h0M804 68h0M812 68h0M820 68h0M828 68h0M836 68h0M844 68h0M852 68h0M860 68h0M868 68h0M876 68h0M932 68h0M940 68h0M948 68h0M148 76h0M156 76h0M164 76h0M172 76h0M180 76h0M188 76h0M196 76h0M204 76h0M212 76h0M220 76h0M228 76h0M236 76h0M244 76h0M252 76h0M260 76h0M268 76h0M284 76h0M292 76h0M300 76h0M308 76h0M316 76h0M324 76h0M332 76h0M340 76h0M476 76h0M492 76h0M500 76h0M516 76h0M524 76h0M532 76h0M540 76h0M548 76h0M556 76h0M564 76h0M572 76h0M580 76h0M588 76h0M596 76h0M604 76h0M612 76h0M620 76h0M628 76h0M636 76h0M644 76h0M652 76h0M660 76h0M668 76h0M676 76h0M684 76h0M692 76h0M700 76h0M708 76h0M716 76h0M724 76h0M732 76h0M740 76h0M748 76h0M756 76h0M764 76h0M772 76h0M780 76h0M788 76h0M796 76h0M804 76h0M812 76h0M820 76h0M828 76h0M836 76h0M844 76h0M852 76h0M860 76h0M868 76h0M876 76h0M884 76h0M892 76h0M940 76h0M148 84h0M156 84h0M164 84h0M172 84h0M180 84h0M188 84h0M196 84h0M204 84h0M212 84h0M220 84h0M228 84h0M236 84h0M244 84h0M252 84h0M260 84h0M268 84h0M276 84h0M284 84h0M292 84h0M300 84h0M308 84h0M324 84h0M340 84h0M508 84h0M516 84h0M524 84h0M532 84h0M540 84h0M548 84h0M556 84h0M564 84h0M572 84h0M580 84h0M588 84h0M596 84h0M604 84h0M612 84h0M620 84h0M628 84h0M636 84h0M644 84h0M652 84h0M660 84h0M668 84h0M676 84h0M684 84h0M692 84h0M700 84h0M708 84h0M716 84h0M724 84h0M732 84h0M740 84h0M748 84h0M756 84h0M764 84h0M772 84h0M780 84h0M788 84h0M796 84h0M804 84h0M812 84h0M820 84h0M828 84h0M836 84h0M844 84h0M852 84h0M860 84h0M868 84h0M876 84h0M884 84h0M900 84h0M156 92h0M164 92h0M172 92h0M180 92h0M188 92h0M196 92h0M204 92h0M212 92h0M220 92h0M228 92h0M236 92h0M244 92h0M252 92h0M260 92h0M268 92h0M276 92h0M284 92h0M292 92h0M300 92h0M308 92h0M316 92h0M500 92h0M508 92h0M516 92h0M524 92h0M532 92h0M540 92h0M548 92h0M556 92h0M564 92h0M572 92h0M580 92h0M588 92h0M596 92h0M612 92h0M620 92h0M628 92h0M636 92h0M644 92h0M652 92h0M660 92h0M668 92h0M676 92h0M684 92h0M692 92h0M700 92h0M708 92h0M716 92h0M724 92h0M732 92h0M740 92h0M748 92h0M756 92h0M764 92h0M772 92h0M780 92h0M788 92h0M796 92h0M804 92h0M812 92h0M820 92h0M828 92h0M836 92h0M844 92h0M852 92h0M860 92h0M868 92h0M876 92h0M884 92h0M156 100h0M164 100h0M172 100h0M180 100h0M188 100h0M196 100h0M204 100h0M212 100h0M220 100h0M228 100h0M236 100h0M244 100h0M252 100h0M260 100h0M268 100h0M276 100h0M284 100h0M292 100h0M300 100h0M308 100h0M500 100h0M508 100h0M516 100h0M532 100h0M548 100h0M556 100h0M564 100h0M572 100h0M612 100h0M620 100h0M628 100h0M644 100h0M652 100h0M660 100h0M668 100h0M676 100h0M684 100h0M692 100h0M700 100h0M708 100h0M716 100h0M724 100h0M732 100h0M740 100h0M748 100h0M756 100h0M764 100h0M772 100h0M780 100h0M788 100h0M796 100h0M804 100h0M812 100h0M820 100h0M828 100h0M836 100h0M844 100h0M852 100h0M860 100h0M868 100h0M876 100h0M900 100h0M156 108h0M164 108h0M172 108h0M180 108h0M188 108h0M196 108h0M204 108h0M212 108h0M220 108h0M228 108h0M236 108h0M244 108h0M252 108h0M260 108h0M268 108h0M276 108h0M284 108h0M292 108h0M476 108h0M484 108h0M492 108h0M500 108h0M540 108h0M556 108h0M564 108h0M572 108h0M580 108h0M588 108h0M596 108h0M604 108h0M620 108h0M628 108h0M636 108h0M652 108h0M660 108h0M668 108h0M676 108h0M684 108h0M692 108h0M700 108h0M708 108h0M716 108h0M724 108h0M732 108h0M740 108h0M748 108h0M756 108h0M764 108h0M772 108h0M780 108h0M788 108h0M796 108h0M804 108h0M812 108h0M820 108h0M828 108h0M836 108h0M844 108h0M852 108h0M860 108h0M892 108h0M164 116h0M172 116h0M180 116h0M188 116h0M196 116h0M204 116h0M212 116h0M220 116h0M228 116h0M236 116h0M244 116h0M252 116h0M260 116h0M268 116h0M276 116h0M284 116h0M476 116h0M484 116h0M492 116h0M564 116h0M580 116h0M588 116h0M596 116h0M604 116h0M612 116h0M620 116h0M628 116h0M652 116h0M660 116h0M668 116h0M676 116h0M684 116h0M692 116h0M700 116h0M708 116h0M716 116h0M724 116h0M732 116h0M740 116h0M748 116h0M756 116h0M764 116h0M772 116h0M780 116h0M788 116h0M796 116h0M804 116h0M812 116h0M820 116h0M852 116h0M172 124h0M180 124h0M188 124h0M196 124h0M204 124h0M212 124h0M220 124h0M228 124h0M236 124h0M244 124h0M252 124h0M260 124h0M268 124h0M276 124h0M284 124h0M484 124h0M500 124h0M508 124h0M516 124h0M524 124h0M604 124h0M612 124h0M620 124h0M628 124h0M636 124h0M644 124h0M652 124h0M660 124h0M668 124h0M676 124h0M684 124h0M692 124h0M700 124h0M708 124h0M716 124h0M724 124h0M732 124h0M740 124h0M748 124h0M756 124h0M764 124h0M772 124h0M780 124h0M788 124h0M796 124h0M804 124h0M812 124h0M820 124h0M828 124h0M852 124h0M876 124h0M884 124h0M180 132h0M188 132h0M196 132h0M204 132h0M212 132h0M220 132h0M228 132h0M236 132h0M244 132h0M252 132h0M260 132h0M268 132h0M276 132h0M476 132h0M484 132h0M492 132h0M500 132h0M508 132h0M516 132h0M524 132h0M532 132h0M540 132h0M604 132h0M612 132h0M620 132h0M628 132h0M636 132h0M644 132h0M652 132h0M660 132h0M668 132h0M676 132h0M684 132h0M692 132h0M700 132h0M708 132h0M716 132h0M724 132h0M732 132h0M740 132h0M748 132h0M756 132h0M764 132h0M772 132h0M780 132h0M788 132h0M796 132h0M804 132h0M812 132h0M820 132h0M828 132h0M836 132h0M180 140h0M188 140h0M196 140h0M204 140h0M212 140h0M220 140h0M228 140h0M236 140h0M476 140h0M484 140h0M492 140h0M500 140h0M508 140h0M516 140h0M524 140h0M532 140h0M540 140h0M548 140h0M556 140h0M564 140h0M572 140h0M580 140h0M588 140h0M596 140h0M604 140h0M612 140h0M620 140h0M628 140h0M644 140h0M652 140h0M660 140h0M668 140h0M676 140h0M684 140h0M692 140h0M700 140h0M708 140h0M716 140h0M724 140h0M732 140h0M740 140h0M748 140h0M756 140h0M764 140h0M772 140h0M780 140h0M788 140h0M796 140h0M804 140h0M812 140h0M820 140h0M828 140h0M836 140h0M188 148h0M196 148h0M204 148h0M212 148h0M220 148h0M228 148h0M276 148h0M468 148h0M476 148h0M484 148h0M492 148h0M500 148h0M508 148h0M516 148h0M524 148h0M532 148h0M540 148h0M548 148h0M556 148h0M564 148h0M572 148h0M580 148h0M588 148h0M604 148h0M612 148h0M620 148h0M628 148h0M636 148h0M652 148h0M660 148h0M668 148h0M676 148h0M684 148h0M692 148h0M700 148h0M708 148h0M716 148h0M724 148h0M732 148h0M740 148h0M748 148h0M756 148h0M764 148h0M772 148h0M780 148h0M788 148h0M796 148h0M804 148h0M812 148h0M820 148h0M828 148h0M204 156h0M212 156h0M220 156h0M228 156h0M284 156h0M460 156h0M468 156h0M476 156h0M484 156h0M492 156h0M500 156h0M508 156h0M516 156h0M524 156h0M532 156h0M540 156h0M548 156h0M556 156h0M564 156h0M572 156h0M580 156h0M588 156h0M596 156h0M612 156h0M620 156h0M628 156h0M636 156h0M644 156h0M652 156h0M660 156h0M692 156h0M700 156h0M708 156h0M716 156h0M724 156h0M732 156h0M740 156h0M748 156h0M756 156h0M764 156h0M772 156h0M780 156h0M788 156h0M796 156h0M804 156h0M812 156h0M820 156h0M836 156h0M212 164h0M220 164h0M228 164h0M252 164h0M284 164h0M460 164h0M468 164h0M476 164h0M484 164h0M492 164h0M500 164h0M508 164h0M516 164h0M524 164h0M532 164h0M540 164h0M548 164h0M556 164h0M564 164h0M572 164h0M580 164h0M588 164h0M596 164h0M612 164h0M620 164h0M628 164h0M636 164h0M644 164h0M652 164h0M660 164h0M708 164h0M716 164h0M724 164h0M732 164h0M740 164h0M764 164h0M772 164h0M780 164h0M788 164h0M796 164h0M220 172h0M228 172h0M236 172h0M244 172h0M252 172h0M284 172h0M316 172h0M460 172h0M468 172h0M476 172h0M484 172h0M492 172h0M500 172h0M508 172h0M516 172h0M524 172h0M532 172h0M540 172h0M548 172h0M556 172h0M564 172h0M572 172h0M580 172h0M588 172h0M596 172h0M604 172h0M620 172h0M628 172h0M636 172h0M644 172h0M652 172h0M708 172h0M716 172h0M724 172h0M732 172h0M764 172h0M772 172h0M780 172h0M788 172h0M836 172h0M244 180h0M252 180h0M260 180h0M268 180h0M460 180h0M468 180h0M476 180h0M484 180h0M492 180h0M500 180h0M508 180h0M516 180h0M524 180h0M532 180h0M540 180h0M548 180h0M556 180h0M564 180h0M572 180h0M580 180h0M588 180h0M596 180h0M604 180h0M620 180h0M628 180h0M636 180h0M708 180h0M716 180h0M772 180h0M780 180h0M788 180h0M796 180h0M836 180h0M260 188h0M460 188h0M468 188h0M476 188h0M484 188h0M492 188h0M500 188h0M508 188h0M516 188h0M524 188h0M532 188h0M540 188h0M548 188h0M556 188h0M564 188h0M572 188h0M580 188h0M588 188h0M596 188h0M604 188h0M612 188h0M620 188h0M716 188h0M788 188h0M796 188h0M268 196h0M292 196h0M300 196h0M308 196h0M316 196h0M324 196h0M468 196h0M476 196h0M484 196h0M492 196h0M500 196h0M508 196h0M516 196h0M524 196h0M532 196h0M540 196h0M548 196h0M556 196h0M564 196h0M572 196h0M580 196h0M588 196h0M596 196h0M604 196h0M612 196h0M620 196h0M628 196h0M636 196h0M716 196h0M292 204h0M300 204h0M308 204h0M316 204h0M324 204h0M332 204h0M476 204h0M484 204h0M492 204h0M500 204h0M508 204h0M516 204h0M524 204h0M532 204h0M540 204h0M548 204h0M556 204h0M564 204h0M572 204h0M580 204h0M588 204h0M596 204h0M604 204h0M612 204h0M620 204h0M628 204h0M636 204h0M724 204h0M780 204h0M292 212h0M300 212h0M308 212h0M316 212h0M324 212h0M332 212h0M340 212h0M348 212h0M356 212h0M532 212h0M540 212h0M548 212h0M556 212h0M564 212h0M572 212h0M580 212h0M588 212h0M596 212h0M604 212h0M612 212h0M620 212h0M628 212h0M772 212h0M820 212h0M284 220h0M292 220h0M300 220h0M308 220h0M316 220h0M324 220h0M332 220h0M340 220h0M348 220h0M356 220h0M532 220h0M540 220h0M548 220h0M556 220h0M564 220h0M572 220h0M580 220h0M588 220h0M596 220h0M604 220h0M612 220h0M620 220h0M780 220h0M804 220h0M812 220h0M820 220h0M836 220h0M844 220h0M276 228h0M284 228h0M292 228h0M300 228h0M308 228h0M316 228h0M324 228h0M332 228h0M340 228h0M348 228h0M356 228h0M364 228h0M372 228h0M532 228h0M540 228h0M548 228h0M556 228h0M564 228h0M572 228h0M580 228h0M588 228h0M596 228h0M604 228h0M612 228h0M788 228h0M812 228h0M820 228h0M836 228h0M868 228h0M884 228h0M276 236h0M284 236h0M292 236h0M300 236h0M308 236h0M316 236h0M324 236h0M332 236h0M340 236h0M348 236h0M356 236h0M364 236h0M372 236h0M380 236h0M388 236h0M396 236h0M540 236h0M548 236h0M556 236h0M564 236h0M572 236h0M580 236h0M588 236h0M596 236h0M604 236h0M884 236h0M892 236h0M900 236h0M284 244h0M292 244h0M300 244h0M308 244h0M316 244h0M324 244h0M332 244h0M340 244h0M348 244h0M356 244h0M364 244h0M372 244h0M380 244h0M388 244h0M396 244h0M540 244h0M548 244h0M556 244h0M564 244h0M572 244h0M580 244h0M588 244h0M596 244h0M604 244h0M812 244h0M884 244h0M892 244h0M900 244h0M908 244h0M284 252h0M292 252h0M300 252h0M308 252h0M316 252h0M324 252h0M332 252h0M340 252h0M348 252h0M356 252h0M364 252h0M372 252h0M380 252h0M388 252h0M396 252h0M540 252h0M548 252h0M556 252h0M564 252h0M572 252h0M580 252h0M588 252h0M596 252h0M604 252h0M612 252h0M292 260h0M300 260h0M308 260h0M316 260h0M324 260h0M332 260h0M340 260h0M348 260h0M356 260h0M364 260h0M372 260h0M380 260h0M388 260h0M540 260h0M548 260h0M556 260h0M564 260h0M572 260h0M580 260h0M588 260h0M596 260h0M604 260h0M612 260h0M636 260h0M868 260h0M876 260h0M300 268h0M308 268h0M316 268h0M324 268h0M332 268h0M340 268h0M348 268h0M356 268h0M364 268h0M372 268h0M380 268h0M388 268h0M540 268h0M548 268h0M556 268h0M564 268h0M572 268h0M580 268h0M588 268h0M596 268h0M604 268h0M628 268h0M636 268h0M844 268h0M852 268h0M860 268h0M868 268h0M876 268h0M900 268h0M308 276h0M316 276h0M324 276h0M332 276h0M340 276h0M348 276h0M356 276h0M364 276h0M372 276h0M380 276h0M388 276h0M540 276h0M548 276h0M556 276h0M564 276h0M572 276h0M580 276h0M588 276h0M596 276h0M628 276h0M844 276h0M852 276h0M860 276h0M868 276h0M876 276h0M884 276h0M892 276h0M900 276h0M908 276h0M308 284h0M316 284h0M324 284h0M332 284h0M340 284h0M348 284h0M356 284h0M364 284h0M372 284h0M380 284h0M540 284h0M548 284h0M556 284h0M564 284h0M572 284h0M580 284h0M588 284h0M596 284h0M628 284h0M820 284h0M828 284h0M836 284h0M844 284h0M852 284h0M860 284h0M868 284h0M876 284h0M884 284h0M892 284h0M900 284h0M908 284h0M308 292h0M316 292h0M324 292h0M332 292h0M340 292h0M348 292h0M356 292h0M364 292h0M548 292h0M556 292h0M564 292h0M572 292h0M580 292h0M588 292h0M628 292h0M820 292h0M828 292h0M836 292h0M844 292h0M852 292h0M860 292h0M868 292h0M876 292h0M884 292h0M892 292h0M900 292h0M908 292h0M916 292h0M924 292h0M308 300h0M316 300h0M324 300h0M332 300h0M340 300h0M348 300h0M356 300h0M364 300h0M548 300h0M556 300h0M564 300h0M572 300h0M580 300h0M588 300h0M820 300h0M828 300h0M836 300h0M844 300h0M852 300h0M860 300h0M868 300h0M876 300h0M884 300h0M892 300h0M900 300h0M908 300h0M916 300h0M924 300h0M308 308h0M316 308h0M324 308h0M332 308h0M340 308h0M348 308h0M356 308h0M556 308h0M564 308h0M572 308h0M580 308h0M828 308h0M836 308h0M844 308h0M852 308h0M860 308h0M868 308h0M876 308h0M884 308h0M892 308h0M900 308h0M908 308h0M916 308h0M924 308h0M308 316h0M316 316h0M324 316h0M332 316h0M340 316h0M348 316h0M556 316h0M564 316h0M820 316h0M828 316h0M836 316h0M876 316h0M884 316h0M892 316h0M900 316h0M908 316h0M916 316h0M300 324h0M308 324h0M316 324h0M324 324h0M332 324h0M340 324h0M892 324h0M900 324h0M908 324h0M916 324h0M300 332h0M308 332h0M316 332h0M324 332h0M988 332h0M300 340h0M308 340h0M316 340h0M908 340h0M980 340h0M300 348h0M308 348h0M964 348h0M972 348h0M292 356h0M300 356h0M308 356h0M316 356h0M292 364h0M300 364h0M308 364h0M300 372h0M308 372h0";

const pins = [
  { id: "canada", name: "Canada", role: "Global Headquarters", x: 280, y: 101, lx: 0, ly: -20, anchor: "middle" },
  { id: "dubai", name: "Dubai", role: "Operational Hub", x: 654, y: 152, lx: -6, ly: 30, anchor: "end" },
  { id: "india", name: "India", role: "Entrepreneurial Roots", x: 711, y: 148, lx: 16, ly: -10, anchor: "start" },
];

const routes = ["M280 101 Q467 -10 654 152", "M280 101 Q500 -50 711 148", "M654 152 Q682 112 711 148"];

const stats = [
  { value: "10+", label: "Countries of operation" },
  { value: "13,000+", label: "Active broker network partners" },
  { value: "3", label: "Strategic global markets" },
];

const hubs = [
  {
    id: "canada",
    code: "CA",
    country: "Canada",
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Toronto skyline, Canada",
    role: "Global Headquarters",
    text:
      "Canada anchors ONEX Properties' global headquarters, providing the foundation for corporate governance, international strategy and the group's global real estate vision.",
    points: [
      "ONEX Properties global headquarters",
      "International business strategy",
      "Corporate governance",
      "Established international business roots",
    ],
  },
  {
    id: "dubai",
    code: "AE",
    country: "Dubai, UAE",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Dubai skyline and Burj Khalifa",
    role: "Global Operational Hub",
    text:
      "Dubai is the group's major operational hub and global brand launch centre. ONEX Assets is headquartered here, advancing digital assets, tokenized gold and fractional real estate ownership.",
    points: [
      "ONEX Assets headquarters",
      "ONEX global brand launch centre",
      "Digital asset and blockchain solutions",
      "Middle East expansion",
    ],
  },
  {
    id: "india",
    code: "IN",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Taj Mahal, India",
    role: "Entrepreneurial Roots",
    text:
      "India represents the entrepreneurial roots of Dr. Nittin K.A. and an important part of the group's development across education, real estate, manufacturing and social initiatives.",
    points: [
      "Family business legacy",
      "PPU Group of Colleges",
      "ONEX Development presence",
      "Community and educational initiatives",
    ],
  },
];

const markets = [
  "Canada",
  "United Kingdom",
  "United Arab Emirates",
  "Europe",
  "India",
  "Nepal",
  "Bangladesh",
  "Thailand",
];

const milestones = [
  {
    year: "2000",
    text:
      "The entrepreneurial journey began with the family's business vision and a joint venture with RAS Canada.",
  },
  {
    year: "2008",
    text:
      "Expansion into education with the establishment of the PPU Group of Colleges.",
  },
  {
    year: "2010",
    text:
      "Dr. Nittin K.A. relocated to Toronto, Canada, to lead and expand the real estate business across international markets.",
  },
  {
    year: "2015",
    text:
      "A strategic transition in the education business marked another important chapter in the entrepreneurial journey.",
  },
  {
    year: "2025",
    text:
      "ONEX Assets emerged as a Dubai-based digital asset platform, extending the group's business ecosystem into emerging financial technologies.",
  },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;700&display=swap');

.gp { --gold: #b8934a; --line: rgba(184,147,74,.38); --serif: 'Cormorant Garamond', Georgia, serif; --space: clamp(64px, 8vw, 112px); background: #fff; color: #000; font-family: 'Manrope', system-ui, sans-serif; line-height: 1.7; overflow-x: clip; }
.gp * { box-sizing: border-box; }
.gp h1, .gp h2, .gp h3, .gp p { margin: 0; color: inherit; }
.gp h1, .gp h2, .gp h3 { font-family: var(--serif); font-weight: 500; text-wrap: balance; }
.gp ul, .gp ol { margin: 0; padding: 0; list-style: none; }
.gp em { color: var(--gold); font-style: italic; }
.gp-wrap { width: min(1200px, 100% - 40px); margin-inline: auto; }
.gp .gp-eyebrow { display: flex; align-items: center; justify-content: center; gap: 14px; color: var(--gold); font-size: .7rem; font-weight: 700; letter-spacing: .32em; text-transform: uppercase; }
.gp-eyebrow::before, .gp-eyebrow::after { content: ""; width: 36px; height: 1px; background: currentColor; }
.gp-section { padding-block: var(--space); }
.gp-ruled { border-top: 1px solid var(--line); }
.gp-head { max-width: 760px; margin: 0 auto 64px; text-align: center; }
.gp h2 { font-size: clamp(2.6rem, 5vw, 4.4rem); line-height: 1.05; margin-top: 18px; }
.gp-head > p:last-child { max-width: 560px; margin: 20px auto 0; }

.gp-hero { padding-block: clamp(64px, 9vw, 128px) 24px; text-align: center; }
.gp h1 { font-size: clamp(3.6rem, 9.5vw, 8.4rem); line-height: .94; letter-spacing: -.025em; margin: 28px 0; }
.gp h1 em { display: block; }
.gp-hero > p:last-child { max-width: 600px; margin: 0 auto; font-size: 1.08rem; }

.gp-map { padding-bottom: var(--space); }
.gp-map svg { display: block; width: 100%; height: auto; overflow: visible; }
.gp-land { fill: none; stroke: #c9c6bf; stroke-width: 3.6; stroke-linecap: round; }
.gp-route { fill: none; stroke: var(--gold); stroke-width: 1.4; stroke-dasharray: 6 6; animation: gp-flow 1.6s linear infinite; }
.gp-pin { cursor: pointer; }
.gp-pin .gp-halo { fill: var(--gold); opacity: .25; transform-box: fill-box; transform-origin: center; animation: gp-pulse 2.4s ease-out infinite; }
.gp-pin .gp-core { fill: var(--gold); stroke: #fff; stroke-width: 2.5; }
.gp-pin text { fill: #000; stroke: #fff; stroke-width: 5px; paint-order: stroke; font-family: var(--serif); font-size: 22px; font-weight: 600; }
.gp-pin:hover text, .gp-pin:focus-visible text { fill: var(--gold); }
.gp-legend { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 36px; border-block: 1px solid var(--line); text-align: center; }
.gp-legend a { padding: 22px 12px; color: #000; text-decoration: none; transition: background .3s; }
.gp-legend a + a { border-left: 1px solid var(--line); }
.gp-legend a:hover { background: rgba(184,147,74,.09); }
.gp-legend strong { display: block; font-family: var(--serif); font-size: 1.6rem; font-weight: 600; }
.gp-legend span { display: block; color: var(--gold); font-size: .68rem; letter-spacing: .18em; text-transform: uppercase; }

.gp-stats { display: grid; grid-template-columns: repeat(3, 1fr); padding-bottom: var(--space); text-align: center; }
.gp-stats div { padding: 8px 20px; }
.gp-stats div + div { border-left: 1px solid var(--line); }
.gp-stats strong { display: block; color: var(--gold); font-family: var(--serif); font-size: clamp(3.4rem, 7vw, 6rem); font-weight: 500; line-height: 1; font-variant-numeric: lining-nums; }
.gp-stats span { display: block; margin-top: 14px; font-size: .7rem; letter-spacing: .2em; text-transform: uppercase; }

.gp-hub { display: grid; grid-template-columns: 1.1fr .9fr; gap: clamp(40px, 7vw, 100px); align-items: center; scroll-margin-top: 110px; }
.gp-hub + .gp-hub { margin-top: var(--space); }
.gp-hub:nth-of-type(even) .gp-photo { order: 2; }
.gp-photo { position: relative; margin: 0 18px 18px 0; aspect-ratio: 5 / 4; }
.gp-photo::before { content: ""; position: absolute; inset: 18px -18px -18px 18px; border: 1px solid var(--gold); }
.gp-photo div { position: relative; height: 100%; overflow: hidden; }
.gp-photo img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 1.1s cubic-bezier(.16,1,.3,1); }
.gp-hub:hover .gp-photo img { transform: scale(1.06); }
.gp-code { display: block; color: var(--gold); font-family: var(--serif); font-size: 1.3rem; letter-spacing: .1em; }
.gp h3 { font-size: clamp(2.6rem, 4.6vw, 4rem); line-height: 1.05; margin: 8px 0 6px; }
.gp .gp-role { margin-bottom: 22px; color: var(--gold); font-size: .7rem; font-weight: 700; letter-spacing: .24em; text-transform: uppercase; }
.gp .gp-hub ul { margin-top: 28px; border-top: 1px solid var(--line); }
.gp-hub li { padding: 14px 0; border-bottom: 1px solid var(--line); font-size: .92rem; }
.gp-hub li::before { content: "◆"; margin-right: 14px; color: var(--gold); font-size: .6rem; }

.gp .gp-markets { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
.gp-markets li { padding: 36px 16px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); text-align: center; font-family: var(--serif); font-size: 1.7rem; line-height: 1.2; transition: background .3s, color .3s; }
.gp-markets li:hover { background: var(--gold); color: #fff; }

.gp .gp-line { position: relative; max-width: 960px; margin-inline: auto; }
.gp-line::before { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; width: 1px; background: var(--line); }
.gp-line li { position: relative; width: 50%; padding: 0 48px 48px 0; text-align: right; }
.gp-line li:nth-child(even) { margin-left: 50%; padding: 0 0 48px 48px; text-align: left; }
.gp-line li:last-child { padding-bottom: 0; }
.gp-line li::after { content: ""; position: absolute; top: 18px; right: -5px; width: 10px; height: 10px; background: var(--gold); transform: rotate(45deg); }
.gp-line li:nth-child(even)::after { right: auto; left: -4px; }
.gp-line strong { display: block; color: var(--gold); font-family: var(--serif); font-size: 2.8rem; font-weight: 500; line-height: 1.1; font-variant-numeric: lining-nums; }

.gp-cta { text-align: center; }
.gp .gp-cta h2 { margin: 24px 0 40px; font-size: clamp(3rem, 7vw, 6rem); }
.gp .gp-cta a { display: inline-block; padding: 18px 44px; background: var(--gold); border: 1px solid var(--gold); color: #000; font-size: .72rem; font-weight: 700; letter-spacing: .24em; text-transform: uppercase; text-decoration: none; transition: background .3s; }
.gp .gp-cta a:hover { background: #fff; }

@keyframes gp-pulse { from { transform: scale(.5); opacity: .6; } to { transform: scale(1.7); opacity: 0; } }
@keyframes gp-flow { to { stroke-dashoffset: -24; } }
@media (max-width: 900px) {
  .gp-hub { grid-template-columns: 1fr; }
  .gp-hub:nth-of-type(even) .gp-photo { order: 0; }
  .gp .gp-markets { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .gp-pin text { display: none; }
  .gp-legend, .gp-stats { grid-template-columns: 1fr; }
  .gp-legend a + a, .gp-stats div + div { border-left: 0; border-top: 1px solid var(--line); }
  .gp-stats div { padding-block: 24px; }
  .gp-line::before { left: 4px; }
  .gp-line li, .gp-line li:nth-child(even) { width: 100%; margin-left: 0; padding: 0 0 36px 32px; text-align: left; }
  .gp-line li::after, .gp-line li:nth-child(even)::after { right: auto; left: 0; }
}
@media (prefers-reduced-motion: reduce) { .gp * { animation: none !important; transition: none !important; } }
`;

export default function GlobalPresencePage() {
  return (
    <main className="gp">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section className="gp-hero gp-wrap">
        <p className="gp-eyebrow">Global Presence</p>
        <h1>One vision, <em>many markets</em></h1>
        <p>
          From entrepreneurial roots in India to international expansion across Canada
          and the UAE, ONEX connects global opportunities through innovation, leadership
          and a borderless business vision.
        </p>
      </section>

      <section className="gp-map gp-wrap">
        <svg viewBox="0 0 1000 380" role="group" aria-label="World map showing Canada, Dubai and India">
          <path className="gp-land" d={WORLD_DOTS} />
          {routes.map((d) => <path className="gp-route" d={d} key={d} />)}
          {pins.map((pin) => (
            <a className="gp-pin" href={`#${pin.id}`} key={pin.id} aria-label={`${pin.name}: ${pin.role}`}>
              <circle className="gp-halo" cx={pin.x} cy={pin.y} r="16" />
              <circle className="gp-core" cx={pin.x} cy={pin.y} r="7" />
              <text x={pin.x + pin.lx} y={pin.y + pin.ly} textAnchor={pin.anchor}>{pin.name}</text>
            </a>
          ))}
        </svg>
        <div className="gp-legend">
          {pins.map((pin) => (
            <a href={`#${pin.id}`} key={pin.id}>
              <strong>{pin.name}</strong>
              <span>{pin.role}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="gp-stats gp-wrap">
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="gp-section gp-ruled">
        <div className="gp-wrap">
          <header className="gp-head">
            <p className="gp-eyebrow">Core Markets</p>
            <h2>Where we are <em>anchored</em></h2>
          </header>
          {hubs.map((hub) => (
            <article className="gp-hub" id={hub.id} key={hub.id}>
              <figure className="gp-photo">
                <div><img src={hub.image} alt={hub.imageAlt} loading="lazy" /></div>
              </figure>
              <div>
                <span className="gp-code" aria-hidden="true">{hub.code}</span>
                <h3>{hub.country}</h3>
                <p className="gp-role">{hub.role}</p>
                <p>{hub.text}</p>
                <ul>{hub.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* <section className="gp-section gp-ruled">
        <div className="gp-wrap">
          <header className="gp-head">
            <p className="gp-eyebrow">International Reach</p>
            <h2>Markets we <em>serve</em></h2>
          </header>
          <ul className="gp-markets">
            {markets.map((market) => <li key={market}>{market}</li>)}
          </ul>
        </div>
      </section> */}

      {/* <section className="gp-section gp-ruled">
        <div className="gp-wrap">
          <header className="gp-head">
            <p className="gp-eyebrow">Our Journey</p>
            <h2>Building a global <em>footprint</em></h2>
          </header>
          <ol className="gp-line">
            {milestones.map((item) => (
              <li key={item.year}>
                <strong>{item.year}</strong>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section> */}

      <section className="gp-cta gp-section gp-ruled">
        <div className="gp-wrap">
          <p className="gp-eyebrow">Partner with us</p>
          <h2>Build locally. <em>Scale globally.</em></h2>
          <a href="/#contact">Get in touch ↗</a>
        </div>
      </section>
    </main>
  );
}