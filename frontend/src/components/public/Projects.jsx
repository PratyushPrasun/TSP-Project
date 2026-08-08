import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiExternalLink, HiSparkles, HiCode } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import API from '../../services/api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/api/projects')
      .then((res) => {
        if (res.data && Array.isArray(res.data.data)) {
          setProjects(res.data.data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section id="projects" className="project-section">
        <div className="project-container">
          <div className="project-header">
            <div className="h-3 w-44 mx-auto mb-3 rounded-full bg-[#2a2d31] animate-pulse" />
            <div className="h-10 w-64 mx-auto rounded-xl bg-[#2a2d31] animate-pulse" />
          </div>
          <div className="project-grid">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="project-card animate-pulse">
                <div className="w-full aspect-video bg-[#25282c]" />
                <div className="p-6 flex flex-col flex-1 space-y-4">
                  <div className="h-6 w-3/4 rounded-lg bg-[#2a2d31]" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-full rounded bg-[#25282c]" />
                    <div className="h-3.5 w-5/6 rounded bg-[#25282c]" />
                    <div className="h-3.5 w-2/3 rounded bg-[#25282c]" />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <div className="h-6 w-16 rounded-full bg-[#2a2d31]" />
                    <div className="h-6 w-20 rounded-full bg-[#2a2d31]" />
                    <div className="h-6 w-14 rounded-full bg-[#2a2d31]" />
                  </div>
                  <div className="pt-4 border-t border-white/5 flex gap-3 mt-auto">
                    <div className="h-10 flex-1 rounded-xl bg-[#2a2d31]" />
                    <div className="h-10 flex-1 rounded-xl bg-[#2a2d31]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (projects.length === 0) return null;

  return (
    <section id="projects" className="project-section">
      {/* Ambient background glow */}
      <div className="project-glow-left" />
      <div className="project-glow-right" />

      <div className="project-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="project-header"
        >
          <span className="project-label">
            VISIT MY PORTFOLIO & KEEP YOUR FEEDBACK
          </span>
          <h2 className="project-heading">
            My <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="project-grid">
          {projects.map((project, index) => {
            const techStackList = Array.isArray(project.techStack)
              ? project.techStack
              : typeof project.techStack === 'string'
              ? project.techStack.split(',').map((s) => s.trim()).filter(Boolean)
              : [];

            const hasLinks = Boolean(project.liveLink || project.githubLink);
            const isSingleLink = Boolean((project.liveLink && !project.githubLink) || (!project.liveLink && project.githubLink));

            return (
              <motion.div
                key={project._id || index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="project-card group"
              >
                {/* Thumbnail / Image Container */}
                <div className="project-image-wrapper">
                  {project.thumbnail ? (
                    <>
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        loading="lazy"
                        className="project-image"
                      />
                      <div className="project-image-overlay" />
                    </>
                  ) : (
                    <div className="project-placeholder-box">
                      <div className="project-placeholder-grid" />
                      <div className="project-placeholder-icon-wrap">
                        <HiCode />
                      </div>
                      <span className="project-placeholder-title">
                        {project.title || 'Featured Project'}
                      </span>
                    </div>
                  )}

                  {/* Featured Badge */}
                  {project.featured && (
                    <span className="project-featured-badge">
                      <HiSparkles size={12} />
                      Featured
                    </span>
                  )}
                </div>

                {/* Card Content Body */}
                <div className="project-content">
                  {/* Title */}
                  <h3 className="project-title" title={project.title}>
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="project-description">
                    {project.description || 'A comprehensive full-stack solution built with modern web technologies, focusing on high performance, intuitive user experience, and scalability.'}
                  </p>

                  {/* Tech Stack Badges */}
                  {techStackList.length > 0 && (
                    <div className="project-tech-list">
                      {techStackList.map((tech, i) => (
                        <span key={i} className="project-tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Action Buttons */}
                  {hasLinks && (
                    <div
                      className={`project-actions${
                        isSingleLink ? ' project-actions--single' : ''
                      }`}
                    >
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-btn-primary"
                        >
                          <HiExternalLink size={16} />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-btn-secondary"
                        >
                          <FaGithub size={15} />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
