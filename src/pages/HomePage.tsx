import { ArrowRight, CheckCircle2, Compass, Layers, Lock, Target } from 'lucide-react';
import { CONTACT_CONFIG, SITE_CONFIG } from '../config/siteConfig';
import { SERVICE_CATEGORIES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/Button';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ServiceCard } from '../components/ui/ServiceCard';

const ADVANTAGES = [
  {
    number: '01',
    title: 'SENIOR-LED ENGAGEMENT',
    description: 'Direct involvement of experienced operators and domain specialists.',
    icon: Target,
  },
  {
    number: '02',
    title: 'INTEGRATED EXPERTISE',
    description: 'Specialist capabilities coordinated to address interconnected business requirements.',
    icon: Layers,
  },
  {
    number: '03',
    title: 'EXECUTION ACCOUNTABILITY',
    description: 'Defined milestones, structured governance and measurable outcomes.',
    icon: CheckCircle2,
  },
  {
    number: '04',
    title: 'CONFIDENTIAL ENGAGEMENTS',
    description: 'Professional discretion, transparency and aligned business objectives.',
    icon: Lock,
  },
];

const CLIENT_CATEGORIES = [
  {
    number: '01',
    title: 'ENTERPRISES',
    description: 'Business transformation, operational development and technology modernisation.',
  },
  {
    number: '02',
    title: 'INSTITUTIONAL INVESTORS',
    description: 'Financial advisory, transaction structuring and investment-related requirements.',
  },
  {
    number: '03',
    title: 'GROWTH LEADERS',
    description: 'Capability building, operational scale and new business opportunities.',
  },
  {
    number: '04',
    title: 'PROJECT DEVELOPERS & INDUSTRIAL OPERATORS',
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
      {/* Section 2: Hero Section */}
      <section className="bg-architectural-grid relative overflow-hidden bg-[#202735] text-white">
        <GeometricWaveBg variant="dark" position="both" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-3 border border-[#9DA8CF]/30 bg-white/5 px-4 py-1.5">
                <span className="h-2 w-2 bg-[#FF5C07]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#9DA8CF] uppercase">
                  {SITE_CONFIG.brandDescriptor}
                </span>
              </div>

              <h1 className="text-4xl leading-[1.12] font-semibold text-white sm:text-5xl lg:text-[54px]">
                Navigate Complexity. Unlock Opportunity. Execute with Confidence.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D9D9D9] sm:text-lg">
                Business transformation demands more than isolated expertise. It requires a
                connected understanding of capital, technology, people and infrastructure.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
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

            {/* Institutional Architectural Visual */}
            <div className="lg:col-span-5">
              <div className="border border-[#9DA8CF]/25 bg-[#202735]/90 p-8">
                <div className="flex items-center justify-between border-b border-[#9DA8CF]/20 pb-5">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#9DA8CF] uppercase">
                    Integrated Advisory Model
                  </span>
                  <Compass className="h-5 w-5 text-[#FF5C07]" aria-hidden="true" />
                </div>

                <p className="mt-6 font-[var(--font-heading)] text-xl leading-snug text-white">
                  {SITE_CONFIG.coreStatement}
                </p>

                <div className="mt-8 space-y-4">
                  <div className="border-l-2 border-[#FF5C07] bg-white/5 px-4 py-3">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9DA8CF] uppercase">
                      01 — Capital & Enterprise Growth
                    </p>
                    <p className="mt-1 text-xs text-[#D9D9D9]">
                      Financial Advisory • HR & Talent • Digital Brand Positioning
                    </p>
                  </div>
                  <div className="border-l-2 border-[#5366A8] bg-white/5 px-4 py-3">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9DA8CF] uppercase">
                      02 — Technology & Digital Resilience
                    </p>
                    <p className="mt-1 text-xs text-[#D9D9D9]">
                      Software Development • Cybersecurity
                    </p>
                  </div>
                  <div className="border-l-2 border-[#7186B8] bg-white/5 px-4 py-3">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9DA8CF] uppercase">
                      03 — Infrastructure & Operational Excellence
                    </p>
                    <p className="mt-1 text-xs text-[#D9D9D9]">
                      Real Estate • Solar Energy • Procurement • Supply Chain
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#9DA8CF]/20 pt-5">
                  <p className="text-xs tracking-[0.14em] text-[#9DA8CF] uppercase">
                    {SITE_CONFIG.mainTagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Brand Introduction */}
      <section className="relative overflow-hidden border-b border-[#D9D9D9] bg-white py-20 lg:py-24">
        <GeometricWaveBg variant="light" position="bottom-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Perspective"
                title="Business Challenges Are Connected. So Should Be the Solutions."
              />
            </div>
            <div className="space-y-5 lg:col-span-7">
              <p className="text-base leading-relaxed text-[#202735]/85 sm:text-lg">
                A financial decision can influence an entire project. A technology investment can
                reshape operational efficiency. The right leadership structure can determine the
                success of a growth strategy.
              </p>
              <p className="text-base leading-relaxed text-[#202735]/85 sm:text-lg">
                Prime Pitch Consulting takes a broader view. We integrate nine specialist practices
                across financial advisory, human capital, digital capabilities and physical
                infrastructure—helping organisations approach critical decisions with strategic
                alignment and execution clarity.
              </p>

              <div className="mt-8 border-l-4 border-[#FF5C07] bg-[#202735] px-6 py-5">
                <p className="font-[var(--font-heading)] text-sm font-semibold tracking-[0.12em] text-white uppercase sm:text-base">
                  OUR FOCUS IS NOT SIMPLY TO ADVISE. IT IS TO HELP MOVE BUSINESS PRIORITIES FORWARD.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Expertise Overview */}
      <section className="bg-[#D9D9D9]/20 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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

          <div className="mt-14 space-y-14">
            {SERVICE_CATEGORIES.map((category) => (
              <div key={category.id}>
                <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#D9D9D9] pb-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                      {category.number}
                    </span>
                    <h3 className="mt-1 text-xl font-semibold text-[#202735] sm:text-2xl">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#5366A8]">{category.subtitle}</p>
                </div>

                <div
                  className={`grid gap-6 ${
                    category.services.length === 2
                      ? 'md:grid-cols-2'
                      : category.services.length === 4
                        ? 'md:grid-cols-2 lg:grid-cols-4'
                        : 'md:grid-cols-3'
                  }`}
                >
                  {category.services.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: The Prime Pitch Advantage */}
      <section className="relative overflow-hidden border-t border-[#D9D9D9] bg-white py-20 lg:py-24">
        <GeometricWaveBg variant="light" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Prime Pitch Advantage"
            title="Beyond Conventional Advisory. Towards Connected Execution."
            description="The value of consulting lies in its ability to translate strategic direction into tangible business progress."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="flex flex-col border border-[#D9D9D9] bg-white p-7 transition-colors hover:border-[#5366A8]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-[var(--font-heading)] text-2xl font-semibold text-[#FF5C07]">
                      {item.number}
                    </span>
                    <Icon className="h-5 w-5 text-[#5366A8]" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold tracking-[0.12em] text-[#202735] uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#202735]/80">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Client Partnerships */}
      <section className="border-t border-[#D9D9D9] bg-[#D9D9D9]/20 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Partnerships"
            title="Supporting Decisions That Shape Business Futures"
            description="We work with organisations and decision-makers navigating complex requirements, strategic transitions and growth opportunities."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {CLIENT_CATEGORIES.map((category) => (
              <div
                key={category.number}
                className="flex gap-6 border border-[#D9D9D9] bg-white p-7"
              >
                <span className="font-[var(--font-heading)] text-2xl font-semibold text-[#5366A8]">
                  {category.number}
                </span>
                <div>
                  <h3 className="text-base font-semibold tracking-[0.08em] text-[#202735] uppercase">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#202735]/80">
                    {category.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Highlight Process */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-l-4 border-[#FF5C07] bg-[#202735] px-8 py-6 text-white sm:flex-row sm:items-center">
            <p className="font-[var(--font-heading)] text-sm font-semibold tracking-[0.18em] uppercase sm:text-base">
              OUR APPROACH <span className="mx-2 text-[#FF5C07]">|</span> DIAGNOSE → ARCHITECT →
              EXECUTE
            </p>
            <Button to="/how-we-work" variant="outline-light" size="sm">
              <span>How We Work</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Section 7: Final Conversion Section */}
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
