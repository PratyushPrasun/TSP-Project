import { motion } from 'framer-motion';
import {
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
  FaPaperPlane,
  FaHeart,
} from 'react-icons/fa';
import {
  HiMail,
  HiPhone,
  HiLocationMarker,
  HiChevronRight,
} from 'react-icons/hi';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const contactDetails = [
  {
    icon: <HiMail size={16} />,
    label: 'Email',
    value: 'pratyush@example.com',
    href: 'mailto:pratyush@example.com',
  },
  {
    icon: <HiPhone size={15} />,
    label: 'Phone',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
  },
  {
    icon: <HiLocationMarker size={16} />,
    label: 'Location',
    value: 'West Bengal, India',
    href: null,
  },
];

const socialLinks = [
  {
    icon: <FaGithub size={17} />,
    label: 'GitHub',
    url: 'https://github.com',
  },
  {
    icon: <FaLinkedinIn size={17} />,
    label: 'LinkedIn',
    url: 'https://linkedin.com',
  },
  {
    icon: <FaTwitter size={17} />,
    label: 'Twitter',
    url: 'https://twitter.com',
  },
  {
    icon: <FaEnvelope size={16} />,
    label: 'Email',
    url: 'mailto:pratyush@example.com',
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="footer-section">
      {/* Ambient Top Glow */}
      <div className="footer-glow" />

      <div className="footer-container">
        {/* Main 4-Column Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="footer-grid"
        >
          {/* COLUMN 1: Branding */}
          <div className="footer-col">
            <a href="#hero" className="footer-logo">
              Portfolio
            </a>
            <p className="footer-desc">
              Building modern, scalable, and visually engaging web experiences
              with clean code and intuitive design.
            </p>
            <div className="footer-status-pill">
              <span className="footer-status-dot" />
              <span>Available for new opportunities</span>
            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <div className="footer-links-list">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="footer-nav-link"
                >
                  <HiChevronRight size={13} className="text-rose-500/70" />
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 3: Contact Information */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact Details</h4>
            <div className="footer-contact-list">
              {contactDetails.map((item, i) => {
                const Content = (
                  <>
                    <div className="footer-contact-icon">{item.icon}</div>
                    <div className="footer-contact-text">
                      <span className="footer-contact-label">{item.label}</span>
                      <span className="footer-contact-val">{item.value}</span>
                    </div>
                  </>
                );

                return item.href ? (
                  <a
                    key={i}
                    href={item.href}
                    className="footer-contact-item"
                  >
                    {Content}
                  </a>
                ) : (
                  <div key={i} className="footer-contact-item">
                    {Content}
                  </div>
                );
              })}
            </div>
          </div>

          {/* COLUMN 4: Social Links & CTA */}
          <div className="footer-col">
            <h4 className="footer-col-title">Connect With Me</h4>
            <div className="footer-social-row">
              {socialLinks.map((soc, i) => (
                <a
                  key={i}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="footer-social-btn"
                >
                  {soc.icon}
                </a>
              ))}
            </div>

            <a href="#contact" className="footer-cta-btn">
              <FaPaperPlane size={13} />
              <span>Get In Touch</span>
            </a>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p>© {currentYear} Pratyush. All Rights Reserved.</p>
          <p className="flex items-center justify-center gap-1.5">
            <span>Designed & Developed with</span>
            <FaHeart className="text-rose-500 text-xs inline" />
            <span>using React & Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
