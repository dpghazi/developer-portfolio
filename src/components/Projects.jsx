import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';
import {
  ExternalLinkIcon,
  FolderIcon,
  GitHubIcon,
} from './Icons';

export default function Projects() {
  const { heading, viewAllLabel, viewAllUrl, cards } =
    portfolioData.projects;

  return (
    <section id="projects" className="section-container">
      <FadeInSection>
        <div className="section-header">
          <h2 className="section-title">{heading}</h2>
          <div className="section-divider" />
          <a
            href={viewAllUrl}
            target="_blank"
            rel="noreferrer"
            className="section-header-link"
          >
            {viewAllLabel} →
          </a>
        </div>
      </FadeInSection>

      <div className="projects-grid">
        {cards.map((project, idx) => (
          <FadeInSection key={project.title} delay={idx * 70}>
            <article className="project-card">
              <div>
                <div className="project-card-header">
                  <span className="project-folder-icon">
                    <FolderIcon size={34} />
                  </span>
                  <div className="project-card-links">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                      >
                        <GitHubIcon size={20} />
                      </a>
                    )}
                    {project.external && (
                      <a
                        href={project.external}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} External Link`}
                      >
                        <ExternalLinkIcon size={20} />
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>
              </div>
              <div className="project-card-tech">{project.tech}</div>
            </article>
          </FadeInSection>
        ))}
      </div>
    </section>
  );
}
