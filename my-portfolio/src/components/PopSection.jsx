import { motion } from 'framer-motion';

/**
 * Interactive section container that pops with a spring pulse and accent glow
 * when navigated to or clicked directly.
 */
export default function PopSection({
  id,
  children,
  className = '',
  isPopped = false,
  onSectionClick,
}) {
  const handleClick = (event) => {
    // Avoid re-popping the entire section while typing in form inputs or clicking inner controls
    if (event.target.closest('input, textarea, select, button, a')) {
      return;
    }
    onSectionClick?.(id);
  };

  return (
    <motion.section
      id={id}
      onClick={handleClick}
      animate={
        isPopped
          ? {
              scale: [1, 1.012, 1],
              transition: { type: 'spring', stiffness: 360, damping: 20 },
            }
          : { scale: 1 }
      }
      className={`relative scroll-mt-16 transition-all duration-300 ${
        isPopped
          ? 'ring-2 ring-inset ring-indigo-500/80 dark:ring-sky-400/80 bg-indigo-50/40 dark:bg-sky-950/20 shadow-[0_0_45px_rgba(79,70,229,0.16)] dark:shadow-[0_0_45px_rgba(56,189,248,0.18)]'
          : ''
      } ${className}`}
    >
      {children}
    </motion.section>
  );
}
