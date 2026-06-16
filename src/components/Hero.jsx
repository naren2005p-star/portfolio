import { motion } from "framer-motion";



// Hero.jsx
import { useEffect, useRef, useState } from "react";

const PARTICLES = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 0.5,
  speed: Math.random() * 0.3 + 0.1,
  opacity: Math.random() * 0.5 + 0.1,
}));

export default function Hero() {
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const particlesRef = useRef(
    PARTICLES.map((p) => ({ ...p, currentY: p.y }))
  );
  const animRef = useRef(null);

  // Canvas particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particlesRef.current.forEach((p) => {
        p.currentY -= p.speed * 0.15;
        if (p.currentY < -2) p.currentY = 102;

        ctx.beginPath();
        ctx.arc(
          (p.x / 100) * width,
          (p.currentY / 100) * height,
          p.size,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
        ctx.fill();
      });

      // subtle grid lines
      ctx.strokeStyle = "rgba(255,255,255,0.03)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 80) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    setTimeout(() => setLoaded(true), 100);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    });
  };

  return (
    <section
      className="relative w-full h-screen bg-black overflow-hidden flex flex-col"
      onMouseMove={handleMouseMove}
    >
      {/* Canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(255,255,255,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Navbar */}
      {/* <nav
        className={`relative z-20 flex items-center justify-between px-8 md:px-16 pt-8 transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        <span className="text-white text-xs tracking-[0.3em] uppercase font-light">
          Portfolio
        </span>
        <div className="flex gap-8">
          {["Work", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-white/50 text-xs tracking-[0.2em] uppercase hover:text-white transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>
      </nav> */}

      {/* Main hero content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-8 md:px-16">
        {/* Eyebrow label */}
        <div
          className={`flex items-center gap-3 mb-8 transition-all duration-1000 delay-200 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="w-6 h-px bg-white/40" />
          {/* <span className="text-white/40 text-xs tracking-[0.4em] uppercase">
            Software Developer
          </span> */}
        </div>

        {/* Giant split name */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{
            transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
            transition: "transform 0.1s ease-out, opacity 1s, translate 1s",
          }}
        >
          <h1
            className="text-white font-black leading-none select-none"
            style={{
              fontSize: "clamp(4rem, 14vw, 13rem)",
              letterSpacing: "-0.02em",
              fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
            }}
          >
            NAREN
          </h1>
          <h1
            className="font-black leading-none select-none"
            style={{
              fontSize: "clamp(4rem, 14vw, 13rem)",
              letterSpacing: "-0.02em",
              fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
              WebkitTextStroke: "1px rgba(255,255,255,0.5)",
              color: "transparent",
            }}
          >
            DRAN
          </h1>
        </div>

        {/* Tagline row */}
        <div
          className={`flex items-end justify-between mt-10 transition-all duration-1000 delay-500 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p
            className="text-white/40 text-sm leading-relaxed max-w-xs"
            style={{ letterSpacing: "0.05em" }}
          >
            Crafting high-performance<br />
            web experiences & scalable<br />
            software solutions.
          </p>

          <div className="hidden md:flex flex-col items-end gap-2">
            <span className="text-white/20 text-xs tracking-widest uppercase">
              Based in India
            </span>
            <span className="text-white/20 text-xs tracking-widest uppercase">
              Open to work
            </span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className={`relative z-20 flex items-center justify-between px-8 md:px-16 pb-8 transition-all duration-1000 delay-700 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* <div className="flex gap-6">
          {["GitHub", "LinkedIn", "Twitter"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-white/30 text-xs tracking-[0.25em] uppercase hover:text-white transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div> */}

        {/* Scroll indicator */}
        <div className="flex items-center gap-3">
          <span className="text-white/20 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-white/20 relative overflow-hidden">
            <div
              className="w-full bg-white absolute top-0"
              style={{
                height: "40%",
                animation: "scrollLine 1.8s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>

      {/* Scroll line animation */}
      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
      `}</style>
    </section>
  );
}