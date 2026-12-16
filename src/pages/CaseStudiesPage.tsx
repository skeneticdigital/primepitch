import { Lock } from 'lucide-react';
import { CREDIBILITY_CONFIG } from '../config/siteConfig';
import { CORPORATE_MEDIA } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';

export function CaseStudiesPage() {
  usePageMeta(
    'Case Studies',
    'Explore how structured thinking, collaboration and practical solutions help organizations address complex business challenges.'
  );

  return (
    <>
      {/* Photographic Hero */}
      <section className="relative overflow-hidden bg-[#202735] py-24 text-white lg:py-28">
        <img
          src={CORPORATE_MEDIA.caseStudiesHero.url}
          alt={CORPORATE_MEDIA.caseStudiesHero.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#202735]/95 via-[#202735]/85 to-[#202735]/65"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                Case Studies
              </span>
            </div>
            <h1 className="font-display text-4xl leading-[1.1] font-medium text-white sm:text-5xl lg:text-[56px]">
              Turning Business Challenges Into Opportunities.
            </h1>
            <p className="mt-6 text-base leading-relaxed font-light text-white/85 sm:text-lg">
              Explore how structured thinking, collaboration and practical solutions can help
              organizations address complex challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Verified Case Studies (if supplied) or Illustrative Engagement Framework */}
      <section className="relative overflow-hidden bg-white py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          {CREDIBILITY_CONFIG.caseStudies.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {CREDIBILITY_CONFIG.caseStudies.map((study) => (
                <article
                  key={study.id}
                  className="border border-[#202735]/15 bg-[#F4F5F8] p-8"
                >
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                    {study.sector}
                  </span>
                  <h2 className="mt-3 font-heading text-xl font-semibold text-[#202735]">
                    {study.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#202735]/75">{study.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-12">
              <SectionHeading
                eyebrow="Illustrative Engagement Structure"
                title="How Mandates Are Structured"
                description="Verified client case studies are published only with explicit client authorisation. Below is an illustrative example demonstrating our structured consulting methodology."
              />

              <article className="grid overflow-hidden border border-[#202735]/15 bg-[#F4F5F8] lg:grid-cols-12">
                <div className="group overflow-hidden bg-[#202735] lg:col-span-5">
                  <img
                    src={CORPORATE_MEDIA.industriesManufacturing.url}
                    alt={CORPORATE_MEDIA.industriesManufacturing.alt}
                    loading="lazy"
                    className="h-full min-h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-8 sm:p-10 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-[#202735] px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
                      Illustrative Sample
                    </span>
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#5366A8] uppercase">
                      Industrial & Operational Excellence
                    </span>
                  </div>
                  <h2 className="mt-4 font-heading text-2xl font-semibold text-[#202735] sm:text-3xl">
                    Improving Operational Efficiency in Manufacturing
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#202735]/80 sm:text-base">
                    A manufacturing organization seeks to improve production workflows, reduce
                    operational inefficiencies and strengthen overall performance.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#202735]/75 sm:text-base">
                    Our consulting approach focuses on reviewing existing processes, identifying
                    improvement opportunities and developing a structured operational improvement
                    roadmap.
                  </p>
                  <div className="mt-6 flex items-center gap-2.5 border-t border-[#202735]/10 pt-5 text-xs text-[#5366A8]">
                    <Lock className="h-4 w-4 shrink-0 text-[#FF5C07]" aria-hidden="true" />
                    <span>
                      Note: Illustrative sample content only. Actual client credentials are shared
                      confidentially upon request.
                    </span>
                  </div>
                </div>
              </article>
            </div>
          )}
        </div>
      </section>

      <CtaSection
        eyebrow="Confidential Credentials"
        heading="Discuss Relevant Experience for Your Mandate."
        description="Connect with our advisory team for a confidential discussion regarding your business objectives."
        ctaLabel="Initiate a Confidential Discussion"
        ctaTo="/contact"
      />
    </>
  );
}
