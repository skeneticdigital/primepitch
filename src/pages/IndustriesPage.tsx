import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INDUSTRY_ENVIRONMENTS } from '../data/industries';
import { CORPORATE_MEDIA } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';

export function IndustriesPage() {
  usePageMeta(
    'Industries',
    'Our multidisciplinary capabilities allow us to engage with organisations across different business environments, aligning relevant expertise with their specific requirements.'
  );

  return (
    <>
      {/* Distinctive Asymmetrical Navy Hero */}
      <section className="relative overflow-hidden bg-[#202735] py-24 text-white lg:py-28">
        <img
          src={CORPORATE_MEDIA.industriesEnergy.url}
          alt={CORPORATE_MEDIA.industriesEnergy.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#202735]/95 via-[#202735]/85 to-[#202735]/70"
          aria-hidden="true"
        />
        <GeometricWaveBg variant="dark" position="full" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                  Industries & Client Environments
                </span>
              </div>
              <h1 className="text-4xl leading-[1.1] font-medium text-white sm:text-5xl lg:text-[56px]">
                Different Industries. Distinct Challenges.{' '}
                <span className="italic text-[#D9D9D9]">A Connected Advisory Perspective.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="border-l border-[#FF5C07]/30 pl-6 text-sm leading-relaxed text-[#D9D9D9] sm:text-base">
                Our multidisciplinary capabilities allow us to engage with organisations across
                different business environments, aligning relevant expertise with their specific
                requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Numbered Client-Environment Rows */}
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="divide-y divide-[#202735]/10 border-y border-[#202735]">
            {INDUSTRY_ENVIRONMENTS.map((industry) => (
              <article
                key={industry.id}
                className="grid items-start gap-8 py-10 lg:grid-cols-12"
              >
                <div className="flex items-baseline gap-5 lg:col-span-5">
                  <span className="font-[var(--font-heading)] text-3xl text-[#FF5C07]">
                    {industry.number}
                  </span>
                  <h2 className="text-2xl font-medium text-[#202735] sm:text-3xl">
                    {industry.title}
                  </h2>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-base leading-relaxed text-[#202735]/80">
                    {industry.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {industry.connectedPractices.map((practice) => (
                      <span
                        key={practice}
                        className="border border-[#202735]/15 bg-[#F4F5F8] px-3 py-1 text-xs text-[#202735]"
                      >
                        {practice}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex lg:col-span-2 lg:justify-end">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#5366A8] uppercase transition-colors hover:text-[#FF5C07]"
                  >
                    <span>Discuss</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Closing Highlight */}
          <div className="mt-16 border-l-4 border-[#FF5C07] bg-[#202735] px-8 py-8 text-white">
            <p className="font-[var(--font-heading)] text-xl font-medium tracking-[0.04em] sm:text-2xl">
              EXPERTISE THAT EXTENDS BEYOND INDUSTRY BOUNDARIES.
            </p>
          </div>
        </div>
      </section>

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
