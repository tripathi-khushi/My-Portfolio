import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 px-6 md:px-10 py-5 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-[1280px] mx-auto flex justify-between items-center">
        <a href="#" className="font-display font-bold text-sm tracking-wider text-foreground uppercase">
          Khushi Tripathi
        </a>
        <nav className="hidden md:flex gap-8 text-[13px] font-medium tracking-wide text-muted">
          <a href="#collaborate" className="hover:text-foreground transition-colors">Collaborate</a>
          <a href="#resume" className="hover:text-foreground transition-colors">Resume</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Get In Touch</a>
        </nav>
        {/* Mobile hamburger */}
        <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md border-t border-border px-6 py-6 flex flex-col gap-4 text-sm font-medium text-muted">
          <a href="#collaborate" onClick={() => setMenuOpen(false)} className="hover:text-foreground transition-colors">Collaborate</a>
          <a href="#resume" onClick={() => setMenuOpen(false)} className="hover:text-foreground transition-colors">Resume</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-foreground transition-colors">Get In Touch</a>
        </div>
      )}
    </header>
  );
};
export default Navbar;
