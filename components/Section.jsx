import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Section = ({ id, children, className = '', style = {}, title, titleClassName = '' }) => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const lineRef = useRef(null);

  useGSAP(() => {
    // Only animate if a title exists
    if (titleRef.current) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%', // Triggers when the top of the section enters the viewport
          toggleActions: 'play none none reverse'
        }
      });

      tl.fromTo(titleRef.current, 
        { y: -20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      )
      .fromTo(lineRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.5, ease: 'power2.out', transformOrigin: 'center' },
        "-=0.3"
      );
    }
  }, { scope: sectionRef });

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative py-16 md:py-24 overflow-hidden ${className}`}
      style={style}
    >
      {/* Atmosphere: faint grid */}
      <div className="atm-grid" />
      {/* Atmosphere: soft centred bronze radial */}
      <div className="atm-glow" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-screen-xl relative z-10">
        {title && (
          <div className="mb-12 md:mb-16 text-center">
          <h2
              ref={titleRef}
              className={`text-3xl sm:text-4xl font-bold ${titleClassName} opacity-0`}
              style={{ color: 'var(--text-primary)' }}
            >
              {title}
            </h2>
            <div
              ref={lineRef}
              className="mx-auto mt-4 opacity-0"
              style={{ width: '48px', height: '2px', backgroundColor: 'var(--accent-primary)', borderRadius: '2px' }}
            ></div>
          </div>
        )}
        
        {/* Child components handle their own specific GSAP stagger animations */}
        <div className="relative">
         {children}
        </div>
      </div>
    </section>
  );
};

export default Section;