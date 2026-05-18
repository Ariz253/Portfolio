import { useRef } from 'react';
import { SECTION_IDS } from '../constants';
import Section from './Section';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillsData = [
  { name: 'C', proficiency: 'Competent', category: 'Languages', description: 'Systems programming and algorithmic foundation.' },
  { name: 'C++', proficiency: 'Proficient', category: 'Languages', description: 'Core language for competitive programming and high-performance applications.' },
  { name: 'Python', proficiency: 'Proficient', category: 'Languages', description: 'Primary language for AI/ML, data processing, and scripting.' },
  { name: 'Java', proficiency: 'Competent', category: 'Languages', description: 'Object-oriented programming and enterprise applications.' },
  { name: 'JavaScript', proficiency: 'Competent', category: 'Languages', description: 'Core language for dynamic web development.' },
  { name: 'HTML', proficiency: 'Competent', category: 'Languages', description: 'Standard markup language for web structure.' },
  { name: 'CSS', proficiency: 'Competent', category: 'Languages', description: 'Styling language for web interfaces.' },
  { name: 'SQL', proficiency: 'Competent', category: 'Languages', description: 'Database querying and management.' },

  { name: 'React', proficiency: 'Competent', category: 'Frameworks & Stack', description: 'Library for building user interfaces.' },
  { name: 'Node.js', proficiency: 'Competent', category: 'Frameworks & Stack', description: 'Backend JavaScript runtime environment.' },
  { name: 'Express.js', proficiency: 'Competent', category: 'Frameworks & Stack', description: 'Web application framework for Node.js.' },
  { name: 'Socket.IO', proficiency: 'Competent', category: 'Frameworks & Stack', description: 'Real-time, bidirectional, and event-based communication.' },
  { name: 'MongoDB', proficiency: 'Competent', category: 'Frameworks & Stack', description: 'NoSQL document-oriented database.' },
  { name: 'TensorFlow', proficiency: 'Competent', category: 'Frameworks & Stack', description: 'End-to-end open source machine learning platform.' },
  { name: 'Streamlit', proficiency: 'Competent', category: 'Frameworks & Stack', description: 'Fastest way to build and share data apps in Python.' },
  { name: 'Deep Learning (CNN)', proficiency: 'Proficient', category: 'Frameworks & Stack', description: 'Experience building and training Convolutional Neural Networks for computer vision.' },
  { name: 'Scikit-Learn', proficiency: 'Competent', category: 'Frameworks & Stack', description: 'Machine learning library for classification, regression, and clustering algorithms.' },

  { name: 'Data Structures & Algorithms (DSA)', proficiency: 'Proficient', category: 'CS Fundamentals', description: 'Core computer science concepts for optimized problem solving.' },
  { name: 'Operating Systems (OS)', proficiency: 'Competent', category: 'CS Fundamentals', description: 'Fundamental understanding of system resource management.' },
  { name: 'Object-Oriented Programming (OOP)', proficiency: 'Proficient', category: 'CS Fundamentals', description: 'Programming paradigm based on the concept of objects.' },
  { name: 'Computer Networks', proficiency: 'Competent', category: 'CS Fundamentals', description: 'Understanding of network protocols, architectures, and data communication.' },
  { name: 'RESTful APIs', proficiency: 'Proficient', category: 'CS Fundamentals', description: 'Architectural style for designing networked applications and scalable services.' },

  { name: 'Git & GitHub', proficiency: 'Proficient', category: 'Tools', description: 'Version control system for collaboration and code management.' },
  { name: 'Firebase', proficiency: 'Competent', category: 'Tools', description: 'Backend-as-a-Service platform for database, hosting, and authentication.' },
  { name: 'Jupyter Notebook', proficiency: 'Competent', category: 'Tools', description: 'Interactive computing environment for data science and ML experimentation.' }
];

const proficiencyStyles = {
  Proficient: { background: 'rgba(176,141,87,0.12)', color: '#D1A56D', border: '1px solid rgba(176,141,87,0.28)' },
  Competent: { background: 'rgba(167,173,183,0.08)', color: '#A7ADB7', border: '1px solid rgba(167,173,183,0.2)' },
  Familiar: { background: 'rgba(167,173,183,0.05)', color: '#6B7280', border: '1px solid rgba(167,173,183,0.12)' },
};

const SkillsSection = () => {
  const containerRef = useRef(null);
  const categories = Array.from(new Set(skillsData.map(skill => skill.category)));

  useGSAP(() => {
    // Select all category blocks
    const categoryBlocks = gsap.utils.toArray('.skill-category-block');

    categoryBlocks.forEach((block) => {
      const title = block.querySelector('.category-title');
      const items = block.querySelectorAll('.skill-item');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: block,
          start: 'top 85%',
        }
      });

      // Set initial state
      gsap.set(title, { x: -20, opacity: 0 });
      gsap.set(items, { y: 20, opacity: 0, scale: 0.95 });

      // Animate title then stagger the skill items
      tl.to(title, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .to(items, { 
          y: 0, 
          opacity: 1, 
          scale: 1, 
          duration: 0.5, 
          stagger: 0.05, // Fast pop-in effect
          ease: 'back.out(1.5)' 
        }, "-=0.3");
    });
  }, { scope: containerRef });

  return (
    <Section id={SECTION_IDS.SKILLS} title="Technical Skills" className="overflow-hidden"
      style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div ref={containerRef} className="space-y-16 max-w-5xl mx-auto">
        {categories.map(category => (
          <div key={category} className="skill-category-block">
            
            <h3 className="category-title text-xl font-bold mb-8 flex items-center"
                style={{ color: 'var(--text-primary)' }}>
              <span className="w-6 h-px mr-4 hidden sm:block" style={{ backgroundColor: 'var(--accent-primary)' }}></span>
              {category}
            </h3>
            
            <div className="flex flex-wrap gap-4 sm:gap-5">
              {skillsData
                .filter(skill => skill.category === category)
                .map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-item group relative p-4 rounded-xl transition-all duration-300 cursor-default flex-grow sm:flex-grow-0 min-w-[140px]"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-accent)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                  >
                    <div className="flex flex-col h-full justify-between gap-3">
                      <span className="font-semibold text-base tracking-wide" style={{ color: 'var(--text-primary)' }}>{skill.name}</span>
                      <span className="self-start text-xs px-2.5 py-0.5 rounded-full"
                            style={proficiencyStyles[skill.proficiency]}>
                        {skill.proficiency}
                      </span>
                    </div>

                    {/* Tooltip */}
                    {skill.description && (
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 w-64 p-4
                                     text-sm rounded-xl shadow-2xl
                                     opacity-0 invisible group-hover:opacity-100 group-hover:visible
                                     transition-all duration-300 ease-in-out pointer-events-none z-20
                                     group-hover:-translate-y-2"
                           style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-accent)', color: 'var(--text-secondary)' }}>
                        <p className="font-bold mb-1.5" style={{ color: 'var(--accent-primary)' }}>{skill.name}</p>
                        <p className="leading-relaxed">{skill.description}</p>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default SkillsSection;