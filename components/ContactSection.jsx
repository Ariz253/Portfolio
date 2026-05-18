import React, { useState, useRef } from 'react';
import { SECTION_IDS } from '../constants';
import Section from './Section';
import GitHubIcon from './icons/GitHubIcon';
import LinkedInIcon from './icons/LinkedInIcon';
import LeetCodeIcon from './icons/LeetCodeIcon';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import emailjs from '@emailjs/browser';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Ariz253', icon: <GitHubIcon /> },
  { name: 'LinkedIn', url: '#', icon: <LinkedInIcon /> },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  
  const containerRef = useRef(null);

  // --- GSAP Entrance Animations ---
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%", // Trigger when section is 75% in view
      }
    });

    // Animate Left Side (Info)
    tl.fromTo('.contact-info-anim',
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
    )
    // Spring animation for social icons
    .fromTo('.social-icon-anim',
      { scale: 0, opacity: 0, rotation: -45 },
      { scale: 1, opacity: 1, rotation: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' },
      "-=0.4"
    )
    // Animate Right Side (Form Card)
    .fromTo('.contact-form-card',
       { x: 50, opacity: 0 },
       { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
       "-=1" // Sync with left side
    )
    // Cascade form inputs
    .fromTo('.form-field-anim',
       { y: 20, opacity: 0 },
       { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
       "-=0.4"
    );

  }, { scope: containerRef });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('All fields are required.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    // Animate button click success state
    gsap.to('.submit-btn', { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 });
    
    // Actual EmailJS integration
    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    })
    .catch((err) => {
      setError('Failed to send message.');
      console.error(err);
    });
  };

  return (
    <Section id={SECTION_IDS.CONTACT} title="Get In Touch" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 overflow-hidden py-4">
        
        {/* LEFT COLUMN: Contact Info */}
        <div className="flex flex-col justify-center">
          <h3 className="contact-info-anim text-3xl md:text-4xl font-bold mb-6 leading-tight"
              style={{ color: 'var(--text-primary)' }}>
            Let's build something{' '}
            <span style={{ color: 'var(--accent-primary)' }}>together.</span>
          </h3>
          <p className="contact-info-anim mb-8 text-lg leading-relaxed"
             style={{ color: 'var(--text-secondary)' }}>
            I'm always open to discussing new projects, creative ideas, or opportunities.
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="contact-info-anim p-6 rounded-xl inline-block mb-10"
               style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
            <p className="text-xs mb-1 uppercase tracking-wider font-semibold" style={{ color: 'var(--text-secondary)' }}>Direct Email</p>
            <a
              href="mailto:your.email@example.com"
              className="text-lg font-medium flex items-center group transition-colors"
              style={{ color: 'var(--accent-primary)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-hover)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--accent-primary)'}
            >
              [Insert Your Email Here]
              <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
          </div>

          <div className="flex space-x-6 items-center">
            <span className="contact-info-anim text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Connect:</span>
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`My ${link.name} profile`}
                className="social-icon-anim group p-2.5 rounded-full transition-all duration-300"
                style={{ border: '1px solid var(--border-subtle)', backgroundColor: 'transparent' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-accent)'; e.currentTarget.style.backgroundColor = 'var(--accent-soft)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                {React.cloneElement(link.icon, { className: 'w-5 h-5', style: { color: 'var(--text-secondary)' } })}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Contact Form */}
        <div className="contact-form-card rounded-2xl p-8 md:p-10 relative"
             style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
          

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="form-field-anim">
              <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider mb-2"
                     style={{ color: 'var(--text-secondary)' }}>Full Name</label>
              <input
                type="text" name="name" id="name" value={formData.name} onChange={handleChange} required
                className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-300"
                style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                onFocus={e => e.currentTarget.style.borderColor = 'var(--border-accent)'}
                onBlur={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                placeholder="John Doe"
              />
            </div>
            
            <div className="form-field-anim">
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider mb-2"
                     style={{ color: 'var(--text-secondary)' }}>Email Address</label>
              <input
                type="email" name="email" id="email" value={formData.email} onChange={handleChange} required
                className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-300"
                style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                onFocus={e => e.currentTarget.style.borderColor = 'var(--border-accent)'}
                onBlur={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                placeholder="john@example.com"
              />
            </div>
            
            <div className="form-field-anim">
              <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider mb-2"
                     style={{ color: 'var(--text-secondary)' }}>Subject</label>
              <input
                type="text" name="subject" id="subject" value={formData.subject} onChange={handleChange} required
                className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-300"
                style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                onFocus={e => e.currentTarget.style.borderColor = 'var(--border-accent)'}
                onBlur={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                placeholder="How can I help you?"
              />
            </div>
            
            <div className="form-field-anim">
              <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider mb-2"
                     style={{ color: 'var(--text-secondary)' }}>Message</label>
              <textarea
                name="message" id="message" rows={5} value={formData.message} onChange={handleChange} required
                className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-300 resize-none"
                style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                onFocus={e => e.currentTarget.style.borderColor = 'var(--border-accent)'}
                onBlur={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                placeholder="Write your message here..."
              ></textarea>
            </div>

            <div className="form-field-anim h-6">
              {error && <p className="text-sm" style={{ color: '#e87070' }}>{error}</p>}
              {isSubmitted && <p className="text-sm font-medium" style={{ color: 'var(--accent-primary)' }}>✓ Thank you! Your message has been sent.</p>}
            </div>
            
            <div className="form-field-anim pt-2">
              <button
                type="submit"
                className="submit-btn w-full flex justify-center py-4 px-8 rounded-xl text-base font-bold transition-all duration-300"
                style={{ backgroundColor: 'var(--accent-primary)', color: '#0F1115' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--accent-hover)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--accent-primary)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
};

export default ContactSection;