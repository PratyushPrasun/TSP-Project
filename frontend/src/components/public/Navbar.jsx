import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection('#' + entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="navbar-inner">
            {/* Logo */}
            <a href="#hero" className="navbar-logo">
              <span className="navbar-logo-text">Portfolio</span>
            </a>

            {/* Desktop Links */}
            <div className="nav-desktop-links">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`nav-link-item ${
                      isActive ? 'nav-link-item--active' : ''
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`nav-mobile-toggle ${
                isOpen ? 'nav-mobile-toggle--open' : ''
              }`}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="nav-mobile-backdrop"
            />

            {/* Slide-in Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                type: 'tween',
                duration: 0.35,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="nav-mobile-drawer"
            >
              {/* Panel Header */}
              <div className="nav-mobile-header">
                <span className="nav-mobile-title">Menu</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="nav-mobile-close-btn"
                  aria-label="Close menu"
                >
                  <HiX size={20} />
                </button>
              </div>

              {/* Nav Links */}
              <div className="nav-mobile-links-wrap">
                {navLinks.map((link, i) => {
                  const isActive = activeSection === link.href;
                  return (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.3 }}
                      className={`nav-mobile-link ${
                        isActive ? 'nav-mobile-link--active' : ''
                      }`}
                    >
                      <span
                        className={`nav-mobile-link-num ${
                          isActive ? 'nav-mobile-link-num--active' : ''
                        }`}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{link.name}</span>
                    </motion.a>
                  );
                })}
              </div>

              {/* Panel Footer CTA */}
              <div className="nav-mobile-footer">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="nav-mobile-cta"
                >
                  Let's Talk
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
