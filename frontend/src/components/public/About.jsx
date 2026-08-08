import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiAcademicCap,
  HiCode,
  HiCalendar,
  HiLibrary,
  HiServer,
  HiDatabase,
  HiSparkles,
  HiTerminal,
  HiCloud,
  HiCog,
  HiDeviceMobile,
  HiDotsHorizontal,
} from 'react-icons/hi';
import API from '../../services/api';

const DEFAULT_ABOUT = {
  name: 'Pratyush',
  cgpa: '8.8',
  department: 'Computer Science',
  year: '4th Year',
  collegeName: 'Haldia Institute of Technology',
};

const DEFAULT_HIGHLIGHTS = [
  'Full-Stack Solutions',
  'Clean & Scalable Code',
  'Modern UI/UX Design',
  'Problem Solving',
];

const CATEGORY_ICONS = {
  'Frontend': HiCode,
  'Backend': HiServer,
  'Database': HiDatabase,
  'AI / ML': HiSparkles,
  'Programming Languages': HiTerminal,
  'DevOps & Cloud': HiCloud,
  'Tools': HiCog,
  'Mobile Development': HiDeviceMobile,
  'Other': HiDotsHorizontal,
};

const CATEGORY_ORDER = [
  'Frontend', 'Backend', 'Database', 'AI / ML',
  'Programming Languages', 'DevOps & Cloud', 'Tools',
  'Mobile Development', 'Other',
];

const formatYear = (rawYear) => {
  if (!rawYear) return '4th Year';
  let str = String(rawYear).trim();
  str = str
    .replace(/\b1th\b/gi, '1st')
    .replace(/\b2th\b/gi, '2nd')
    .replace(/\b3th\b/gi, '3rd');

  if (/^1(\s*st)?(\s*year)?$/i.test(str)) return '1st Year';
  if (/^2(\s*nd|\s*th)?(\s*year)?$/i.test(str)) return '2nd Year';
  if (/^3(\s*rd|\s*th)?(\s*year)?$/i.test(str)) return '3rd Year';
  if (/^4(\s*th)?(\s*year)?$/i.test(str)) return '4th Year';

  return str;
};

