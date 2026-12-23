import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-portrait-panel">
        <img className="hero-portrait" src={profile.portrait} alt="Dr. Nittin K.A., Cofounder and CEO of ONEX Group" fetchPriority="high" />
        <div className="portrait-gradient" />
        <span className="portrait-caption">THE PERSON BEHIND THE VISION</span>
      </div>
      <div className="hero-content">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85 }}>
          <span className="eyebrow">VISIONARY · ENTREPRENEUR · LEADER</span>
          <h1>Dr. Nittin<br /><em>K.A.</em></h1>
          <div className="hero-line" />
          <h2>Building global legacies<br />through visionary leadership.</h2>
          <p>Redefining global development through entrepreneurial vision and unwavering commitment to excellence. Building enterprises that create opportunities, deliver value and stand the test of time.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#about">Explore the vision <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#ventures">Discover ONEX Group <ArrowRight size={16} /></a>
          </div>
        </motion.div>
        <div className="hero-meta"><span>COFOUNDER & CEO</span><i /><span>ONEX GROUP</span><i /><span>GLOBAL PRESENCE · 10+ MARKETS</span></div>
      </div>
      <a href="#about" className="scroll-cue"><span>SCROLL TO DISCOVER</span><ArrowDown size={15} /></a>
      <a className="side-contact" href="#contact">CONTACT</a>
      <span className="hero-index">01 <i /> 09</span>
    </section>
  );
}
