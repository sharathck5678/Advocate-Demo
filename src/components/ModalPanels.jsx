import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { EDITORIAL_EASE } from './MotionPrimitives';

function AccessiblePanel({ isOpen, onClose, title, eyebrow, children }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    closeButtonRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202A3D]/55 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-panel-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            className="max-h-[88dvh] w-full max-w-[680px] overflow-y-auto rounded-[2px] border border-[#24272D]/20 bg-[#FAFAF8] text-[#24272D]"
          >
            <div className="sticky top-0 flex items-start justify-between gap-3 border-b border-[#24272D]/15 bg-[#FAFAF8] px-4 py-4 sm:gap-4 sm:px-8 sm:py-5">
              <div>
                {eyebrow && (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#657184]">
                    {eyebrow}
                  </p>
                )}
                <h2 id="modal-panel-title" className="mt-1 font-editorial text-[22px] text-[#24272D] sm:text-[26px]">
                  {title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-[2px] border border-[#24272D]/25 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#24272D] transition-all duration-300 hover:border-[#202A3D] hover:bg-[#202A3D] hover:text-[#FAFAF8] active:translate-y-[1px]"
              >
                <span>Close</span>
                <X size={14} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="px-4 py-5 sm:px-8 sm:py-7">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function BioModal({ isOpen, onClose }) {
  const { advocateName, designation, barEnrollment, about } = siteConfig;

  return (
    <AccessiblePanel
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="Counsel Profile"
      title={advocateName}
    >
      <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#657184]">
        {designation} — {barEnrollment}
      </p>

      <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[#24272D]/85">
        <p>{about.introduction}</p>
        <p>{about.philosophy}</p>
        <p>{about.commitment}</p>
      </div>

      <dl className="mt-7 divide-y divide-[#24272D]/15 border-t border-b border-[#24272D]/15">
        {about.bioDetails.map((row) => (
          <div key={row.label} className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
            <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#657184] sm:col-span-4">
              {row.label}
            </dt>
            <dd className="text-[14px] text-[#24272D] sm:col-span-8">{row.value}</dd>
          </div>
        ))}
      </dl>
    </AccessiblePanel>
  );
}

export function PrivacyPolicyModal({ isOpen, onClose }) {
  const { brandDisplay, contact } = siteConfig;

  return (
    <AccessiblePanel
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="Practice Governance"
      title="Privacy Policy"
    >
      <div className="space-y-4 text-[15px] leading-[1.7] text-[#24272D]/85">
        <p>
          This Privacy Policy describes how {brandDisplay} handles contact information voluntarily
          provided by visitors seeking a legal consultation.
        </p>
        <h3 className="pt-2 font-editorial text-[20px] text-[#24272D]">
          1. Information Collected
        </h3>
        <p>
          When you use the consultation enquiry form, email link, or WhatsApp contact channel,
          you may share your name, phone number, email address, and a brief summary of your
          matter. This information is used solely to review your request and coordinate a response.
        </p>
        <h3 className="pt-2 font-editorial text-[20px] text-[#24272D]">
          2. Confidentiality &amp; Third-Party Services
        </h3>
        <p>
          Information submitted prior to a formal engagement is treated with discretion; however,
          electronic transmission over email or third-party messaging services (such as WhatsApp)
          is subject to those providers&apos; standard infrastructure policies. Embedded maps are
          served by Google Maps.
        </p>
        <h3 className="pt-2 font-editorial text-[20px] text-[#24272D]">3. Contact</h3>
        <p>
          For questions regarding this policy or to request updates to your contact details,
          please write to{' '}
          <a
            href={`mailto:${contact.email}`}
            className="text-[#202A3D] underline underline-offset-4"
          >
            {contact.email}
          </a>
          .
        </p>
      </div>
    </AccessiblePanel>
  );
}

export function LegalDisclaimerModal({ isOpen, onClose }) {
  const { brandDisplay } = siteConfig;

  return (
    <AccessiblePanel
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="Notice & Terms"
      title="Legal Disclaimer"
    >
      <div className="space-y-4 text-[15px] leading-[1.7] text-[#24272D]/85">
        <p>
          The contents of this website are provided by {brandDisplay} strictly for general
          informational purposes and do not constitute legal advice, solicitation, or an
          advertisement of legal services.
        </p>
        <p>
          Reviewing this website or sending an enquiry through the contact form, email, or WhatsApp
          does not create an advocate-client relationship. You should not act or refrain from
          acting upon any information on this site without seeking qualified legal counsel tailored
          to your specific facts and jurisdiction.
        </p>
        <p>
          Please do not transmit privileged, time-sensitive, or confidential documents before a
          conflict check has been completed and an engagement is formally confirmed by the
          chambers.
        </p>
      </div>
    </AccessiblePanel>
  );
}
