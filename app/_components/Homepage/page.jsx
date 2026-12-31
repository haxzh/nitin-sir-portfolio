"use client";

import { useEffect, useRef, useState } from "react";
import businessAreas from "../../_lib/businessAreas";
import { defaultHomepageContent } from "../../_lib/homepage-content";

// import banner1 from "../../_assets/Image/banner1.png";

const newsStories = [
  {
    category: "REAL ESTATE",
    title: "Building future-ready communities",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
  },
  {
    category: "EDUCATION",
    title: "Skills and learning for what comes next",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85",
  },
  {
    category: "GLOBAL BUSINESS",
    title: "Creating opportunity through connection",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
  },
];

const latestNewsStories = [
  {
    category: "INNOVATION",
    title: "Turning bold ideas into meaningful progress",
    date: "23 December 2026",
    dateTime: "2026-12-23",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85",
    alt: "Technology components in close-up",
  },
  {
    category: "BUSINESS",
    title: "Building enduring value across our businesses",
    date: "21 December 2026",
    dateTime: "2026-12-21",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
    alt: "Modern business district buildings",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [homepageContent, setHomepageContent] = useState(defaultHomepageContent);
  const businessGridRef = useRef(null);
  const awardsSectionRef = useRef(null);
  const awardsTrackRef = useRef(null);
  const futureReadyGridRef = useRef(null);
  const latestNewsGridRef = useRef(null);
  const slides = homepageContent.slides;
  const displayedSlideIndex = slides.length ? Math.min(activeSlide, slides.length - 1) : 0;
  const displayedSlide = slides[displayedSlideIndex] || defaultHomepageContent.slides[0];

  useEffect(() => {
    let active = true;
    fetch("/api/homepage")
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load homepage content.");
        const content = await response.json();
        if (active) setHomepageContent(content);
      })
      .catch((error) => {
        console.error("Could not load homepage content:", error);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const grids = [
      businessGridRef.current,
      awardsTrackRef.current,
      futureReadyGridRef.current,
      latestNewsGridRef.current,
    ];
    const cards = [];
    grids.forEach((grid) => {
      if (grid) cards.push(...grid.querySelectorAll(".scroll-reveal-card"));
    });
    if (cards.length === 0) return undefined;

    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -24px 0px" });

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [homepageContent.awards.length]);

  useEffect(() => {
    const section = awardsSectionRef.current;
    const track = awardsTrackRef.current;
    if (!section || !track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let horizontalDistance = 0;
    let animationFrame = 0;

    const updatePosition = () => {
      animationFrame = 0;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const scrollDistance = Math.max(0, section.offsetHeight - window.innerHeight);
      const progress = scrollDistance
        ? Math.min(1, Math.max(0, (window.scrollY - sectionTop) / scrollDistance))
        : 0;

      track.style.transform = `translate3d(${-horizontalDistance * progress}px, 0, 0)`;
    };

    const queuePositionUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updatePosition);
    };

    const measureSection = () => {
      section.classList.add("is-scroll-linked");
      horizontalDistance = Math.max(0, track.scrollWidth - section.clientWidth);
      section.style.height = `${window.innerHeight + horizontalDistance}px`;
      updatePosition();
    };

    const resizeObserver = new ResizeObserver(measureSection);
    resizeObserver.observe(track);
    resizeObserver.observe(section);
    window.addEventListener("scroll", queuePositionUpdate, { passive: true });
    window.addEventListener("resize", measureSection);
    measureSection();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", queuePositionUpdate);
      window.removeEventListener("resize", measureSection);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      section.classList.remove("is-scroll-linked");
      section.style.height = "";
      track.style.transform = "";
    };
  }, []);

  const showSlide = (index) => {
    if (slides.length) setActiveSlide((index + slides.length) % slides.length);
  };

  return (
    <>
      <section className="hero-carousel" aria-label="Featured stories">
        <div className="hero-slides">
          {slides.map((slide, index) => (
            <div
              className={`hero-slide${index === activeSlide ? " is-active" : ""}`}
              key={`${slide.eyebrow}-${index}`}
              aria-hidden={index !== displayedSlideIndex}
            >
              <img src={slide.image} alt={slide.alt} fetchPriority={index === 0 ? "high" : "auto"} />
            </div>
          ))}
        </div>
        <div className="hero-shade" />

        <div className="hero-content" key={displayedSlide.title}>
          <span className="hero-kicker">{displayedSlide.eyebrow}</span>
          <h1>{displayedSlide.title}<br /><em>{displayedSlide.titleAccent}</em></h1>
          <p>{displayedSlide.description}</p>
          <a className="hero-cta" href="#ventures">
            Discover more <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="hero-controls" aria-label="Carousel controls">
          <div className="hero-pagination" aria-label="Choose a slide">
            {slides.map((slide, index) => (
              <button
                type="button"
                key={`${slide.eyebrow}-${index}`}
                className={`hero-dot${index === displayedSlideIndex ? " is-active" : ""}`}
                aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                aria-current={index === displayedSlideIndex ? "true" : undefined}
                onClick={() => showSlide(index)}
              />
            ))}
          </div>
          <span className="hero-counter" aria-hidden="true">
            0{displayedSlideIndex + 1} <i /> 0{slides.length}
          </span>
          <div className="hero-arrows">
            <button type="button" aria-label="Previous slide" onClick={() => showSlide(activeSlide - 1)}>
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" aria-label="Next slide" onClick={() => showSlide(activeSlide + 1)}>
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
        <span className="hero-scroll" aria-hidden="true">SCROLL TO EXPLORE <i /></span>
      </section>

      <section className="chairman-message" id="profile" aria-labelledby="chairman-heading">
        <div className="chairman-copy">
          <span className="chairman-kicker">A MESSAGE FROM THE CHAIRMAN</span>
          <h2 id="chairman-heading">Visionary<br /><em>Leadership</em></h2>
          <p>
            ONEX Group was founded in Canada with a vision to create a globally trusted
            enterprise built on excellence, innovation, and long-term value. Today, we
            proudly operate in more than 10 countries, with a major presence in Canada,
            India, and the UAE.
          </p>
          <div className="chairman-pillars-note">
            Our three core pillars — Real Estate, Education, and Hospitality
          </div>
          <div className="chairman-pillars" aria-label="Our core business pillars">
            <div className="chairman-pillar">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m3 10 9-7 9 7" />
                  <path d="M5 9.5V21h14V9.5" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </span>
              <small>REAL ESTATE</small>
            </div>
            <div className="chairman-pillar">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m2 9 10-5 10 5-10 5L2 9Z" />
                  <path d="M6 11v5c3.5 2.7 8.5 2.7 12 0v-5" />
                  <path d="M22 9v6" />
                </svg>
              </span>
              <small>EDUCATION</small>
            </div>
            <div className="chairman-pillar">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="5" y="3" width="14" height="18" rx="1" />
                  <path d="M9 7h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1m-3 6v-3" />
                </svg>
              </span>
              <small>HOSPITALITY</small>
            </div>
          </div>
        </div>
        <div className="chairman-photo">
          <img
            src={homepageContent.chairman.image}
            alt={homepageContent.chairman.alt}
            loading="lazy"
            decoding="async"
          />
          <div className="chairman-nameplate">
            <strong>Dr. Nittin K.A.</strong>
            <small>COFOUNDER &amp; CEO</small>
          </div>
        </div>
      </section>

      <section className="what-we-do" id="ventures" aria-labelledby="what-we-do-heading">
        <div className="what-we-do-heading">
          <h2 id="what-we-do-heading">WHAT WE DO</h2>
          <p>We bring together businesses and communities to create opportunities, lasting value and a positive impact.</p>
        </div>
        <div className="business-grid" ref={businessGridRef}>
          {businessAreas.map((area, index) => (
            <a
              className="business-card scroll-reveal-card"
              href={area.href}
              aria-label={`Explore ${area.title.trim()}`}
              key={area.title}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <img src={area.image} alt="" loading="lazy" />
              <span>{area.title.trim()}<i aria-hidden="true">↗</i></span>
            </a>
          ))}
        </div>
      </section>

      <section
        className="awards-section"
        id="recognition"
        aria-labelledby="awards-heading"
        ref={awardsSectionRef}
      >
        <div className="awards-inner">
          <div className="awards-viewport">
            <div className="awards-track" ref={awardsTrackRef}>
              <div className="awards-heading">
                <span className="awards-kicker">{homepageContent.awardsSection.eyebrow}</span>
                <h2 id="awards-heading">{homepageContent.awardsSection.heading}</h2>
                <p>{homepageContent.awardsSection.description}</p>
                <span className="awards-scroll-hint">Scroll to explore <i aria-hidden="true">↓</i></span>
              </div>
              {homepageContent.awards.map((award, index) => (
                <article
                  className="award-card scroll-reveal-card"
                  key={`${award.image}-${index}`}
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <img src={award.image} alt={award.title} loading="lazy" draggable="false" />
                  <span>{award.title}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="latest-news-section" id="future-ready" aria-labelledby="future-ready-heading">
        <div className="latest-news-inner">
          <div className="latest-news-heading">
            <h2 id="future-ready-heading">Future Ready</h2>
            <p>Stories, ideas and updates from across our businesses and communities.</p>
          </div>
          <div className="latest-news-grid" ref={futureReadyGridRef}>
            {newsStories.map((story, index) => (
              <a
                className="news-card scroll-reveal-card"
                href=""
                target="_blank"
                rel="noreferrer"
                aria-label={`Read more: ${story.title}`}
                key={story.title}
                style={{ transitionDelay: `${index * 110}ms` }}
              >
                <img src={story.image} alt="" loading="lazy" />
                <span className="news-category">{story.category}</span>
                <div className="news-card-copy">
                  <h3>{story.title}</h3>
                  <span>READ MORE <i aria-hidden="true">↗</i></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="latest-news-section" id="news" aria-labelledby="news-heading">
        <div className="latest-news-inner">
          <div className="latest-news-heading">
            <h2 id="news-heading">Latest News</h2>
          </div>
          <div className="latest-news-feed-grid" ref={latestNewsGridRef}>
            <div className="news-social-feed" aria-label="LinkedIn posts from Dr. Nittin K.A.">
              {homepageContent.linkedinPosts.map((post) => (
                <iframe
                  className="news-linkedin-post"
                  src={`https://www.linkedin.com/embed/feed/update/urn:li:activity:${post.activityId}`}
                  title={post.title}
                  loading="lazy"
                  allowFullScreen
                  scrolling="no"
                  key={post.activityId}
                />
              ))}
            </div>
            <div className="news-featured-feed" aria-label="Featured news stories">
              {latestNewsStories.map((story) => (
                <a
                  className="news-feature-card scroll-reveal-card"
                  href="/latest-news"
                  aria-label={`Read more: ${story.title}`}
                  key={story.title}
                >
                  <img src={story.image} alt={story.alt} loading="lazy" />
                  <div className="news-feature-copy">
                    <span className="news-feature-category">{story.category}</span>
                    <h3>{story.title}</h3>
                    <span className="news-feature-read-more">READ MORE <i aria-hidden="true">↗</i></span>
                    <time dateTime={story.dateTime}>{story.date}</time>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
