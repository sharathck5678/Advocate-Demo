import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  EDITORIAL_EASE,
  VIEWPORT_ONCE,
  RevealBlock,
  staggerContainerVariants,
  staggerItemVariants,
} from './MotionPrimitives';

export default function PracticeAreas({ onSelectService }) {
  const enabledAreas = siteConfig.practiceAreas.filter((area) => area.enabled);
  const [expandedId, setExpandedId] = useState(enabledAreas[0]?.id ?? null);

  const toggleItem = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="practice-areas"
      className="border-b border-[#24272D]/15 bg-[#FAFAF8] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-10">
        {/* Section Header */}
        <RevealBlock className="grid grid-cols-1 gap-5 pb-8 sm:pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#657184]">
              Practice Areas
            </p>
            <h2 className="section-heading-fluid mt-3 font-editorial text-[#24272D]">
              Focused Legal Services
            </h2>
          </div>
          <p className="text-[16px] leading-[1.65] text-[#657184] lg:col-span-5">
            Select a practice area below to review scope of work or request a tailored legal
            consultation.
          </p>
        </RevealBlock>

        {/* Numbered Service Index with Touch-Friendly Controls */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="border-t border-[#24272D]/20"
        >
          {enabledAreas.map((area, index) => {
            const numberLabel = String(index + 1).padStart(2, '0');
            const isOpen = expandedId === area.id;

            return (
              <motion.div
                key={area.id}
                variants={staggerItemVariants}
                className="border-b border-[#24272D]/15 transition-colors duration-300 hover:bg-[#202A3D]/[0.02]"
              >
                <div className="grid grid-cols-1 items-baseline gap-3 py-6 md:grid-cols-12 md:gap-6 md:py-8">
                  {/* Two-digit Service Number */}
                  <div className="md:col-span-1">
                    <span className="font-sans text-[13px] font-semibold tracking-[0.08em] text-[#657184]">
                      {numberLabel}
                    </span>
                  </div>

                  {/* Service Title */}
                  <div className="md:col-span-4">
                    <h3 className="font-editorial text-[22px] leading-snug text-[#24272D] sm:text-[25px]">
                      {area.title}
                    </h3>
                  </div>

                  {/* Concise Summary */}
                  <div className="md:col-span-5">
                    <p className="text-[15px] leading-[1.65] text-[#24272D]/80">
                      {area.shortDescription}
                    </p>
                  </div>

                  {/* Touch-Friendly Learn More Action */}
                  <div className="pt-1 md:col-span-2 md:pt-0 md:text-right">
                    <button
                      type="button"
                      onClick={() => toggleItem(area.id)}
                      aria-expanded={isOpen}
                      aria-controls={`practice-panel-${area.id}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-transparent text-[12px] font-semibold uppercase tracking-[0.12em] text-[#202A3D] transition-colors duration-300 hover:border-[#202A3D]"
                    >
                      {isOpen ? 'Close' : 'Learn More'}
                      <ChevronDown
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Animated Accordion Scope Details */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`practice-panel-${area.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 pb-7 md:grid-cols-12 md:gap-6 md:pb-8">
                        <div className="hidden md:col-span-1 md:block" />
                        <div className="border-t border-[#24272D]/10 pt-5 md:col-span-11">
                          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8">
                            <div className="lg:col-span-6">
                              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                                Overview
                              </p>
                              <p className="mt-2.5 text-[15px] leading-[1.7] text-[#24272D]/85">
                                {area.details}
                              </p>
                              <a
                                href="#contact"
                                onClick={() => onSelectService?.(area.title)}
                                className="group mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#202A3D] px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAFAF8] transition-all duration-300 hover:bg-[#151C29] active:translate-y-[1px] sm:w-auto"
                              >
                                <span>Enquire About {area.title}</span>
                                <ArrowRight
                                  size={13}
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                                />
                              </a>
                            </div>

                            <div className="lg:col-span-6">
                              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                                Typical Scope of Work
                              </p>
                              <ul className="mt-2.5 space-y-2 text-[15px] text-[#24272D]/85">
                                {area.scope.map((point, idx) => (
                                  <li key={idx} className="flex items-start gap-2.5">
                                    <span
                                      aria-hidden="true"
                                      className="mt-2.5 h-1 w-1 shrink-0 bg-[#657184]"
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
