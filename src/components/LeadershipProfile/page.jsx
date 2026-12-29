import founderPortrait from "../Image/Confident Indian Professional at Desk.png";

const pillars = [
  {
    label: "REAL ESTATE",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7" /><path d="M5 9.5V21h14V9.5" /><path d="M9 21v-6h6v6" /></svg>,
  },
  {
    label: "EDUCATION",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3.5 2.7 8.5 2.7 12 0v-5" /><path d="M22 9v6" /></svg>,
  },
  {
    label: "HOSPITALITY",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1m-3 6v-3" /></svg>,
  },
];

export default function LeadershipProfile({ id = "profile" }) {
  return (
    <section className="chairman-message" id={id}>
      <div className="chairman-copy">
        <span className="chairman-kicker">A MESSAGE FROM THE CHAIRMAN</span>
        <h2>Visionary<br /><em>Leadership</em></h2>
        <p>ONEX Group was founded in Canada with a vision to create a globally trusted enterprise built on excellence, innovation, and long-term value. Today, we proudly operate in more than 10 countries, with a major presence in Canada, India, and the UAE.</p>
        <div className="chairman-pillars-note">Our three core pillars — Real Estate, Education, and Hospitality</div>
        <div className="chairman-pillars" aria-label="Our core business pillars">
          {pillars.map(({ label, icon }) => (
            <div className="chairman-pillar" key={label}>
              <span>{icon}</span>
              <small>{label}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="chairman-photo">
        <img src={founderPortrait.src} alt="Dr. Nittin K.A. seated at his desk" loading="lazy" />
        <div className="chairman-nameplate">
          <strong>Dr. Nittin K.A.</strong>
          <small>COFOUNDER &amp; CEO</small>
        </div>
      </div>
    </section>
  );
}
