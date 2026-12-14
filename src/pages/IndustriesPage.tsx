import { INDUSTRY_ENVIRONMENTS } from '../data/industries';
import { usePageMeta } from '../hooks/usePageMeta';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { IndustryCard } from '../components/ui/IndustryCard';

export function IndustriesPage() {
  usePageMeta(
    'Industries',
    'Our multidisciplinary capabilities allow us to engage with organisations across different business environments, aligning relevant expertise with their specific requirements.'
  );

  return (
    <>
      {/* Page Header */}
      <section className="bg-architectural-grid relative overflow-hidden bg-[#202735] py-20 text-white lg:py-24">
        <GeometricWaveBg variant="dark" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#9DA8CF] uppercase">
                Industries & Client Environments
              </span>
            </div>
            <h1 className="text-3xl leading-tight font-semibold text-white sm:text-5xl">
              Different Industries. Distinct Challenges. A Connected Advisory Perspective.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#D9D9D9] sm:text-lg">
              Our multidisciplinary capabilities allow us to engage with organisations across
              different business environments, aligning relevant expertise with their specific
              requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Five Industry / Client-Environment Cards */}
      <section className="bg-[#D9D9D9]/20 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_ENVIRONMENTS.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </div>

          {/* Closing Highlight */}
          <div className="mt-14 border-l-4 border-[#FF5C07] bg-[#202735] px-8 py-7 text-white">
            <p className="font-[var(--font-heading)] text-base font-semibold tracking-[0.14em] uppercase sm:text-xl">
              EXPERTISE THAT EXTENDS BEYOND INDUSTRY BOUNDARIES.
            </p>
          </div>
        </div>
      </section>

      {/* Final Consultation CTA */}
      <CtaSection
        eyebrow="Start a Discussion"
        heading="Align Specialist Expertise with Your Business Environment."
        description="Share your strategic, financial, technological or operational priorities to explore how our practices can support your mandate."
        ctaLabel="Schedule an Executive Consultation"
        ctaTo="/contact?intent=consultation"
        secondaryLabel="Explore All Nine Practices"
        secondaryTo="/expertise"
      />
    </>
  );
}
