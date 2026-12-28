import { useEffect, useState } from "react";

const menus = [
  {
    label: "Who We Are",
    href: "#profile",
    featured: {
      eyebrow: "Our Purpose",
      title: "Building global legacies",
      text: "Creating long-term value through leadership, integrity and opportunity.",
    },
    links: [
      { label: "Profile", href: "#profile" },
      { label: "Leadership", href: "#profile" },
      { label: "Vision", href: "#profile" },
    ],
  },
  {
    label: "What We Do",
    href: "#ventures",
    featured: {
      eyebrow: "Key Facts",
      title: "20+",
      text: "Countries · Ventures · Opportunities",
    },
    links: [
      { label: "Real Estate", href: "#ventures" },
      { label: "Education", href: "#ventures" },
      { label: "Hospitality", href: "#ventures" },
      { label: "Technology", href: "#ventures" },
    ],
  },
  {
    label: "Our Impact",
    href: "#impact",
    featured: {
      eyebrow: "Shared Success",
      title: "Progress with purpose",
      text: "Initiatives focused on education, health and community.",
    },
    links: [
      { label: "Foundation", href: "#impact" },
      { label: "Scholarships", href: "#impact" },
      { label: "Community", href: "#impact" },
    ],
  },
];

export default function Navbar({ isLagecyPage = false, isBlogPage = false, isRecognitionPage = false }) {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHomePage = window.location.pathname === "/";
  const resolveHref = (href) => {
    if (!href.startsWith("#")) return href;
    if (isBlogPage) {
      if (href === "#home") return "/";
      if (href === "#news") return "/blog";
      if (href === "#impact") return "/lagecy#foundation";
    }
    if (isRecognitionPage) {
      if (href === "#home") return "/";
      if (href === "#news") return "/blog";
      if (href === "#impact") return "/lagecy#foundation";
    }
    if (isLagecyPage) {
      if (href === "#impact") return "#foundation";
      if (href === "#news") return "/#news";
      if (href === "#home") return "/#home";
      return href;
    }
    return !isHomePage ? `/${href}` : href;
  };

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", mobileOpen);
    return () => document.body.classList.remove("menu-open");
  }, [mobileOpen]);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${activeMenu ? " menu-active" : ""}`}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="nav-container">
        <a className="brand" href={resolveHref("#home")} aria-label="Dr. Nittin K.A. home">
          <span className="brand-mark">NK</span>
          <span className="brand-text">
            <strong>DR. NITTIN K.A.</strong>
            <small>BUILDING GLOBAL LEGACIES</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {menus.map((menu) => (
            <div
              className="nav-item"
              key={menu.label}
              onMouseEnter={() => setActiveMenu(menu)}
            >
              <a href={resolveHref(menu.href)} onFocus={() => setActiveMenu(menu)}>
                {menu.label}
                <span className="nav-chevron" aria-hidden="true" />
              </a>
            </div>
          ))}
          <a className="nav-item nav-link" href={resolveHref("#news")}>Latest News</a>
          <a className="nav-item nav-link" href="/recognition">Recognition</a>
          {/* <a className="nav-item nav-link" href={resolveHref("#contact")}>Contact</a> */}
        </nav>

        <div className="nav-actions">
          <button
            className={`menu-button${mobileOpen ? " is-open" : ""}`}
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {activeMenu && (
        <div className="mega-menu" onMouseEnter={() => setActiveMenu(activeMenu)}>
          <div className="mega-inner">
            <div className="mega-feature">
              <small>{activeMenu.featured.eyebrow}</small>
              <h2>{activeMenu.featured.title}</h2>
              <p>{activeMenu.featured.text}</p>
            </div>
            <div className="mega-links">
              {activeMenu.links.map((link) => (
                <a href={resolveHref(link.href)} key={link.label} onClick={() => setActiveMenu(null)}>
                  {link.label}
                  <span aria-hidden="true">›</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <nav className={`mobile-nav${mobileOpen ? " is-open" : ""}`} aria-label="Mobile navigation">
        {menus.map((menu) => (
          <a href={resolveHref(menu.href)} key={menu.label} onClick={() => setMobileOpen(false)}>
            {menu.label}<span aria-hidden="true">›</span>
          </a>
        ))}
        <a href={resolveHref("#news")} onClick={() => setMobileOpen(false)}>Latest News<span aria-hidden="true">›</span></a>
        <a href="/recognition" onClick={() => setMobileOpen(false)}>Recognition<span aria-hidden="true">›</span></a>
        {/* <a href={resolveHref("#contact")} onClick={() => setMobileOpen(false)}>Contact<span aria-hidden="true">›</span></a> */}
      </nav>
    </header>
  );
}
