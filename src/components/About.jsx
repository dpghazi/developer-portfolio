import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';

export default function About() {
  const {
    heading,
    paragraphs,
    techHeading,
    techStack,
    closingNote,
    avatarSrc,
    avatarAlt,
  } = portfolioData.about;

  return (
    <section id="about" className="section-container">
      <FadeInSection>
        <div className="section-header">
          <h2 className="section-title">{heading}</h2>
          <div className="section-divider" />
        </div>

        <div className="about-content">
          <div className="about-description">
            {paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx}>
                {paragraph.parts.map((part, idx) => {
                  if (part.link) {
                    return (
                      <a
                        key={idx}
                        href={part.link}
                        target="_blank"
                        rel="noreferrer"
                        className="about-inline-link"
                      >
                        {part.text}
                      </a>
                    );
                  }
                  if (part.bold) {
                    return <strong key={idx}>{part.text}</strong>;
                  }
                  return <span key={idx}>{part.text}</span>;
                })}
              </p>
            ))}

            <p>{techHeading}</p>
            <ul className="tech-stack-list">
              {techStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <p>{closingNote}</p>
          </div>

          <div className="about-image-wrap">
            <div className="about-image-frame">
              <img src={avatarSrc} alt={avatarAlt} />
            </div>
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}
