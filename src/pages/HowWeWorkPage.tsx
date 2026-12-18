import { ArrowRight, Check } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/siteConfig';
import { ENGAGEMENT_COMMITMENTS, WORKING_STAGES } from '../data/howWeWork';
import { CORPORATE_MEDIA } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/Button';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';

export function HowWeWorkPage() {
  usePageMeta(
    'How We Work',
    'A structured approach to complex business mandates: Diagnose & Structure, Architect & Mobilise, and Execute & Scale.'
  );

  const consultationHref = CONTACT_CONFIG.consultationBookingUrl || undefined;

  return (
    <>
      {/* Redesigned Executive Dark-Navy Split Hero */}
      <section className="relative overflow-hidden bg-[#202735] py-20 text-white lg:py-28">
        <img
          src={CORPORATE_MEDIA.approachWorkshop.url}
          alt={CORPORATE_MEDIA.approachWorkshop.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#202735]/95 via-[#202735]/90 to-[#202735]/75"
          aria-hidden="true"
        />
        <GeometricWaveBg variant="dark" position="full" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                  How We Work
                </span>
              </div>
              <h1 className="font-display text-4xl leading-[1.1] font-medium text-white sm:text-5xl lg:text-[54px]">
                A Structured Approach to Complex Business Mandates.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                Effective consulting requires a clear understanding of the challenge, the right
                specialist expertise and disciplined execution.
              </p>
              <div className="mt-8">
                {consultationHref ? (
                  <Button href={consultationHref} variant="primary" size="md">
                    <span>Schedule an Executive Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button to="/contact?intent=consultation" variant="primary" size="md">
                    <span>Schedule an Executive Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Right Interactive 3-Stage Summary Panel */}
            <div className="lg:col-span-5">
              <div className="border border-white/15 bg-white/5 p-7 backdrop-blur-sm sm:p-8">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                  Our 3-Stage Methodology
                </p>
                <div className="mt-6 space-y-5">
                  {WORKING_STAGES.map((stage, index) => (
                    <div
                      key={stage.number}
                      className="flex items-start gap-4 border-b border-white/10 pb-5 last:border-b-0 last:pb-0"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF5C07] text-xs font-bold text-white">
                        0{index + 1}
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
                          {stage.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-white/70">
                          {stage.heading}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Working Stages — Architectural Columns */}
      <section className="border-b border-[#202735]/15 bg-[#F4F5F8] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-px bg-[#202735]/10 lg:grid-cols-3">
            {WORKING_STAGES.map((stage, idx) => (
              <article key={stage.number} className="flex flex-col bg-white p-9 sm:p-10">
                <div className="border-b border-[#202735]/15 pb-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                      {stage.number}
                    </span>
                    <span className="font-[var(--font-heading)] text-4xl text-[#D9D9D9]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h2 className="mt-2 text-xs font-semibold tracking-[0.14em] text-[#5366A8] uppercase">
                    {stage.label}
                  </h2>
                  <p className="mt-4 font-[var(--font-heading)] text-2xl leading-snug font-medium text-[#202735]">
                    {stage.heading}
                  </p>
                </div>

                <div className="mt-7">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#5366A8] uppercase">
                    Key Activities
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {stage.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-2.5 text-sm text-[#202735]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C07]"
                          aria-hidden="true"
                        />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Commitment — Editorial Grid */}
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Engagement Commitment"
            title="Strategic Alignment. Clear Accountability. Disciplined Execution."
            description="A consistent commitment to professionalism throughout every engagement."
          />

          <div className="mt-16 grid gap-10 border-t border-[#202735] pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_COMMITMENTS.map((item) => (
              <div key={item.number} className="flex flex-col">
                <span className="font-[var(--font-heading)] text-4xl text-[#FF5C07]">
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

      <CtaSection
        eyebrow="Executive Consultation"
        heading="Ready to Structure Your Next Mandate?"
        description="Begin a confidential conversation with our team to align specialist expertise around your business priorities."
        ctaLabel="Schedule an Executive Consultation"
        ctaHref={consultationHref}
        ctaTo="/contact?intent=consultation"
      />
    </>
  );
}
