import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import HeroCanvas from './HeroCanvas';

export default function Hero() {
  const {
    greetingPrefix,
    greetingName,
    greetingSuffix,
    heroSubtitle,
  } = portfolioData;

  const fullText = `${greetingPrefix}${greetingName}${greetingSuffix}`;
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      setTypedCount(fullText.length);
      return;
    }

    if (typedCount >= fullText.length) return;

    const timer = setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, 68);

    return () => clearTimeout(timer);
  }, [typedCount, fullText.length]);

  const prefixEnd = greetingPrefix.length;
  const nameEnd = prefixEnd + greetingName.length;

  const visiblePrefix = fullText.slice(0, Math.min(typedCount, prefixEnd));
  const visibleName =
    typedCount > prefixEnd
      ? fullText.slice(prefixEnd, Math.min(typedCount, nameEnd))
      : '';
  const visibleSuffix =
    typedCount > nameEnd ? fullText.slice(nameEnd, typedCount) : '';

  return (
    <section id="intro" className="hero-section">
      <div className="hero-inner">
        <HeroCanvas />
        <div className="hero-content">
          <h1 className="hero-title" aria-label={fullText}>
            <span>{visiblePrefix}</span>
            <span className="hero-title-accent">{visibleName}</span>
            <span>{visibleSuffix}</span>
            <span className="typing-cursor" aria-hidden="true">
              |
            </span>
          </h1>
          <p className="hero-subtitle">{heroSubtitle}</p>
        </div>
      </div>
    </section>
  );
}
