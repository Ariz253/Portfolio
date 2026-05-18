import { useEffect, useState, useRef } from 'react';
import { SECTION_IDS, PHOTO_URL } from '../constants';
import Section from './Section';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const HeroSection = () => {
  const [typedText, setTypedText] = useState('');
  const [showInnovator, setShowInnovator] = useState(false);
  const [showCaret, setShowCaret] = useState(true);

  const typeTargetText = "Full Stack Engineer | Machine Learning & Deep Learning Engineer";
  const innovatorText = "Algorithmic Problem Solver";
  const typingSpeed = 65;
  const innovatorDelay = 500;

  const sectionContentRef = useRef(null);

  useGSAP(() => {
    gsap.set('.hero-anim', { y: 30, opacity: 0 });
    gsap.set('.hero-img', { x: 40, opacity: 0, scale: 0.95 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.hero-title',   { y: 0, opacity: 1, duration: 0.9, delay: 0.2 })
      .to('.hero-subtitle',{ y: 0, opacity: 1, duration: 0.7 }, '-=0.5')
      .to('.hero-desc',    { y: 0, opacity: 1, duration: 0.7 }, '-=0.5')
      .to('.hero-btn',     { y: 0, opacity: 1, duration: 0.6, stagger: 0.15 }, '-=0.5')
      .to('.hero-img',     { x: 0, opacity: 1, scale: 1, duration: 1.0, ease: 'expo.out' }, '-=0.9');
  }, { scope: sectionContentRef });

  useEffect(() => {
    if (typedText.length < typeTargetText.length) {
      setShowCaret(true);
      const timer = setTimeout(() => {
        setTypedText(typeTargetText.substring(0, typedText.length + 1));
      }, typingSpeed);
      return () => clearTimeout(timer);
    } else {
      setShowCaret(false);
      const innovatorTimer = setTimeout(() => setShowInnovator(true), innovatorDelay);
      return () => clearTimeout(innovatorTimer);
    }
  }, [typedText]);

  const navigateToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const headerHeight = document.querySelector('header')?.offsetHeight || 64;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: sectionTop, behavior: 'smooth' });
    }
  };

  return (
    <Section
      id={SECTION_IDS.HOME}
      className="min-h-screen flex items-center pt-28 md:pt-24 relative overflow-hidden"
    >
      {/* Faint grid texture */}
      <div className="atm-grid" />
      {/* Soft bronze radial glow */}
      <div className="atm-glow" style={{ background: 'radial-gradient(ellipse 65% 55% at 60% 50%, rgba(176,141,87,0.055) 0%, transparent 70%)' }} />

      <div ref={sectionContentRef} className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">

        {/* LEFT: Text Content */}
        <div className="md:w-3/5 text-center md:text-left">
          <p className="hero-anim hero-title text-sm font-semibold tracking-[0.2em] uppercase mb-4"
             style={{ color: 'var(--accent-primary)' }}>
            Software Engineer · AI/ML · Open Source
          </p>

          <h1 className="hero-anim hero-title text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
              style={{ color: 'var(--text-primary)' }}>
            Hello, I'm{' '}
            <span style={{ color: 'var(--accent-primary)' }}>Ariz Ejaz Khan</span>
          </h1>

          {/* Typing animation */}
          <div className="hero-anim hero-subtitle mb-6" style={{ minHeight: '3rem' }}>
            <p className="text-xl sm:text-2xl font-medium" style={{ color: 'var(--text-secondary)' }}>
              <span className="inline-block align-bottom">{typedText}</span>
              {showCaret && typedText.length < typeTargetText.length && (
                <span className="border-r-2 animate-caret-blink inline-block h-[1em] relative top-[0.1em] ml-px"
                      style={{ borderColor: 'var(--accent-primary)' }} />
              )}
              {showInnovator && (
                <span className="inline-block ml-1 opacity-0 animate-fade-in"
                      style={{ color: 'var(--accent-light)' }}>
                  {innovatorText}
                </span>
              )}
            </p>
          </div>

          <p className="hero-anim hero-desc text-base sm:text-lg mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed"
             style={{ color: 'var(--text-secondary)' }}>
            A software engineer specializing in production-grade web frameworks, intelligent machine
            learning architectures, and developer productivity tools. Passionate about core computing
            algorithms, data structure optimization, and real-world open-source contributions.
          </p>

          <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              onClick={() => navigateToSection(SECTION_IDS.PROJECTS)}
              className="hero-anim hero-btn font-semibold py-3 px-8 rounded-xl transition-all duration-300"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: '#0F1115',
              }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--accent-hover)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--accent-primary)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              View My Projects
            </button>
            <button
              onClick={() => navigateToSection(SECTION_IDS.CONTACT)}
              className="hero-anim hero-btn font-semibold py-3 px-8 rounded-xl transition-all duration-300"
              style={{
                backgroundColor: 'transparent',
                border: '1px solid var(--border-accent)',
                color: 'var(--accent-primary)',
              }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--accent-soft)'; e.currentTarget.style.borderColor = 'var(--accent-primary)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'var(--border-accent)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Get In Touch
            </button>
          </div>
        </div>

        {/* RIGHT: Photo */}
        <div className="md:w-2/5 flex justify-center">
          <div className="relative">
            {/* Bronze ring accent */}
            <div className="absolute inset-0 rounded-full"
                 style={{
                   background: 'conic-gradient(from 0deg, var(--accent-primary), transparent 60%, var(--accent-primary))',
                   padding: '2px',
                   borderRadius: '50%',
                   transform: 'scale(1.04)',
                   opacity: 0.5,
                 }} />
            <img
              src={PHOTO_URL}
              alt="Ariz Ejaz Khan — Software Engineer"
              className="hero-img rounded-full w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-cover relative z-10"
              style={{
                border: '2px solid var(--border-accent)',
                boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
              }}
            />
          </div>
        </div>

      </div>
    </Section>
  );
};

export default HeroSection;