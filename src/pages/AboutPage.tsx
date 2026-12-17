import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INSIGHT_CATEGORIES } from '../data/insights';
import { CORPORATE_MEDIA } from '../data/media';
import { SERVICE_CATEGORIES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/Button';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TestimonialsSection } from '../components/ui/TestimonialsSection';

const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Senior-Led Engagement',
    description: 'Direct involvement of experienced operators and domain specialists throughout your mandate.',
  },
  {
    number: '02',
    title: 'Integrated Expertise',
    description: 'Nine specialist practices coordinated to address interconnected financial, digital and operational needs.',
  },
  {
    number: '03',
    title: 'Execution Accountability',
    description: 'Defined milestones, structured governance and measurable business outcomes.',
  },
  {
    number: '04',
    title: 'Confidential Engagements',
    description: 'Professional discretion, transparency and aligned business objectives in every engagement.',
  },
];

const BLOG_HIGHLIGHTS = [
  {
    category: INSIGHT_CATEGORIES[0].title,
    title: 'Structuring Capital for Complex Enterprise & Infrastructure Mandates',
    summary: INSIGHT_CATEGORIES[0].description,
    image: CORPORATE_MEDIA.expertiseHero.url,
    alt: CORPORATE_MEDIA.expertiseHero.alt,
  },
  {
    category: INSIGHT_CATEGORIES[2].title,
    title: 'Aligning Enterprise Software Architecture with Digital Resilience',
    summary: INSIGHT_CATEGORIES[2].description,
    image: CORPORATE_MEDIA.industriesTech.url,
    alt: CORPORATE_MEDIA.industriesTech.alt,
  },
  {
    category: INSIGHT_CATEGORIES[3].title,
    title: 'Advancing C&I Solar and Sustainable Infrastructure Operations',
    summary: INSIGHT_CATEGORIES[3].description,
    image: CORPORATE_MEDIA.industriesEnergy.url,
    alt: CORPORATE_MEDIA.industriesEnergy.alt,
  },
];

const ABOUT_FAQS = [
  {
    question: 'What makes Prime Pitch Consulting different from traditional advisory firms?',
    answer:
      'We connect nine specialist practices across capital, technology, talent and infrastructure into one integrated advisory approach, ensuring strategic recommendations translate into disciplined execution.',
  },
  {
    question: 'Can Prime Pitch support mandates that span multiple disciplines?',
    answer:
      'Yes. Complex business priorities often span financial structuring, technology modernisation, leadership alignment and operational execution. We assemble the relevant domain specialists around a single shared objective.',
  },
  {
    question: 'How does Prime Pitch structure an advisory engagement?',
    answer:
      'Every engagement follows a clear three-stage methodology: Diagnose & Structure, Architect & Mobilise, and Execute & Scale — supported by transparent governance and milestone monitoring.',
  },
  {
    question: 'How is client confidentiality maintained?',
    answer:
      'All enquiries, discussions and mandates are handled with strict professional discretion and appropriate confidentiality protocols.',
  },
];

