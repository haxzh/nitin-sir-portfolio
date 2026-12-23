import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-atmosphere" />
      <div className="hero-portrait-panel">
        <img className="hero-portrait" src={profile.portrait} alt="Dr. Nittin K.A., Cofounder and CEO of ONEX Group" fetchPriority="high" />
        <div className="portrait-vignette" />
        <span className="portrait-caption">THE PERSON BEHIND THE VISION</span>
      </div>
      <div className="hero-content">
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}>
          <span className="eyebrow">VISIONARY · ENTREPRENEUR · LEADER</span>
          <h1>Entrepreneur <i>|</i><br />Global Business<br />Leader <i>|</i> Visionary</h1>
          <p className="hero-description">Dr. Nittin K.A. is a respected business leader and Cofounder & CEO of ONEX Group — building a global enterprise shaped by ambition, innovation and enduring value.</p>
          <a className="hero-explore" href="#about">EXPLORE PROFILE <ArrowUpRight size={17} /></a>
        </motion.div>
        <div className="hero-meta"><span>COFOUNDER & CEO</span><b /> <span>ONEX GROUP</span></div>
      </div>
      <a href="#about" className="scroll-cue"><span>SCROLL DOWN</span><ArrowDown size={15} /></a>
      <a className="side-contact" href="#contact">CONTACT ME</a>
      <span className="hero-index">01 <i /> 09</span>
    </section>
  );
}
