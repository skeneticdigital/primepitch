import { Briefcase } from 'lucide-react';
import { CORPORATE_MEDIA } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/Button';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';

const CULTURE_PILLARS = [
  {
    number: '01',
    title: 'Intellectual Curiosity',
    description:
      'We value structured thinking, continuous learning and the discipline to look beyond surface-level answers.',
  },
  {
    number: '02',
    title: 'Cross-Practice Collaboration',
    description:
      'Specialists across finance, technology, talent and infrastructure work together on interconnected mandates.',
  },
  {
    number: '03',
    title: 'Professional Integrity',
    description:
      'Accountability, confidentiality and high professional standards define how we engage with clients and colleagues.',
  },
];

export function CareersPage() {
  usePageMeta(
    'Careers',
    'Build your future with Prime Pitch Consulting. We value curiosity, collaboration, professional growth and meaningful business impact.'
  );

  return (
    <>
      <section className="relative overflow-hidden bg-[#202735] py-24 text-white lg:py-28">
        <img
          src={CORPORATE_MEDIA.careersHero.url}
          alt={CORPORATE_MEDIA.careersHero.alt}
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
                Careers
              </span>
            </div>
            <h1 className="font-display text-4xl leading-[1.1] font-medium text-white sm:text-5xl lg:text-[56px]">
              Build Your Future With Prime Pitch.
            </h1>
            <p className="mt-6 text-base leading-relaxed font-light text-white/85 sm:text-lg">
              We value curiosity, collaboration, professional growth and the ambition to create
              meaningful business impact. Explore opportunities to contribute your skills, develop
              your expertise and grow with our team.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-[#202735]/10 bg-white py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="left" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Life at Prime Pitch"
            title="Our Culture & Why Join Us"
            description="A collaborative consulting environment built around integrated expertise and execution clarity."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {CULTURE_PILLARS.map((pillar) => (
              <div key={pillar.number} className="border-t-2 border-[#FF5C07] bg-[#F4F5F8] p-8">
                <span className="font-display text-3xl text-[#FF5C07]">{pillar.number}</span>
                <h2 className="mt-4 font-heading text-xl font-semibold text-[#202735]">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#202735]/75">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F5F8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="border border-[#202735]/15 bg-white p-10 text-center sm:p-14">
            <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#202735] text-white">
              <Briefcase className="h-5 w-5 text-[#FF5C07]" aria-hidden="true" />
            </div>
            <h2 className="mt-6 font-heading text-2xl font-semibold text-[#202735]">
              Current Opportunities
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#202735]/75">
              Open roles across our nine specialist practices will be listed here as positions
              become available. Experienced advisors and domain specialists are welcome to express
              their interest directly.
            </p>
            <div className="mt-7">
              <Button to="/contact" variant="primary" size="md">
                Express Interest
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Talent & Advisory"
        heading="Explore a Conversation With Our Team."
        description="Share your background and area of expertise with Prime Pitch Consulting."
        ctaLabel="Get in Touch"
        ctaTo="/contact"
      />
    </>
  );
}
