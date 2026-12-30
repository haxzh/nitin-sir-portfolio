// "use client";

// import { usePathname } from "next/navigation";
// import { useEffect, useState } from "react";
// import styles from "./page.module.css";

// const menus = [
//   {
//     label: "Who We Are",
//     href: "#profile",
//     featured: {
//       eyebrow: "Our Purpose",
//       title: "Building global legacies",
//       text: "Creating long-term value through leadership, integrity and opportunity.",
//     },
//     columns: [
//       {
//         links: [
//           { label: "Purpose Led", href: "#profile" },
//           { label: "Performance Driven", href: "#profile" },
//           { label: "Future Ready", href: "#profile" },
//         ],
//       },
//       {
//         links: [
//           { label: "Leadership", href: "#profile" },
//           { label: "Our History", href: "#profile" },
//           { label: "Recognition", href: "/recognition" },
//         ],
//       },
//     ],
//   },
//   {
//     label: "What We Do",
//     href: "#ventures",
//     featured: {
//       eyebrow: "Key Facts",
//       title: "20+",
//       text: "Ventures and opportunities",
//     },
//     columns: [
//       {
//         heading: "Industries",
//         links: [
//           { label: "Real Estate", href: "#ventures" },
//           { label: "Education", href: "#ventures" },
//           { label: "Hospitality", href: "#ventures" },
//           { label: "Financial Services", href: "#ventures" },
//           { label: "Technology", href: "#ventures" },
//         ],
//       },
//     ],
//   },
//   {
//     label: "Our Legacy",
//     href: "/legacy",
//   },
// ];

// export default function Navbar({
//   islegacyPage = false,
//   isBlogPage = false,
//   isRecognitionPage = false,
// }) {
//   const pathname = usePathname();
//   const [activeMenu, setActiveMenu] = useState(null);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const isHomePage = pathname === "/";

//   const resolveHref = (href) => {
//     if (!href.startsWith("#")) return href;
//     if (isBlogPage || isRecognitionPage) {
//       if (href === "#home") return "/";
//       if (href === "#news") return "/latest-news";
//       if (href === "#impact") return "/legacy#foundation";
//     }
//     if (islegacyPage) {
//       if (href === "#impact") return "#foundation";
//       if (href === "#news") return "/#news";
//       if (href === "#home") return "/#home";
//       return href;
//     }
//     return isHomePage ? href : `/${href}`;
//   };

//   useEffect(() => {
//     const update = () => setScrolled(window.scrollY > 20);
//     update();
//     window.addEventListener("scroll", update, { passive: true });
//     return () => window.removeEventListener("scroll", update);
//   }, []);

//   useEffect(() => {
//     document.body.classList.toggle("menu-open", mobileOpen);
//     return () => document.body.classList.remove("menu-open");
//   }, [mobileOpen]);

//   return (
//     <header
//       className={`${styles.siteHeader}${scrolled ? ` ${styles.isScrolled}` : ""}${activeMenu ? ` ${styles.menuActive}` : ""}`}
//       onMouseLeave={() => setActiveMenu(null)}
//     >
//       <div className={styles.navContainer}>
//         <a className={styles.brand} href={resolveHref("#home")} aria-label="Dr. Nittin K.A. home">
//           <span className={styles.brandMark}>NK</span>
//           <span className={styles.brandText}>
//             <strong>DR. NITTIN K.A.</strong>
//             <small>BUILDING GLOBAL LEGACIES</small>
//           </span>
//         </a>

//         <nav className={styles.desktopNav} aria-label="Primary navigation">
//           {menus.map((menu) => (
//             <div
//               className={styles.navItem}
//               key={menu.label}
//               onMouseEnter={() => setActiveMenu(menu.columns ? menu : null)}
//             >
//               <a
//                 href={resolveHref(menu.href)}
//                 onFocus={() => setActiveMenu(menu.columns ? menu : null)}
//               >
//                 {menu.label}
//                 <span className={styles.navChevron} aria-hidden="true" />
//               </a>
//             </div>
//           ))}
//           <a className={`${styles.navItem} ${styles.navLink}`} href={resolveHref("#news")}>Latest News</a>
//           <a className={`${styles.navItem} ${styles.navLink}`} href="/recognition">Recognition</a>
//         </nav>

