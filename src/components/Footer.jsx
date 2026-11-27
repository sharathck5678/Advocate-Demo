import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { RevealBlock } from './MotionPrimitives';

export default function Footer({ onOpenPrivacy, onOpenDisclaimer }) {
  const { brandDisplay, designation, tagline, practiceAreas, contact, copyrightOwner, socialLinks } =
    siteConfig;
  const enabledAreas = practiceAreas.filter((area) => area.enabled);
  const activeSocials = socialLinks.filter((item) => Boolean(item.url));
  const currentYear = new Date().getFullYear();

  return (
    /* Extra bottom padding clears the floating WhatsApp button on mobile viewports */
    <footer className="bg-[#FAFAF8] pt-12 pb-24 text-[#24272D] sm:pt-14 sm:pb-20 lg:pb-12">
      <RevealBlock as="div" className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-9 border-b border-[#24272D]/15 pb-10 sm:grid-cols-2 sm:gap-10 sm:pb-12 lg:grid-cols-12">
          {/* Firm Description */}
          <div className="sm:col-span-2 lg:col-span-4">
            <p className="font-editorial text-[22px] text-[#24272D]">{brandDisplay}</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
              {designation}
            </p>
            <p className="mt-4 max-w-[340px] text-[14px] leading-[1.65] text-[#24272D]/80">
              {tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
              Navigation
            </h3>
            <ul className="mt-3 space-y-1 text-[14px]">
              <li>
                <a
                  href="#home"
                  className="nav-link-animated inline-flex min-h-[36px] items-center transition-colors hover:text-[#202A3D]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="nav-link-animated inline-flex min-h-[36px] items-center transition-colors hover:text-[#202A3D]"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#practice-areas"
                  className="nav-link-animated inline-flex min-h-[36px] items-center transition-colors hover:text-[#202A3D]"
                >
                  Practice Areas
                </a>
              </li>
              <li>
                <a
                  href="#expertise"
                  className="nav-link-animated inline-flex min-h-[36px] items-center transition-colors hover:text-[#202A3D]"
                >
                  Expertise
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="nav-link-animated inline-flex min-h-[36px] items-center transition-colors hover:text-[#202A3D]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
              Practice Areas
            </h3>
            <ul className="mt-3 space-y-1 text-[14px]">
              {enabledAreas.map((area) => (
                <li key={area.id}>
                  <a
                    href="#practice-areas"
                    className="inline-flex min-h-[36px] items-center transition-colors duration-200 hover:text-[#202A3D] hover:underline hover:underline-offset-4"
                  >
                    {area.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Chambers Contact */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
              Chambers Contact
            </h3>
            <div className="mt-3 space-y-2 text-[14px] text-[#24272D]/85">
              <p className="leading-[1.6]">{contact.officeAddress}</p>
              <p>
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="inline-flex min-h-[36px] items-center transition-colors duration-200 hover:text-[#202A3D] hover:underline"
                >
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-[36px] items-center break-all transition-colors duration-200 hover:text-[#202A3D] hover:underline"
                >
                  {contact.email}
                </a>
              </p>
              <p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center font-semibold text-[#202A3D] underline-offset-4 transition-colors duration-200 hover:underline"
                >
                  WhatsApp Consultation
                </a>
              </p>

              {activeSocials.length > 0 && (
                <div className="flex flex-wrap gap-4 pt-2">
                  {activeSocials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-[#657184] underline-offset-4 transition-colors duration-200 hover:text-[#202A3D] hover:underline"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-7 flex flex-col items-start justify-between gap-3 text-[13px] text-[#657184] sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
          <p>
            &copy; {currentYear} {copyrightOwner}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="inline-flex min-h-[40px] items-center text-[#24272D] underline-offset-4 transition-colors duration-200 hover:text-[#202A3D] hover:underline"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenDisclaimer}
              className="inline-flex min-h-[40px] items-center text-[#24272D] underline-offset-4 transition-colors duration-200 hover:text-[#202A3D] hover:underline"
            >
              Legal Disclaimer
            </button>
          </div>
        </div>
      </RevealBlock>
    </footer>
  );
}
