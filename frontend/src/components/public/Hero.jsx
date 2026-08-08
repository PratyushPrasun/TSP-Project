import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaDownload,
  FaPaperPlane,
  FaArrowRight,
} from 'react-icons/fa';
import API from '../../services/api';

const Hero = () => {
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/api/hero')
      .then((res) => {
        if (res.data && res.data.data) {
          setHero(res.data.data);
        }
      })
      .catch((err) => console.error('Failed to load hero data:', err))
      .finally(() => setLoading(false));
  }, []);

  const title = hero?.title || 'WELCOME TO MY WORLD';
  const highlightedText = hero?.highlightedText || 'Jone Lee';
  const description =
    hero?.description ||
    'I use animation as a third dimension by which to simplify experiences and guiding through each and every interaction. I\'m not adding motion just to spruce things up, but doing it in ways that.';
  const roles =
    hero?.roles && hero.roles.length > 0
      ? hero.roles
      : ['UI/UX Designer.', 'Full Stack Developer.', 'Product Engineer.'];
  const resumeLink = hero?.resumeLink || '';
  const socialLinks = hero?.socialLinks || {};
  const imageSrc = hero?.heroImage?.url || '';

  const sequence = roles.flatMap((role) => [role, 2200]);

  const socials = [
    { key: 'github', icon: <FaGithub size={18} />, label: 'GitHub', url: socialLinks.github },
    { key: 'linkedin', icon: <FaLinkedinIn size={18} />, label: 'LinkedIn', url: socialLinks.linkedin },
    { key: 'twitter', icon: <FaTwitter size={18} />, label: 'Twitter', url: socialLinks.twitter },
    { key: 'instagram', icon: <FaInstagram size={18} />, label: 'Instagram', url: socialLinks.instagram },
    { key: 'email', icon: <FaEnvelope size={18} />, label: 'Email', url: socialLinks.email ? `mailto:${socialLinks.email}` : '' },
  ].filter((s) => s.url);

  const fallbackSocials = [
    { key: 'github', icon: <FaGithub size={18} />, label: 'GitHub', url: 'https://github.com' },
    { key: 'twitter', icon: <FaTwitter size={18} />, label: 'Twitter', url: 'https://twitter.com' },
    { key: 'linkedin', icon: <FaLinkedinIn size={18} />, label: 'LinkedIn', url: 'https://linkedin.com' },
  ];

  const displaySocials = socials.length > 0 ? socials : fallbackSocials;

  if (loading) {
    return (
      <section id="hero" className="hero-section-loading">
        <div className="hero-loading-inner">
          <div className="hero-loading-spinner" />
          <p className="hero-loading-text">Loading Portfolio...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="hero" className="hero-section">
      {/* Main Container */}
      <div className="hero-container">
        <div className="hero-grid">

          {/* LEFT: Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
            className="hero-image-col"
          >
            <div className="hero-image-wrapper">
              {/* Glow behind image */}
              <div className="hero-image-glow" />

              {/* Card frame */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hero-card-frame"
              >
                <div className="hero-portrait-container">
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={highlightedText}
                      className="hero-portrait-img"
                    />
                  ) : (
                    <div className="hero-portrait-placeholder">
                      <div className="hero-portrait-initials">
                        {highlightedText.charAt(0)}
                      </div>
                      <p className="hero-portrait-name">{highlightedText}</p>
                      <p className="hero-portrait-hint">Upload hero portrait from Admin Panel</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.215, 0.61, 0.355, 1] }}
            className="hero-text-col"
          >
            {/* Subtitle */}
            <p className="hero-subtitle">{title}</p>

            {/* Main heading */}
            <h1 className="hero-heading">
              Hi, I'm <span className="accent-text">{highlightedText}</span>
            </h1>

            {/* Typewriter role */}
            <div className="hero-role">
              <span>a</span>
              <TypeAnimation
                sequence={sequence}
                speed={50}
                repeat={Infinity}
                wrapper="span"
                className="hero-role-underline"
              />
            </div>

            {/* Description */}
            <p className="hero-desc">{description}</p>

            {/* Buttons */}
            <div className="hero-buttons">
              {resumeLink ? (
                <a
                  href={resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="hero-btn-primary"
                >
                  <FaDownload size={14} />
                  <span>Download Resume</span>
                </a>
              ) : (
                <a href="#projects" className="hero-btn-primary">
                  <FaArrowRight size={14} />
                  <span>View Projects</span>
                </a>
              )}

              <a href="#contact" className="hero-btn-secondary">
                <FaPaperPlane size={13} className="accent-text" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* FIND WITH ME */}
            <div>
              <span className="hero-social-label">FIND WITH ME</span>
              <div className="hero-social-row">
                {displaySocials.map((soc) => (
                  <a
                    key={soc.key}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    className="hero-social-icon"
                  >
                    {soc.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
