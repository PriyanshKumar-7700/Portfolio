import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer({ onNavigateSection }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-[#080D1A] border-t border-slate-200 dark:border-slate-800/80 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-2 font-bold text-base text-slate-900 dark:text-slate-100">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-indigo-600 text-white dark:bg-sky-400 dark:text-slate-950">
              &lt;{PROFILE.initials} /&gt;
            </span>
            <span>{PROFILE.brand}</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.brand}). Built with React, Vite &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => onNavigateSection?.(link.href.replace('#', ''))}
              className="text-xs font-medium text-slate-600 hover:text-indigo-700 dark:text-slate-400 dark:hover:text-sky-300 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 transition-colors cursor-pointer"
        >
          Back to Top
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
