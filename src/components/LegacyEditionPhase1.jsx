import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, ExternalLink, Menu, X } from "lucide-react";
import { profile, ventures } from "../data/portfolioData";

const chapters = [
  { number: "01", title: "The Cover", subtitle: "An introduction", href: "#home", ready: true },
  { number: "02", title: "The Profile", subtitle: "The person behind the enterprise", href: "#profile", ready: false },
  { number: "03", title: "Ventures", subtitle: "An index of the ONEX ecosystem", href: "#ventures", ready: true },
  { number: "04", title: "Global Footprint", subtitle: "Markets, hubs and connections", href: "#global", ready: false },
  { number: "05", title: "The Journey", subtitle: "Verified milestones and dates", href: "#journey", ready: false },
  { number: "06", title: "Vision", subtitle: "Principles and direction", href: "#vision", ready: false },
  { number: "07", title: "In Focus", subtitle: "A photographic essay", href: "#in-focus", ready: false },
  { number: "08", title: "Write to Dr. Nittin", subtitle: "Business correspondence", href: "#contact", ready: false },
];

function ContentsMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="legacy-contents"
          role="dialog"
          aria-modal="true"
          aria-label="Table of contents"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div className="contents-topline">
            <span>DR. NITTIN K.A. / THE LEGACY EDITION</span>
            <button type="button" onClick={onClose} aria-label="Close contents">
              CLOSE <X size={17} />
            </button>
          </div>
          <div className="contents-main">
            <div className="contents-title">
              <span>THE EDITION AT A GLANCE</span>
              <h2>Contents<span>.</span></h2>
              <p>A considered portrait of leadership, enterprise and the work behind a global business.</p>
            </div>
            <nav className="contents-list" aria-label="Chapters">
              {chapters.map((chapter) => (
                chapter.ready ? (
                  <a href={chapter.href} key={chapter.number} onClick={onClose}>
                    <span>{chapter.number}</span>
                    <strong>{chapter.title}</strong>
                    <small>{chapter.subtitle}</small>
                    <ArrowUpRight size={17} />
                  </a>
                ) : (
                  <div className="contents-upcoming" key={chapter.number} aria-disabled="true">
                    <span>{chapter.number}</span>
                    <strong>{chapter.title}</strong>
                    <small>{chapter.subtitle}</small>
                    <em>COMING NEXT</em>
                  </div>
                )
              ))}
            </nav>
          </div>
          <div className="contents-bottomline">
            <span>BUSINESS · LEADERSHIP · GLOBAL PERSPECTIVE</span>
            <span>PHASE ONE / COVER + VENTURES</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Masthead() {
  const [contentsOpen, setContentsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div className="legacy-reading-progress" style={{ scaleX: readingProgress }} />
      <header className="legacy-masthead">
        <a className="legacy-wordmark" href="#home" aria-label="Dr. Nittin K.A. — home">
          <span className="legacy-monogram">N<span>K</span></span>
          <span className="legacy-wordmark-text">
            <strong>DR. NITTIN K.A.</strong>
            <small>BUILDING GLOBAL LEGACIES</small>
          </span>
        </a>
        <span className="masthead-edition">A BUSINESS & LEADERSHIP PROFILE</span>
        <button
          className="contents-trigger"
          type="button"
          aria-expanded={contentsOpen}
          aria-haspopup="dialog"
          onClick={() => setContentsOpen(true)}
        >
          CONTENTS <Menu size={16} />
        </button>
      </header>
      <ContentsMenu open={contentsOpen} onClose={() => setContentsOpen(false)} />
    </>
  );
}

function Cover() {
  const reduceMotion = useReducedMotion();
  const textInitial = reduceMotion ? false : { opacity: 0, y: 28 };
  const imageInitial = reduceMotion ? false : { clipPath: "inset(100% 0 0 0)" };

  return (
    <section className="legacy-cover" id="home" aria-labelledby="cover-title">
      <div className="cover-topline">
        <span>THE LEGACY EDITION</span>
        <span>PERSONAL BRAND / 01—08</span>
      </div>

      <div className="cover-composition">
        <div className="cover-side-note">
          <span>ENTREPRENEURSHIP</span>
          <i />
          <span>LEADERSHIP</span>
          <i />
          <span>GLOBAL ENTERPRISE</span>
        </div>

        <motion.div
          className="cover-copy"
          initial={textInitial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="cover-kicker">A PROFILE IN ENTERPRISE</p>
          <h1 id="cover-title"><span>DR. NITTIN</span><em>K.A.</em></h1>
          <div className="cover-subject-rule" />
          <p className="cover-line">Building Global Legacies<span>.</span></p>
          <p className="cover-role">Cofounder & CEO, ONEX Group</p>
          <p className="cover-description">
            A business leader working across real estate, education and hospitality,
            with a global outlook shaped by enterprise and long-term value.
          </p>
        </motion.div>

        <motion.figure
          className="cover-portrait"
          initial={imageInitial}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.05, delay: reduceMotion ? 0 : 0.18, ease: [0.76, 0, 0.24, 1] }}
        >
          <img
            src={profile.portrait}
            alt="Dr. Nittin K.A."
            fetchPriority="high"
          />
          <figcaption>
            <span>01</span>
            <span>DR. NITTIN K.A. / ONEX GROUP</span>
          </figcaption>
        </motion.figure>

        <div className="cover-chapter-index">
          <span className="chapter-index-title">IN THIS EDITION</span>
          <a href="#home"><b>01</b> Cover</a>
          <span><b>02</b> The Profile</span>
          <a href="#ventures"><b>03</b> Ventures</a>
          <span><b>04—08</b> Further chapters</span>
        </div>
      </div>

      <div className="cover-bottomline">
        <span>COFOUNDER & CEO / ONEX GROUP</span>
        <span>GLOBAL PRESENCE · 10+ MARKETS</span>
        <a href="#ventures">TURN THE PAGE <ArrowDown size={13} /></a>
      </div>
    </section>
  );
}