//         <div className={styles.navActions}>
//           <button
//             className={`${styles.menuButton}${mobileOpen ? ` ${styles.isOpen}` : ""}`}
//             type="button"
//             aria-label={mobileOpen ? "Close menu" : "Open menu"}
//             aria-expanded={mobileOpen}
//             onClick={() => setMobileOpen((open) => !open)}
//           >
//             <span />
//             <span />
//             <span />
//           </button>
//         </div>
//       </div>

//       {activeMenu && (
//         <div className={styles.megaMenu} onMouseEnter={() => setActiveMenu(activeMenu)}>
//           <div className={styles.megaInner}>
//             <div className={styles.megaFeature}>
//               <small>{activeMenu.featured.eyebrow}</small>
//               <h2 className={activeMenu.featured.title === "20+" ? styles.megaFeatureGold : ""}>
//                 {activeMenu.featured.title}
//               </h2>
//               <p>{activeMenu.featured.text}</p>
//             </div>
//             <div className={`${styles.megaColumns}${activeMenu.columns.length === 1 ? ` ${styles.oneColumn}` : ""}`}>
//               {activeMenu.columns.map((column, columnIndex) => (
//                 <div className={styles.megaColumn} key={column.heading || columnIndex}>
//                   {column.heading && <h3>{column.heading}</h3>}
//                   {column.links.map((link) => (
//                     <a
//                       href={resolveHref(link.href)}
//                       key={link.label}
//                       onClick={() => setActiveMenu(null)}
//                     >
//                       {link.label}
//                       <span aria-hidden="true">›</span>
//                     </a>
//                   ))}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       <nav className={`${styles.mobileNav}${mobileOpen ? ` ${styles.isOpen}` : ""}`} aria-label="Mobile navigation">
//         {menus.map((menu) => (
//           <a href={resolveHref(menu.href)} key={menu.label} onClick={() => setMobileOpen(false)}>
//             {menu.label}<span aria-hidden="true">›</span>
//           </a>
//         ))}
//         <a href={resolveHref("#news")} onClick={() => setMobileOpen(false)}>
//           Latest News<span aria-hidden="true">›</span>
//         </a>
//         <a href="/recognition" onClick={() => setMobileOpen(false)}>
//           Recognition<span aria-hidden="true">›</span>
//         </a>
//       </nav>
//     </header>
//   );
// }


"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./page.module.css";

// Dropdown layout only. Colours come from your existing page.module.css.
const megaCss = `
.nk-active {
  box-shadow: inset 0 -3px 0 currentColor;
}

.nk-menu.nk-menu {
  padding: 0;
}

.nk-inner {
  display: grid;
  grid-template-columns: 54% 46%;
  width: 100%;
  min-height: 310px;
  border-top: 1px solid color-mix(in srgb, currentColor 15%, transparent);
}

.nk-menu .nk-feature {
  display: block;
  margin: 0;
  border: 0;
  padding: 48px 60px 48px max(24px, calc((100vw - 1200px) / 2));
  text-align: left;
}

.nk-menu .nk-feature h2 {
  margin: 0 0 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid color-mix(in srgb, currentColor 16%, transparent);
  font-size: 1.6rem;
  letter-spacing: 0.04em;
}

.nk-menu .nk-feature p {
  margin: 0 0 18px;
  max-width: 440px;
  font-size: 1.05rem;
  line-height: 1.5;
}

.nk-facts {
  margin: 0;
  padding: 0;
  list-style: none;
}

.nk-facts li {
  display: grid;
  grid-template-columns: 140px 1fr;
  align-items: center;
  padding: 13px 0;
}

.nk-facts li + li {
  border-top: 1px solid color-mix(in srgb, currentColor 12%, transparent);
}

.nk-facts strong {
  font-size: 1.35rem;
}

.nk-panel {
  display: flex;
  align-items: flex-start;
  padding: 48px 40px 48px 60px;
  background: color-mix(in srgb, currentColor 4%, transparent);
}

.nk-menu .nk-column {
  display: flex;
  flex-direction: column;
  gap: 22px;
  width: 225px;
  margin: 0;
  padding: 0 28px;
  border: 0;
}

.nk-menu .nk-column:first-child {
  padding-left: 0;
}

.nk-menu .nk-column + .nk-column {
  border-left: 2px solid color-mix(in srgb, currentColor 14%, transparent);
}

.nk-menu .nk-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin: 0;
  padding: 0 0 18px;
  border: 0;
  border-bottom: 2px solid color-mix(in srgb, currentColor 16%, transparent);
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.nk-menu .nk-link:hover,
.nk-menu .nk-link:focus-visible {
  border-bottom-color: currentColor;
}

.nk-menu .nk-link span {
  font-size: 1.5rem;
  line-height: 1;
}
`;

