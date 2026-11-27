import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import {
  VIEWPORT_ONCE,
  RevealBlock,
  staggerContainerVariants,
  staggerItemVariants,
} from './MotionPrimitives';

export default function WhyChooseUs() {
  const { whyChooseUs } = siteConfig;

  return (
    <section
      id="standards"
      className="border-b border-[#24272D]/15 bg-[#FAFAF8] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left Header Column */}
          <RevealBlock className="lg:col-span-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#657184]">
              {whyChooseUs.eyebrow}
            </p>
            <h2 className="section-heading-fluid mt-3 font-editorial text-[#24272D]">
              {whyChooseUs.heading}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#24272D]/80 sm:mt-5">
              {whyChooseUs.intro}
            </p>
          </RevealBlock>

          {/* Right Principles List */}
          <div className="lg:col-span-7">
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="border-t border-[#24272D]/20"
            >
              {whyChooseUs.principles.map((item, idx) => (
                <motion.div
                  key={item.title}
                  variants={staggerItemVariants}
                  className="grid grid-cols-1 gap-2 border-b border-[#24272D]/15 py-5 transition-colors duration-300 hover:bg-[#202A3D]/[0.02] md:grid-cols-12 md:gap-6 md:py-6"
                >
                  <div className="md:col-span-1">
                    <span className="text-[12px] font-semibold tracking-[0.08em] text-[#657184]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-editorial text-[20px] leading-snug text-[#24272D]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-[15px] leading-[1.65] text-[#24272D]/80">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
