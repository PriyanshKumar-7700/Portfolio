import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  COURSEWORK,
  PROFILE,
  PROJECTS,
  RESUME_CERTIFICATIONS,
  RESUME_SKILL_ROWS,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl"
          >
            {/* Sticky Modal Toolbar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3
                  id="resume-modal-title"
                  className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50"
                >
                  Resume — {PROFILE.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  ATS-ready layout · Click &ldquo;Print / Save PDF&rdquo; to export
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-sky-400 dark:hover:bg-sky-300 dark:text-slate-950 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-lg border border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body (Styled closely after the user's ATS PDF) */}
            <div id="printable-resume" className="p-6 sm:p-10 space-y-5 text-left">
              {/* Header */}
              <div className="text-center pb-3">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide uppercase text-[#1e3a5f] dark:text-sky-300">
                  {PROFILE.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:underline text-slate-800 dark:text-slate-200"
                  >
                    {PROFILE.email}
                  </a>
                  <span aria-hidden="true">|</span>
                  <span>{PROFILE.phone}</span>
                  <span aria-hidden="true">|</span>
                  <a
                    href={PROFILE.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-[#1e3a5f] dark:text-sky-400"
                  >
                    Portfolio
                  </a>
                  <span aria-hidden="true">|</span>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-[#1e3a5f] dark:text-sky-400"
                  >
                    LinkedIn
                  </a>
                  <span aria-hidden="true">|</span>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-[#1e3a5f] dark:text-sky-400"
                  >
                    GitHub
                  </a>
                </p>
              </div>

              {/* SUMMARY */}
              <section>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400 border-b border-[#1e3a5f]/40 dark:border-sky-400/40 pb-1 mb-2">
                  Summary
                </h4>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {PROFILE.aboutSummary}
                </p>
              </section>

              {/* EDUCATION */}
              <section>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400 border-b border-[#1e3a5f]/40 dark:border-sky-400/40 pb-1 mb-2.5">
                  Education
                </h4>
                <div className="space-y-2.5 text-xs sm:text-sm">
                  <div>
                    <div className="flex flex-wrap justify-between gap-2 font-bold text-slate-900 dark:text-slate-100">
                      <span>B.Tech, CSE (Data Science Specialization)</span>
                      <span className="font-semibold">2023 – 2027</span>
                    </div>
                    <p className="italic text-slate-700 dark:text-slate-300">
                      IILM University, Greater Noida
                    </p>
                    <p className="text-slate-700 dark:text-slate-300 mt-0.5">
                      <span className="font-bold text-slate-900 dark:text-slate-100">
                        Relevant Coursework:{' '}
                      </span>
                      {COURSEWORK.join(', ')}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap justify-between gap-2 font-bold text-slate-900 dark:text-slate-100">
                      <span>Intermediate (Class XII), Science (PCM)</span>
                      <span className="font-semibold">2021 – 2023</span>
                    </div>
                    <p className="italic text-slate-700 dark:text-slate-300">
                      Govt. Sr. Sec. School
                    </p>
                  </div>
                </div>
              </section>

              {/* TECHNICAL SKILLS */}
              <section>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400 border-b border-[#1e3a5f]/40 dark:border-sky-400/40 pb-1 mb-2.5">
                  Technical Skills
                </h4>
                <div className="space-y-1.5 text-xs sm:text-sm">
                  {RESUME_SKILL_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                    >
                      <span className="sm:col-span-4 font-bold text-slate-900 dark:text-slate-100">
                        {row.label}
                      </span>
                      <span className="sm:col-span-8 text-slate-700 dark:text-slate-300">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* PROJECTS */}
              <section>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400 border-b border-[#1e3a5f]/40 dark:border-sky-400/40 pb-1 mb-2.5">
                  Projects
                </h4>
                <div className="space-y-3.5 text-xs sm:text-sm">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <div className="flex flex-wrap justify-between gap-2 font-bold text-slate-900 dark:text-slate-100">
                        <span>{project.title}</span>
                        {project.id === 'personal-portfolio' ? (
                          <a
                            href={PROFILE.portfolioUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="underline font-normal text-[#1e3a5f] dark:text-sky-400"
                          >
                            {PROFILE.portfolioDisplay}
                          </a>
                        ) : (
                          <span className="font-semibold">{project.year}</span>
                        )}
                      </div>
                      <p className="italic text-slate-700 dark:text-slate-300 mb-1">
                        {project.tech.filter((t) => t !== 'Tailwind CSS' && t !== 'Framer Motion').join(', ')}
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
                        {project.id === 'personal-portfolio' ? (
                          <li>
                            Built and deployed a React portfolio website presenting my projects, skills and contact details to recruiters.
                          </li>
                        ) : (
                          project.highlights.features.map((bullet, i) => (
                            <li key={i}>{bullet}</li>
                          ))
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* CERTIFICATIONS */}
              <section>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400 border-b border-[#1e3a5f]/40 dark:border-sky-400/40 pb-1 mb-2">
                  Certifications
                </h4>
                <div className="space-y-1 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                  {RESUME_CERTIFICATIONS.map((cert) => (
                    <div key={cert.name} className="flex justify-between gap-4">
                      <span>{cert.name}</span>
                      <span className="font-semibold shrink-0">{cert.year}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* ACHIEVEMENTS */}
              <section>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400 border-b border-[#1e3a5f]/40 dark:border-sky-400/40 pb-1 mb-2">
                  Achievements
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                  {ACHIEVEMENTS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
