import { useEffect, useRef } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import BackToTopButton from './components/BackToTopButton';
import CompetitionsSection from "./components/CompetitionsSection";
import CoursesSection from "./components/CoursesSection";
import OpenSourceSection from "./components/OpenSourceSection";


const App = () => {
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const dot = cursorDotRef.current;
    if (!dot) return;

    const handleMouseMove = (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="font-sans leading-relaxed" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {/* Subtle bronze dot cursor */}
      <div
        ref={cursorDotRef}
        style={{
          position: 'fixed',
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent-primary)',
          opacity: 0.7,
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.05s linear',
        }}
      />

      <Header />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <OpenSourceSection />
        <CompetitionsSection />
        <CoursesSection />
        <ContactSection />
      </main>

      <BackToTopButton />

      <footer style={{ backgroundColor: '#161C18', borderTop: '1px solid var(--border-subtle)' }} className="py-8 text-center text-sm" >
        <p style={{ color: 'var(--text-secondary)' }}>© {new Date().getFullYear()} Ariz Ejaz Khan. All rights reserved.</p>
        <p style={{ color: 'var(--ink-muted)' }} className="mt-1">Designed with ❤️ and React JS.</p>
      </footer>
    </div>
  );
};

export default App;