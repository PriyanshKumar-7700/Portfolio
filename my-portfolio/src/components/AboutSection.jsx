import { motion } from 'framer-motion';
import { Award, Code2, Cpu, GraduationCap } from 'lucide-react';
import { COURSEWORK, HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import PopSection from './PopSection';

const highlightIcons = [GraduationCap, Code2, Cpu, Award];

export default function AboutSection({ isPopped, onSectionClick }) {
  return (
    <PopSection
      id="about"
      isPopped={isPopped}
      onSectionClick={onSectionClick}
      className="py-16 sm:py-20 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-sky-400 mb-2">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-5">
              Data analytics, AI pipelines &amp; reliable backend code
            </h2>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              {PROFILE.aboutSummary}
            </p>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2.5">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {COURSEWORK.map((course) => (
                  <motion.span
                    key={course}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="font-mono text-xs font-medium px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 dark:bg-sky-500/10 dark:text-sky-300 dark:border-sky-500/25 cursor-default"
                  >
                    {course}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Quick Facts Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-lg hover:border-indigo-400 dark:hover:border-sky-400/60 transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-sky-500/15 dark:text-sky-400 flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                    {item.label}
                  </p>
                  <p className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-0.5">
                    {item.value}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </PopSection>
  );
}
