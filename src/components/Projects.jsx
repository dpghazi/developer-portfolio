import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  FolderIcon,
  GitHubIcon,
} from './Icons';

export default function Projects() {
  const { heading, viewAllLabel, viewAllUrl, featured, cards } =
    portfolioData.projects;
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || featured.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % featured.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, featured.length]);

  const currentSlide = featured[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % featured.length);
  };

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

        <div
          className="spotlight-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-roledescription="carousel"
          aria-label="Featured projects"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            className="spotlight-slide-bg"
          />

          <div className="spotlight-overlay">
            <h3 className="spotlight-title">{currentSlide.title}</h3>
            <p className="spotlight-desc">{currentSlide.description}</p>
            <p className="spotlight-tech">{currentSlide.tech}</p>
            <div className="spotlight-links">
              {currentSlide.github && (
                <a
                  href={currentSlide.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${currentSlide.title} GitHub`}
                >
                  <GitHubIcon size={22} />
                </a>
              )}
              {currentSlide.external && (
                <a
                  href={currentSlide.external}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${currentSlide.title} Live Demo`}
                >
                  <ExternalLinkIcon size={22} />
                </a>
              )}
            </div>
          </div>

          <button
            type="button"
            className="carousel-arrow prev"
            onClick={handlePrev}
            aria-label="Previous project"
          >
            <ChevronLeftIcon />
          </button>
          <button
            type="button"
            className="carousel-arrow next"
            onClick={handleNext}
            aria-label="Next project"
          >
            <ChevronRightIcon />
          </button>

          <div className="carousel-indicators" role="tablist">
            {featured.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-label={`Show ${item.title}`}
                aria-selected={idx === slideIndex}
                className={`carousel-dot ${idx === slideIndex ? 'active' : ''}`}
                onClick={() => setSlideIndex(idx)}
              />
            ))}
          </div>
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
