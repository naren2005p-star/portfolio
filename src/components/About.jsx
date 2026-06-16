// AboutSection.jsx
import { useEffect, useRef, useState } from "react";

export default function AboutSection() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Progress: 0 when section top hits bottom of viewport, 1 when fully in view
      const progress = Math.min(
        Math.max((windowHeight - rect.top) / (windowHeight + rect.height * 0.3), 0),
        1
      );

      setScrollProgress(progress);
      if (progress > 0.35) setContentVisible(true);
      else setContentVisible(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Clip path: starts as a tiny circle in center, expands to full screen
  const clipSize = Math.min(scrollProgress * 220, 100);
  const clipPath =
    scrollProgress < 0.98
      ? `circle(${clipSize}% at 50% 50%)`
      : "circle(150% at 50% 50%)";

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-black overflow-hidden"
    >
      {/* Dark base layer — visible before reveal */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <span
          className="text-white/5 font-black select-none"
          style={{
            fontSize: "clamp(6rem, 20vw, 18rem)",
            letterSpacing: "-0.04em",
          }}
        >
          02
        </span>
      </div>
      <section ref={sectionRef} className="about-section" id="about"></section>
      {/* Colored reveal layer — clipped by scroll */}
      <div
        className="absolute inset-0 z-10"
        style={{
          clipPath,
          transition: "clip-path 0.05s linear",
          background: "linear-gradient(135deg, #1a0000, #3d0000, #1a0a00)",
        }}
      >
        {/* Background image on top of color */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/images/project1.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 1,
          }}
        />

        {/* Color overlay gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, rgba(180,0,0,0.85) 0%, rgba(100,0,0,0.75) 50%, rgba(255,100,0,0.6) 100%)",
          }}
        />

        {/* Noise grain */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

        {/* Glowing orbs */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: "600px",
            height: "600px",
            top: "-100px",
            right: "-150px",
            background: "radial-gradient(circle, rgba(255,120,0,0.35) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: "500px",
            height: "500px",
            bottom: "-80px",
            left: "-100px",
            background: "radial-gradient(circle, rgba(200,0,0,0.4) 0%, transparent 70%)",

            filter: "blur(80px)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between px-8 md:px-16 py-12">
          {/* Top label */}
          <div
            className="flex items-center gap-3"
            style={{
              opacity: contentVisible ? 1 : 0,
              transform: contentVisible ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s",
            }}
          >
            <div className="w-6 h-px bg-white/40" />
            <span className="text-white/50 text-xs tracking-[0.4em] uppercase">
              About Me
            </span>
          </div>

          {/* Center content */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-12">
            {/* Big heading */}
            <div>
              <div
                style={{
                  opacity: contentVisible ? 1 : 0,
                  transform: contentVisible
                    ? "translateY(0)"
                    : "translateY(40px)",
                  transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s",
                }}
              >
                <h2
                  className="text-white font-black leading-none"
                  style={{
                    fontSize: "clamp(3rem, 9vw, 8rem)",
                    letterSpacing: "-0.03em",
                  }}
                >
                  I BUILD
                </h2>
              </div>
              <div
                style={{
                  opacity: contentVisible ? 1 : 0,
                  transform: contentVisible
                    ? "translateY(0)"
                    : "translateY(50px)",
                  transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.35s",
                }}
              >
                <h2
                  className="font-black leading-none"
                  style={{
                    fontSize: "clamp(3rem, 9vw, 8rem)",
                    letterSpacing: "-0.03em",
                    WebkitTextStroke: "1px rgba(255,255,255,0.6)",
                    color: "transparent",
                  }}
                >
                  THINGS
                </h2>
              </div>
              <div
                style={{
                  opacity: contentVisible ? 1 : 0,
                  transform: contentVisible
                    ? "translateY(0)"
                    : "translateY(60px)",
                  transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.5s",
                }}
              >
                <h2
                  className="text-white font-black leading-none"
                  style={{
                    fontSize: "clamp(3rem, 9vw, 8rem)",
                    letterSpacing: "-0.03em",
                  }}
                >
                  THAT WORK.
                </h2>
              </div>
            </div>

            {/* Right side — bio + stats */}
            <div className="flex flex-col gap-8 md:max-w-xs">
              <p
                className="text-white/60 text-sm leading-relaxed"
                style={{
                  opacity: contentVisible ? 1 : 0,
                  transform: contentVisible
                    ? "translateY(0)"
                    : "translateY(30px)",
                  transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.5s",
                  letterSpacing: "0.03em",
                }}
              >
                A software developer obsessed with clean code, fast interfaces,
                and experiences that feel as good as they look. From backend
                systems to pixel-perfect UIs — I do both.
              </p>

              {/* Stats row */}
              <div
                className="flex gap-8"
                style={{
                  opacity: contentVisible ? 1 : 0,
                  transform: contentVisible
                    ? "translateY(0)"
                    : "translateY(30px)",
                  transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.65s",
                }}
              >
                {/* {[
                  { number: "3+", label: "Years Exp." },
                  { number: "20+", label: "Projects" },
                  { number: "10+", label: "Clients" },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span
                      className="text-white font-bold text-2xl"
                      style={{ letterSpacing: "-0.02em" }}
                    >
                      {stat.number}
                    </span>
                    <span className="text-white/30 text-xs tracking-widest uppercase">
                      {stat.label}
                    </span>
                  </div>
                ))} */}
              </div>

              {/* CTA */}
              <div
                style={{
                  opacity: contentVisible ? 1 : 0,
                  transform: contentVisible
                    ? "translateY(0)"
                    : "translateY(30px)",
                  transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.8s",
                }}
              >
                {/* <button className="group flex items-center gap-3 text-white text-xs tracking-[0.3em] uppercase border border-white/20 px-6 py-3 hover:border-white/60 transition-all duration-300">
                  View My Work
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </button> */}
              </div>
            </div>
          </div>

          {/* Bottom section number */}
          <div
            className="flex items-center justify-between"
            style={{
              opacity: contentVisible ? 1 : 0,
              transition: "opacity 0.8s ease 0.9s",
            }}
          >
            <span className="text-white/15 text-xs tracking-widest uppercase">
              02 / About
            </span>
            <div className="flex gap-1">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-px bg-white/20"
                  style={{ width: i === 1 ? "24px" : "8px" }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}