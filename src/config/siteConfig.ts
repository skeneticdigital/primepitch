export interface NavItem {
  label: string;
  path: string;
}

export interface LeadershipProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  sector: string;
  summary: string;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export const SITE_CONFIG = {
  companyName: 'Prime Pitch Consulting',
  companyNameUpper: 'PRIME PITCH CONSULTING',
  brandDescriptor: 'Management Consulting | Strategic Advisory | Execution',
  mainTagline: 'Strategic Thinking. Connected Expertise. Execution with Purpose.',
  coreStatement: 'Nine Specialist Practices. One Integrated Advisory Approach.',
  footerDescription:
    'Bringing together specialised expertise across capital, technology, talent and infrastructure to support complex business requirements and strategic growth initiatives.',
  copyright: '© 2026 Prime Pitch Consulting. All Rights Reserved.',
  confidentialityStatement: 'All enquiries are handled with professional discretion.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Our Expertise', path: '/expertise' },
  { label: 'Industries', path: '/industries' },
  { label: 'How We Work', path: '/how-we-work' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact Us', path: '/contact' },
];

/**
 * Configurable pre-launch contact and integration settings.
 * Populate via environment variables (.env) once officially approved.
 */
export const CONTACT_CONFIG = {
  enquiryApiUrl: (import.meta.env.VITE_ENQUIRY_API_URL as string | undefined)?.trim() || '',
  consultationBookingUrl:
    (import.meta.env.VITE_CONSULTATION_BOOKING_URL as string | undefined)?.trim() || '',
  email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '',
  phone: (import.meta.env.VITE_CONTACT_PHONE as string | undefined)?.trim() || '',
  officeAddress: (import.meta.env.VITE_OFFICE_ADDRESS as string | undefined)?.trim() || '',
} as const;

/**
 * Verified social media profile URLs.
 * Populate via environment variables (.env) once official profiles are approved.
 * Only platforms with verified URLs are rendered in the footer.
 */
export const SOCIAL_CONFIG = {
  linkedin: (import.meta.env.VITE_SOCIAL_LINKEDIN as string | undefined)?.trim() || '',
  twitter: (import.meta.env.VITE_SOCIAL_X as string | undefined)?.trim() || '',
  instagram: (import.meta.env.VITE_SOCIAL_INSTAGRAM as string | undefined)?.trim() || '',
  facebook: (import.meta.env.VITE_SOCIAL_FACEBOOK as string | undefined)?.trim() || '',
  youtube: (import.meta.env.VITE_SOCIAL_YOUTUBE as string | undefined)?.trim() || '',
  whatsapp: (import.meta.env.VITE_SOCIAL_WHATSAPP as string | undefined)?.trim() || '',
} as const;

/**
 * Pre-launch configurable credibility sections.
 * Leave empty until verified leadership profiles and approved case studies are supplied.
 */
export const CREDIBILITY_CONFIG: {
  leadershipProfiles: LeadershipProfile[];
  caseStudies: CaseStudy[];
  testimonials: ClientTestimonial[];
} = {
  leadershipProfiles: [],
  caseStudies: [],
  testimonials: [],
};
