import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_CONFIG, SITE_CONFIG } from '../config/siteConfig';
import { SERVICE_CATEGORIES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/Button';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';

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

const CLIENT_CATEGORIES = [
  {
    number: '01',
    title: 'Enterprises',
    description: 'Business transformation, operational development and technology modernisation.',
  },
  {
    number: '02',
    title: 'Institutional Investors',
    description: 'Financial advisory, transaction structuring and investment-related requirements.',
  },
  {
    number: '03',
    title: 'Growth Leaders',
    description: 'Capability building, operational scale and new business opportunities.',
  },
  {
    number: '04',
    title: 'Project Developers & Industrial Operators',
    description: 'Financial, energy, procurement, real estate and supply chain requirements.',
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
      {/* Section 1: Editorial Hero */}
      <section className="bg-architectural-grid relative overflow-hidden bg-[#202735] text-white">
        <GeometricWaveBg variant="dark" position="full" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid items-end gap-14 lg:grid-cols-12">
            <div className="animate-editorial-in lg:col-span-8">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#FF5C07]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#9DA8CF] uppercase">
                  {SITE_CONFIG.brandDescriptor}
                </span>
              </div>

              <h1 className="text-4xl leading-[1.08] font-medium text-white sm:text-5xl lg:text-[64px]">
                Navigate Complexity.
                <br />
                Unlock Opportunity.
                <br />
                <span className="italic text-[#D9D9D9]">Execute with Confidence.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-relaxed font-light text-[#D9D9D9] sm:text-lg">
                Business transformation demands more than isolated expertise. It requires a
                connected understanding of capital, technology, people and infrastructure.
              </p>

              <div className="mt-11 grid max-w-2xl gap-6 sm:grid-cols-2">
                <div className="flex flex-col">
                  {consultationHref ? (
                    <Button href={consultationHref} variant="primary" size="lg" fullWidth>
                      <span>Schedule an Executive Consultation</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Button>
                  ) : (
                    <Button to="/contact?intent=consultation" variant="primary" size="lg" fullWidth>
                      <span>Schedule an Executive Consultation</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Button>
                  )}
                  <p className="mt-2.5 text-xs leading-relaxed text-[#9DA8CF]">
                    Begin a focused conversation about your business objectives.
                  </p>
                </div>

                <div className="flex flex-col">
                  <Button to="/expertise" variant="outline-light" size="lg" fullWidth>
                    <span>Discover Our Expertise</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Button>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#9DA8CF]">
                    Explore the nine specialist practices and their areas of focus.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Index Column */}
            <div className="lg:col-span-4">
              <div className="border-t border-[#9DA8CF]/30 pt-7">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                  Advisory Architecture
                </p>
                <p className="mt-3 font-[var(--font-heading)] text-2xl leading-snug font-normal text-white">
                  {SITE_CONFIG.coreStatement}
                </p>

                <div className="mt-8 divide-y divide-[#9DA8CF]/20 border-y border-[#9DA8CF]/20">
                  {SERVICE_CATEGORIES.map((category, idx) => (
                    <Link
                      key={category.id}
                      to={`/expertise#${category.id}`}
                      className="group flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-[#FF5C07]"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-[var(--font-heading)] text-sm text-[#9DA8CF]">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-medium text-white group-hover:text-[#FF5C07]">
                          {category.title}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9DA8CF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5C07]" />
                    </Link>
                  ))}
                </div>

                <p className="mt-6 text-xs tracking-[0.08em] text-[#9DA8CF]">
                  {SITE_CONFIG.mainTagline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Brand Introduction — Asymmetrical Editorial */}
      <section className="relative overflow-hidden border-b border-[#D9D9D9] bg-white py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="left" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Perspective"
                title="Business Challenges Are Connected. So Should Be the Solutions."
              />
            </div>

            <div className="lg:col-span-7 lg:pl-8">
              <p className="text-lg leading-relaxed font-normal text-[#202735] sm:text-xl">
                A financial decision can influence an entire project. A technology investment can
                reshape operational efficiency. The right leadership structure can determine the
                success of a growth strategy.
              </p>
              <p className="mt-6 text-base leading-relaxed text-[#202735]/75">
                Prime Pitch Consulting takes a broader view. We integrate nine specialist practices
                across financial advisory, human capital, digital capabilities and physical
                infrastructure—helping organisations approach critical decisions with strategic
                alignment and execution clarity.
              </p>

              <div className="mt-10 border-l-4 border-[#FF5C07] bg-[#202735] px-7 py-6">
                <p className="font-[var(--font-heading)] text-lg leading-snug font-medium tracking-[0.02em] text-white sm:text-xl">
                  OUR FOCUS IS NOT SIMPLY TO ADVISE. IT IS TO HELP MOVE BUSINESS PRIORITIES FORWARD.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Expertise — Editorial Practice Directory */}
      <section className="bg-[#D9D9D9]/20 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-[#202735]/20 pb-10 lg:flex-row lg:items-end">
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
              <div key={category.id} className="grid gap-8 lg:grid-cols-12">
                {/* Category Editorial Header */}
                <div className="lg:col-span-4">
                  <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                    {category.number}
                  </span>
                  <h3 className="mt-2 text-2xl leading-tight font-medium text-[#202735] sm:text-3xl">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5366A8]">{category.subtitle}</p>
                </div>

                {/* Practices Ruled Editorial List */}
                <div className="divide-y divide-[#D9D9D9] border-t border-[#202735] lg:col-span-8">
                  {category.services.map((service) => (
                    <Link
                      key={service.id}
                      to={`/expertise#${service.id}`}
                      className="group grid items-start gap-4 py-6 transition-colors sm:grid-cols-12"
                    >
                      <div className="flex items-baseline gap-4 sm:col-span-5">
                        <span className="font-[var(--font-heading)] text-lg text-[#7186B8]">
                          {service.number}
                        </span>
                        <h4 className="text-xl font-medium text-[#202735] transition-colors group-hover:text-[#5366A8]">
                          {service.name}
                        </h4>
                      </div>
                      <div className="sm:col-span-6">
                        <p className="text-sm leading-relaxed text-[#202735]/75">
                          {service.shortDescription}
                        </p>
                      </div>
                      <div className="flex sm:col-span-1 sm:justify-end">
                        <ArrowUpRight className="h-5 w-5 text-[#7186B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5C07]" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: The Prime Pitch Advantage — Hairline Architectural Grid */}
      <section className="relative overflow-hidden border-t border-[#D9D9D9] bg-white py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="full" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Prime Pitch Advantage"
            title="Beyond Conventional Advisory. Towards Connected Execution."
            description="The value of consulting lies in its ability to translate strategic direction into tangible business progress."
          />

          <div className="mt-16 grid gap-10 border-t border-[#202735] pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {ADVANTAGES.map((item) => (
              <div key={item.number} className="flex flex-col">
                <span className="font-[var(--font-heading)] text-4xl font-normal text-[#FF5C07]">
                  {item.number}
                </span>
                <h3 className="mt-5 font-[var(--font-heading)] text-xl font-medium text-[#202735]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#202735]/75">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Client Partnerships */}
      <section className="border-t border-[#D9D9D9] bg-[#D9D9D9]/20 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Partnerships"
            title="Supporting Decisions That Shape Business Futures"
            description="We work with organisations and decision-makers navigating complex requirements, strategic transitions and growth opportunities."
          />

          <div className="mt-14 grid gap-px bg-[#D9D9D9] md:grid-cols-2">
            {CLIENT_CATEGORIES.map((category) => (
              <div key={category.number} className="bg-white p-8 sm:p-10">
                <div className="flex items-baseline gap-4">
                  <span className="font-[var(--font-heading)] text-2xl text-[#5366A8]">
                    {category.number}
                  </span>
                  <h3 className="text-xl font-medium text-[#202735] sm:text-2xl">
                    {category.title}
                  </h3>
                </div>
                <p className="mt-4 pl-10 text-sm leading-relaxed text-[#202735]/75">
                  {category.description}
                </p>
              </div>
            ))}
          </div>

          {/* Highlight Process */}
          <div className="mt-12 flex flex-col items-start justify-between gap-5 border-l-4 border-[#FF5C07] bg-[#202735] px-8 py-7 text-white sm:flex-row sm:items-center">
            <p className="font-[var(--font-heading)] text-lg font-medium tracking-[0.06em] sm:text-xl">
              OUR APPROACH <span className="mx-3 text-[#FF5C07]">|</span> DIAGNOSE → ARCHITECT →
              EXECUTE
            </p>
            <Button to="/how-we-work" variant="outline-light" size="sm">
              <span>How We Work</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Section 6: Final Conversion Section */}
      <CtaSection
        eyebrow="Confidential Advisory"
        heading="Every Significant Business Move Deserves the Right Perspective."
        description="Whether your priority is capital access, digital transformation, organisational growth or infrastructure development, begin with a conversation focused on your objectives."
        ctaLabel="Initiate a Confidential Discussion"
        ctaTo="/contact"
      />
    </>
  );
}
