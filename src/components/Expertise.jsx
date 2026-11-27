import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import {
  VIEWPORT_ONCE,
  RevealBlock,
  staggerContainerVariants,
  staggerItemVariants,
} from './MotionPrimitives';

export default function Expertise() {
  const { expertise } = siteConfig;

  return (
    <section
      id="expertise"
      className="border-b border-[#24272D]/15 bg-[#202A3D] py-14 text-[#FAFAF8] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-10">
        <RevealBlock className="grid grid-cols-1 gap-6 pb-10 sm:gap-8 sm:pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FAFAF8]/65">
              {expertise.eyebrow}
            </p>
            <h2 className="section-heading-fluid mt-3 font-editorial text-[#FAFAF8]">
              {expertise.heading}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.65] text-[#FAFAF8]/80 lg:col-span-5">
            {expertise.intro}
          </p>
        </RevealBlock>

        {/* 4-Pillar Architectural Grid */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 border-t border-l border-[#FAFAF8]/15 md:grid-cols-2"
        >
          {expertise.pillars.map((pillar) => (
            <motion.article
              key={pillar.code}
              variants={staggerItemVariants}
              className="border-r border-b border-[#FAFAF8]/15 p-6 transition-colors duration-300 hover:bg-[#FAFAF8]/[0.04] sm:p-8 lg:p-10"
            >
              <span className="font-editorial text-[15px] tracking-[0.08em] text-[#FAFAF8]/60">
                {pillar.code}
              </span>
              <h3 className="mt-3 font-editorial text-[22px] leading-snug text-[#FAFAF8] sm:text-[24px]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#FAFAF8]/80 sm:mt-3.5">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
