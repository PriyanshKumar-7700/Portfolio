import { motion } from 'framer-motion';
import { Cloud, Code2, Database, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import PopSection from './PopSection';

const CATEGORY_META = {
  languages: {
    icon: Code2,
    iconBox:
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
    badge:
      'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-200',
  },
  web: {
    icon: Cloud,
    iconBox:
      'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
    badge:
      'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200',
  },
  data: {
    icon: Database,
    iconBox:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    badge:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200',
  },
  ai: {
    icon: Sparkles,
    iconBox:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    badge:
      'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200',
  },
};

export default function SkillsSection({ isPopped, onSectionClick }) {
  return (
    <PopSection
      id="skills"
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
            Technical Arsenal
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-3">
            Skills &amp; Technologies
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Spanning core languages, EDA &amp; machine learning, SQL database optimization, cloud APIs, and AI/LLM engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const meta = CATEGORY_META[category.id] || CATEGORY_META.languages;
            const Icon = meta.icon;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-lg hover:border-indigo-400 dark:hover:border-sky-400/60 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${meta.iconBox}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {category.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill.name}
                      whileHover={{ scale: 1.05, y: -1 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-50 text-slate-800 border border-slate-200 dark:bg-slate-900/90 dark:text-slate-100 dark:border-slate-700"
                    >
                      <span
                        className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded ${meta.badge}`}
                      >
                        {skill.badge}
                      </span>
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </PopSection>
  );
}
