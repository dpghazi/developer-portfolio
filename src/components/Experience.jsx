import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';

export default function Experience() {
  const { heading, roles } = portfolioData.experience;
  const [activeIndex, setActiveIndex] = useState(0);
  const currentRole = roles[activeIndex];

  return (
    <section id="experience" className="section-container">
      <FadeInSection>
        <div className="section-header">
          <h2 className="section-title">{heading}</h2>
          <div className="section-divider" />
        </div>

        <div className="experience-layout">
          <div
            className="experience-tablist"
            role="tablist"
            aria-label="Work experience"
          >
            {roles.map((role, index) => (
              <button
                key={role.company}
                type="button"
                role="tab"
                id={`tab-${index}`}
                aria-selected={activeIndex === index}
                aria-controls={`panel-${index}`}
                className={`experience-tab ${
                  activeIndex === index ? 'active' : ''
                }`}
                onClick={() => setActiveIndex(index)}
              >
                {role.company}
              </button>
            ))}
          </div>

          <div
            className="experience-panel"
            role="tabpanel"
            id={`panel-${activeIndex}`}
            aria-labelledby={`tab-${activeIndex}`}
          >
            <h3 className="experience-role-title">
              {currentRole.title}{' '}
              <span className="experience-company">
                @ {currentRole.company}
              </span>
            </h3>
            <p className="experience-range">{currentRole.range}</p>
            <ul className="experience-bullets">
              {currentRole.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}
