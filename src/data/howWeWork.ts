export interface WorkingStage {
  number: string;
  label: string;
  heading: string;
  activities: string[];
}

export interface EngagementCommitment {
  number: string;
  title: string;
  description: string;
}

export const WORKING_STAGES: WorkingStage[] = [
  {
    number: 'STAGE 01',
    label: 'DIAGNOSE & STRUCTURE',
    heading: 'Establish Clarity Before Taking Action.',
    activities: [
      'Requirement Assessment',
      'Commercial and Technical Due Diligence',
      'Financial Evaluation',
      'Risk Identification',
      'Roadmap Definition',
    ],
  },
  {
    number: 'STAGE 02',
    label: 'ARCHITECT & MOBILISE',
    heading: 'Align Expertise with Execution Requirements.',
    activities: [
      'Specialist Team Alignment',
      'Execution Planning',
      'Vendor Coordination',
      'Governance Framework',
      'Resource Planning',
    ],
  },
  {
    number: 'STAGE 03',
    label: 'EXECUTE & SCALE',
    heading: 'Translate Strategy into Practical Outcomes.',
    activities: [
      'Implementation Support',
      'Execution Coordination',
      'Milestone Monitoring',
      'Performance Evaluation',
      'Scaling Roadmap',
    ],
  },
];

export const ENGAGEMENT_COMMITMENTS: EngagementCommitment[] = [
  {
    number: '01',
    title: 'SENIOR-LED INVOLVEMENT',
    description: 'Experienced operators and domain specialists remain connected to the engagement.',
  },
  {
    number: '02',
    title: 'COLLABORATIVE DELIVERY',
    description:
      'Relevant expertise is brought together according to the requirements of each mandate.',
  },
  {
    number: '03',
    title: 'TRANSPARENT GOVERNANCE',
    description: 'Milestones, responsibilities and execution priorities are clearly established.',
  },
  {
    number: '04',
    title: 'CONFIDENTIAL ENGAGEMENT',
    description:
      'Professional discretion and appropriate confidentiality remain central to client relationships.',
  },
];
