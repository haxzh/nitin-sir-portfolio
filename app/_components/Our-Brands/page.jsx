// app/our-brand/page.jsx
import development from "../../_assets/Image/development.jpg";
import education from "../../_assets/Image/education.jpg";
import hospitality from "../../_assets/Image/hospility.jpg";
import finance from "../../_assets/Image/finance.jpg";
import property from "../../_assets/Image/projectmanaagement.jpg";
import asset from "../../_assets/Image/assestmanagement.jpg";
import events from "../../_assets/Image/event.jpg";
import consulting from "../../_assets/Image/consulting.jpg";
import empire from "../../_assets/Image/empire.jpg";

export const metadata = {
  title: "Our Brands | Dr. Nittin K.A.",
  description: "The businesses of ONEX Group across real estate, education, hospitality, finance and more.",
};

const brands = [
  { category: "Development", name: "ONEX Development", image: development, href: "https://www.onexdevelopment.com/", text: "Real estate development with a long-term view of places and communities." },
  { category: "Education", name: "CampusSeat", image: education, href: "http://campusseat.com/", text: "An education platform for students planning their next step." },
  { category: "Hospitality", name: "Seven Seas Hotel", image: hospitality, href: "https://www.sevenseashotel.ae/", text: "Hotel hospitality in the United Arab Emirates." },
  { category: "Financial", name: "OneStock Academy", image: finance, href: "https://onestockacademy.com/", text: "Learning focused on finance and the stock market." },
  { category: "Property Management", name: "ONEX Properties", image: property, href: "https://www.onexproperty.com/", text: "A technology-driven global real estate brokerage." },
  { category: "Asset", name: "ONEX Assets", image: asset, href: "https://onexassets.com/", text: "Digital assets, tokenized gold and fractional real estate from Dubai." },
  { category: "Events & Experiences", name: "ONEX Eventz", image: events, href: "https://onexeventz.com/", text: "Events and experiences that bring people together." },
  { category: "Consulting", name: "ONEX Holding", image: consulting, href: "https://www.onexholding.com/", text: "Consulting for businesses and new opportunities." },
  { category: "Empire", name: "ONEX Empire", image: empire, href: "https://www.onexempire.com/", text: "The group that brings the ONEX ventures together." },
];

const css = `
.ob { --nav-height: 82px; --section-space: clamp(48px, 6vw, 80px); background: #fff; color: #000; padding: calc(var(--nav-height) + var(--section-space)) 0 var(--section-space); line-height: 1.65; }
.ob * { box-sizing: border-box; }
.ob h1, .ob h2, .ob p { margin: 0; }
.ob-wrap { width: min(1200px, calc(100% - 40px)); margin: 0 auto; }
.ob-head { max-width: 720px; margin-bottom: 64px; }
.ob .ob-eyebrow { color: #b8934a; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase; }
.ob h1 { font-size: clamp(2.6rem, 6vw, 4.6rem); line-height: 1.08; margin: 16px 0 20px; color: #000; }
.ob h1 em { color: #b8934a; }
.ob-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.ob-card { display: flex; flex-direction: column; border: 1px solid #b8934a; color: #000; text-decoration: none; transition: transform .3s, box-shadow .3s; }
.ob-card:hover, .ob-card:focus-visible { transform: translateY(-6px); box-shadow: 0 18px 40px rgba(0,0,0,.12); }
.ob-card img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.ob-body { display: flex; flex: 1; flex-direction: column; gap: 10px; padding: 26px; }
.ob h2 { font-size: 1.5rem; color: #000; }
.ob-link { margin-top: auto; padding-top: 12px; font-weight: 700; }
@media (max-width: 900px) { .ob-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .ob-grid { grid-template-columns: 1fr; } }
@media (max-width: 860px) { .ob { --nav-height: 68px; } }
`;

export default function OurBrandPage() {
  return (
    <main className="ob">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="ob-wrap">
        <header className="ob-head">
          <p className="ob-eyebrow">What We Do</p>
          <h1>Our <em>Brands</em></h1>
          <p>
            We bring businesses and communities together to create opportunities,
            lasting value and a positive impact.
          </p>
        </header>

        <div className="ob-grid">
          {brands.map((brand) => (
            <a className="ob-card" key={brand.name} href={brand.href} target="_blank" rel="noopener noreferrer">
              <img src={brand.image.src} alt={brand.category} loading="lazy" />
              <div className="ob-body">
                <p className="ob-eyebrow">{brand.category}</p>
                <h2>{brand.name}</h2>
                <p>{brand.text}</p>
                <span className="ob-link">Visit website ↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}