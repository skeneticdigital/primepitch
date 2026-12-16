import { usePageMeta } from '../hooks/usePageMeta';
import { CtaSection } from '../components/ui/CtaSection';

const FAQS = [
  {
    q: 'What areas of expertise does Prime Pitch Consulting cover?',
    a: 'Prime Pitch Consulting integrates nine specialist practices across three core pillars: Capital & Enterprise Growth (Institutional Financial Advisory, HR Consulting & Talent Advisory, Digital Marketing & Brand Positioning), Technology & Digital Resilience (Software Development, Cybersecurity), and Infrastructure & Operational Excellence (Real Estate Advisory, Solar Energy, Industrial Procurement, Logistics & Supply Chain).',
  },
  {
    q: 'Can multiple practices be engaged together on a single mandate?',
    a: 'Yes. Relevant specialist practices can be coordinated together around a shared business objective when a mandate spans financial, technological, organisational and operational dimensions.',
  },
  {
    q: 'How are engagements structured?',
    a: 'Every engagement follows a disciplined three-stage progression: Diagnose & Structure, Architect & Mobilise, and Execute & Scale — with defined milestones, transparent governance and senior-led involvement.',
  },
  {
    q: 'How are client enquiries and confidential discussions handled?',
    a: 'All enquiries are handled with professional discretion. Confidentiality and aligned business objectives remain central to our client relationships.',
  },
];

export function FaqPage() {
  usePageMeta(
    'Frequently Asked Questions',
    'Answers to common questions about Prime Pitch Consulting, our nine specialist practices, engagement approach and confidentiality standards.'
  );

  return (
    <>
      <section className="bg-[#202735] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
              FAQ
            </span>
          </div>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl divide-y divide-[#202735]/10 px-6 lg:px-8">
          {FAQS.map((item) => (
            <div key={item.q} className="py-8 first:pt-0">
              <h2 className="font-heading text-xl font-semibold text-[#202735]">{item.q}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#202735]/75 sm:text-base">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CtaSection
        eyebrow="Further Questions"
        heading="Have a Specific Business Requirement?"
        description="Reach out to our team for a confidential conversation tailored to your objectives."
        ctaLabel="Contact Us"
        ctaTo="/contact"
      />
    </>
  );
}
