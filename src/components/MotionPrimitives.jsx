import { motion } from 'motion/react';

/**
 * Shared editorial motion tokens aligned with the ST Counsel design system:
 * restrained decelerating cubic-bezier, 320ms-720ms durations, zero bounce.
 */
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.1,
};

function isCompactViewport() {
  return typeof window !== 'undefined' && window.innerWidth < 768;
}

export const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.03,
    },
  },
};

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EDITORIAL_EASE,
    },
  },
};

/**
 * Scroll-triggered editorial content block with lighter mobile travel distance.
 */
export function RevealBlock({ children, className = '', delay = 0, as = 'div' }) {
  const Component = motion[as] || motion.div;
  const compact = isCompactViewport();

  return (
    <Component
      initial={{ opacity: 0, y: compact ? 10 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: compact ? 0.42 : 0.55, delay: compact ? Math.min(delay, 0.06) : delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
}

/**
 * Subtle architectural image reveal (lighter fade-only on mobile for 60fps performance).
 */
export function RevealImageFrame({ children, className = '', immediate = false, delay = 0.12 }) {
  const compact = isCompactViewport();

  const initialProps = compact
    ? { opacity: 0, y: 10 }
    : { opacity: 0, clipPath: 'inset(0% 0% 6% 0%)', scale: 1.02 };

  const targetProps = compact
    ? { opacity: 1, y: 0 }
    : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 };

  const animationProps = immediate
    ? { initial: initialProps, animate: targetProps }
    : { initial: initialProps, whileInView: targetProps, viewport: VIEWPORT_ONCE };

  return (
    <motion.div
      {...animationProps}
      transition={{ duration: compact ? 0.48 : 0.72, delay: compact ? 0.06 : delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
