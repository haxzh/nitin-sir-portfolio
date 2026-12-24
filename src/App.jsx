import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Homepage/page";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -82 },
    });

    return () => lenis.destroy();
  }, []);

  return (
    <>
      <Navbar />
      <main className="page-preview" id="home">
        <Hero />
        {/* <section id="impact" className="preview-section">
          <span>03</span>
          <h2>Our Impact</h2>
        </section> */}
        {/* <section id="contact" className="preview-section">
          <span>05</span>
          <h2>Contact</h2>
        </section> */}
        <section className="closing-story" aria-labelledby="closing-story-heading">
          <img
            className="closing-story-image"
            src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2400&q=85"
            alt=""
            loading="lazy"
          />
          <div className="closing-story-content">
            <div className="closing-story-title">
              <span>OUR STORY</span>
              <h2 id="closing-story-heading">Built with purpose.<br /><em>Focused on tomorrow.</em></h2>
            </div>
            <div className="closing-story-copy">
              <p>From our roots in Canada to our growing presence in India and the UAE, ONEX Group brings businesses together to create lasting value through excellence, innovation and long-term vision.</p>
              <a href="#profile">Discover our vision <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
