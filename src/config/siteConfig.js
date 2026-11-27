/**
 * Centralized Practice Configuration
 * ----------------------------------
 * Replace all bracketed placeholders (`[...]`) and example values with verified
 * chamber and advocate information before publishing.
 *
 * Do not hardcode contact details, credentials, or practice areas inside UI components.
 */

export const siteConfig = {
  // Primary Identity
  advocateName: 'Adv. Vikramaditya Kulkarni',
  firmName: 'Kulkarni Legal Chambers',
  brandDisplay: 'Vikramaditya Kulkarni & Associates',
  designation: 'Advocate & Legal Consultant',
  barEnrollment: 'Enrolled Advocate — Bar Council (MAH/4821/2014)',
  jurisdictionSummary: 'District Courts, High Court & Tribunals',
  tagline: 'Principled counsel, thorough preparation, and disciplined representation.',

  // Canonical & Legal Footer Metadata
  domainUrl: 'https://www.example-advocate-practice.com',
  copyrightOwner: 'Vikramaditya Kulkarni & Associates',

  // Visual Assets (stored in /public/images/)
  images: {
    hero: {
      src: '/images/hero-chambers.jpg',
      alt: 'Quiet legal consultation chamber with walnut conference table, bound legal volumes, and natural daylight',
    },
    about: {
      src: '/images/advocate-study.jpg',
      alt: 'Private legal study desk with bound law volume and fountain pen beside sunlit chamber shelves',
      caption: 'Replace with verified advocate portrait or chamber photograph in /public/images/',
    },
  },

  // Hero Section Copy
  hero: {
    eyebrow: 'Legal Practice & Advisory',
    headline: 'Measured Legal Counsel & Dedicated Representation',
    description:
      'Providing structured legal advisory, meticulous documentation, and focused courtroom advocacy for individuals, families, and businesses.',
    primaryCtaLabel: 'Book a Consultation',
    secondaryCtaLabel: 'Explore Services',
    whatsappCtaLabel: 'WhatsApp Consultation',
  },

  // About Section & Detailed Bio Modal
  about: {
    eyebrow: 'About the Practice',
    heading: 'An Independent Practice Built on Preparation and Clarity',
    introduction:
      'Adv. Vikramaditya Kulkarni practices as an independent Advocate & Legal Consultant appearing before District Courts, the High Court, and specialized tribunals. The chambers focus on clear legal strategy, disciplined research, and candid client communication at every stage of a matter.',
    philosophy:
      'Effective representation begins with careful listening and thorough verification of the record. Every matter—whether an advisory review, commercial agreement, or contested proceeding—is handled with direct accountability and strict confidentiality.',
    commitment:
      'Clients receive realistic assessments of legal options, procedural timelines, and documentation requirements without unnecessary complexity.',
    experience: '12+ Years of Legal Practice',
    qualifications: [
      'B.A., LL.B. (Hons.) — ILS Law College, Pune',
      'LL.M. (Business & Commercial Laws) — University of Mumbai',
      'Enrolled Advocate — Bar Council of Maharashtra & Goa',
    ],
    languages: ['English', 'Hindi', 'Marathi'],
    bioDetails: [
      {
        label: 'Academic Background',
        value: 'B.A., LL.B. (Hons.), ILS Law College; LL.M. (Business & Commercial Laws), University of Mumbai',
      },
      {
        label: 'Bar Enrollment',
        value: 'Bar Council of Maharashtra & Goa (Enrollment No. MAH/4821/2014)',
      },
      {
        label: 'Courts & Forums',
        value: 'District & Sessions Courts, High Court, Consumer Commissions, and Commercial Tribunals',
      },
      {
        label: 'Practice Focus',
        value: 'Litigation strategy, statutory compliance, contract drafting, and dispute resolution.',
      },
    ],
  },

  /**
   * Practice Areas / Services
   * Toggle `enabled: true | false` to match the exact services offered by the advocate.
   * Numbering (`01`, `02`, ...) is generated automatically from enabled entries.
   */
  practiceAreas: [
    {
      id: 'civil-litigation',
      enabled: true,
      title: 'Civil Litigation',
      shortDescription:
        'Representation in civil suits, injunctions, recovery proceedings, and appellate matters.',
      details:
        'Structured handling of civil disputes from pre-litigation legal notices and pleadings through evidence, arguments, and execution proceedings.',
      scope: [
        'Drafting plaints, written statements, and interlocutory applications',
        'Injunctions, declaratory suits, and specific performance claims',
        'Money recovery and contractual breach proceedings',
        'Civil appeals and revision petitions',
      ],
    },
    {
      id: 'corporate-business-law',
      enabled: true,
      title: 'Corporate and Business Law',
      shortDescription:
        'Commercial advisory, contract structuring, and regulatory support for enterprises.',
      details:
        'Practical legal counsel for businesses, partnerships, and founders covering operational agreements, governance, and commercial risk review.',
      scope: [
        'Shareholders, partnership, and vendor agreements',
        'Commercial contract review and risk mitigation',
        'Entity structuring and statutory compliance advisory',
        'Pre-dispute commercial notices and settlements',
      ],
    },
    {
      id: 'property-real-estate',
      enabled: true,
      title: 'Property and Real Estate Law',
      shortDescription:
        'Title due diligence, conveyance deeds, lease documentation, and property disputes.',
      details:
        'Comprehensive verification of title chains and representation in ownership, possession, partition, and landlord-tenant matters.',
      scope: [
        'Title scrutiny and encumbrance verification',
        'Sale deeds, gift deeds, partition deeds, and lease agreements',
        'Eviction, possession, and boundary dispute representation',
        'Real estate regulatory and compliance advisory',
      ],
    },
    {
      id: 'family-matrimonial-law',
      enabled: true,
      title: 'Family and Matrimonial Law',
      shortDescription:
        'Sensitive, confidential counsel in matrimonial, custody, and succession matters.',
      details:
        'Balanced and discreet representation focused on protecting client interests through negotiated settlement or structured court proceedings.',
      scope: [
        'Mutual consent and contested matrimonial petitions',
        'Maintenance, alimony, and child custody proceedings',
        'Wills, probate, succession certificates, and family settlements',
        'Mediation and structured out-of-court resolution',
      ],
    },
    {
      id: 'documentation-drafting',
      enabled: true,
      title: 'Documentation and Legal Drafting',
      shortDescription:
        'Precision drafting of legal notices, agreements, deeds, affidavits, and instruments.',
      details:
        'Clear, enforceable legal instruments tailored to specific transaction terms and applicable statutory requirements.',
      scope: [
        'Legal notices and formal replies',
        'Service, employment, NDA, and consultancy agreements',
        'Powers of attorney, affidavits, and undertakings',
        'Deed vetting and compliance review',
      ],
    },
    {
      id: 'legal-consultation',
      enabled: true,
      title: 'Legal Consultation',
      shortDescription:
        'Focused advisory sessions to evaluate legal standing, risks, and procedural options.',
      details:
        'Scheduled in-chamber or remote legal consultations to review documents, assess merits, and outline practical next steps before initiating action.',
      scope: [
        'Case record and document assessment',
        'Written or verbal legal opinion on specific queries',
        'Pre-litigation strategy and procedural roadmap',
        'Second-opinion review on ongoing matters',
      ],
    },
    {
      id: 'criminal-law',
      enabled: false,
      title: 'Criminal Law',
      shortDescription:
        'Bail applications, trial defense, quashing petitions, and criminal revision proceedings.',
      details:
        'Representation before Magistrate and Sessions Courts as well as appellate forums in accordance with criminal procedure.',
      scope: [
        'Regular and anticipatory bail applications',
        'Trial representation and cross-examination',
        'Criminal complaints and statutory defense',
        'Appeals and revision matters',
      ],
    },
    {
      id: 'consumer-protection',
      enabled: false,
      title: 'Consumer Protection',
      shortDescription:
        'Representation before consumer commissions regarding service deficiencies and unfair practices.',
      details:
        'Filing and defending consumer complaints across District, State, and National commissions with thorough evidentiary documentation.',
      scope: [
        'Consumer complaint drafting and filing',
        'Service deficiency and product liability claims',
        'Builder-buyer and insurance dispute representation',
        'Execution and appellate consumer proceedings',
      ],
    },
  ],

  // Areas of Expertise
  expertise: {
    eyebrow: 'Areas of Expertise',
    heading: 'Core Capabilities Across Advisory & Advocacy',
    intro:
      'Legal work requires both analytical rigor on paper and composure in court. Our practice brings together four foundational disciplines.',
    pillars: [
      {
        code: 'I',
        title: 'Court Representation',
        description:
          'Prepared advocacy across trial courts, appellate benches, and specialized tribunals with meticulous attention to pleadings, evidentiary records, and procedural timelines.',
      },
      {
        code: 'II',
        title: 'Legal Advisory Services',
        description:
          'Objective legal opinions and preventive guidance enabling clients to evaluate statutory obligations, contractual exposure, and strategic alternatives before disputes escalate.',
      },
      {
        code: 'III',
        title: 'Negotiation & Dispute Resolution',
        description:
          'Structured negotiation, mediation, and settlement drafting designed to protect core interests while avoiding protracted litigation where practical.',
      },
      {
        code: 'IV',
        title: 'Documentation & Legal Compliance',
        description:
          'Drafting and vetting of agreements, deeds, notices, and formal filings so that every instrument reflects precise intent and regulatory compliance.',
      },
    ],
  },

  // Why Choose Us (strictly grounded qualities, zero fabricated metrics or awards)
  whyChooseUs: {
    eyebrow: 'Practice Standards',
    heading: 'Principles Guiding Every Engagement',
    intro:
      'Every legal matter carries personal or commercial consequence. Our approach is structured around clear professional commitments.',
    principles: [
      {
        title: 'Client-Focused Approach',
        description:
          'Every strategy is shaped around your specific objectives, factual record, and practical constraints rather than generic templates.',
      },
      {
        title: 'Transparent Communication',
        description:
          'Plain-language explanations of procedural stages, expected timelines, and fee structures so you remain informed at every step.',
      },
      {
        title: 'Professional Ethics',
        description:
          'Strict adherence to bar standards, client confidentiality, conflict-of-interest checks, and candid legal evaluation.',
      },
      {
        title: 'Attention to Detail',
        description:
          'Thorough scrutiny of contracts, title records, statutory provisions, and case filings where precision determines outcomes.',
      },
      {
        title: 'Dedicated Legal Guidance',
        description:
          'Consistent chamber involvement from initial consultation through documentation, negotiation, or court proceedings.',
      },
    ],
  },

  // Contact, Office Hours, WhatsApp & Google Maps
  contact: {
    eyebrow: 'Consultation & Chambers',
    heading: 'Schedule a Consultation',
    description:
      'Reach out to request an appointment, share a brief overview of your legal matter, or contact the chambers directly by phone, email, or WhatsApp.',
    phoneDisplay: '+91 00000 00000', // Replace with verified phone number
    phoneHref: '+910000000000', // Replace with E.164 digits for tel: link
    whatsappNumber: '910000000000', // Country code + digits only, no '+' or spaces (e.g., 9198XXXXXXXX)
    whatsappPrefilledMessage:
      'Hello, I visited your website and would like to enquire about your legal services. Please let me know how I can schedule a consultation.',
    email: 'contact@example-advocate-practice.com',
    officeAddress: '[Chamber / Suite No., Building Name, Street Address, City, State, Postal Code]',
    /**
     * Google Maps Configuration:
     * Set `isLocationConfigured: true` and provide your verified `googleMapsQuery`
     * (e.g., "High Court Chambers, City") or custom `googleMapsEmbedUrl` and
     * `googleMapsDirectionsUrl` before deployment.
     */
    isLocationConfigured: false,
    googleMapsQuery: 'High Court Legal District',
    googleMapsEmbedUrl: '',
    googleMapsDirectionsUrl: '',
    workingHours: [
      { days: 'Monday – Friday', hours: '09:30 AM – 06:30 PM' },
      { days: 'Saturday', hours: '10:00 AM – 02:00 PM (By Appointment)' },
      { days: 'Sunday & Public Holidays', hours: 'Closed' },
    ],
    /**
     * Optional Form Endpoint (e.g., Formspree or custom API endpoint).
     * When left empty (''), the form validates inputs strictly and offers
     * direct Email (mailto:) or WhatsApp submission without faking backend success.
     */
    contactFormEndpoint: '',
  },

  // Optional Social / Professional Links (set url to '' to hide)
  socialLinks: [
    { label: 'LinkedIn', url: '' },
    { label: 'Bar Directory', url: '' },
  ],
};
