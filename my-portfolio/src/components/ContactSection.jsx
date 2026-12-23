import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LeetCodeIcon, LinkedinIcon } from './Icons';
import PopSection from './PopSection';

export default function ContactSection({ isPopped, onSectionClick }) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setErrorMsg('Please fill out your name, email, and message.');
      return;
    }
    setErrorMsg('');

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <PopSection
      id="contact"
      isPopped={isPopped}
      onSectionClick={onSectionClick}
      className="py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-300 mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                {PROFILE.availability}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-3">
                Let&apos;s Connect
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                I&apos;m seeking internship and contract opportunities in data analytics and software development. My inbox is always open!
              </p>
            </div>

            {/* Direct Info Cards */}
            <div className="space-y-3">
              {/* Email + One-Click Copy */}
              <motion.div
                whileHover={{ y: -2, scale: 1.01 }}
                className="p-4 rounded-2xl bg-white dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-sky-500/15 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold text-slate-900 hover:text-indigo-700 dark:text-slate-100 dark:hover:text-sky-300 truncate block transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-700 dark:text-slate-100 transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Email
                    </>
                  )}
                </motion.button>
              </motion.div>

              {/* Phone */}
              <motion.a
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.phoneHref}
                className="p-4 rounded-2xl bg-white dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700/80 hover:border-indigo-300 dark:hover:border-sky-500/40 flex items-center gap-3 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-sky-500/15 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {PROFILE.phone}
                  </p>
                </div>
              </motion.a>

              {/* Location */}
              <motion.div
                whileHover={{ y: -2, scale: 1.01 }}
                className="p-4 rounded-2xl bg-white dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700/80 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-sky-500/15 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {PROFILE.location}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-3">
                Developer Profiles
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-500/50 dark:hover:text-sky-300 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-500/50 dark:hover:text-sky-300 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-500/50 dark:hover:text-sky-300 transition-colors"
                >
                  <LeetCodeIcon className="w-4 h-4" />
                  LeetCode
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700/80 shadow-sm"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-1.5">
              Send a Message
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              Fill out the form below to compose an email directly to {PROFILE.email}.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Recruiter or Team Name"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 text-slate-900 placeholder:text-slate-500 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 focus:border-indigo-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:border-slate-700 dark:focus:ring-sky-400/30 dark:focus:border-sky-400 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 text-slate-900 placeholder:text-slate-500 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 focus:border-indigo-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:border-slate-700 dark:focus:ring-sky-400/30 dark:focus:border-sky-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share details about a role, internship, or project collaboration..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 text-slate-900 placeholder:text-slate-500 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 focus:border-indigo-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:border-slate-700 dark:focus:ring-sky-400/30 dark:focus:border-sky-400 transition-colors resize-y"
                />
              </div>

              {errorMsg && (
                <p className="text-sm font-medium text-rose-700 dark:text-rose-400">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-sky-400 dark:hover:bg-sky-300 dark:text-slate-950 shadow-xs transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </motion.button>
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  Opens your default email client pre-filled
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Floating Toast Confirmation */}
      <AnimatePresence>
        {(copied || submitted) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border bg-slate-900 text-white border-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:border-slate-300 text-sm font-semibold"
          >
            <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
            {copied
              ? `Copied ${PROFILE.email} to clipboard`
              : 'Email draft opened in your mail client'}
          </motion.div>
        )}
      </AnimatePresence>
    </PopSection>
  );
}
