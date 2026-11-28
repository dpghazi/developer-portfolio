import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';

export default function Footer() {
  const { line1, line2 } = portfolioData.footer;

  return (
    <footer className="site-footer">
      <FadeInSection>
        <p>{line1}</p>
        <p>{line2}</p>
      </FadeInSection>
    </footer>
  );
}
