import { useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INSIGHT_CATEGORIES } from '../data/insights';
import { CORPORATE_MEDIA } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';

interface BlogTopic {
  id: string;
  categoryId: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  image: string;
  alt: string;
}

const BLOG_TOPICS: BlogTopic[] = [
  {
    id: 'capital-structuring-growth',
    categoryId: 'capital-financial-strategy',
    category: 'Capital & Financial Strategy',
    title: 'The Importance of Structured Capital Planning for Growing Businesses',
    summary:
      'How aligning project finance, debt syndication and transaction readiness creates a stronger foundation for long-term expansion.',
    readTime: '5 min read',
    image: CORPORATE_MEDIA.expertiseHero.url,
    alt: CORPORATE_MEDIA.expertiseHero.alt,
  },
  {
    id: 'digital-transformation-operations',
    categoryId: 'digital-transformation-cybersecurity',
    category: 'Digital Transformation & Cybersecurity',
    title: 'How Digital Transformation Is Reshaping Enterprise Operations',
    summary:
      'Connecting custom enterprise platforms, workflow automation and cloud security to build resilient digital foundations.',
    readTime: '6 min read',
    image: CORPORATE_MEDIA.industriesTech.url,
    alt: CORPORATE_MEDIA.industriesTech.alt,
  },
  {
    id: 'leadership-organisational-change',
    categoryId: 'people-organisational-strategy',
    category: 'People & Organisational Strategy',
    title: 'Leadership Strategies for Navigating Business Transformation',
    summary:
      'Building organisational design, executive capability and workforce alignment to sustain strategic growth initiatives.',
    readTime: '4 min read',
    image: CORPORATE_MEDIA.leadershipTeam.url,
    alt: CORPORATE_MEDIA.leadershipTeam.alt,
  },
  {
    id: 'solar-sustainable-infrastructure',
    categoryId: 'infrastructure-energy',
    category: 'Infrastructure & Energy',
    title: 'Advancing C&I Solar and Sustainable Infrastructure Operations',
    summary:
      'Evaluating rooftop and ground-mounted solar feasibility, EPC advisory and project financing for industrial operators.',
    readTime: '5 min read',
    image: CORPORATE_MEDIA.industriesEnergy.url,
    alt: CORPORATE_MEDIA.industriesEnergy.alt,
  },
  {
    id: 'supply-chain-procurement-excellence',
    categoryId: 'procurement-supply-chain',
    category: 'Procurement & Supply Chain',
    title: 'Building Operational Excellence Through Strategic Sourcing & Logistics',
    summary:
      'Optimising bulk commodity procurement, vendor governance, warehousing strategy and distribution network design.',
    readTime: '5 min read',
    image: CORPORATE_MEDIA.industriesManufacturing.url,
    alt: CORPORATE_MEDIA.industriesManufacturing.alt,
  },
  {
    id: 'real-estate-asset-monetisation',
    categoryId: 'infrastructure-energy',
    category: 'Infrastructure & Energy',
    title: 'Unlocking Asset Potential Through Structured Real Estate Advisory',
    summary:
      'Evaluating commercial and residential development structuring, asset monetisation and joint-venture feasibility.',
    readTime: '4 min read',
    image: CORPORATE_MEDIA.aboutArchitecture.url,
    alt: CORPORATE_MEDIA.aboutArchitecture.alt,
  },
];

export function BlogsPage() {
  usePageMeta(
    'Blogs',
    'News, perspectives and editorial topics from Prime Pitch Consulting across capital strategy, digital transformation, leadership, infrastructure and supply chain.'
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredPosts =
    selectedCategory === 'all'
      ? BLOG_TOPICS
      : BLOG_TOPICS.filter((post) => post.categoryId === selectedCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#202735] py-20 text-white lg:py-24">
        <img
          src={CORPORATE_MEDIA.insightsHero.url}
          alt={CORPORATE_MEDIA.insightsHero.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#202735]/95 via-[#202735]/85 to-[#202735]/70"
          aria-hidden="true"
        />
        <GeometricWaveBg variant="dark" position="full" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                News &amp; Blog
              </span>
            </div>
            <h1 className="font-display text-4xl leading-[1.1] font-medium text-white sm:text-5xl">
              Ideas That Move Business Forward.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              Explore perspectives and practical thinking across capital strategy, digital
              resilience, leadership, infrastructure and operational excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter + Blog Cards */}
      <section className="relative overflow-hidden bg-[#F4F5F8] py-20 lg:py-24">
        <GeometricWaveBg variant="light" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`cursor-pointer rounded-md px-4 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#202735] text-white'
                  : 'border border-[#202735]/15 bg-white text-[#202735] hover:border-[#FF5C07]'
              }`}
            >
              All Topics
            </button>
            {INSIGHT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`cursor-pointer rounded-md px-4 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#FF5C07] text-white'
                    : 'border border-[#202735]/15 bg-white text-[#202735] hover:border-[#FF5C07]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* 3-Column Blog Grid */}
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#202735]/10 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#202735]">
                  <img
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold tracking-[0.14em] text-[#FF5C07] uppercase">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#5366A8]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 font-heading text-lg font-semibold text-[#202735] group-hover:text-[#5366A8]">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#202735]/75">
                      {post.summary}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#202735]/10 pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#202735] uppercase transition-colors hover:text-[#FF5C07]"
                    >
                      <span>Discuss This Topic</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Advisory Dialogue"
        heading="Looking for Perspective on a Specific Business Mandate?"
        description="Connect directly with our team to discuss your strategic, financial, technological or operational priorities."
        ctaLabel="Initiate a Confidential Discussion"
        ctaTo="/contact"
      />
    </>
  );
}
