// src/components/Navbar.jsx

export default function Navbar() {
    return (
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 md:px-16 py-6">
        {/* <span className="text-white text-xs tracking-[0.3em] uppercase font-light">
          Portfolio
        </span> */}
  
        <div className="ml-auto flex gap-8">
          <a
            href="#work"
            className="text-white/50 text-xs tracking-[0.2em] uppercase hover:text-white transition-colors duration-300"
          >
            Work
          </a>
  
          <a
            href="#about"
            className="text-white/50 text-xs tracking-[0.2em] uppercase hover:text-white transition-colors duration-300"
          >
            About
          </a>
  
          <a
            href="#contact"
            className="text-white/50 text-xs tracking-[0.2em] uppercase hover:text-white transition-colors duration-300"
          >
            Contact
          </a>
        </div>
      </nav>
    );
  }