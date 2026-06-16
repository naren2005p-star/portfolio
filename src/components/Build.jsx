import { useEffect, useRef, useState } from "react";

const services = [
  {
    id: 1,
    tag: "01 — Business Websites",
    title: "Business Websites",
    description:
      "Modern, responsive websites designed to establish a strong online presence.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1600&auto=format&fit=crop&q=80",
    accent: "#C8A96E",
  },
  {
    id: 2,
    tag: "02 — Web Applications",
    title: "Web Applications",
    description:
      "Custom applications with dashboards, workflows, and business logic.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&auto=format&fit=crop&q=80",
    accent: "#6E9EC8",
  },
  {
    id: 3,
    tag: "03 — SaaS Products",
    title: "SaaS Products",
    description:
      "Scalable software solutions built for growth and long-term value.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&auto=format&fit=crop&q=80",
    accent: "#6EC8A0",
  },
  {
    id: 4,
    tag: "04 — SEO Optimization",
    title: "SEO Optimization",
    description:
      "Performance-focused websites designed for visibility and reach.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&auto=format&fit=crop&q=80",
    accent: "#C86E8A",
  },
];

export default function WhatIBuild() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [panelProgress, setPanelProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.offsetHeight;
      const scrolled = -rect.top;
      const panelHeight = sectionHeight / services.length;

      if (scrolled < 0 || scrolled > sectionHeight) {
        setIsVisible(false);
        return;
      }

      setIsVisible(true);
      const rawIndex = scrolled / panelHeight;
      const index = Math.min(Math.floor(rawIndex), services.length - 1);
      const progress = rawIndex - Math.floor(rawIndex);

      setActiveIndex(index);
      setPanelProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const current = services[activeIndex];
  const next = services[Math.min(activeIndex + 1, services.length - 1)];
  const imageScale = 1 + panelProgress * 0.12;

  // Content transitions: fade out current, fade in next
  const isTransitioning = panelProgress > 0.75;
  const contentOpacity = isTransitioning
    ? 1 - (panelProgress - 0.75) * 4
    : panelProgress < 0.12
    ? panelProgress / 0.12
    : 1;
  const displayService = isTransitioning && activeIndex < services.length - 1
    ? next
    : current;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Inter:wght@300;400&display=swap');

        .wib-section {
          position: relative;
          height: calc(100vh * 5);
          font-family: 'Inter', sans-serif;
        }

        .wib-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
        }

        .wib-bg {
          position: absolute;
          inset: 0;
          will-change: transform;
          transition: transform 0.08s linear;
        }

        .wib-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .wib-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(0, 0, 0, 0.78) 0%,
            rgba(0, 0, 0, 0.45) 60%,
            rgba(0, 0, 0, 0.3) 100%
          );
        }

        .wib-layout {
          position: absolute;
          inset: 0;
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr;
        }

        .wib-left {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 3rem 3.5rem;
        }

        .wib-header {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .wib-eyebrow {
          font-size: 0.65rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.45);
          font-weight: 400;
        }

        .wib-section-label {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.5rem, 4vw, 3.5rem);
          font-weight: 300;
          color: #ffffff;
          line-height: 1.05;
          letter-spacing: -0.01em;
        }

        .wib-section-label span {
          font-style: italic;
          font-weight: 400;
        }

        .wib-nav {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .wib-nav-dot {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: default;
        }

        .wib-nav-line {
          height: 1px;
          background: rgba(255,255,255,0.2);
          transition: width 0.5s ease, background 0.5s ease;
        }

        .wib-nav-dot.active .wib-nav-line {
          background: #fff;
        }

        .wib-nav-label {
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          transition: color 0.4s ease;
          font-weight: 300;
        }

        .wib-nav-dot.active .wib-nav-label {
          color: rgba(255,255,255,0.85);
        }

        .wib-right {
          display: flex;
          align-items: flex-end;
          justify-content: flex-start;
          padding: 3rem 3.5rem 4rem 2rem;
        }

        .wib-content {
          max-width: 420px;
          transition: opacity 0.15s ease;
        }

        .wib-tag {
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-weight: 400;
          margin-bottom: 1.25rem;
          transition: color 0.4s ease;
        }

        .wib-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3rem, 5.5vw, 5rem);
          font-weight: 300;
          color: #ffffff;
          line-height: 0.95;
          letter-spacing: -0.02em;
          margin-bottom: 1.5rem;
        }

        .wib-desc {
          font-size: 0.875rem;
          line-height: 1.75;
          color: rgba(255,255,255,0.6);
          font-weight: 300;
          max-width: 320px;
          margin-bottom: 2rem;
        }

        .wib-arrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.45);
          border-bottom: 1px solid rgba(255,255,255,0.2);
          padding-bottom: 0.1rem;
          font-weight: 400;
          cursor: pointer;
          transition: color 0.3s;
        }

        .wib-progress-bar {
          position: absolute;
          left: 0;
          bottom: 0;
          height: 2px;
          background: rgba(255,255,255,0.15);
          width: 100%;
        }

        .wib-progress-fill {
          height: 100%;
          transition: width 0.08s linear, background 0.4s ease;
        }

        .wib-count {
          position: absolute;
          right: 3.5rem;
          top: 3rem;
          font-family: 'Cormorant Garamond', serif;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.3);
          letter-spacing: 0.1em;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .wib-count-current {
          font-size: 1.5rem;
          font-weight: 300;
          color: rgba(255,255,255,0.85);
          line-height: 1;
        }

        @media (max-width: 768px) {
          .wib-layout {
            grid-template-columns: 1fr;
            grid-template-rows: auto 1fr;
          }
          .wib-left {
            padding: 2rem 1.5rem 1rem;
            flex-direction: row;
            align-items: flex-start;
            justify-content: space-between;
          }
          .wib-nav { display: none; }
          .wib-right {
            padding: 1rem 1.5rem 3rem;
            align-items: flex-end;
          }
          .wib-count {
            right: 1.5rem;
            top: 2rem;
          }
        }
      `}</style>
      <section ref={sectionRef} className="work-section" id="work"></section>
      <section ref={sectionRef} className="wib-section">
        <div className="wib-sticky">

          {/* Background image layer — one per service, cross-fade */}
          {services.map((s, i) => {
            const isActive = i === activeIndex;
            const isNext = i === activeIndex + 1 && isTransitioning;
            const bgOpacity = isActive
              ? isTransitioning ? 1 - (panelProgress - 0.75) * 4 : 1
              : isNext ? (panelProgress - 0.75) * 4
              : 0;
            const scale = isActive ? imageScale : 1;

            return (
              <div
                key={s.id}
                className="wib-bg"
                style={{
                  opacity: bgOpacity,
                  transform: `scale(${scale})`,
                  zIndex: isActive ? 1 : isNext ? 2 : 0,
                }}
              >
                <img src={s.image} alt={s.title} />
              </div>
            );
          })}

          <div className="wib-overlay" style={{ zIndex: 3 }} />

          <div className="wib-layout" style={{ zIndex: 4 }}>

            {/* LEFT — Section header + nav */}
            <div className="wib-left">
              <div className="wib-header">
                <p className="wib-eyebrow">What I Build</p>
                <h2 className="wib-section-label">
                  From business<br />
                  websites to <span>scalable</span><br />
                  applications.
                </h2>
              </div>

              <nav className="wib-nav" aria-label="Services">
                {services.map((s, i) => (
                  <div
                    key={s.id}
                    className={`wib-nav-dot ${i === activeIndex ? "active" : ""}`}
                  >
                    <div
                      className="wib-nav-line"
                      style={{ width: i === activeIndex ? 40 : 16 }}
                    />
                    <span className="wib-nav-label">{s.title}</span>
                  </div>
                ))}
              </nav>
            </div>

            {/* RIGHT — Active content */}
            <div className="wib-right">
              <div
                className="wib-content"
                style={{ opacity: contentOpacity }}
              >
                <p
                  className="wib-tag"
                  style={{ color: displayService.accent }}
                >
                  {displayService.tag}
                </p>
                <h3 className="wib-title">{displayService.title}</h3>
                <p className="wib-desc">{displayService.description}</p>
                {/* <span className="wib-arrow">
                  View work &nbsp;→
                </span> */}
              </div>
            </div>

          </div>

          {/* Counter */}
          <div className="wib-count" style={{ zIndex: 5 }}>
            <span className="wib-count-current">0{activeIndex + 1}</span>
            <span>/ 0{services.length}</span>
          </div>

          {/* Bottom progress bar */}
          <div className="wib-progress-bar" style={{ zIndex: 5 }}>
            <div
              className="wib-progress-fill"
              style={{
                width: `${((activeIndex + panelProgress) / services.length) * 100}%`,
                background: current.accent,
              }}
            />
          </div>

        </div>
      </section>
    </>
  );
}