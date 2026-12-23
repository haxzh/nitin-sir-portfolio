import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-identity"><a href="#home" className="footer-brand"><span className="brand-monogram">N<span>K</span></span><b>DR. NITTIN K.A.</b><small>BUILDING GLOBAL LEGACIES</small></a><p>Visionary entrepreneur and leader committed to global development and excellence across industries.</p></div>
      <div className="footer-links"><div><span>EXPLORE</span><a href="#about">About</a><a href="#ventures">Ventures</a><a href="#global">Global presence</a><a href="#awards">Recognition</a></div><div><span>THE ECOSYSTEM</span><a href="#real-estate">Real estate</a><a href="#education">Education</a><a href="#hospitality">Hospitality</a><a href="#foundation">Foundation</a></div><div><span>CONNECT</span><a href="mailto:contact@drnittin.com">Email <ArrowUpRight size={13} /></a><a href="https://www.nittinka.com/" target="_blank" rel="noreferrer">Official website <ArrowUpRight size={13} /></a></div></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} DR. NITTIN K.A. PERSONAL BRAND. ALL RIGHTS RESERVED.</span><span>BUILT ON VISION. GUIDED BY PURPOSE.</span><a href="#home">BACK TO TOP <ArrowUp size={14} /></a></div>
  </footer>;
}
