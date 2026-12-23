import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, TIMELINE_ITEMS } from '../data/portfolioData';
import PopSection from './PopSection';

export default function TimelineSection({ isPopped, onSectionClick }) {
  return (
    <PopSection
      id="experience"
      isPopped={isPopped}
      onSectionClick={onSectionClick}
      className="py-16 sm:py-20 bg-slate-100/70 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-12"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-sky-400 mb-2">
            Background &amp; Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-3">
            Experience, Education &amp; Certifications
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Academic foundation in Data Science, practical software &amp; analytics experience, and verified industry certifications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Vertical Timeline (Education + Experience + Achievements) */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-indigo-600 dark:text-sky-400" />
                Education &amp; Experience Timeline
              </h3>

              <div className="relative pl-8 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-3.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-300 dark:before:bg-slate-700">
                {TIMELINE_ITEMS.map((item, idx) => {
                  const isExperience = item.type === 'Experience';
                  const NodeIcon = isExperience ? Briefcase : GraduationCap;

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="relative"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-8 sm:-left-10 top-5 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 shadow-xs ${
                          isExperience
                            ? 'bg-indigo-600 border-white text-white dark:bg-sky-400 dark:border-[#0B1120] dark:text-slate-950'
                            : 'bg-white border-indigo-600 text-indigo-700 dark:bg-slate-900 dark:border-sky-400 dark:text-sky-300'
                        }`}
                      >
                        <NodeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>

                      <motion.div
                        whileHover={{ y: -3, scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-lg hover:border-indigo-400 dark:hover:border-sky-400/60 transition-colors cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <span
                            className={`font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                              isExperience
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30'
                                : 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-sky-500/10 dark:text-sky-300 dark:border-sky-500/25'
                            }`}
                          >
                            {item.badge}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-600 dark:text-slate-400">
                            <Calendar className="w-3.5 h-3.5" />
                            {item.period}
                          </span>
                        </div>

                        <h4 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-1">
                          {item.title}
                        </h4>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-indigo-700 dark:text-sky-400 mb-3">
                          <span>{item.organization}</span>
                          <span className="text-slate-400 dark:text-slate-600">•</span>
                          <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                            {item.metric}
                          </span>
                        </div>

                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Achievements Box */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-lg hover:border-amber-400 dark:hover:border-amber-400/60 transition-colors cursor-pointer"
            >
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                Achievements
              </h3>
              <ul className="space-y-2">
                {ACHIEVEMENTS.map((achievement) => (
                  <li
                    key={achievement}
                    className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-sky-400 mt-2 shrink-0" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right: Certifications */}
          <div className="lg:col-span-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2.5">
              <Award className="w-5 h-5 text-indigo-600 dark:text-sky-400" />
              Certifications
            </h3>

            <div className="space-y-3.5">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -3, scale: 1.015 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-md hover:border-indigo-400 dark:hover:border-sky-400/60 transition-colors flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
                      {cert.name}
                    </h4>
                    <p className="text-xs sm:text-sm font-medium text-indigo-700 dark:text-sky-400 mb-1">
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {cert.focus}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25 shrink-0">
                    {cert.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PopSection>
  );
}
