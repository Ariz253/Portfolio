import { useRef } from 'react';
import { SECTION_IDS, PROJECT_PLACEHOLDER_IMAGE_BASE } from '../constants';
import Section from './Section';
import ProjectCard from './ProjectCard';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    id: 'project2',
    title: 'MaskVision',
    description: 'Real-time computer vision platform deploying a Convolutional Neural Network (CNN) for high-accuracy facial mask detection and image classification.',
    technologies: ['Python', 'TensorFlow', 'Streamlit', 'OpenCV'],
    imageUrl: `${PROJECT_PLACEHOLDER_IMAGE_BASE}/1e293b/FFFFFF?text=MaskVision`,
    githubUrl: 'https://github.com/Ariz253/MaskVision',
    liveDemoUrl: '#',
  },
  {
    id: 'project3',
    title: 'ChatBolt',
    description: 'High-throughput, real-time messaging architecture engineered with event-driven state synchronization and concurrent websocket infrastructure.',
    technologies: ['React', 'Node.js', 'Express.js', 'Socket.IO'],
    imageUrl: `${PROJECT_PLACEHOLDER_IMAGE_BASE}/1e293b/FFFFFF?text=ChatBolt`,
    githubUrl: 'https://github.com/Ariz253/ChatBolt',
    liveDemoUrl: '#',
  },
  {
    id: 'project4',
    title: 'Agro Health',
    description: 'Collaborative, AI-driven computer vision application designed to scan, classify, and instantly diagnose complex plant and crop pathologies.',
    technologies: ['Python', 'Machine Learning', 'Computer Vision', 'Web Integration'],
    imageUrl: `${PROJECT_PLACEHOLDER_IMAGE_BASE}/1e293b/FFFFFF?text=Agro+Health`,
    githubUrl: 'https://github.com/Ariz253/Agro-Health',
    liveDemoUrl: '#',
  },
  {
    id: 'project5',
    title: 'fineprint.ai',
    description: 'A sophisticated AI document intelligence engine designed to scan, parse, and analyze text documents for granular data insights.',
    technologies: ['Python', 'Natural Language Processing', 'AI Models'],
    imageUrl: `${PROJECT_PLACEHOLDER_IMAGE_BASE}/1e293b/FFFFFF?text=fineprint.ai`,
    githubUrl: 'https://github.com/Ariz253/fineprint-ai',
    liveDemoUrl: '#',
  },
  {
    id: 'project6',
    title: 'yfocus',
    description: 'A specialized, high-performance productivity Chrome extension built to optimize workspace focus, manage developer workflows, and eliminate digital distractions.',
    technologies: ['JavaScript', 'Chrome Extension API', 'CSS'],
    imageUrl: `${PROJECT_PLACEHOLDER_IMAGE_BASE}/1e293b/FFFFFF?text=yfocus`,
    githubUrl: 'https://github.com/Ariz253/yfocus',
    liveDemoUrl: '#',
  },
  {
    id: 'project1',
    title: 'LeetBuddy',
    description: 'AI-powered Chrome extension integrating Google\'s Gemini API to dynamically analyze, optimize, and break down complex algorithmic developer workflows directly on LeetCode.',
    technologies: ['JavaScript', 'Chrome Extension API', 'Google Gemini API'],
    imageUrl: `${PROJECT_PLACEHOLDER_IMAGE_BASE}/1e293b/FFFFFF?text=LeetBuddy`,
    githubUrl: 'https://github.com/Ariz253/LeetBuddy',
    liveDemoUrl: '#',
  }
];

const ProjectsSection = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray('.gsap-project-card');

    gsap.set(cards, { y: 100, opacity: 0 });

    ScrollTrigger.batch(cards, {
      onEnter: (elements) => {
        gsap.to(elements, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          overwrite: true
        });
      },
      start: 'top 85%',
    });
  }, { scope: containerRef });

  return (
    <Section id={SECTION_IDS.PROJECTS} title="Projects" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[1000px]">
        {projectsData.map(project => (
          <div key={project.id} className="gsap-project-card group/card">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </Section>
  );
};

export default ProjectsSection;