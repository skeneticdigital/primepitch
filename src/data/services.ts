export type ServiceIconKey =
  | 'landmark'
  | 'users'
  | 'megaphone'
  | 'code'
  | 'shield'
  | 'building'
  | 'sun'
  | 'factory'
  | 'truck';

export interface PracticeService {
  number: string;
  id: string;
  name: string;
  heading: string;
  shortDescription: string;
  services: string[];
  value?: string;
  categoryId: string;
  icon: ServiceIconKey;
}

export interface ServiceCategory {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  services: PracticeService[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    number: 'CATEGORY 01',
    id: 'capital-enterprise-growth',
    title: 'Capital & Enterprise Growth',
    subtitle: 'Financial structuring, leadership alignment and market positioning.',
    services: [
      {
        number: '01',
        id: 'institutional-financial-advisory',
        name: 'Institutional Financial Advisory',
        heading: 'Structure Capital. Enable Growth.',
        shortDescription:
          'Capital structuring, project finance, debt syndication, M&A readiness and cross-border deal advisory.',
        services: [
          'Capital Structuring',
          'Project Finance',
          'Debt Syndication',
          'M&A Readiness',
          'Cross-border Deal Advisory',
        ],
        value: 'Structured financial decisions and transaction readiness.',
        categoryId: 'capital-enterprise-growth',
        icon: 'landmark',
      },
      {
        number: '02',
        id: 'hr-consulting-talent-advisory',
        name: 'HR Consulting & Talent Advisory',
        heading: 'Build the Organisation Behind the Ambition.',
        shortDescription:
          'Organisational design, executive search, leadership restructuring, workforce scaling and talent advisory.',
        services: [
          'Organisational Design',
          'Executive Search',
          'Leadership Restructuring',
          'Workforce Scaling',
          'Talent Advisory',
        ],
        value: 'Leadership capability and organisational alignment.',
        categoryId: 'capital-enterprise-growth',
        icon: 'users',
      },
      {
        number: '03',
        id: 'digital-marketing-brand-positioning',
        name: 'Digital Marketing & Brand Positioning',
        heading: 'Establish Authority. Accelerate Acquisition.',
        shortDescription:
          'B2B/B2C marketing, brand positioning, executive brand authority, performance marketing and customer acquisition.',
        services: [
          'B2B/B2C Marketing',
          'Brand Positioning',
          'Executive Brand Authority',
          'Performance Marketing',
          'Customer Acquisition',
        ],
        value: 'Stronger market presence and performance.',
        categoryId: 'capital-enterprise-growth',
        icon: 'megaphone',
      },
    ],
  },
  {
    number: 'CATEGORY 02',
    id: 'technology-digital-resilience',
    title: 'Technology & Digital Resilience',
    subtitle: 'Purpose-built enterprise engineering and resilient digital security.',
    services: [
      {
        number: '04',
        id: 'software-development',
        name: 'Software Development',
        heading: 'Engineer Digital Solutions. Build for Tomorrow.',
        shortDescription:
          'Custom enterprise platforms, SaaS product engineering, workflow automation, web applications and mobile architecture.',
        services: [
          'Custom Enterprise Platforms',
          'SaaS Product Engineering',
          'Workflow Automation',
          'Web Applications',
          'Mobile Application Architecture',
        ],
        value: 'Purpose-built technology and scalable digital foundations.',
        categoryId: 'technology-digital-resilience',
        icon: 'code',
      },
      {
        number: '05',
        id: 'cybersecurity',
        name: 'Cybersecurity',
        heading: 'Strengthen Digital Defences. Protect Continuity.',
        shortDescription:
          'Cloud security, network security, vulnerability assessments, penetration testing (VAPT) and enterprise risk governance.',
        services: [
          'Cloud Security',
          'Network Security',
          'Vulnerability Assessments',
          'Penetration Testing (VAPT)',
          'Enterprise Risk Governance',
        ],
        value: 'Improved security visibility and digital resilience.',
        categoryId: 'technology-digital-resilience',
        icon: 'shield',
      },
    ],
  },
  {
    number: 'CATEGORY 03',
    id: 'infrastructure-operational-excellence',
    title: 'Infrastructure & Operational Excellence',
    subtitle: 'Real estate, renewable energy, strategic sourcing and supply chain coordination.',
    services: [
      {
        number: '06',
        id: 'real-estate-advisory',
        name: 'Real Estate Advisory',
        heading: 'Unlock Asset Potential.',
        shortDescription:
          'Commercial and residential development, asset monetisation and joint-venture feasibility.',
        services: [
          'Commercial and Residential Development',
          'Asset Monetisation',
          'Joint-venture Feasibility',
        ],
        categoryId: 'infrastructure-operational-excellence',
        icon: 'building',
      },
      {
        number: '07',
        id: 'solar-energy',
        name: 'Solar Energy',
        heading: 'Power Sustainable Operations.',
        shortDescription:
          'C&I rooftop solar, ground-mounted solar, feasibility, EPC advisory and project financing.',
        services: [
          'C&I Rooftop Solar',
          'Ground-mounted Solar',
          'Feasibility',
          'EPC Advisory',
          'Project Financing',
        ],
        categoryId: 'infrastructure-operational-excellence',
        icon: 'sun',
      },
      {
        number: '08',
        id: 'industrial-procurement',
        name: 'Industrial Procurement',
        heading: 'Source Strategically.',
        shortDescription:
          'Strategic sourcing, bulk commodities, construction materials and vendor governance.',
        services: [
          'Strategic Sourcing',
          'Bulk Commodities',
          'Construction Materials',
          'Vendor Governance',
        ],
        categoryId: 'infrastructure-operational-excellence',
        icon: 'factory',
      },
      {
        number: '09',
        id: 'logistics-supply-chain',
        name: 'Logistics & Supply Chain',
        heading: 'Optimise Every Link.',
        shortDescription:
          'Supply chain optimisation, warehousing strategy, distribution network design and logistics planning.',
        services: [
          'Supply Chain Optimisation',
          'Warehousing Strategy',
          'Distribution Network Design',
          'Logistics Planning',
        ],
        categoryId: 'infrastructure-operational-excellence',
        icon: 'truck',
      },
    ],
  },
];

export const ALL_SERVICES: PracticeService[] = SERVICE_CATEGORIES.flatMap((cat) => cat.services);

export const AREA_OF_INTEREST_OPTIONS: string[] = [
  'Institutional Financial Advisory',
  'HR Consulting & Talent Advisory',
  'Digital Marketing & Brand Positioning',
  'Software Development',
  'Cybersecurity',
  'Real Estate Advisory',
  'Solar Energy',
  'Industrial Procurement',
  'Logistics & Supply Chain',
  'Multiple / Integrated Requirements',
];