export function AboutPage() {
  usePageMeta(
    'About Us',
    'Prime Pitch Consulting is a management consulting and strategic advisory practice with over 5 years of experience connecting capital, technology, talent and infrastructure.'
  );

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. Hero & Over 5 Years of Experience */}
      <section className="relative overflow-hidden border-b border-[#202735]/10 bg-white py-20 lg:py-28">
        <GeometricWaveBg variant="light" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#5366A8] uppercase">
                  About Prime Pitch Consulting
                </span>
              </div>
              <h1 className="font-display text-4xl leading-[1.12] font-medium text-[#202735] sm:text-5xl">
                Bringing Strategic Perspective to Complex Business Decisions.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#202735]/80 sm:text-lg">
                Prime Pitch Consulting is a management consulting and strategic advisory practice
                connecting financial intelligence, technology, human capital and infrastructure
                expertise.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#202735]/75 sm:text-base">
                We work with enterprises, institutional investors and growth leaders to address
                complex business requirements through integrated advisory capabilities and
                structured execution.
              </p>

              {/* Over 5 Years of Experience Highlight */}
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#202735]/15 pt-7 sm:max-w-md">
                <div>
                  <p className="font-display text-4xl font-semibold text-[#FF5C07]">5+</p>
                  <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-[#202735] uppercase">
                    Over 5 Years of Experience
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl font-semibold text-[#202735]">09</p>
                  <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-[#5366A8] uppercase">
                    Specialist Practices
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/contact" variant="primary" size="md">
                  <span>Schedule an Executive Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/expertise" variant="outline-dark" size="md">
                  <span>Explore Our Expertise</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden bg-[#202735]">
                <img
                  src={CORPORATE_MEDIA.aboutHero.url}
                  alt={CORPORATE_MEDIA.aboutHero.alt}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t-4 border-[#FF5C07] bg-[#202735] p-6 text-white sm:p-8">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                    Core Belief
                  </p>
                  <p className="mt-2 font-display text-xl text-white sm:text-2xl">
                    WE SEE BUSINESS AS AN INTERCONNECTED ECOSYSTEM.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Customers — Dedicated Space Reserved */}
      <section className="border-b border-[#202735]/10 bg-[#F4F5F8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
              Trusted Relationships
            </span>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-[#202735] sm:text-3xl">
              Our Customers
            </h2>
          </div>

          {/* Dedicated space below Our Customers for future client logos */}
          <div className="mt-10 min-h-[140px] w-full" aria-label="Our Customers Showcase Space" />
        </div>
      </section>

      {/* 3. Services Section (Prime Pitch Specialist Practices) */}
      <section className="relative overflow-hidden border-b border-[#202735]/10 bg-white py-20 lg:py-24">
        <GeometricWaveBg variant="light" position="left" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Services"
              title="Nine Specialist Practices. One Integrated Approach."
              description="Spanning capital & enterprise growth, technology & digital resilience, and infrastructure & operational excellence."
            />
            <Link
              to="/expertise"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#5366A8] uppercase hover:text-[#FF5C07]"
            >
              <span>View All Practices</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {SERVICE_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="flex flex-col justify-between border border-[#202735]/15 bg-[#F4F5F8] p-8"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                    {category.number}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-semibold text-[#202735]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5366A8]">{category.subtitle}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-[#202735]/10 pt-5">
                    {category.services.map((service) => (
                      <li key={service.id}>
                        <Link
                          to={`/expertise#${service.id}`}
                          className="group flex items-center justify-between text-sm text-[#202735] transition-colors hover:text-[#FF5C07]"
                        >
                          <span>{service.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#5366A8] group-hover:text-[#FF5C07]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Choose Us — Why Choose Us */}
      <section className="bg-[#202735] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Choose Us"
            title="Why Choose Us"
            description="Built on strategic perspective, senior-led accountability and disciplined execution."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.number}
                className="border border-white/10 bg-white/5 p-7 transition-colors hover:border-[#FF5C07]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl text-[#FF5C07]">{item.number}</span>
                  <CheckCircle2 className="h-5 w-5 text-[#9DA8CF]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials — What Our Clients Say (SecureFlow-style) */}
      <TestimonialsSection />

      {/* 6. Blogs — News & Blog */}
      <section className="border-b border-[#202735]/10 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Blogs"
              title="News & Blog"
              description="Perspectives across capital strategy, digital resilience, infrastructure and operational excellence."
            />
            <Link
              to="/blogs"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#5366A8] uppercase hover:text-[#FF5C07]"
            >
              <span>View All Blogs</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {BLOG_HIGHLIGHTS.map((post) => (
              <Link
                key={post.title}
                to="/blogs"
                className="group flex flex-col overflow-hidden border border-[#202735]/15 bg-white transition-colors hover:border-[#FF5C07]"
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
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FF5C07] uppercase">
                      {post.category}
                    </span>
                    <h3 className="mt-2 font-heading text-lg font-semibold text-[#202735] group-hover:text-[#5366A8]">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#202735]/75">
                      {post.summary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#202735] uppercase group-hover:text-[#FF5C07]">
                    <span>Read Perspective</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions (Interactive Accordion) */}
      <section className="bg-[#F4F5F8] py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Key answers regarding our advisory practices, integrated engagements and confidentiality."
          />

          <div className="mt-12 divide-y divide-[#202735]/15 border-y border-[#202735]/15 bg-white">
            {ABOUT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-heading text-base font-semibold text-[#202735]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#FF5C07] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#202735]/75">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Work With Us"
        heading="Begin a Focused Conversation About Your Objectives."
        description="Explore how our integrated advisory practices can align with your strategic priorities."
        ctaLabel="Schedule an Executive Consultation"
        ctaTo="/contact?intent=consultation"
      />
    </>
  );
}
