import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Ventures", "#ventures"],
  ["Gallery", "#gallery"],
  ["Media", "#insights"],
  ["Awards", "#awards"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className={"site-header " + (scrolled ? "is-scrolled" : "")}>
      <a className="brand-lockup" href="#home" onClick={() => setOpen(false)} aria-label="Dr. Nittin K.A. home">
        <span className="brand-monogram">N<span>K</span></span>
        <span className="brand-copy"><strong>DR. NITTIN K.A.</strong><small>BUILDING GLOBAL LEGACIES</small></span>
      </a>
      <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav className={open ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let's connect <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  );
}
