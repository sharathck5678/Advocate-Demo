import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import {
  EDITORIAL_EASE,
  VIEWPORT_ONCE,
  RevealBlock,
  RevealImageFrame,
} from './MotionPrimitives';

export default function About({ onOpenBio }) {
  const { about, images, advocateName, designation, barEnrollment } = siteConfig;

  return (
    <section
      id="about"
      className="border-b border-[#24272D]/15 bg-[#FAFAF8] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Column: Image & Restrained Attorney Profile Entry */}
        <div className="lg:col-span-5">
          <RevealImageFrame>
            <div className="group border border-[#24272D]/15 bg-[#F2F1EC] p-2 transition-colors duration-300 hover:border-[#202A3D]/35">
              <div className="overflow-hidden">
                <img
                  src={images.about.src}
                  alt={images.about.alt}
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:aspect-[4/3] lg:aspect-[4/4.3]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </RevealImageFrame>

          {/* Attorney Profile Entry (per design.md) */}
          <RevealBlock delay={0.1} className="mt-6 border-t border-b border-[#24272D]/15 py-4 sm:py-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-editorial text-[21px] leading-snug text-[#24272D] sm:text-[22px]">
                  {advocateName}
                </h3>
                <p className="mt-1 text-[13px] text-[#657184]">{designation}</p>
                <p className="mt-0.5 text-[12px] text-[#657184]">{barEnrollment}</p>
              </div>
              <button
                type="button"
                onClick={onOpenBio}
                className="inline-flex min-h-[44px] shrink-0 items-center border-b border-[#202A3D] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#202A3D] transition-colors duration-300 hover:border-[#657184] hover:text-[#657184] active:translate-y-[1px]"
              >
                View Bio
              </button>
            </div>
          </RevealBlock>
        </div>

        {/* Right Column: Introduction, Qualifications & Legal Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, delay: 0.06, ease: EDITORIAL_EASE }}
          className="lg:col-span-7"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#657184]">
            {about.eyebrow}
          </p>

          <h2 className="section-heading-fluid mt-3 font-editorial text-[#24272D]">
            {about.heading}
          </h2>

          <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-[#24272D]/85">
            <p>{about.introduction}</p>
            <p>{about.philosophy}</p>
            <p>{about.commitment}</p>
          </div>

          {/* Structured Credentials Grid */}
          <div className="mt-9 grid grid-cols-1 gap-7 border-t border-[#24272D]/15 pt-7 sm:mt-10 sm:grid-cols-2 sm:gap-8 sm:pt-8">
            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                Educational Qualifications
              </h3>
              <ul className="mt-3 space-y-2 text-[15px] text-[#24272D]">
                {about.qualifications.map((item, idx) => (
                  <li key={idx} className="border-l-2 border-[#202A3D]/30 pl-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                  Practice Experience
                </h3>
                <p className="mt-2 text-[15px] text-[#24272D]">{about.experience}</p>
              </div>

              <div>
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                  Consultation Languages
                </h3>
                <p className="mt-2 text-[15px] text-[#24272D]">
                  {about.languages.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