const About = () => {
  const [aboutData, setAboutData] = useState(DEFAULT_ABOUT);
  const [highlights, setHighlights] = useState(DEFAULT_HIGHLIGHTS);
  const [skills, setSkills] = useState([]);
  const [loadingAbout, setLoadingAbout] = useState(true);
  const [loadingSkills, setLoadingSkills] = useState(true);

  useEffect(() => {
    API.get('/api/about')
      .then((res) => {
        if (res.data?.data) {
          const rawBio = res.data.data.bio;
          if (rawBio) {
            try {
              const parsed = JSON.parse(rawBio);
              if (parsed && typeof parsed === 'object') {
                setAboutData((prev) => ({ ...prev, ...parsed }));
              }
            } catch {
              // plain string bio — keep defaults
            }
          }
          if (Array.isArray(res.data.data.highlights) && res.data.data.highlights.length > 0) {
            setHighlights(res.data.data.highlights);
          }
        }
      })
      .catch(() => {})
      .finally(() => setLoadingAbout(false));

    API.get('/api/skills')
      .then((res) => setSkills(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoadingSkills(false));
  }, []);

  const { name, cgpa, department, year, collegeName } = aboutData;
  const formattedDepartment = department.toLowerCase().includes('b.tech')
    ? department
    : `B.Tech ${department}`;
  const formattedYear = formatYear(year);

  const loading = loadingAbout || loadingSkills;

  // Group skills by category
  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  const activeCategories = [
    ...CATEGORY_ORDER.filter((c) => grouped[c]?.length > 0),
    ...Object.keys(grouped).filter((c) => !CATEGORY_ORDER.includes(c) && grouped[c]?.length > 0),
  ];

  const statCards = [
    { label: 'CGPA', value: cgpa || '8.8', icon: HiAcademicCap },
    { label: 'Department', value: department || 'Computer Science', icon: HiCode },
    { label: 'Year', value: formattedYear, icon: HiCalendar },
    { label: 'College', value: collegeName || 'HIT', icon: HiLibrary },
  ];

  if (loading) {
    return (
      <section id="about" className="about-section-loading">
        <div className="about-loading-inner">
          <div className="about-loading-flex">
            <div className="about-skeleton-bar about-skeleton-bar--narrow" />
            <div className="about-skeleton-bar about-skeleton-bar--full" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="about-section">
      {/* Ambient glow blobs */}
      <div className="about-glow-left" />
      <div className="about-glow-right" />

      <div className="about-container">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="about-header"
        >
          <span className="about-label">GET TO KNOW ME</span>
          <h2 className="aboutskills-heading">
            About <span className="accent-text">Me</span>
          </h2>
        </motion.div>

        {/* Two-column layout: About left, Skills right */}
        <div className="aboutskills-grid">

          {/* LEFT COLUMN: About */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="aboutskills-about-col"
          >
            {/* Bio Card */}
            <div className="about-bio-card">
              {/* Accent left bar */}
              <div className="about-accent-bar" />

              <p className="about-bio-text">
                I am{' '}
                <span className="accent-text-bold">{name || 'Pratyush'}</span>
                , a{' '}
                <span className="emphasis-text">{formattedDepartment}</span>
                {' '}student at{' '}
                <span className="emphasis-text">{collegeName || 'Haldia Institute of Technology'}</span>
                {' '}with a CGPA of{' '}
                <span className="about-bio-cgpa">{cgpa || '8.8'}</span>
                , passionate about crafting modern, scalable, and visually compelling web applications.
                I enjoy building full-stack solutions, exploring new technologies, solving real-world
                problems, and creating seamless digital experiences through clean code and intuitive
                user interfaces.
              </p>

              {/* Highlight pills */}
              {highlights.length > 0 && (
                <div className="about-highlights">
                  <span className="about-focus-label">Core Focus:</span>
                  {highlights.map((item, i) => (
                    <span key={i} className="about-highlight-pill">{item}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Stat cards grid */}
            <div className="aboutskills-stats-grid">
              {statCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 * i, duration: 0.4 }}
                    className="about-stat-card"
                  >
                    <div className="about-stat-icon-box">
                      <Icon />
                    </div>
                    <div className="about-stat-content">
                      <p className="about-stat-label">{card.label}</p>
                      <p
                        className={`about-stat-value${card.label === 'CGPA' ? ' about-stat-value--accent' : ''}`}
                        title={card.value}
                      >
                        {card.value}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            id="skills"
            className="aboutskills-skills-col"
          >
            {/* Skills header */}
            <div className="skills-header">
              <h3 className="skills-title">
                Technical <span className="accent-text">Skills</span>
              </h3>
            </div>

            {/* Category cards */}
            {activeCategories.length > 0 ? (
              <div className="aboutskills-categories-grid">
                {activeCategories.map((category, catIdx) => {
                  const categorySkills = grouped[category] || [];
                  const IconComponent = CATEGORY_ICONS[category] || HiCode;

                  return (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.06 * catIdx, duration: 0.4 }}
                      className="about-skill-card"
                    >
                      {/* Category header row */}
                      <div className="about-skill-card-header">
                        <div className="about-skill-icon-box">
                          <IconComponent />
                        </div>
                        <span className="about-skill-category-name">{category}</span>
                      </div>

                      {/* Skill chips */}
                      <div className="about-skill-chips">
                        {categorySkills.map((skill, idx) => (
                          <span key={skill._id || idx} className="about-skill-chip">
                            {skill.icon && <span className="about-skill-chip-icon">{skill.icon}</span>}
                            <span className="about-skill-chip-name">{skill.name}</span>
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="about-skills-empty">
                <p>No skills added yet. Add them from the Admin Panel.</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