function VenturePreview({ venture, index, mobile = false }) {
  return (
    <div className={mobile ? "venture-mobile-preview" : "venture-feature-preview"}>
      <div className="venture-preview-image">
        <img src={venture.image} alt="" loading="lazy" />
        <span className="image-status">ILLUSTRATIVE IMAGE · REPLACE WITH APPROVED ONEX MEDIA</span>
        <span className="image-index">{String(index + 1).padStart(2, "0")} / {ventures.length}</span>
      </div>
      <div className="venture-preview-caption">
        <span>{venture.category}</span>
        <h3>{venture.name}</h3>
        <p>{venture.description}</p>
        <a href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer">
          EXPLORE ON OFFICIAL WEBSITE <ExternalLink size={13} />
        </a>
      </div>
    </div>
  );
}

function VenturesIndex() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const activeVenture = ventures[activeIndex];

  const selectVenture = (index) => setActiveIndex(index);
  const toggleVenture = (index) => {
    setActiveIndex(index);
    setExpandedIndex((current) => current === index ? null : index);
  };

  return (
    <section className="legacy-ventures" id="ventures" aria-labelledby="ventures-title">
      <div className="ventures-heading-row">
        <div>
          <span className="ventures-kicker">03 / THE ONEX ECOSYSTEM</span>
          <h2 id="ventures-title">A register of<br /><em>enterprise.</em></h2>
        </div>
        <div className="ventures-introduction">
          <p>
            A portfolio of businesses and initiatives presented across the ONEX Group
            ecosystem. Each name opens a closer look at its role and focus.
          </p>
          <span>THE VENTURE INDEX / {String(ventures.length).padStart(2, "0")} ENTRIES</span>
        </div>
      </div>

      <div className="ventures-editorial-layout">
        <ol className="venture-index-list">
          {ventures.map((venture, index) => (
            <li key={venture.name} className={activeIndex === index ? "is-active" : ""}>
              <button
                type="button"
                aria-pressed={activeIndex === index}
                aria-expanded={expandedIndex === index}
                aria-controls={`venture-mobile-${index}`}
                onPointerEnter={() => selectVenture(index)}
                onFocus={() => selectVenture(index)}
                onClick={() => toggleVenture(index)}
              >
                <span className="venture-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="venture-name">{venture.name}</span>
                <span className="venture-category">{venture.category}</span>
                <ArrowUpRight className="venture-row-arrow" size={17} />
              </button>
              <div id={`venture-mobile-${index}`} className={expandedIndex === index ? "venture-mobile-expand is-open" : "venture-mobile-expand"} hidden={expandedIndex !== index}>
                <VenturePreview venture={venture} index={index} mobile />
              </div>
            </li>
          ))}
        </ol>

        <aside className="venture-feature" aria-live="polite" aria-label="Selected venture details">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeVenture.name}
              className="venture-feature-inner"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.28 }}
            >
              <VenturePreview venture={activeVenture} index={activeIndex} />
            </motion.div>
          </AnimatePresence>
          <div className="venture-feature-foot">
            <span>MOVE THROUGH THE INDEX</span>
            <span>HOVER · FOCUS · SELECT</span>
          </div>
        </aside>
      </div>

      <div className="ventures-bottomline">
        <span>ONEX GROUP / STRATEGIC PORTFOLIO</span>
        <a href="https://www.nittinka.com/ventures" target="_blank" rel="noreferrer">
          VIEW THE OFFICIAL VENTURES PAGE <ArrowUpRight size={13} />
        </a>
      </div>
    </section>
  );
}

export default function LegacyEditionPhase1() {
  return (
    <>
      <a className="legacy-skip-link" href="#ventures">Skip to ventures</a>
      <Masthead />
      <main>
        <Cover />
        <VenturesIndex />
      </main>
    </>
  );
}