const menus = [
  {
    label: "Who We Are",
    href: "#profile",
    featured: {
      eyebrow: "Our Purpose",
      text: "Creating long-term value through leadership, integrity and opportunity.",
      tagline: "Building global legacies",
    },
    columns: [
      [
        { label: "Leadership", href: "/leadership" },
        { label: "Legacy", href: "/legacy" },
        { label: "Foundation", href: "/foundation" },
        // { label: "Future Ready", href: "#profile" },
      ],
      // [
      //   { label: "Leadership", href: "#profile" },
      //   { label: "Our History", href: "#profile" },
      //   { label: "Recognition", href: "/recognition" },
      // ],
    ],
  },
  {
    label: "What We Do",
    href: "#ventures",
    featured: {
      eyebrow: "Key Facts",
      facts: [
        { value: "20+", label: "Ventures and opportunities" },
        { value: "5", label: "Industries" },
      ],
    },
    columns: [
      [
        {
          label: "Industries",
          children: [
            { label: "Real Estate", href: "https://www.onexdevelopment.com/" },
            { label: "Education", href: "http://campusseat.com/" },
            { label: "Hospitality", href: "https://sevenseashotel.com/" },
            { label: "Financial Services", href: "https://onestockacademy.com/" },
            { label: "Consulting", href: "https://www.onexholding.com/" },
            { label: "Events & Experiences", href: "https://onexeventz.com/" },
          ],
        },
        {
          label: "Our Brands",
          href: "/our-brands",
        },
        {
          label: "Global Presence",
          href: "/global-presence",
        }
      ],
    ],
  },
  // {
  //   label: "Our Legacy",
  //   href: "/legacy",
  // },
];

