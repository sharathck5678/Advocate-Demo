import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ExternalLink,
  AlertCircle,
  Send,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl, getGoogleMapsUrls } from '../utils/whatsapp';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
};

export default function ContactSection({ preselectedService }) {
  const { contact, practiceAreas } = siteConfig;
  const enabledServices = practiceAreas.filter((area) => area.enabled);
  const { embedUrl, directionsUrl, isLocationConfigured } = getGoogleMapsUrls();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({
    status: 'idle',
    message: '',
  });

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = 'Please provide a phone number with 7 to 15 digits.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.service.trim()) {
      nextErrors.service = 'Please select the legal service you require.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 15) {
      nextErrors.message = 'Please briefly describe your query (minimum 15 characters).';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: 'error',
        message: 'Please correct the highlighted fields before continuing.',
      });
      return;
    }

    setErrors({});

    if (contact.contactFormEndpoint) {
      setSubmitState({ status: 'submitting', message: '' });
      try {
        const res = await fetch(contact.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        });

        if (!res.ok) {
          throw new Error('Server rejected the submission.');
        }

        setSubmitState({
          status: 'sent',
          message:
            'Your consultation request has been transmitted to the chambers. We will respond during working hours.',
        });
        setFormData(INITIAL_FORM);
      } catch {
        setSubmitState({
          status: 'error',
          message:
            'Unable to deliver your request through the web endpoint. Please contact the chambers directly via email, phone, or WhatsApp below.',
        });
      }
      return;
    }

    setSubmitState({
      status: 'manual_dispatch',
      message:
        'Your details are validated. Because an automated backend endpoint is not yet connected to this site, please dispatch your inquiry directly via Email or WhatsApp using the pre-filled buttons below.',
    });
  };

  const compiledInquiryText = [
    `Consultation Request — ${siteConfig.brandDisplay}`,
    `Name: ${formData.name}`,
    `Phone: ${formData.phone}`,
    `Email: ${formData.email}`,
    `Service Required: ${formData.service}`,
    `Message: ${formData.message}`,
  ].join('\n');

  const mailtoInquiryHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    `Legal Consultation Inquiry: ${formData.service || 'General'}`
  )}&body=${encodeURIComponent(compiledInquiryText)}`;

  const whatsappInquiryHref = buildWhatsAppUrl(compiledInquiryText);

  // 16px base font-size prevents automatic zoom on iOS mobile form focus
  const inputBaseClass =
    'mt-2 min-h-[46px] w-full rounded-[2px] border bg-[#FAFAF8] px-3.5 py-3 text-[16px] text-[#24272D] placeholder:text-[#657184]/70 transition-colors duration-300 sm:text-[15px]';

  return (
    <section
      id="contact"
      className="border-b border-[#24272D]/15 bg-[#FAFAF8] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <RevealBlock className="max-w-[680px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#657184]">
            {contact.eyebrow}
          </p>
          <h2 className="section-heading-fluid mt-3 font-editorial text-[#24272D]">
            {contact.heading}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#24272D]/80">
            {contact.description}
          </p>
        </RevealBlock>

        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Contact Info & Responsive Google Maps */}
          <div className="space-y-8 lg:col-span-5">
            <RevealBlock delay={0.06} className="border-t border-[#24272D]/20 pt-6">
              <dl className="space-y-5 sm:space-y-6">
                <div className="flex items-start gap-3.5">
                  <Phone
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1.5 shrink-0 text-[#657184]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                      Telephone
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${contact.phoneHref}`}
                        className="inline-flex min-h-[40px] items-center text-[16px] text-[#24272D] underline-offset-4 transition-colors duration-200 hover:text-[#202A3D] hover:underline"
                      >
                        {contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1.5 shrink-0 text-[#657184]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${contact.email}`}
                        className="inline-flex min-h-[40px] items-center break-all text-[15px] text-[#24272D] underline-offset-4 transition-colors duration-200 hover:text-[#202A3D] hover:underline sm:text-[16px]"
                      >
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-[#657184]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                      Chambers Address
                    </dt>
                    <dd className="mt-1 text-[15px] leading-[1.6] text-[#24272D]">
                      {contact.officeAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-[#657184]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657184]">
                      Working Hours
                    </dt>
                    <dd className="mt-1.5 space-y-1 text-[14px] text-[#24272D]/85">
                      {contact.workingHours.map((slot) => (
                        <div key={slot.days} className="flex flex-wrap gap-x-2">
                          <span className="font-semibold text-[#24272D]">{slot.days}:</span>
                          <span>{slot.hours}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* WhatsApp Contact CTA */}
              <div className="mt-7 border-t border-[#24272D]/15 pt-6">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-[2px] border border-[#202A3D] bg-transparent px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#202A3D] transition-all duration-300 hover:bg-[#202A3D] hover:text-[#FAFAF8] active:translate-y-[1px]"
                >
                  <MessageSquare size={15} strokeWidth={1.75} aria-hidden="true" />
                  Message on WhatsApp
                </a>
              </div>
            </RevealBlock>

            {/* Google Maps Integration (Dedicated mobile height >= 260px) */}
            <RevealBlock
              delay={0.1}
              className="border border-[#24272D]/15 bg-[#F2F1EC] transition-colors duration-300 hover:border-[#202A3D]/35"
            >
              {!isLocationConfigured && (
                <div className="border-b border-[#24272D]/15 bg-[#FAFAF8] px-4 py-2.5 text-[12px] leading-[1.5] text-[#657184]">
                  Map preview uses a configurable placeholder query. Update{' '}
                  <code className="text-[#24272D]">officeAddress</code> and{' '}
                  <code className="text-[#24272D]">isLocationConfigured</code> in{' '}
                  <code className="text-[#24272D]">siteConfig.js</code>.
                </div>
              )}

              <div className="h-[260px] w-full sm:h-[300px] lg:h-[320px]">
                <iframe
                  title={`Map location for ${siteConfig.firmName}`}
                  src={embedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#24272D]/15 bg-[#FAFAF8] px-4 py-2.5">
                <span className="text-[12px] uppercase tracking-[0.08em] text-[#657184]">
                  Chambers Location
                </span>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#202A3D] underline-offset-4 transition-colors duration-200 hover:underline"
                >
                  Get Directions
                  <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </RevealBlock>
          </div>

          {/* Right Column: Consultation Request Form */}
          <RevealBlock delay={0.08} className="lg:col-span-7">
            <div className="border border-[#24272D]/15 bg-[#FAFAF8] p-5 sm:p-8 lg:p-9">
              <h3 className="font-editorial text-[24px] text-[#24272D] sm:text-[26px]">
                Consultation Enquiry Form
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#657184]">
                Submitting an enquiry does not establish an advocate-client relationship. Avoid
                sharing confidential documents until a formal consultation is confirmed.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5 sm:mt-7">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#24272D]"
                    >
                      Full Name <span className="text-[#B13D3D]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Your full name"
                      className={`${inputBaseClass} ${
                        errors.name
                          ? 'border-[#B13D3D]'
                          : 'border-[#24272D]/25 hover:border-[#202A3D]/55 focus:border-[#202A3D]'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" role="alert" className="mt-1.5 text-[13px] text-[#B13D3D]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#24272D]"
                    >
                      Phone Number <span className="text-[#B13D3D]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      placeholder="+91 00000 00000"
                      className={`${inputBaseClass} ${
                        errors.phone
                          ? 'border-[#B13D3D]'
                          : 'border-[#24272D]/25 hover:border-[#202A3D]/55 focus:border-[#202A3D]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" role="alert" className="mt-1.5 text-[13px] text-[#B13D3D]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#24272D]"
                    >
                      Email Address <span className="text-[#B13D3D]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="name@example.com"
                      className={`${inputBaseClass} ${
                        errors.email
                          ? 'border-[#B13D3D]'
                          : 'border-[#24272D]/25 hover:border-[#202A3D]/55 focus:border-[#202A3D]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" role="alert" className="mt-1.5 text-[13px] text-[#B13D3D]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Legal Service Required */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#24272D]"
                    >
                      Legal Service Required <span className="text-[#B13D3D]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`${inputBaseClass} ${
                        errors.service
                          ? 'border-[#B13D3D]'
                          : 'border-[#24272D]/25 hover:border-[#202A3D]/55 focus:border-[#202A3D]'
                      }`}
                    >
                      <option value="">Select a practice area</option>
                      {enabledServices.map((area) => (
                        <option key={area.id} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                      <option value="Other Legal Enquiry">Other Legal Enquiry</option>
                    </select>
                    {errors.service && (
                      <p
                        id="error-service"
                        role="alert"
                        className="mt-1.5 text-[13px] text-[#B13D3D]"
                      >
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#24272D]"
                  >
                    Brief Description of Matter <span className="text-[#B13D3D]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Briefly outline the nature of your legal matter and preferred consultation time."
                    className={`${inputBaseClass} ${
                      errors.message
                        ? 'border-[#B13D3D]'
                        : 'border-[#24272D]/25 hover:border-[#202A3D]/55 focus:border-[#202A3D]'
                    }`}
                  />
                  {errors.message && (
                    <p id="error-message" role="alert" className="mt-1.5 text-[13px] text-[#B13D3D]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Animated Status / Validation / Honest Dispatch Notices */}
                <AnimatePresence mode="wait">
                  {submitState.status === 'error' && (
                    <motion.div
                      key="status-error"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      role="alert"
                      className="flex items-start gap-2.5 border border-[#B13D3D]/40 bg-[#B13D3D]/5 px-4 py-3 text-[14px] text-[#B13D3D]"
                    >
                      <AlertCircle size={18} strokeWidth={1.75} className="mt-0.5 shrink-0" />
                      <span>{submitState.message}</span>
                    </motion.div>
                  )}

                  {submitState.status === 'sent' && (
                    <motion.div
                      key="status-sent"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      role="status"
                      className="border border-[#202A3D]/30 bg-[#202A3D]/5 px-4 py-3.5 text-[14px] text-[#202A3D]"
                    >
                      {submitState.message}
                    </motion.div>
                  )}

                  {submitState.status === 'manual_dispatch' && (
                    <motion.div
                      key="status-dispatch"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      role="status"
                      className="border border-[#202A3D]/30 bg-[#F2F1EC] p-4 text-[14px] text-[#24272D]"
                    >
                      <p className="font-semibold text-[#202A3D]">
                        Form Validated — Direct Dispatch Options
                      </p>
                      <p className="mt-1 leading-[1.6] text-[#24272D]/85">{submitState.message}</p>
                      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <a
                          href={mailtoInquiryHref}
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#202A3D] px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#FAFAF8] transition-all duration-300 hover:bg-[#151C29] active:translate-y-[1px] sm:w-auto"
                        >
                          <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
                          Send via Email
                        </a>
                        <a
                          href={whatsappInquiryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#202A3D] px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#202A3D] transition-all duration-300 hover:bg-[#202A3D] hover:text-[#FAFAF8] active:translate-y-[1px] sm:w-auto"
                        >
                          <MessageSquare size={14} strokeWidth={1.75} aria-hidden="true" />
                          Send via WhatsApp
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#202A3D] px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FAFAF8] transition-all duration-300 hover:bg-[#151C29] active:translate-y-[1px] disabled:opacity-60 sm:w-auto"
                  >
                    <Send size={14} strokeWidth={1.75} aria-hidden="true" />
                    {submitState.status === 'submitting'
                      ? 'Submitting Request...'
                      : 'Request Consultation'}
                  </button>
                </div>
              </form>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
