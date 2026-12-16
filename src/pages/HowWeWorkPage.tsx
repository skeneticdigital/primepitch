import { ArrowRight, Check } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/siteConfig';
import { ENGAGEMENT_COMMITMENTS, WORKING_STAGES } from '../data/howWeWork';
import { usePageMeta } from '../hooks/usePageMeta';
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
      {/* Distinctive Light Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#101D35]/15 bg-white py-20 lg:py-28">
        <GeometricWaveBg variant="light" position="full" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#C5A36A]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#203D65] uppercase">
                How We Work
              </span>
            </div>
            <h1 className="text-4xl leading-[1.1] font-medium text-[#101D35] sm:text-5xl lg:text-[56px]">
              A Structured Approach to Complex Business Mandates.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#101D35]/75 sm:text-lg">
              Effective consulting requires a clear understanding of the challenge, the right
              specialist expertise and disciplined execution.
            </p>
          </div>

          {/* Horizontal Progression Bar */}
          <div className="mt-14 hidden items-center justify-between border-y border-[#101D35] py-5 lg:flex">
            {WORKING_STAGES.map((stage, index) => (
              <div key={stage.number} className="flex items-center gap-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-[var(--font-heading)] text-2xl text-[#C5A36A]">
                    0{index + 1}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.18em] text-[#101D35] uppercase">
                    {stage.label}
                  </span>
                </div>
                {index < WORKING_STAGES.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-[#203D65]" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Working Stages — Architectural Columns */}
      <section className="border-b border-[#101D35]/15 bg-[#F5F4F0] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-px bg-[#101D35]/10 lg:grid-cols-3">
            {WORKING_STAGES.map((stage, idx) => (
              <article key={stage.number} className="flex flex-col bg-white p-9 sm:p-10">
                <div className="border-b border-[#101D35]/15 pb-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C5A36A] uppercase">
                      {stage.number}
                    </span>
                    <span className="font-[var(--font-heading)] text-4xl text-[#D9D9D9]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h2 className="mt-2 text-xs font-semibold tracking-[0.14em] text-[#203D65] uppercase">
                    {stage.label}
                  </h2>
                  <p className="mt-4 font-[var(--font-heading)] text-2xl leading-snug font-medium text-[#101D35]">
                    {stage.heading}
                  </p>
                </div>

                <div className="mt-7">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#203D65] uppercase">
                    Key Activities
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {stage.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-2.5 text-sm text-[#101D35]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A36A]"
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

          <div className="mt-16 grid gap-10 border-t border-[#101D35] pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_COMMITMENTS.map((item) => (
              <div key={item.number} className="flex flex-col">
                <span className="font-[var(--font-heading)] text-4xl text-[#C5A36A]">
                  {item.number}
                </span>
                <h3 className="mt-5 font-[var(--font-heading)] text-xl font-medium text-[#101D35]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#101D35]/75">{item.description}</p>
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
