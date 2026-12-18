export interface InsightCategory {
  number: string;
  id: string;
  title: string;
  description: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface InsightArticle {
  id: string;
  slug: string;
  categoryId: string;
  category: string;
  title: string;
  shortDescription: string;
  featuredImage: string;
  thumbnailImage: string;
  imageAlt: string;
  publicationDate?: string;
  author?: string;
  readingTime: string;
  featured: boolean;
  status: 'published' | 'draft';
  seoTitle: string;
  seoDescription: string;
  content: ArticleSection[];
}

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  {
    number: '01',
    id: 'business-strategy',
    title: 'Business Strategy',
    description:
      'Strategic clarity, capital allocation, competitive positioning and long-term value creation.',
  },
  {
    number: '02',
    id: 'business-transformation',
    title: 'Business Transformation',
    description:
      'Structured change management, operating model redesign and cross-functional alignment.',
  },
  {
    number: '03',
    id: 'leadership-management',
    title: 'Leadership & Management',
    description:
      'Executive decision-making, organisational capability building and leadership effectiveness.',
  },
  {
    number: '04',
    id: 'growth-innovation',
    title: 'Growth & Innovation',
    description:
      'Market expansion, commercial discipline and turning emerging opportunities into durable value.',
  },
  {
    number: '05',
    id: 'operational-excellence',
    title: 'Operational Excellence',
    description:
      'Process discipline, workflow optimisation, governance and continuous operational improvement.',
  },
  {
    number: '06',
    id: 'digital-transformation',
    title: 'Digital Transformation',
    description:
      'Aligning enterprise platforms, automation, data and cybersecurity with core business goals.',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'article-01',
    slug: 'strategic-clarity-business-growth',
    categoryId: 'business-strategy',
    category: 'Business Strategy',
    title: 'Why Strategic Clarity Matters for Sustainable Business Growth',
    shortDescription:
      'Explore how clear business priorities, focused decision-making and aligned objectives can help organisations pursue sustainable growth.',
    featuredImage:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80',
    thumbnailImage:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Corporate leaders discussing business strategy in a modern boardroom',
    readingTime: '5 min read',
    featured: true,
    status: 'published',
    seoTitle: 'Why Strategic Clarity Matters for Sustainable Business Growth | Prime Pitch',
    seoDescription:
      'Explore how clear business priorities, focused decision-making and aligned objectives help organisations pursue sustainable growth.',
    content: [
      {
        heading: 'Introduction to Strategic Clarity',
        paragraphs: [
          'Growth rarely stalls because an organisation lacks ambition. More often, momentum slows when competing initiatives, fragmented priorities and unclear trade-offs dilute management attention and capital.',
          'Strategic clarity provides a shared framework for deciding where to compete, how to create distinct value and which initiatives deserve sustained investment. When leadership teams define priorities with precision, execution becomes faster and more cohesive.',
        ],
      },
      {
        heading: 'Why Businesses Need Clear Priorities',
        paragraphs: [
          'Every organisation operates with finite capital, leadership bandwidth and operational capacity. Without a disciplined ranking of priorities, teams spread effort across too many parallel goals, resulting in delayed outcomes and inconsistent quality.',
          'Clear priorities act as a filter for daily decisions. They empower department heads to say no to distractions and allocate resources toward initiatives that directly reinforce long-term competitiveness.',
        ],
      },
      {
        heading: 'Aligning Objectives with Execution',
        paragraphs: [
          'Strategy only creates value when it connects to operational reality. Translating high-level direction into quarterly milestones, clear ownership and measurable indicators ensures that strategic intent reaches every level of the organisation.',
          'Regular review cycles allow leadership to test assumptions against market feedback, adjust resource allocation early and keep commercial, financial and operational teams moving in the same direction.',
        ],
      },
      {
        heading: 'Common Strategic Challenges',
        paragraphs: [
          'Organisations frequently confuse annual budgeting with strategy, or treat strategic planning as a one-time document rather than an ongoing discipline. Another common pitfall is designing goals in functional silos without considering how financial, technological and talent decisions interact.',
          'Addressing these gaps requires honest assessment of current capabilities, market dynamics and execution constraints before committing to ambitious expansion plans.',
        ],
      },
      {
        heading: 'Practical Considerations for Leadership',
        paragraphs: [
          'Leadership teams can strengthen strategic clarity by defining a concise set of multi-year priorities, establishing transparent governance around capital allocation and communicating the rationale behind key trade-offs clearly across the organisation.',
          'Sustainable growth is rarely accidental. It is the cumulative result of coherent choices executed with discipline over time.',
        ],
      },
    ],
  },
  {
    id: 'article-02',
    slug: 'navigating-business-transformation',
    categoryId: 'business-transformation',
    category: 'Business Transformation',
    title: 'Navigating Business Transformation in a Changing Environment',
    shortDescription:
      'Understand the importance of structured transformation, organisational alignment and effective change management.',
    featuredImage:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80',
    thumbnailImage:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Advisors and organisational leaders collaborating in a business transformation workshop',
    readingTime: '6 min read',
    featured: false,
    status: 'published',
    seoTitle: 'Navigating Business Transformation in a Changing Environment | Prime Pitch',
    seoDescription:
      'Understand the importance of structured business transformation, organisational alignment and effective change management.',
    content: [
      {
        heading: 'Understanding Business Transformation',
        paragraphs: [
          'Business transformation goes beyond incremental efficiency gains. It involves rethinking how an organisation delivers value, structures its operations and responds to shifts in customer expectations, capital markets or industry structure.',
          'Whether prompted by rapid expansion, digital disruption or shifting cost structures, successful transformation requires deliberate design rather than reactive adjustments.',
        ],
      },
      {
        heading: 'Why Transformation Initiatives Struggle',
        paragraphs: [
          'Many transformation programmes lose momentum because they are treated as isolated projects rather than coordinated organisational shifts. Unclear sponsorship, underestimating operational dependencies and insufficient communication often create resistance and fatigue.',
          'When frontline teams do not understand how new workflows support broader business goals, old habits quickly return.',
        ],
      },
      {
        heading: 'Aligning People, Processes and Technology',
        paragraphs: [
          'Durable change occurs at the intersection of three elements: capable people, streamlined processes and fit-for-purpose technology. Upgrading systems without simplifying underlying workflows—or redesigning structures without equipping leaders—rarely produces lasting improvement.',
          'Sequencing initiatives so that quick operational wins build confidence for deeper structural changes helps sustain organisational commitment.',
        ],
      },
      {
        heading: 'Managing Organisational Change & Measuring Progress',
        paragraphs: [
          'Effective change management relies on visible leadership alignment, clear accountability and structured milestone tracking. Defining practical operational and financial indicators early allows teams to monitor adoption, resolve bottlenecks promptly and embed new ways of working into standard governance.',
        ],
      },
    ],
  },
  {
    id: 'article-03',
    slug: 'building-leadership-capabilities-future',
    categoryId: 'leadership-management',
    category: 'Leadership & Management',
    title: 'Building Leadership Capabilities for the Future',
    shortDescription:
      'Explore the leadership capabilities that help organisations respond to uncertainty, support teams and make better decisions.',
    featuredImage:
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=80',
    thumbnailImage:
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Executive leadership team in a modern corporate office meeting',
    readingTime: '5 min read',
    featured: false,
    status: 'published',
    seoTitle: 'Building Leadership Capabilities for the Future | Prime Pitch',
    seoDescription:
      'Explore the leadership capabilities that help organisations respond to uncertainty, support teams and make better decisions.',
    content: [
      {
        heading: 'The Changing Role of Leadership',
        paragraphs: [
          'Modern business leaders operate in environments defined by faster information cycles, cross-functional complexity and heightened accountability. Technical expertise alone is no longer sufficient to guide growing organisations through strategic transitions.',
          'Future-ready leadership combines analytical rigour with the ability to align diverse specialists around shared commercial outcomes.',
        ],
      },
      {
        heading: 'Strategic Thinking & Decision-Making',
        paragraphs: [
          'Strong leaders distinguish between urgent operational noise and structural business shifts. They build decision-making habits that weigh financial impact, operational feasibility and long-term risk before committing organisational resources.',
          'Creating structured forums for constructive debate reduces blind spots and improves the quality of high-stakes decisions.',
        ],
      },
      {
        heading: 'Communication, Collaboration & Developing Future Leaders',
        paragraphs: [
          'As organisations scale, clarity of communication becomes a core operational asset. Leaders who articulate priorities transparently and encourage cross-departmental collaboration reduce friction and accelerate execution.',
          'Investing deliberately in succession planning, executive coaching and stretch assignments ensures that leadership depth grows alongside business ambition.',
        ],
      },
    ],
  },
  {
    id: 'article-04',
    slug: 'turning-business-opportunities-sustainable-growth',
    categoryId: 'growth-innovation',
    category: 'Growth & Innovation',
    title: 'Turning Business Opportunities into Sustainable Growth',
    shortDescription:
      'Explore how organisations can identify opportunities, evaluate growth options and build a practical path towards long-term value.',
    featuredImage:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80',
    thumbnailImage:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Business professionals reviewing market charts and growth strategy documents',
    readingTime: '5 min read',
    featured: false,
    status: 'published',
    seoTitle: 'Turning Business Opportunities into Sustainable Growth | Prime Pitch',
    seoDescription:
      'Explore how organisations identify opportunities, evaluate growth options and build a practical path towards long-term value.',
    content: [
      {
        heading: 'Identifying Genuine Growth Opportunities',
        paragraphs: [
          'Promising growth opportunities often emerge where customer pain points, operational capabilities and shifting market dynamics intersect. Distinguishing durable demand from short-term trends requires grounded market assessment and close attention to customer behaviour.',
        ],
      },
      {
        heading: 'Evaluating Options with Commercial Discipline',
        paragraphs: [
          'Before committing capital to new markets, products or partnerships, organisations benefit from evaluating unit economics, execution requirements, regulatory considerations and organisational readiness.',
          'A structured feasibility framework prevents overextension and directs capital toward initiatives with the strongest risk-adjusted potential.',
        ],
      },
      {
        heading: 'Connecting Innovation with Execution',
        paragraphs: [
          'New ideas generate value only when supported by reliable delivery, clear go-to-market positioning and disciplined financial oversight. Phased rollouts with defined validation checkpoints allow businesses to scale proven initiatives while containing downside risk.',
        ],
      },
    ],
  },
  {
    id: 'article-05',
    slug: 'improving-operational-excellence-processes',
    categoryId: 'operational-excellence',
    category: 'Operational Excellence',
    title: 'Improving Operational Excellence Through Better Processes',
    shortDescription:
      'Discover how process clarity, operational discipline and continuous improvement can support organisational effectiveness.',
    featuredImage:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80',
    thumbnailImage:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Operations specialists reviewing workflows in a modern industrial environment',
    readingTime: '5 min read',
    featured: false,
    status: 'published',
    seoTitle: 'Improving Operational Excellence Through Better Processes | Prime Pitch',
    seoDescription:
      'Discover how process clarity, operational discipline and continuous improvement support organisational effectiveness.',
    content: [
      {
        heading: 'Understanding Operational Excellence',
        paragraphs: [
          'Operational excellence is the consistent ability to deliver quality, reliability and cost discipline across day-to-day execution. It turns strategic intent into predictable performance that customers and stakeholders can rely on.',
        ],
      },
      {
        heading: 'Identifying Process Inefficiencies & Improving Workflows',
        paragraphs: [
          'As businesses grow, informal workarounds, duplicated approvals and disconnected handoffs quietly accumulate. Mapping end-to-end workflows—from procurement and production to distribution and client delivery—reveals where time and margin are being lost.',
          'Simplifying handoffs, clarifying role ownership and standardising core procedures create immediate gains in speed and accountability.',
        ],
      },
      {
        heading: 'Performance Measurement & Continuous Improvement',
        paragraphs: [
          'What gets measured consistently gets managed effectively. Establishing clear operational dashboards, vendor governance standards and regular review cadences enables teams to sustain improvements long after an initial optimisation programme concludes.',
        ],
      },
    ],
  },
  {
    id: 'article-06',
    slug: 'digital-transformation-beyond-technology',
    categoryId: 'digital-transformation',
    category: 'Digital Transformation',
    title: 'Digital Transformation Is More Than Technology Adoption',
    shortDescription:
      'Understand why successful digital transformation requires business alignment, process improvement and organisational readiness.',
    featuredImage:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
    thumbnailImage:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Enterprise digital infrastructure and modern technology systems',
    readingTime: '6 min read',
    featured: false,
    status: 'published',
    seoTitle: 'Digital Transformation Is More Than Technology Adoption | Prime Pitch',
    seoDescription:
      'Understand why successful digital transformation requires business alignment, process improvement and organisational readiness.',
    content: [
      {
        heading: 'What Digital Transformation Actually Means',
        paragraphs: [
          'Purchasing modern software or migrating workloads to the cloud is only one component of digital transformation. True transformation occurs when technology is used to simplify operations, improve decision visibility and strengthen customer experience.',
        ],
      },
      {
        heading: 'Technology Versus Business Transformation',
        paragraphs: [
          'Automating a broken process simply accelerates inefficiency. Organisations achieve far stronger returns when they clarify business objectives, streamline underlying workflows and establish data governance before selecting or engineering digital platforms.',
        ],
      },
      {
        heading: 'Organisational Readiness, Security & Implementation',
        paragraphs: [
          'Successful implementation depends on user adoption, cybersecurity resilience and phased delivery. Embedding cloud and network security into architecture from the outset protects operational continuity while equipping teams with scalable digital foundations for future growth.',
        ],
      },
    ],
  },
];

export const PUBLISHED_ARTICLES: InsightArticle[] = INSIGHT_ARTICLES.filter(
  (article) => article.status === 'published'
);
