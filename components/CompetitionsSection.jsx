import { useRef } from 'react';
import Section from "./Section";
import { competitions } from "../constants";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Inline Trophy Icon for visual flair
const TrophyIcon = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

export default function CompetitionsSection() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Select all competition cards
    const cards = gsap.utils.toArray('.competition-card');

    // Initial state: pushed down and invisible
    gsap.set(cards, { y: 50, opacity: 0 });

    // ScrollTrigger batch animation
    ScrollTrigger.batch(cards, {
      onEnter: (elements) => {
        gsap.to(elements, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'back.out(1.2)',
          overwrite: true
        });
      },
      start: 'top 85%', // Trigger when section is 85% in view
    });
  }, { scope: containerRef });

  return (
    <Section id="competitions" title="Milestones & Achievements" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div ref={containerRef} className="max-w-4xl mx-auto space-y-6">
        {competitions.map((c, i) => (
          <div 
            key={i} 
          className="competition-card group relative rounded-xl p-6 md:p-8 transition-all duration-300 overflow-hidden"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-accent)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
          >
            {/* Subtle glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

            <div className="relative z-10 flex flex-col md:flex-row gap-4 md:gap-6 md:items-start">
              
              {/* Icon Container */}
              <div className="flex-shrink-0 mt-1 p-3 rounded-full transition-all duration-300"
                   style={{ backgroundColor: 'rgba(176,141,87,0.1)', color: 'var(--accent-primary)' }}>
                <TrophyIcon className="w-6 h-6" />
              </div>

              {/* Content */}
              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 mb-2">
                  <a 
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-lg font-bold transition-colors duration-200 inline-flex items-center"
                    style={{ color: 'var(--text-primary)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-primary)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-primary)'}
                  >
                    {c.title}
                  </a>
                  
                  {/* Date Badge */}
                  <span className="text-xs font-medium px-3 py-1 rounded-full w-fit"
                        style={{ backgroundColor: 'rgba(176,141,87,0.1)', color: 'var(--accent-primary)', border: '1px solid var(--border-accent)' }}>
                    {c.date}
                  </span>
                </div>
                
                <div className="text-sm font-medium mb-4" style={{ color: 'var(--accent-primary)' }}>{c.highlight}</div>
                
                {/* Bullet Points */}
                {c.points?.length ? (
                  <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {c.points.map((p, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-3 mt-1.5 text-xs" style={{ color: 'var(--accent-primary)', opacity: 0.7 }}>◆</span>
                        <span className="leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}