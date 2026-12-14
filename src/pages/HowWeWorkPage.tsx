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
      {/* Page Introduction */}
      <section className="bg-architectural-grid relative overflow-hidden bg-[#202735] py-20 text-white lg:py-24">
        <GeometricWaveBg variant="dark" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#9DA8CF] uppercase">
                How We Work
              </span>
            </div>
            <h1 className="text-3xl leading-tight font-semibold text-white sm:text-5xl">
              A Structured Approach to Complex Business Mandates
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#D9D9D9] sm:text-lg">
              Effective consulting requires a clear understanding of the challenge, the right
              specialist expertise and disciplined execution.
            </p>
          </div>
        </div>
      </section>

      {/* Three Working Stages — Process Diagram & Timeline */}
      <section className="border-b border-[#D9D9D9] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Methodology"
            title="Diagnose → Architect → Execute"
            description="Every engagement follows a disciplined three-stage progression from clarity to measurable execution."
          />

          {/* Horizontal Process Connector Bar (Desktop) */}
          <div className="mt-12 hidden items-center justify-between border border-[#D9D9D9] bg-[#D9D9D9]/20 px-8 py-4 lg:flex">
            {WORKING_STAGES.map((stage, index) => (
              <div key={stage.number} className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center bg-[#202735] text-xs font-semibold text-white">
                    0{index + 1}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#202735] uppercase">
                    {stage.label}
                  </span>
                </div>
                {index < WORKING_STAGES.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-[#FF5C07]" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          {/* Three Stage Cards */}
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {WORKING_STAGES.map((stage) => (
              <article
                key={stage.number}
                className="flex flex-col border border-[#D9D9D9] bg-white p-8"
              >
                <div className="border-b border-[#D9D9D9] pb-5">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                    {stage.number}
                  </span>
                  <h2 className="mt-1.5 text-lg font-semibold tracking-[0.06em] text-[#5366A8] uppercase">
                    {stage.label}
                  </h2>
                  <p className="mt-3 font-[var(--font-heading)] text-xl font-semibold text-[#202735]">
                    {stage.heading}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7186B8] uppercase">
                    Key Activities
                  </p>
                  <ul className="mt-4 space-y-3">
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

      {/* Engagement Commitment */}
      <section className="bg-[#D9D9D9]/20 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Engagement Commitment"
            title="Strategic Alignment. Clear Accountability. Disciplined Execution."
            description="A consistent commitment to professionalism throughout every engagement."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_COMMITMENTS.map((item) => (
              <div
                key={item.number}
                className="flex flex-col border border-[#D9D9D9] bg-white p-7"
              >
                <span className="font-[var(--font-heading)] text-2xl font-semibold text-[#FF5C07]">
                  {item.number}
                </span>
                <h3 className="mt-5 text-sm font-semibold tracking-[0.12em] text-[#202735] uppercase">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#202735]/80">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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
