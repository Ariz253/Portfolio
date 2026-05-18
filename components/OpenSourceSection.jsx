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
    <Section id={SECTION_IDS.OPEN_SOURCE} title="Open Source Footprint" className="bg-neutral-900">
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
              className="os-card-anim block group bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700/50 hover:border-primary/50 p-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold text-neutral-100 group-hover:text-primary-light transition-colors break-words mr-4">
                  {item.repo}
                </h4>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 whitespace-nowrap">
                  {item.prs}
                </span>
              </div>
              <p className="text-neutral-300 text-sm leading-relaxed">
                {item.impact}
              </p>
              <div className="mt-4 flex items-center text-primary-light text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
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
