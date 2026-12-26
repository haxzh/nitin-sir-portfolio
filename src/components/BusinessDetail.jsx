export default function BusinessDetail({ area }) {
  return (
    <main className="business-detail">
      <div className="business-detail-image">
        <img src={area.image} alt="" />
      </div>
      <div className="business-detail-copy">
        <span className="business-detail-kicker">ONEX GROUP · OUR BUSINESSES</span>
        <h1>{area.title.trim()}</h1>
        <p>Learn more about ONEX Group’s work in {area.title.trim()}.</p>
        <a href="/#ventures" className="business-detail-back">
          <span aria-hidden="true">←</span> Explore all businesses
        </a>
      </div>
    </main>
  );
}
