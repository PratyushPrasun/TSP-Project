import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiAcademicCap,
  HiCalendar,
  HiLocationMarker,
  HiSparkles,
  HiCode,
  HiLibrary,
} from 'react-icons/hi';
import API from '../../services/api';

const Education = () => {
  const [education, setEducation] = useState([]);
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get('/api/education').catch(() => ({ data: { data: [] } })),
      API.get('/api/about').catch(() => ({ data: { data: null } })),
    ])
      .then(([eduRes, aboutRes]) => {
        if (eduRes.data && Array.isArray(eduRes.data.data)) {
          setEducation(eduRes.data.data);
        }
        if (aboutRes.data && aboutRes.data.data && aboutRes.data.data.bio) {
          try {
            const parsed = JSON.parse(aboutRes.data.data.bio);
            if (parsed && typeof parsed === 'object') {
              setAboutData(parsed);
            }
          } catch {
            // plain bio
          }
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section id="education" className="edu-section">
        <div className="edu-container">
          <div className="edu-header">
            <div className="h-3 w-40 mx-auto mb-3 rounded-full bg-[#2a2d31] animate-pulse" />
            <div className="h-10 w-60 mx-auto rounded-xl bg-[#2a2d31] animate-pulse" />
          </div>
          <div className="space-y-8 max-w-3xl mx-auto">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="edu-card animate-pulse">
                <div className="h-6 w-2/3 rounded-lg bg-[#2a2d31] mb-3" />
                <div className="h-4 w-1/3 rounded bg-[#2a2d31] mb-4" />
                <div className="h-3.5 w-full rounded bg-[#25282c] mb-2" />
                <div className="h-3.5 w-4/5 rounded bg-[#25282c]" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (education.length === 0) return null;

  return (
    <section id="education" className="edu-section">
      {/* Ambient background glow */}
      <div className="edu-glow-left" />
      <div className="edu-glow-right" />

      <div className="edu-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="edu-header"
        >
          <span className="edu-label">MY ACADEMIC JOURNEY</span>
          <h2 className="edu-heading">
            My <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        {/* Modern Timeline & Cards */}
        <div className="edu-timeline-wrap">
          {/* Vertical glowing timeline line (desktop & tablet) */}
          <div className="edu-timeline-line" />

          {education.map((edu, index) => {
            const isFirst = index === 0;
            const displayCgpa =
              edu.cgpa ||
              (isFirst && aboutData?.cgpa ? aboutData.cgpa : null) ||
              (edu.percentage ? `${edu.percentage}%` : null);

            const displayDepartment =
              edu.department ||
              (isFirst && aboutData?.department ? aboutData.department : null);

            const displayLocation =
              edu.location ||
              (edu.institution?.toLowerCase().includes('haldia')
                ? 'Haldia, West Bengal'
                : null);

            return (
              <motion.div
                key={edu._id || index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: index * 0.14 }}
                className="edu-timeline-item"
              >
                {/* Timeline node on left */}
                <div className="edu-node-box">
                  {isFirst && <div className="edu-node-pulse" />}
                  {index % 2 === 0 ? (
                    <HiAcademicCap className="text-xl" />
                  ) : (
                    <HiLibrary className="text-xl" />
                  )}
                </div>

                {/* Card Container on right */}
                <div className="edu-card-wrap">
                  <div className="edu-card group">
                    {/* Accent Left Border Bar */}
                    <div className="edu-accent-bar" />

                    {/* Top Row: Institution Name & Badges */}
                    <div className="edu-card-header">
                      <h3
                        className="edu-institution-name"
                        title={edu.institution}
                      >
                        {edu.institution}
                      </h3>

                      <div className="edu-badges-row">
                        {/* Duration Pill */}
                        {edu.duration && (
                          <span className="edu-duration-pill">
                            <HiCalendar size={13} className="text-rose-400" />
                            <span>{edu.duration}</span>
                          </span>
                        )}

                        {/* Highlighted CGPA / Percentage Badge */}
                        {displayCgpa && (
                          <span className="edu-cgpa-badge">
                            <HiSparkles size={12} />
                            <span>CGPA {displayCgpa}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Degree Row */}
                    <div className="edu-degree-row">
                      <span className="edu-degree-title">
                        <HiCode size={16} />
                        {edu.degree}
                      </span>
                    </div>

                    {/* Meta Details Row (Department & Location) */}
                    {(displayDepartment || displayLocation) && (
                      <div className="edu-meta-list">
                        {displayDepartment && (
                          <span className="edu-meta-item">
                            <HiAcademicCap
                              size={14}
                              className="text-rose-400/80"
                            />
                            <span>{displayDepartment}</span>
                          </span>
                        )}
                        {displayLocation && (
                          <span className="edu-meta-item">
                            <HiLocationMarker
                              size={14}
                              className="text-rose-400/80"
                            />
                            <span>{displayLocation}</span>
                          </span>
                        )}
                      </div>
                    )}

                    {/* Description */}
                    {edu.description && (
                      <p className="edu-description">{edu.description}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
