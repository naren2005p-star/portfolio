// Contact.jsx
import { useState, useEffect, useRef } from "react";

// Social media icons as SVG components
const SocialIcons = {
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  GitHub: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.102.824 2.22 0 1.602-.015 2.894-.015 3.287 0 .322.216.694.825.577C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  ),
  Twitter: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  Email: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"/>
      <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"/>
    </svg>
  ),
  Location: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
  ),
  Phone: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
    </svg>
  ),
};

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (rect) {
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const socialLinks = [
    { name: 'LinkedIn', icon: SocialIcons.LinkedIn, url: 'https://www.linkedin.com/in/narendranp/' },
    // { name: 'GitHub', icon: SocialIcons.GitHub, url: 'https://github.com/yourprofile' },
    // { name: 'Twitter', icon: SocialIcons.Twitter, url: 'https://twitter.com/yourprofile' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Inter:wght@300;400;500&family=Bebas+Neue&family=DM+Serif+Display:ital@0;1&display=swap');

        .contact-section {
          background: #090909;
          color: #ffffff;
          font-family: 'Inter', sans-serif;
          padding: 6rem 0 4rem;
          position: relative;
          overflow: hidden;
          min-height: 100vh;
          display: flex;
          align-items: center;
        }

        /* Background pattern */
        .contact-bg-pattern {
          position: absolute;
          inset: 0;
          opacity: 0.03;
          background-image: 
            repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 40px,
              rgba(255,255,255,0.01) 40px,
              rgba(255,255,255,0.01) 41px
            );
          pointer-events: none;
        }

        /* Animated gradient orb */
        .contact-orb {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%);
          top: -200px;
          right: -200px;
          animation: orbFloat 20s ease-in-out infinite;
          pointer-events: none;
        }

        .contact-orb-2 {
          position: absolute;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(200,16,46,0.04) 0%, transparent 70%);
          bottom: -100px;
          left: -100px;
          animation: orbFloat 25s ease-in-out infinite reverse;
          pointer-events: none;
        }

        @keyframes orbFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        /* Container */
        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 4rem;
          width: 100%;
          position: relative;
          z-index: 1;
        }

        /* Header */
        .contact-header {
          margin-bottom: 4rem;
        }

        .contact-eyebrow {
          font-size: 0.6rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          font-weight: 400;
          margin-bottom: 1rem;
          display: inline-block;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding-bottom: 0.5rem;
        }

        .contact-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3rem, 7vw, 6rem);
          line-height: 0.92;
          letter-spacing: 0.02em;
          color: #ffffff;
          margin: 0 0 1.5rem 0;
        }

        .contact-title span {
          background: linear-gradient(135deg, #C8A96E, #E8D5A8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-subtitle {
          font-size: 1rem;
          line-height: 1.8;
          color: rgba(255,255,255,0.5);
          max-width: 640px;
          font-weight: 300;
        }

        /* Grid layout */
        .contact-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          margin-top: 2rem;
        }

        /* Left column - Contact info */
        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .contact-item {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeUp 0.6s ease forwards;
        }

        .contact-item:nth-child(1) { animation-delay: 0.1s; }
        .contact-item:nth-child(2) { animation-delay: 0.2s; }
        .contact-item:nth-child(3) { animation-delay: 0.3s; }

        @keyframes fadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .contact-item-label {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          font-weight: 400;
          margin-bottom: 0.5rem;
        }

        .contact-item-value {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          color: rgba(255,255,255,0.8);
          text-decoration: none;
          transition: color 0.3s ease;
          font-weight: 300;
        }

        .contact-item-value:hover {
          color: #C8A96E;
        }

        .contact-item-icon {
          flex-shrink: 0;
          width: 20px;
          height: 20px;
          color: rgba(255,255,255,0.3);
          transition: color 0.3s ease;
        }

        .contact-item-value:hover .contact-item-icon {
          color: #C8A96E;
        }

        .contact-divider {
          width: 40px;
          height: 1px;
          background: rgba(255,255,255,0.1);
          margin: 0.5rem 0;
        }

        /* Social links */
        .contact-social {
          margin-top: 0.5rem;
        }

        .contact-social-label {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          font-weight: 400;
          margin-bottom: 1rem;
        }

        .contact-social-links {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }

        .contact-social-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: rgba(255,255,255,0.3);
          text-decoration: none;
          font-size: 0.7rem;
          letter-spacing: 0.05em;
          transition: all 0.3s ease;
          padding: 0.4rem 0.8rem;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 2px;
        }

        .contact-social-link:hover {
          color: #ffffff;
          border-color: rgba(255,255,255,0.15);
          transform: translateY(-2px);
          background: rgba(255,255,255,0.02);
        }

        .contact-social-link svg {
          width: 18px;
          height: 18px;
          transition: transform 0.3s ease;
        }

        .contact-social-link:hover svg {
          transform: scale(1.1);
        }

        /* Right column - Availability card */
        .contact-availability {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.06);
          padding: 2.5rem;
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: translateY(30px);
          animation: fadeUp 0.8s ease 0.4s forwards;
        }

        .contact-availability::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(200,169,110,0.03) 0%, transparent 70%);
          pointer-events: none;
        }

        .contact-availability-status {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          font-weight: 400;
          margin-bottom: 1.5rem;
        }

        .contact-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4CAF50;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }

        .contact-availability-title {
          font-family: 'DM Serif Display', serif;
          font-size: 1.5rem;
          font-weight: 400;
          color: #ffffff;
          margin-bottom: 1rem;
          line-height: 1.3;
          position: relative;
          z-index: 1;
        }

        .contact-availability-text {
          font-size: 0.85rem;
          line-height: 1.8;
          color: rgba(255,255,255,0.45);
          font-weight: 300;
          margin-bottom: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .contact-availability-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: transparent;
          color: #ffffff;
          border: 1px solid rgba(255,255,255,0.15);
          padding: 0.75rem 1.75rem;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          font-weight: 400;
          text-decoration: none;
          transition: all 0.4s ease;
          position: relative;
          z-index: 1;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
        }

        .contact-availability-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #C8A96E;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
        }

        .contact-availability-cta:hover {
          border-color: #C8A96E;
        }

        .contact-availability-cta:hover::before {
          transform: scaleX(1);
        }

        .contact-availability-cta span {
          position: relative;
          z-index: 1;
        }

        /* Bottom decorative line */
        .contact-bottom-line {
          margin-top: 4rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255,255,255,0.04);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .contact-bottom-text {
          font-size: 0.65rem;
          color: rgba(255,255,255,0.15);
          font-weight: 300;
          letter-spacing: 0.05em;
        }

        .contact-bottom-location {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.65rem;
          color: rgba(255,255,255,0.2);
          font-weight: 300;
          letter-spacing: 0.05em;
        }

        .contact-bottom-location svg {
          opacity: 0.3;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        @media (max-width: 768px) {
          .contact-section {
            padding: 4rem 0 2rem;
          }
          .contact-container {
            padding: 0 1.5rem;
          }
          .contact-title {
            font-size: clamp(2.5rem, 10vw, 3.5rem);
          }
          .contact-subtitle {
            font-size: 0.9rem;
          }
          .contact-availability {
            padding: 1.75rem;
          }
          .contact-social-links {
            flex-wrap: wrap;
          }
          .contact-social-link {
            padding: 0.3rem 0.6rem;
            font-size: 0.6rem;
          }
          .contact-bottom-line {
            flex-direction: column;
            gap: 0.5rem;
            align-items: flex-start;
          }
          .contact-orb,
          .contact-orb-2 {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .contact-social-links {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }
          .contact-social-link {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      <section ref={sectionRef} className="contact-section" id="contact">
        {/* Background decorative elements */}
        <div className="contact-bg-pattern" />
        <div 
          className="contact-orb" 
          style={{
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`
          }}
        />
        <div 
          className="contact-orb-2"
          style={{
            transform: `translate(${-mousePosition.x * 15}px, ${-mousePosition.y * 15}px)`
          }}
        />

        <div className="contact-container">
          {/* Header */}
          <div className="contact-header">
            <span className="contact-eyebrow">Get in Touch</span>
            <h2 className="contact-title">
              LET'S <span>BUILD</span><br />
              SOMETHING <span>TOGETHER</span>.
            </h2>
            <p className="contact-subtitle">
              Whether you're looking for a business website, a modern web application, 
              or a custom software solution, I'm always interested in working on meaningful 
              projects that create real value.
            </p>
          </div>

          {/* Grid */}
          <div className="contact-grid">
            {/* Left - Contact Details */}
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-item-label">Email</div>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=n6634417@gmail.com" className="contact-item-value">
                  <span className="contact-item-icon">
                    <SocialIcons.Email />
                  </span>
                  n6634417@gmail.com
                </a>
              </div>

              <div className="contact-item">
                <div className="contact-item-label">Phone</div>
                <a href="tel:+918110034522" className="contact-item-value">
                  <span className="contact-item-icon">
                    <SocialIcons.Phone />
                  </span>
                  +91 8110034522
                </a>
              </div>

              <div className="contact-item">
                <div className="contact-item-label">Location</div>
                <div className="contact-item-value">
                  <span className="contact-item-icon">
                    <SocialIcons.Location />
                  </span>
                  Coimbatore, Tamil Nadu, India
                </div>
              </div>

              <div className="contact-divider" />

              {/* Social Links */}
              <div className="contact-social">
                <div className="contact-social-label">Connect Online</div>
                <div className="contact-social-links">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                      aria-label={social.name}
                    >
                      <social.icon />
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Availability */}
            <div className="contact-availability">
              <div className="contact-availability-status">
                <span className="contact-status-dot" />
                Available for work
              </div>

              <h3 className="contact-availability-title">
                Let's start a conversation.
              </h3>

              <p className="contact-availability-text">
                Currently available for freelance projects, collaborations, and new 
                opportunities. If you have an idea, a challenge, or a project in mind, 
                let's start a conversation.
              </p>

              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=n6634417@gmail.com" className="contact-availability-cta">
                <span>Start a Project →</span>
              </a>
            </div>
          </div>

          {/* Bottom */}
          <div className="contact-bottom-line">
            <span className="contact-bottom-text">
              © {new Date().getFullYear()} — Available for collaborations
            </span>
            <div className="contact-bottom-location">
              <SocialIcons.Location />
              Coimbatore, India
            </div>
          </div>
        </div>
      </section>
    </>
  );
}