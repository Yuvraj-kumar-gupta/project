import React, { useState, useEffect } from 'react';
import { SectionIntro } from './components/SectionIntro';
import { SectionSolutions } from './components/SectionSolutions';
import { SectionResearch } from './components/SectionResearch';
import { SectionDesign } from './components/SectionDesign';
import { SectionConclusion } from './components/SectionConclusion';
import { LoadingScreen } from './components/LoadingScreen';
import { PixelBackground } from './components/PixelBackground';

// Right-Side Navigation with Scroll Tracking
const SideNav = () => {
  const [activeSection, setActiveSection] = useState('intro');

  const sections = [
    { id: 'intro', label: 'Overview' },
    { id: 'solutions', label: 'Solution' },
    { id: 'research', label: 'Research' },
    { id: 'design', label: 'Design' },
    { id: 'conclusion', label: 'Future' },
  ];

  useEffect(() => {
    // Observer to update active state based on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },

      {
        threshold: 0, // Must be 0 because tall sections might never reach higher thresholds within the narrow rootMargin
        rootMargin: "-50% 0px -50% 0px" // Exact center line detection
      }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-end gap-8 mix-blend-difference">
      {sections.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => scrollTo(id)}
          className="group flex items-center gap-4 focus:outline-none relative py-2"
          aria-label={`Scroll to ${label}`}
        >
          {/* Label - Reveals on hover or active */}
          <span
            className={`absolute right-8 text-[10px] font-mono uppercase tracking-widest whitespace-nowrap transition-all duration-300 origin-right ${activeSection === id
              ? 'text-white opacity-100 translate-x-0'
              : 'text-zinc-500 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0'
              }`}
          >
            {label}
          </span>

          {/* Dot Indicator */}
          <div className="relative flex items-center justify-center w-3 h-3">
            {/* Active Ring */}
            <div
              className={`absolute inset-0 rounded-full border border-white transition-all duration-500 ${activeSection === id ? 'scale-150 opacity-100' : 'scale-0 opacity-0'
                }`}
            />
            {/* Core Dot */}
            <div
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${activeSection === id
                ? 'bg-white'
                : 'bg-zinc-600 group-hover:bg-zinc-400'
                }`}
            />
          </div>
        </button>
      ))}

      {/* Decorative Line connecting the navigation items */}
      <div className="absolute top-4 bottom-4 right-[5px] w-px bg-gradient-to-b from-transparent via-zinc-800 to-transparent -z-10" />
    </nav>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);

  const emailSubject = encodeURIComponent("Project Inquiry");
  const emailBody = encodeURIComponent("Hi Yuvraj,\n\nI came across your portfolio and I'm interested in your services. Can we schedule a meeting?\n\nRegards,\n[Name]");
  const mailtoLink = `mailto:Yuvrajkumar0221@gmail.com?subject=${emailSubject}&body=${emailBody}`;

  return (
    <>
      {/* Show Loading Screen initially. It handles its own exit animation before calling setLoading(false) */}
      {loading && <LoadingScreen onFinished={() => setLoading(false)} />}

      <div className={`min-h-screen bg-background text-primary selection:bg-zinc-700 selection:text-white font-sans overflow-x-hidden ${loading ? 'h-screen overflow-hidden' : ''}`}>

        <PixelBackground />

        <SideNav />

        <main className="relative z-10">
          <SectionIntro />
          <SectionSolutions />
          <SectionResearch />
          <SectionDesign />
          <SectionConclusion />
        </main>

        <footer className="relative z-10 border-t border-line bg-background">
          <div className="max-w-7xl mx-auto border-x border-line px-4 py-12 flex flex-col md:flex-row justify-between items-center text-zinc-600 text-sm">
            <p>© 2025 Attend Case Study.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="https://www.linkedin.com/in/yuvrajgupta0221" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="https://www.upwork.com/freelancers/~01f2a01dd44b738e84?mp_source=share" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Upwork</a>
              <a href={mailtoLink} className="hover:text-white transition-colors">Email</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}