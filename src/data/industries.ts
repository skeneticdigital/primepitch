export interface IndustryEnvironment {
  number: string;
  id: string;
  title: string;
  description: string;
  connectedPractices: string[];
}

export const INDUSTRY_ENVIRONMENTS: IndustryEnvironment[] = [
  {
    number: '01',
    id: 'enterprises-corporates',
    title: 'Enterprises & Corporates',
    description: 'Financial, organisational, technological and operational priorities.',
    connectedPractices: [
      'Institutional Financial Advisory',
      'HR Consulting & Talent Advisory',
      'Software Development',
      'Cybersecurity',
    ],
  },
  {
    number: '02',
    id: 'institutional-investors',
    title: 'Institutional Investors',
    description: 'Capital-related advisory, financial structuring and strategic business requirements.',
    connectedPractices: [
      'Institutional Financial Advisory',
      'Real Estate Advisory',
      'Solar Energy',
    ],
  },
  {
    number: '03',
    id: 'project-developers',
    title: 'Project Developers',
    description: 'Real estate, renewable energy, infrastructure and project-related requirements.',
    connectedPractices: [
      'Real Estate Advisory',
      'Solar Energy',
      'Institutional Financial Advisory',
      'Industrial Procurement',
    ],
  },
  {
    number: '04',
    id: 'industrial-supply-chain',
    title: 'Industrial & Supply Chain Organisations',
    description: 'Procurement, logistics, sourcing and operational optimisation.',
    connectedPractices: [
      'Industrial Procurement',
      'Logistics & Supply Chain',
      'Solar Energy',
      'Software Development',
    ],
  },
  {
    number: '05',
    id: 'growth-oriented-businesses',
    title: 'Growth-Oriented Businesses',
    description: 'Business capabilities, market positioning, technology and organisational structures.',
    connectedPractices: [
      'Digital Marketing & Brand Positioning',
      'HR Consulting & Talent Advisory',
      'Software Development',
      'Institutional Financial Advisory',
    ],
  },
];
