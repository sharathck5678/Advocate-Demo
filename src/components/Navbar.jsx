import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { EDITORIAL_EASE } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Practice Areas', href: '#practice-areas' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll & support Escape / desktop resize cleanup when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className={`sticky top-0 z-40 bg-[#FAFAF8] transition-colors duration-300 ${
        scrolled ? 'border-b border-[#24272D]/15' : 'border-b border-[#24272D]/10'
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3.5 sm:px-8 sm:py-4 lg:px-10">
        {/* Firm / Advocate Wordmark */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group min-w-0 flex flex-col transition-opacity duration-300 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#202A3D]"
          aria-label={`${siteConfig.brandDisplay} — Home`}
        >
          <span className="truncate font-editorial text-[18px] leading-tight tracking-[-0.01em] text-[#24272D] xs:text-[20px] sm:text-[22px]">
            {siteConfig.brandDisplay}
          </span>
          <span className="mt-0.5 truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[#657184] sm:text-[11px] sm:tracking-[0.14em]">
            {siteConfig.designation}
          </span>
        </a>

        {/* Desktop Navigation with Animated Underlines */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link-animated text-[13px] font-medium tracking-[0.04em] text-[#24272D] transition-colors duration-300 hover:text-[#202A3D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary Consultation CTA + Mobile Menu Toggle (min 44x44px touch target) */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <a
            href="#contact"
            className="hidden rounded-[2px] bg-[#202A3D] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FAFAF8] transition-all duration-300 hover:bg-[#151C29] active:translate-y-[1px] md:inline-flex"
          >
            Book a Consultation
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#24272D]/20 text-[#24272D] transition-colors duration-300 hover:border-[#202A3D] hover:text-[#202A3D] active:translate-y-[1px] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer with Scroll Lock */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-[#24272D]/15 bg-[#FAFAF8] lg:hidden"
          >
            <div className="px-4 pt-3 pb-8 sm:px-8">
              <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#24272D]/10">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className="flex min-h-[48px] items-center justify-between py-3 text-[16px] font-medium text-[#24272D] transition-colors duration-200 hover:text-[#202A3D]"
                  >
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-5 pt-2">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-[#202A3D] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FAFAF8] transition-all duration-300 hover:bg-[#151C29] active:translate-y-[1px]"
                >
                  Book a Consultation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
