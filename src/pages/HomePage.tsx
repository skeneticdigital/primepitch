import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_CONFIG, CREDIBILITY_CONFIG, SITE_CONFIG } from '../config/siteConfig';
import { WORKING_STAGES } from '../data/howWeWork';
import { INDUSTRY_ENVIRONMENTS } from '../data/industries';
import { INSIGHT_CATEGORIES } from '../data/insights';
import { CORPORATE_MEDIA } from '../data/media';
import { SERVICE_CATEGORIES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/Button';
import { CountUpNumber } from '../components/ui/CountUpNumber';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';

const VERIFIED_METRICS = [
  {
    value: 9,
    label: 'Specialist Practices',
    detail: 'Integrated across capital, technology, talent and infrastructure.',
  },
  {
    value: 3,
    label: 'Core Advisory Pillars',
    detail: 'Capital & Enterprise Growth, Technology, and Infrastructure.',
  },
  {
    value: 5,
    label: 'Client Environments',
    detail: 'Enterprises, investors, developers, industrial and growth leaders.',
  },
  {
    value: 3,
    label: 'Execution Stages',
    detail: 'Diagnose & Structure, Architect & Mobilise, Execute & Scale.',
  },
];

const ADVANTAGES = [
  {
    number: '01',
    title: 'Senior-Led Engagement',
    description: 'Direct involvement of experienced operators and domain specialists.',
  },
  {
    number: '02',
    title: 'Integrated Expertise',
    description: 'Specialist capabilities coordinated to address interconnected business requirements.',
  },
  {
    number: '03',
    title: 'Execution Accountability',
    description: 'Defined milestones, structured governance and measurable outcomes.',
  },
  {
    number: '04',
    title: 'Confidential Engagements',
    description: 'Professional discretion, transparency and aligned business objectives.',
  },
];

export function HomePage() {
  usePageMeta(
    'Management Consulting | Strategic Advisory | Execution',
    'Prime Pitch Consulting integrates nine specialist practices across capital, technology, human capital and infrastructure to help organisations execute with confidence.'
  );

  const consultationHref = CONTACT_CONFIG.consultationBookingUrl || undefined;

  return (
    <>
      {/* 1. Premium Full-Width Photographic Hero Section */}
      <section className="relative flex min-h-[82vh] items-center overflow-hidden bg-[#202735] text-white">
        <img
          src={CORPORATE_MEDIA.heroBoardroom.url}
          alt={CORPORATE_MEDIA.heroBoardroom.alt}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#202735]/95 via-[#202735]/85 to-[#202735]/60"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-3xl animate-editorial-in">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#FF5C07] uppercase">
                {SITE_CONFIG.brandDescriptor}
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.08] font-medium text-white sm:text-5xl lg:text-[64px]">
              Navigate Complexity.
              <br />
              Unlock Opportunity.
              <br />
              <span className="italic text-[#F4F5F8]/90">Execute with Confidence.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-relaxed font-light text-white/85 sm:text-lg">
              Business transformation demands more than isolated expertise. It requires a connected
              understanding of capital, technology, people and infrastructure.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              {consultationHref ? (
                <Button href={consultationHref} variant="primary" size="lg">
                  <span>Schedule an Executive Consultation</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Button>
              ) : (
                <Button to="/contact?intent=consultation" variant="primary" size="lg">
                  <span>Schedule an Executive Consultation</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Button>
              )}

              <Button to="/expertise" variant="outline-light" size="lg">
                <span>Discover Our Expertise</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Prime Pitch */}
      <section className="relative overflow-hidden border-b border-[#202735]/10 bg-[#FFFFFF] py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="About Prime Pitch"
                title="Business Challenges Are Connected. So Should Be the Solutions."
              />
              <p className="mt-6 text-base leading-relaxed text-[#202735]/80 sm:text-lg">
                A financial decision can influence an entire project. A technology investment can
                reshape operational efficiency. The right leadership structure can determine the
                success of a growth strategy.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#202735]/70">
                Prime Pitch Consulting takes a broader view. We integrate nine specialist practices
                across financial advisory, human capital, digital capabilities and physical
                infrastructure—helping organisations approach critical decisions with strategic
                alignment and execution clarity.
              </p>
              <div className="mt-8 border-l-4 border-[#FF5C07] bg-[#F4F5F8] px-6 py-5">
                <p className="font-heading text-sm font-semibold tracking-[0.06em] text-[#202735] uppercase sm:text-base">
                  OUR FOCUS IS NOT SIMPLY TO ADVISE. IT IS TO HELP MOVE BUSINESS PRIORITIES FORWARD.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#5366A8] uppercase transition-colors hover:text-[#FF5C07]"
                >
                  <span>About Our Practice</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-6">
              <div className="group relative overflow-hidden bg-[#202735]">
                <img
                  src={CORPORATE_MEDIA.aboutArchitecture.url}
                  alt={CORPORATE_MEDIA.aboutArchitecture.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="border-t-2 border-[#FF5C07] bg-[#202735] px-7 py-5 text-white">
                  <p className="font-display text-lg italic text-white">
                    {SITE_CONFIG.coreStatement}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Our Expertise */}
      <section className="relative overflow-hidden bg-[#F4F5F8] py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="left" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-[#202735]/15 pb-10 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Expertise"
              title="A Connected Approach to Complex Business Requirements"
              description="Nine specialist practices spanning the essential dimensions of modern business."
            />
            <div className="shrink-0">
              <Button to="/expertise" variant="secondary" size="md">
                <span>Explore All Nine Practices</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="mt-16 space-y-16">
            {SERVICE_CATEGORIES.map((category) => (
              <Reveal key={category.id}>
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                      {category.number}
                    </span>
                    <h3 className="mt-2 font-heading text-2xl font-semibold text-[#202735] sm:text-3xl">
                      {category.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5366A8]">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="divide-y divide-[#202735]/10 border-t border-[#202735] lg:col-span-8">
                    {category.services.map((service) => (
                      <Link
                        key={service.id}
                        to={`/expertise#${service.id}`}
                        className="group grid items-start gap-4 py-6 transition-colors sm:grid-cols-12"
                      >
                        <div className="flex items-baseline gap-4 sm:col-span-5">
                          <span className="font-display text-lg text-[#FF5C07]">
                            {service.number}
                          </span>
                          <h4 className="font-heading text-lg font-semibold text-[#202735] transition-colors group-hover:text-[#5366A8]">
                            {service.name}
                          </h4>
                        </div>
                        <div className="sm:col-span-6">
                          <p className="text-sm leading-relaxed text-[#202735]/70">
                            {service.shortDescription}
                          </p>
                        </div>
                        <div className="flex sm:col-span-1 sm:justify-end">
                          <ArrowUpRight className="h-5 w-5 text-[#5366A8]/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5C07]" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries We Serve */}
      <section className="relative overflow-hidden border-t border-[#202735]/10 bg-[#FFFFFF] py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Industries We Serve"
              title="Supporting Decisions That Shape Business Futures"
              description="We work with organisations and decision-makers navigating complex requirements, strategic transitions and growth opportunities."
            />
            <Link
              to="/industries"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#5366A8] uppercase hover:text-[#FF5C07]"
            >
              <span>All Client Environments</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <div className="group relative overflow-hidden bg-[#202735] lg:col-span-5">
              <img
                src={CORPORATE_MEDIA.industriesEnterprise.url}
                alt={CORPORATE_MEDIA.industriesEnterprise.alt}
                loading="lazy"
                className="h-full min-h-[320px] w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#202735] via-[#202735]/30 to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 p-8 text-white">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                  Cross-Sector Perspective
                </p>
                <p className="mt-2 font-display text-2xl leading-snug text-white">
                  Expertise That Extends Beyond Industry Boundaries.
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#202735]/10 border-y border-[#202735] lg:col-span-7">
              {INDUSTRY_ENVIRONMENTS.map((industry) => (
                <div key={industry.id} className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline">
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <span className="font-display text-lg text-[#FF5C07]">{industry.number}</span>
                    <h3 className="font-heading text-base font-semibold text-[#202735]">
                      {industry.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#202735]/70 sm:col-span-7">{industry.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Approach — Diagnose, Architect, Execute */}
      <section className="relative overflow-hidden bg-[#202735] py-24 text-white lg:py-28">
        <GeometricWaveBg variant="dark" position="full" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              theme="dark"
              eyebrow="Our Approach"
              title="Diagnose. Architect. Execute."
              description="Effective consulting requires a clear understanding of the challenge, the right specialist expertise and disciplined execution."
            />
            <Button to="/how-we-work" variant="outline-light" size="sm">
              <span>Explore Our Process</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="mt-14 grid gap-8 border-t border-white/15 pt-12 lg:grid-cols-3">
            {WORKING_STAGES.map((stage, idx) => (
              <Reveal key={stage.number} delayMs={idx * 90}>
                <div className="flex h-full flex-col border border-white/10 bg-[#5366A8]/40 p-8">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                      {stage.number}
                    </span>
                    <span className="font-display text-3xl text-white/25">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-semibold text-white">
                    {stage.label}
                  </h3>
                  <p className="mt-2 font-display text-lg italic text-white/85">{stage.heading}</p>
                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-white/75">
                    {stage.activities.map((act) => (
                      <li key={act} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 bg-[#FF5C07]" aria-hidden="true" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Impact — Verified Structural Metrics */}
      <section className="border-b border-[#202735]/10 bg-[#F4F5F8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Practice Architecture"
            title="Structured for Integrated Advisory & Execution"
          />

          <div className="mt-12 grid gap-8 border-t border-[#202735]/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-5xl font-medium text-[#202735]">
                  <CountUpNumber target={metric.value} prefix="0" />
                </p>
                <h3 className="mt-3 font-heading text-base font-semibold text-[#5366A8]">
                  {metric.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#202735]/70">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Featured Case Studies (Configurable — No Fabricated Credentials) */}
      <section className="relative overflow-hidden border-b border-[#202735]/10 bg-[#FFFFFF] py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Mandate Credentials"
            title="Featured Case Studies"
            description="Selected client engagements and project outcomes published upon client approval."
          />

          {CREDIBILITY_CONFIG.caseStudies.length > 0 ? (
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {CREDIBILITY_CONFIG.caseStudies.map((study) => (
                <article key={study.id} className="border border-[#202735]/15 bg-[#F4F5F8] p-8">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                    {study.sector}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-semibold text-[#202735]">
                    {study.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#202735]/75">{study.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-12 grid items-center gap-8 border border-[#202735]/15 bg-[#F4F5F8] p-8 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#5366A8] uppercase">
                  <Lock className="h-4 w-4 text-[#FF5C07]" aria-hidden="true" />
                  <span>Confidential Engagement Policy</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#202735]/80 sm:text-base">
                  Consistent with our commitment to professional discretion, verified case studies
                  and mandate credentials are published only with explicit client authorisation or
                  shared directly during executive discussions.
                </p>
              </div>
              <div className="flex lg:col-span-4 lg:justify-end">
                <Button to="/contact" variant="outline-dark" size="md">
                  <span>Request a Confidential Briefing</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. Insights & Perspectives */}
      <section className="border-b border-[#202735]/10 bg-[#F4F5F8] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Insights & Perspectives"
              title="Perspectives for a Changing Business Landscape"
              description="Business decisions are shaped by evolving markets, emerging technologies, capital dynamics and operational challenges."
            />
            <Link
              to="/insights"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#5366A8] uppercase hover:text-[#FF5C07]"
            >
              <span>Explore Insights</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-px bg-[#202735]/10 sm:grid-cols-2 lg:grid-cols-5">
            {INSIGHT_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to="/insights"
                className="group flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#202735] hover:text-white"
              >
                <div>
                  <span className="font-display text-2xl text-[#FF5C07]">{category.number}</span>
                  <h3 className="mt-4 font-heading text-base font-semibold text-[#202735] group-hover:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#202735]/70 group-hover:text-white/75">
                    {category.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] text-[#5366A8] uppercase group-hover:text-[#FF5C07]">
                  <span>View Theme</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Leadership & Our People + The Prime Pitch Advantage */}
      <section className="relative overflow-hidden border-b border-[#202735]/10 bg-[#FFFFFF] py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="full" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="group overflow-hidden bg-[#202735] lg:col-span-5">
              <img
                src={CORPORATE_MEDIA.leadershipTeam.url}
                alt={CORPORATE_MEDIA.leadershipTeam.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Leadership & Our People"
                title="Beyond Conventional Advisory. Towards Connected Execution."
                description="The value of consulting lies in its ability to translate strategic direction into tangible business progress."
              />
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {ADVANTAGES.map((item) => (
                  <div key={item.number} className="border-t border-[#202735]/20 pt-5">
                    <span className="font-display text-2xl text-[#FF5C07]">{item.number}</span>
                    <h3 className="mt-2 font-heading text-base font-semibold text-[#202735]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#202735]/70">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Client Testimonials / Discretion Commitment (Configurable) */}
      <section className="bg-[#F4F5F8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {CREDIBILITY_CONFIG.testimonials.length > 0 ? (
            <>
              <SectionHeading eyebrow="Client Perspectives" title="Client Testimonials" />
              <div className="mt-12 grid gap-8 md:grid-cols-3">
                {CREDIBILITY_CONFIG.testimonials.map((t) => (
                  <blockquote key={t.id} className="border-t-2 border-[#FF5C07] bg-white p-8">
                    <p className="font-display text-lg italic text-[#202735]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <footer className="mt-6 text-xs font-semibold tracking-[0.12em] text-[#5366A8] uppercase">
                      {t.author} — {t.role}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#FF5C07] uppercase">
                Client Trust & Discretion
              </span>
              <p className="mt-4 font-display text-2xl leading-snug italic text-[#202735] sm:text-3xl">
                &ldquo;Professional discretion, transparency and aligned business objectives remain
                central to every client relationship.&rdquo;
              </p>
              <p className="mt-4 text-xs tracking-[0.14em] text-[#5366A8] uppercase">
                Prime Pitch Consulting — Engagement Standard
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 11. Contact / Let's Talk */}
      <CtaSection
        eyebrow="Let's Talk"
        heading="Every Significant Business Move Deserves the Right Perspective."
        description="Whether your priority is capital access, digital transformation, organisational growth or infrastructure development, begin with a conversation focused on your objectives."
        ctaLabel="Initiate a Confidential Discussion"
        ctaTo="/contact"
      />
    </>
  );
}
