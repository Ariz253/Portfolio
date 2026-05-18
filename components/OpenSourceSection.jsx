import React, { useRef } from 'react';
import Section from './Section';
import { SECTION_IDS, openSourceData } from '../constants';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const OpenSourceSection = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo('.os-card-anim', 
      { y: 50, opacity: 0 }, 
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.6, 
        stagger: 0.15, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <Section id={SECTION_IDS.OPEN_SOURCE} title="Open Source Footprint" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div ref={containerRef} className="max-w-5xl mx-auto space-y-6">
        <p className="text-neutral-400 text-lg mb-10 text-center max-w-3xl mx-auto">
          Contributing to real-world codebases is a core part of my engineering journey. Here is a timeline of my significant open-source pull requests.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {openSourceData.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="os-card-anim block group p-6 rounded-xl transition-all duration-300"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--border-accent)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.4)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-base font-bold break-words mr-4 transition-colors"
                    style={{ color: 'var(--text-primary)' }}>
                  {item.repo}
                </h4>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
                      style={{ backgroundColor: 'rgba(176,141,87,0.1)', color: 'var(--accent-primary)', border: '1px solid var(--border-accent)' }}>
                  {item.prs}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.impact}
              </p>
              <div className="mt-4 flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300"
                   style={{ color: 'var(--accent-primary)' }}>
                View Repository <span className="ml-1">→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default OpenSourceSection;
