import { useState, useEffect, useRef } from "react";

const projects = [
  {
    id: "01",
    name: "Joseph J Cruz",
    nameBreak: ["Joseph", "J Cruz"],
    type: "Personal Brand · Portfolio",
    desc: "A professional personal brand website designed to establish credibility, showcase expertise, and create a strong digital presence through a clean and modern user experience.",
    url: "josephjcruz.com",
    href: "https://www.josephjcruz.com/",
  },
  {
    id: "02",
    name: "SVEM",
    nameBreak: ["SVEM"],
    type: "Business Website · Brand",
    desc: "A business-focused website developed to communicate services, strengthen brand identity, and provide visitors with a seamless browsing experience across all devices.",
    url: "svem.in",
    href: "https://svem.in/",
  },
  {
    id: "03",
    name: "Snekaram Hospital",
    nameBreak: ["Snekaram", "Hospital"],
    type: "Healthcare · Responsive",
    desc: "A healthcare website built to improve accessibility, provide essential information to patients, and deliver a trustworthy digital experience through a structured and responsive design.",
    url: "snekaramhospital.com",
    href: "https://www.snekaramhospital.com/",
  },
];

const MARQUEE_ITEMS = [
  "REAL PROJECTS", "REAL RESULTS", "PERFORMANCE FOCUSED",
  "BUSINESS DRIVEN", "CLEAN CODE",
];

function ArrowIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
      <path
        d="M1 11L11 1M11 1H4M11 1V8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SelectedWork() {
  const [openIndex, setOpenIndex] = useState(0);
  const marqueeRef = useRef(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? -1 : i);

  // Duplicate marquee items for seamless loop
  const marqueeContent = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500&family=DM+Serif+Display:ital@0;1&display=swap');

        .sw-section {
          background: #090909;
          color: #fff;
          font-family: 'Inter', sans-serif;
          padding: 5rem 0 0;
          overflow: hidden;
        }

        /* ── INTRO ── */
        .sw-intro {
          padding: 0 4rem 3rem;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 2rem;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .sw-label {
          font-size: .6rem;
          letter-spacing: .3em;
          text-transform: uppercase;
          color: rgba(255,255,255,.32);
          font-weight: 400;
          padding-top: .35rem;
          white-space: nowrap;
        }
        .sw-headline {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3rem, 6.5vw, 6rem);
          line-height: .92;
          letter-spacing: .02em;
          color: #fff;
          flex: 1;
          text-align: center;
          margin: 0;
        }
        .sw-subtext {
          font-size: .75rem;
          line-height: 1.8;
          color: rgba(255,255,255,.38);
          font-weight: 300;
          max-width: 200px;
          text-align: right;
          padding-top: .35rem;
        }

        /* ── MARQUEE ── */
        .sw-marquee-wrap {
          overflow: hidden;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: .8rem 0;
          background: rgba(255,255,255,.012);
        }
        .sw-marquee-track {
          display: flex;
          animation: swMarquee 18s linear infinite;
          white-space: nowrap;
        }
        .sw-marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 1.5rem;
          padding-right: 2.5rem;
          font-family: 'Bebas Neue', sans-serif;
          font-size: .95rem;
          letter-spacing: .12em;
          color: rgba(255,255,255,.15);
        }
        .sw-marquee-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #C8102E;
          flex-shrink: 0;
        }
        @keyframes swMarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        /* ── STRIP ── */
        .sw-strip {
          display: flex;
          height: 72px;
          cursor: pointer;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          overflow: hidden;
          transition: height 0.72s cubic-bezier(0.76, 0, 0.24, 1);
          position: relative;
        }
        .sw-strip.sw-open { height: 480px; }

        /* Number column */
        .sw-num {
          width: 68px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: .15rem;
          background: #090909;
          border-right: 1px solid rgba(255,255,255,0.08);
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.35rem;
          letter-spacing: .05em;
          color: rgba(255,255,255,.2);
          transition: color .4s, background .4s;
          z-index: 2;
        }
        .sw-strip.sw-open .sw-num {
          background: #8B0B1F;
          color: rgba(255,255,255,.9);
        }
        .sw-strip:not(.sw-open):hover .sw-num {
          color: rgba(255,255,255,.5);
        }
        .sw-num-label {
          font-size: .4rem;
          letter-spacing: .25em;
          text-transform: uppercase;
          color: rgba(255,255,255,.28);
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          opacity: 0;
          transition: opacity .3s;
        }
        .sw-strip.sw-open .sw-num-label { opacity: 1; }

        /* Red panel */
        .sw-red {
          background: #C8102E;
          position: relative;
          overflow: hidden;
          flex: 0 0 40%;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 2.25rem 2.25rem 2.25rem 2rem;
        }
        .sw-red::before {
          content: '';
          position: absolute;
          inset: -100%;
          background: repeating-linear-gradient(
            -48deg,
            transparent 0px, transparent 26px,
            rgba(0,0,0,.07) 26px, rgba(0,0,0,.07) 28px
          );
          animation: swDiag 6s linear infinite;
          z-index: 0;
        }
        @keyframes swDiag {
          from { transform: translate(0,0); }
          to   { transform: translate(58px,58px); }
        }
        .sw-red-circle {
          position: absolute;
          top: -55px;
          right: -55px;
          width: 240px;
          height: 240px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.12);
          animation: swPulse 4s ease-in-out infinite;
          z-index: 0;
        }
        .sw-red-circle::after {
          content: '';
          position: absolute;
          inset: 20px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.07);
          animation: swPulse 4s ease-in-out infinite reverse;
        }
        @keyframes swPulse {
          0%,100% { transform: scale(1); opacity: .6; }
          50%      { transform: scale(1.06); opacity: 1; }
        }
        .sw-ghost-num {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(4.5rem, 8vw, 7rem);
          line-height: .85;
          color: rgba(255,255,255,.1);
          position: absolute;
          top: 1.25rem;
          left: 1.25rem;
          z-index: 1;
          user-select: none;
        }
        .sw-closed-label {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.3rem;
          letter-spacing: .08em;
          color: rgba(255,255,255,.9);
          white-space: nowrap;
          transition: opacity .3s;
          z-index: 1;
        }
        .sw-strip.sw-open .sw-closed-label { opacity: 0; }
        .sw-red-expanded {
          position: relative;
          z-index: 1;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity .5s .25s, transform .5s .25s;
        }
        .sw-strip.sw-open .sw-red-expanded {
          opacity: 1;
          transform: translateY(0);
        }
        .sw-project-name {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(1.6rem, 3vw,  2.5rem);
          font-weight: 400;
          line-height: 1.05;
          color: #fff;
          margin-bottom: .6rem;
          font-style: italic;
        }
        .sw-project-type {
          font-size: .58rem;
          letter-spacing: .2em;
          text-transform: uppercase;
          color: rgba(255,255,255,.52);
          font-weight: 400;
        }

        /* White panel */
        .sw-white {
          background: #F5F2EE;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 2.25rem 2.75rem 2.25rem 2.25rem;
          position: relative;
          overflow: hidden;
        }
        .sw-white-closed-name {
          position: absolute;
          top: 50%;
          left: 2.25rem;
          transform: translateY(-50%);
          font-family: 'Inter', sans-serif;
          font-size: .9rem;
          font-weight: 500;
          color: #0A0A0A;
          display: flex;
          align-items: center;
          gap: 1rem;
          transition: opacity .3s;
        }

        .sw-strip:hover .sw-white-closed-name::after { transform: translateX(5px); }
        .sw-strip.sw-open .sw-white-closed-name { opacity: 0; pointer-events: none; }

        /* Floating dots on white side */
        .sw-dots {
          position: absolute;
          top: 0; right: 0;
          width: 150px;
          height: 100%;
          pointer-events: none;
          overflow: hidden;
        }
        .sw-dot {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #C8102E;
          animation: swFloat 5s ease-in-out infinite;
        }
        .sw-dot:nth-child(1){top:15%;right:28px;opacity:.11;animation-delay:0s}
        .sw-dot:nth-child(2){top:32%;right:68px;opacity:.08;animation-delay:1.2s}
        .sw-dot:nth-child(3){top:52%;right:18px;opacity:.14;animation-delay:2.4s}
        .sw-dot:nth-child(4){top:70%;right:52px;opacity:.09;animation-delay:.6s}
        .sw-dot:nth-child(5){top:84%;right:88px;opacity:.07;animation-delay:1.8s}
        @keyframes swFloat {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-12px); }
        }

        .sw-white-expanded {
          opacity: 0;
          transform: translateY(12px);
          transition: opacity .5s .35s, transform .5s .35s;
          display: flex;
          flex-direction: column;
          height: 100%;
          justify-content: space-between;
          position: relative;
          z-index: 1;
        }
        .sw-strip.sw-open .sw-white-expanded {
          opacity: 1;
          transform: translateY(0);
        }
        .sw-white-tag {
          font-size: .57rem;
          letter-spacing: .25em;
          text-transform: uppercase;
          color: #6B6B6B;
          font-weight: 400;
          margin-bottom: 1rem;
        }
        .sw-desc {
          font-size: clamp(.78rem, 1.1vw, .92rem);
          line-height: 1.88;
          color: #2A2A2A;
          font-weight: 300;
          max-width: 440px;
          margin-bottom: 1.5rem;
          flex: 1;
        }
        .sw-link-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(0,0,0,.1);
          padding-top: 1.1rem;
        }
        .sw-url {
          font-size: .63rem;
          color: #6B6B6B;
          letter-spacing: .04em;
          font-weight: 300;
        }
        .sw-cta {
          display: inline-flex;
          align-items: center;
          gap: .5rem;
          background: #090909;
          color: #fff;
          font-size: .62rem;
          letter-spacing: .12em;
          text-transform: uppercase;
          font-weight: 400;
          padding: .6rem 1.3rem;
          text-decoration: none;
          position: relative;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
          transition: color .3s;
        }
        .sw-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #C8102E;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .4s cubic-bezier(0.76, 0, 0.24, 1);
        }
        .sw-cta:hover::before { transform: scaleX(1); }
        .sw-cta-inner {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: .5rem;
        }
        .sw-cta svg {
          transition: transform .3s;
        }
        .sw-cta:hover svg { transform: translate(3px, -3px); }

        /* ── BOTTOM ── */
        .sw-bottom {
          padding: 3.5rem 4rem 5rem;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 2rem;
          border-top: 1px solid rgba(255,255,255,.06);
        }
        .sw-bottom-text {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(1.1rem, 2vw, 1.7rem);
          font-weight: 400;
          line-height: 1.55;
          color: rgba(255,255,255,.48);
          max-width: 560px;
          font-style: italic;
          margin: 0;
        }
        .sw-bottom-text em {
          color: #fff;
          font-style: normal;
        }
        .sw-tally {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 5rem;
          line-height: 1;
          color: rgba(255,255,255,.05);
          letter-spacing: .02em;
          white-space: nowrap;
          flex-shrink: 0;
          user-select: none;
        }

        @media (max-width: 768px) {
          .sw-intro { padding: 0 1.5rem 2rem; flex-direction: column; gap: 1rem; }
          .sw-headline { text-align: left; }
          .sw-subtext { text-align: left; max-width: 100%; }
          .sw-strip.sw-open { height: 560px; }
          .sw-red { flex: 0 0 38%; padding: 1.5rem 1.25rem; }
          .sw-white { padding: 1.5rem; }
          .sw-bottom { padding: 2.5rem 1.5rem 3.5rem; flex-direction: column; align-items: flex-start; gap: 1.5rem; }
          .sw-tally { display: none; }
        }

        @media (max-width: 768px) {
         .sw-link-row {
         flex-direction: column;
         align-items: flex-start;
         gap: 1rem;
            }

         .sw-cta {
         width: 100%;
         justify-content: center;
            }

            }

      `}</style>

      <section className="sw-section" aria-label="Selected Work">

        {/* Intro */}
        <div className="sw-intro">
          <span className="sw-label">Selected Work</span>
          <h2 className="sw-headline">REAL PROJECTS.<br />REAL RESULTS.</h2>
          <p className="sw-subtext">
            A selection of websites built with a focus on performance, usability, and business impact.
          </p>
        </div>

        {/* Marquee */}
        <div className="sw-marquee-wrap" aria-hidden="true">
          <div className="sw-marquee-track" ref={marqueeRef}>
            {marqueeContent.map((text, i) => (
              <span className="sw-marquee-item" key={i}>
                <span className="sw-marquee-dot" />
                {text}
              </span>
            ))}
          </div>
        </div>

        {/* Project Strips */}
        <div role="list">
          {projects.map((p, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={p.id}
                role="listitem"
                className={`sw-strip${isOpen ? " sw-open" : ""}`}
                onClick={() => toggle(i)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(i); } }}
                tabIndex={0}
                aria-expanded={isOpen}
              >
                {/* Number column */}
                <div className="sw-num">
                  {p.id}
                  <span className="sw-num-label">Project</span>
                </div>

                {/* Red panel */}
                <div className="sw-red">
                  <div className="sw-red-circle" />
                  <span className="sw-ghost-num">{p.id}</span>
                  <span className="sw-closed-label">{p.name}</span>
                  <div className="sw-red-expanded">
                    <div className="sw-project-name">
                      {p.nameBreak.map((line, li) => (
                        <span key={li}>{line}{li < p.nameBreak.length - 1 && <br />}</span>
                      ))}
                    </div>
                    <div className="sw-project-type">{p.type}</div>
                  </div>
                </div>

                {/* White panel */}
                <div className="sw-white">
                  <div className="sw-dots">
                    {[...Array(5)].map((_, di) => <div className="sw-dot" key={di} />)}
                  </div>
                  <span className="sw-white-closed-name">{p.name}</span>
                  <div className="sw-white-expanded">
                    <div>
                      <p className="sw-white-tag">{p.id} — {p.type.split("·")[0].trim()}</p>
                      <p className="sw-desc">{p.desc}</p>
                    </div>
                    <div className="sw-link-row">
                      <span className="sw-url">{p.url}</span>
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sw-cta"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span className="sw-cta-inner">
                          View Live Site <ArrowIcon />
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom */}
        <div className="sw-bottom">
          <p className="sw-bottom-text">
            Every project is an opportunity to{" "}
            <em>solve problems,</em> improve experiences, and create{" "}
            <em>meaningful value</em> through technology.
          </p>
          <div className="sw-tally" aria-hidden="true">03</div>
        </div>

      </section>
    </>
  );
}