import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LeetCodeIcon, LinkedinIcon } from './Icons';
import { DotGridPattern } from './Graphics';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

export default function Hero({ onOpenResume, onNavigateSection }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      {/* Technical Dot Grid & Ambient Gradient Graphics */}
      <DotGridPattern />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 w-96 h-96 rounded-full bg-indigo-500/12 dark:bg-sky-500/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 w-80 h-80 rounded-full bg-emerald-500/12 dark:bg-indigo-500/12 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-3/5 text-center lg:text-left"
          >
            {/* Status Badge & Location */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400" />
                </span>
                {PROFILE.availability}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-sky-400" />
                {PROFILE.location}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.1] mb-4"
            >
              Hi, I&apos;m{' '}
              <span className="text-indigo-600 dark:text-sky-400">
                {PROFILE.name}
              </span>
            </motion.h1>

            {/* Role Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200 mb-4"
            >
              {PROFILE.role}
            </motion.p>

            {/* Value Proposition */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8"
            >
              {PROFILE.valueProposition}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8"
            >
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="#projects"
                onClick={() => onNavigateSection?.('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-sky-400 dark:hover:bg-sky-300 dark:text-slate-950 shadow-sm hover:shadow transition-colors cursor-pointer"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-indigo-600 dark:text-sky-400" />
                Download Resume
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="#contact"
                onClick={() => onNavigateSection?.('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-800 dark:border-slate-700/80 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-200 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-300 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-300 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-sky-500/50 dark:hover:text-sky-300 transition-colors"
              >
                <LeetCodeIcon className="w-4 h-4" />
                LeetCode
              </a>
            </motion.div>
          </motion.div>

          {/* Right Portrait with Graphic Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="w-full lg:w-2/5 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative Orbit Ring SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 360"
                className="pointer-events-none hidden sm:block absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] text-indigo-300/60 dark:text-sky-500/30"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="172"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                />
              </svg>

              {/* Outer Accent Frame */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl p-1.5 bg-gradient-to-br from-indigo-600 via-sky-500 to-emerald-500 dark:from-sky-400 dark:via-indigo-500 dark:to-emerald-400 shadow-xl shadow-indigo-500/15 dark:shadow-sky-500/10"
              >
                <div className="w-full h-full rounded-[20px] overflow-hidden bg-slate-100 dark:bg-slate-900 border-4 border-white dark:border-[#0B1120] flex items-center justify-center">
                  {!imgError ? (
                    <img
                      src={PROFILE.avatar}
                      alt={PROFILE.name}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="text-5xl font-extrabold text-indigo-600 dark:text-sky-400 font-mono">
                      {PROFILE.initials}
                    </span>
                  )}
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