export default function Navbar({
  islegacyPage = false,
  isBlogPage = false,
  isRecognitionPage = false,
}) {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState(null);
  const [openSub, setOpenSub] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHomePage = pathname === "/";

  const resolveHref = (href) => {
    if (!href.startsWith("#")) return href;
    if (isBlogPage || isRecognitionPage) {
      if (href === "#home") return "/";
      if (href === "#news") return "/latest-news";
      if (href === "#impact") return "/legacy#foundation";
    }
    if (islegacyPage) {
      if (href === "#impact") return "#foundation";
      if (href === "#news") return "/#news";
      if (href === "#home") return "/#home";
      return href;
    }
    return isHomePage ? href : `/${href}`;
  };

  const showMenu = (menu) => {
    setActiveMenu(menu.columns ? menu : null);
    setOpenSub(null);
  };

  const closeMenu = () => {
    setActiveMenu(null);
    setOpenSub(null);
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

  const subLinks = activeMenu?.columns
    .flat()
    .find((item) => item.label === openSub)?.children;

  return (
    <header
      className={`${styles.siteHeader}${scrolled ? ` ${styles.isScrolled}` : ""}${activeMenu ? ` ${styles.menuActive}` : ""}`}
      onMouseLeave={closeMenu}
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <style>{megaCss}</style>

      <div className={styles.navContainer}>
        <a className={styles.brand} href={resolveHref("#home")} aria-label="Dr. Nittin K.A. home">
          <span className={styles.brandMark}>NK</span>
          <span className={styles.brandText}>
            <strong>DR. NITTIN K.A.</strong>
            <small>BUILDING GLOBAL LEGACIES</small>
          </span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {menus.map((menu) => (
            <div
              className={`${styles.navItem}${activeMenu === menu ? " nk-active" : ""}`}
              key={menu.label}
              onMouseEnter={() => showMenu(menu)}
            >
              <a href={resolveHref(menu.href)} onFocus={() => showMenu(menu)}>
                {menu.label}
                <span className={styles.navChevron} aria-hidden="true" />
              </a>
            </div>
          ))}
          <a className={`${styles.navItem} ${styles.navLink}`} href={resolveHref("/latest-news")} onMouseEnter={closeMenu}>
            Latest News
          </a>
          <a className={`${styles.navItem} ${styles.navLink}`} href={resolveHref("/recognition")} onMouseEnter={closeMenu}>
            Recognition
          </a>
        </nav>

        <div className={styles.navActions}>
          <button
            className={`${styles.menuButton}${mobileOpen ? ` ${styles.isOpen}` : ""}`}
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
        <div className={`${styles.megaMenu} nk-menu`}>
          <div className="nk-inner">
            <div className={`${styles.megaFeature} nk-feature`}>
              <h2>{activeMenu.featured.eyebrow}</h2>

              {activeMenu.featured.facts ? (
                <ul className="nk-facts">
                  {activeMenu.featured.facts.map((fact) => (
                    <li key={fact.label}>
                      <strong className={styles.megaFeatureGold}>{fact.value}</strong>
                      <span>{fact.label}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <>
                  <p>{activeMenu.featured.text}</p>
                  <p>{activeMenu.featured.tagline}</p>
                </>
              )}
            </div>

            <div className="nk-panel">
              {activeMenu.columns.map((column, index) => (
                <div className={`${styles.megaColumn} nk-column`} key={index}>
                  {column.map((item) =>
                    item.children ? (
                      <button
                        type="button"
                        className="nk-link"
                        key={item.label}
                        aria-expanded={openSub === item.label}
                        onMouseEnter={() => setOpenSub(item.label)}
                        onFocus={() => setOpenSub(item.label)}
                        onClick={() => setOpenSub(item.label)}
                      >
                        {item.label}
                        <span aria-hidden="true">›</span>
                      </button>
                    ) : (
                      <a className="nk-link" href={resolveHref(item.href)} key={item.label} onClick={closeMenu}>
                        {item.label}
                      </a>
                    )
                  )}
                </div>
              ))}

              {subLinks && (
                <div className={`${styles.megaColumn} nk-column`}>
                  {subLinks.map((link) => (
                    <a className="nk-link" href={resolveHref(link.href)} key={link.label} onClick={closeMenu}>
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <nav className={`${styles.mobileNav}${mobileOpen ? ` ${styles.isOpen}` : ""}`} aria-label="Mobile navigation">
        {menus.map((menu) => (
          <a href={resolveHref(menu.href)} key={menu.label} onClick={() => setMobileOpen(false)}>
            {menu.label}<span aria-hidden="true">›</span>
          </a>
        ))}
        <a href={resolveHref("/latest-news")} onClick={() => setMobileOpen(false)}>
          Latest News<span aria-hidden="true">›</span>
        </a>
        <a href={resolveHref("/recognition")} onClick={() => setMobileOpen(false)}>
          Recognition<span aria-hidden="true">›</span>
        </a>
      </nav>
    </header>
  );
}