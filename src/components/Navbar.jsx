import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const leftLinks = [["About", "#about"], ["Gallery", "#gallery"]];
const rightLinks = [["Media", "#insights"], ["Awards", "#awards"]];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const renderLinks = (links) => links.map(([label, href]) => (
    <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
  ));

  return (
    <header className={"site-header " + (scrolled ? "is-scrolled" : "")}>
      <div className="nav-shell">
        <nav className="nav-side nav-left" aria-label="Primary navigation">{renderLinks(leftLinks)}</nav>
        <a className="brand-lockup" href="#home" onClick={() => setOpen(false)} aria-label="Dr. Nittin K.A. home">
          <span className="brand-monogram">N<span>K</span></span>
          <span className="brand-copy"><strong>DR. NITTIN K.A.</strong><small>BUILDING GLOBAL LEGACIES</small></span>
        </a>
        <nav className="nav-side nav-right" aria-label="Secondary navigation">
          {renderLinks(rightLinks)}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={13} /></a>
        </nav>
        <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <nav className={"mobile-nav " + (open ? "mobile-nav-open" : "")} aria-label="Mobile navigation">
        {[["Home","#home"],["About","#about"],["Ventures","#ventures"],["Global Presence","#global"],["Gallery","#gallery"],["Media","#insights"],["Awards","#awards"],["Contact","#contact"]].map(([label,href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </header>
  );
}
