import { useState, useEffect, useRef } from 'react';
import { SECTION_IDS, RESUME_DOWNLOAD_LINK } from '../constants';
import Section from './Section';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const journeyData = [
  {
    id: 'j1',
    title: 'Spark of Curiosity',
    description: 'My fascination with technology began with wondering how websites and games were built, sparking a desire to create my own digital experiences.',
  },
  {
    id: 'j2',
    title: 'First Lines of Code',
    description: 'Writing my first "Hello, World!" program was a magical moment. Since then, I\'ve been captivated by the power of code to bring ideas to life.',
  },
  {
    id: 'j3',
    title: 'Diving Deeper',
    description: 'From DSA and web development to exploring Machine Learning and Deep Learning, I continuously seek to expand my knowledge and tackle more complex challenges in the CS landscape.',
  },
];


const aboutImages = [
  "/img/workspace.jpeg",
  "/img/project-team.png",
  "/img/hobby.jpg",
];

const AboutSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const containerRef = useRef(null);
  const magneticButtonRef = useRef(null);

  // Image Slideshow Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % aboutImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // GSAP Animations
  useGSAP(() => {
    // 1. Scroll Reveal Timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%", // Triggers when the top of the section hits 75% down the viewport
      }
    });

    // Set initial states
    gsap.set('.about-text', { y: 30, opacity: 0 });
    gsap.set('.journey-item', { x: -30, opacity: 0 });
    gsap.set('.about-right-col', { y: 50, opacity: 0 });

    // Sequence the animations
    tl.to('.about-text', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
      .to('.journey-item', { x: 0, opacity: 1, stagger: 0.15, duration: 0.6, ease: 'back.out(1.2)' }, "-=0.4")
      .to('.about-right-col', { y: 0, opacity: 1, stagger: 0.2, duration: 0.8, ease: 'power3.out' }, "-=0.2");

    // 2. Magnetic Button Effect
    const button = magneticButtonRef.current;
    if (button) {
      const xTo = gsap.quickTo(button, "x", { duration: 0.4, ease: "power3" });
      const yTo = gsap.quickTo(button, "y", { duration: 0.4, ease: "power3" });

      const handleMouseMove = (e) => {
        const rect = button.getBoundingClientRect();
        // Calculate distance from center of button
        const x = (e.clientX - (rect.left + rect.width / 2)) * 0.3; // 30% pull strength
        const y = (e.clientY - (rect.top + rect.height / 2)) * 0.3;
        xTo(x);
        yTo(y);
      };

      const handleMouseLeave = () => {
        // Snap back to center
        xTo(0);
        yTo(0);
        gsap.to(button, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.3)" });
      };

      button.addEventListener("mousemove", handleMouseMove);
      button.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        button.removeEventListener("mousemove", handleMouseMove);
        button.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, { scope: containerRef });

  return (
    <Section id={SECTION_IDS.ABOUT} title="About Me"
      style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-5 gap-12 xl:gap-16 items-start">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-3 space-y-10">
          <p className="about-text text-neutral-200 text-lg md:text-xl leading-relaxed">
            Hi there! I'm <span className="font-bold text-primary-light">Ariz Ejaz Khan</span>, a Computer Science Engineering student (2023 - 2027) at B.M.S. College of Engineering, Bengaluru. My journey into coding began with a simple "Hello, World!" and has since evolved into a passion for full-stack development, deploying production-grade web frameworks, intelligent machine learning architectures, and developer productivity tools. I am heavily invested in core computing algorithms, data structure optimization, and real-world open-source contributions.
          </p>

          {/* My Journey */}
          <div>
            <h3 className="about-text text-2xl font-semibold text-neutral-100 mb-6">My Journey So Far</h3>
            <div className="space-y-6">
          {journeyData.map((item) => (
            <div key={item.id} className="journey-item flex items-start gap-4 p-4 rounded-lg transition-all duration-300"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
            >
              <div className="flex-shrink-0 w-2 h-2 rounded-full mt-2.5 flex-shrink-0"
                   style={{ backgroundColor: 'var(--accent-primary)' }} />
              <div>
                <h4 className="font-semibold text-base mb-1" style={{ color: 'var(--text-primary)' }}>{item.title}</h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{item.description}</p>
              </div>
            </div>
          ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Image Slideshow with "Ken Burns" subtle zoom */}
          <div className="about-right-col relative w-full aspect-[4/3] rounded-xl shadow-2xl overflow-hidden"
               style={{ border: '1px solid var(--border-subtle)' }}>
            {aboutImages.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`About me - aspect ${index + 1}`}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out transform ${
                  index === currentImageIndex 
                    ? 'opacity-100 scale-105' // slight zoom in when active
                    : 'opacity-0 scale-100'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-transparent to-transparent"></div>
          </div>
          
          {/* Magnetic Resume Button */}
          <div className="about-right-col text-center lg:text-left flex justify-center lg:justify-start">
            <div ref={magneticButtonRef} className="inline-block p-4 -m-4">
              <a
                href={RESUME_DOWNLOAD_LINK}
                download="Ariz_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-semibold py-3 px-8 rounded-xl transition-all duration-300"
                style={{ backgroundColor: 'var(--accent-primary)', color: '#0F1115' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--accent-hover)'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--accent-primary)'; }}
              >
                Download My Resume
              </a>
            </div>
          </div>


        </div>
      </div>
    </Section>
  );
};

export default AboutSection;