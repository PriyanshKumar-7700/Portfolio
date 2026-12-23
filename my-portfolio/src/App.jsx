import { useEffect, useRef, useState } from 'react';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import TimelineSection from './components/TimelineSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'contact'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [poppedSection, setPoppedSection] = useState(null);
  const popTimerRef = useRef(null);

  const triggerSectionPop = (id) => {
    setActiveSection(id);
    setPoppedSection(null);
    requestAnimationFrame(() => {
      setPoppedSection(id);
    });
    if (popTimerRef.current) {
      clearTimeout(popTimerRef.current);
    }
    popTimerRef.current = setTimeout(() => {
      setPoppedSection(null);
    }, 650);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      if (popTimerRef.current) clearTimeout(popTimerRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B1120] dark:text-slate-100 transition-colors duration-300">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        onNavigateSection={triggerSectionPop}
      />

      <main className="flex-1">
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onNavigateSection={triggerSectionPop}
        />
        <AboutSection
          isPopped={poppedSection === 'about'}
          onSectionClick={triggerSectionPop}
        />
        <SkillsSection
          isPopped={poppedSection === 'skills'}
          onSectionClick={triggerSectionPop}
        />
        <ProjectsSection
          isPopped={poppedSection === 'projects'}
          onSectionClick={triggerSectionPop}
        />
        <TimelineSection
          isPopped={poppedSection === 'experience'}
          onSectionClick={triggerSectionPop}
        />
        <ContactSection
          isPopped={poppedSection === 'contact'}
          onSectionClick={triggerSectionPop}
        />
      </main>

      <Footer onNavigateSection={triggerSectionPop} />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
