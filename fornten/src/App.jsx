import { MotionConfig } from 'framer-motion';
import { useMemo } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ScrollToTop } from './components/ScrollToTop';
import { Skills } from './components/Skills';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(
    () => PORTFOLIO_DATA.navLinks.map((link) => link.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col">
        <BackgroundEffects />
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Achievements />
          <Contact />
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}
