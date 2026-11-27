import { motion } from 'motion/react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { EDITORIAL_EASE, RevealImageFrame } from './MotionPrimitives';

const heroStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EDITORIAL_EASE },
  },
};

export default function Hero() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <section
      id="home"
      className="border-b border-[#24272D]/15 bg-[#FAFAF8] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Editorial Headline & Primary Actions (Page-load staggered entrance) */}
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.p
            variants={heroItem}
            className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#657184] sm:text-[12px]"
          >
            {siteConfig.hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={heroItem}
            className="hero-headline-fluid mt-3 font-editorial text-[#24272D] sm:mt-4"
          >
            {siteConfig.hero.headline}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-4 max-w-[560px] text-[16px] leading-[1.65] text-[#24272D]/85 sm:mt-6 sm:text-[17px] sm:leading-[1.7]"
          >
            {siteConfig.hero.description}
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <a
              href="#contact"
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[2px] bg-[#202A3D] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FAFAF8] transition-all duration-300 hover:bg-[#151C29] active:translate-y-[1px] sm:w-auto sm:px-7 sm:py-4"
            >
              {siteConfig.hero.primaryCtaLabel}
            </a>

            <a
              href="#practice-areas"
              className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#24272D]/30 bg-transparent px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#24272D] transition-all duration-300 hover:border-[#202A3D] hover:text-[#202A3D] active:translate-y-[1px] sm:w-auto sm:py-4"
            >
              {siteConfig.hero.secondaryCtaLabel}
              <ArrowRight
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#202A3D]/25 px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#202A3D] transition-all duration-300 hover:border-[#202A3D] hover:bg-[#202A3D]/5 active:translate-y-[1px] sm:w-auto sm:py-4"
            >
              <MessageSquare size={15} strokeWidth={1.75} aria-hidden="true" />
              {siteConfig.hero.whatsappCtaLabel}
            </a>
          </motion.div>

          {/* Grounded Practice Summary Strip */}
          <motion.dl
            variants={heroItem}
            className="mt-9 grid grid-cols-1 gap-5 border-t border-[#24272D]/15 pt-6 sm:mt-12 sm:grid-cols-3 sm:gap-6 sm:pt-7"
          >
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                Counsel
              </dt>
              <dd className="mt-1 text-[15px] text-[#24272D]">{siteConfig.advocateName}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                Standing
              </dt>
              <dd className="mt-1 text-[15px] text-[#24272D]">{siteConfig.designation}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                Jurisdiction
              </dt>
              <dd className="mt-1 text-[15px] text-[#24272D]">{siteConfig.jurisdictionSummary}</dd>
            </div>
          </motion.dl>
        </motion.div>

        {/* Architectural Chambers Photograph */}
        <div className="lg:col-span-5">
          <RevealImageFrame immediate delay={0.14}>
            <figure className="group border border-[#24272D]/15 bg-[#F2F1EC] p-2 transition-colors duration-300 hover:border-[#202A3D]/35">
              <div className="overflow-hidden">
                <img
                  src={siteConfig.images.hero.src}
                  alt={siteConfig.images.hero.alt}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:aspect-[4/3] lg:aspect-[4/5]"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#24272D]/10 px-2 pb-1 pt-3 text-[12px] text-[#657184]">
                <span>{siteConfig.firmName}</span>
                <span className="uppercase tracking-[0.1em]">By Appointment</span>
              </figcaption>
            </figure>
          </RevealImageFrame>
        </div>
      </div>
    </section>
  );
}
