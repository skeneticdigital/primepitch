import { Calendar } from 'lucide-react';
import { CORPORATE_MEDIA } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';

const EVENT_CATEGORIES = [
  'Leadership Conversations',
  'Industry Webinars',
  'Business Workshops',
  'Expert Discussions',
  'Corporate Events',
];

export function EventsPage() {
  usePageMeta(
    'Events & Webinars',
    'Bringing business leaders, professionals and industry perspectives together to explore emerging challenges and opportunities.'
  );

  return (
    <>
      <section className="relative overflow-hidden bg-[#202735] py-24 text-white lg:py-28">
        <img
          src={CORPORATE_MEDIA.eventsHero.url}
          alt={CORPORATE_MEDIA.eventsHero.alt}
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
                Events & Webinars
              </span>
            </div>
            <h1 className="font-display text-4xl leading-[1.1] font-medium text-white sm:text-5xl lg:text-[56px]">
              Conversations That Inspire Progress.
            </h1>
            <p className="mt-6 text-base leading-relaxed font-light text-white/85 sm:text-lg">
              Bringing business leaders, professionals and industry perspectives together to
              explore emerging challenges and opportunities.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Programme Formats"
            title="Executive Forums & Knowledge Sessions"
          />

          <div className="mt-10 flex flex-wrap gap-3">
            {EVENT_CATEGORIES.map((category) => (
              <span
                key={category}
                className="border border-[#202735]/20 bg-[#F4F5F8] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#202735] uppercase"
              >
                {category}
              </span>
            ))}
          </div>

          <div className="mt-14 border border-[#202735]/15 bg-[#F4F5F8] p-12 text-center sm:p-16">
            <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#202735] text-white">
              <Calendar className="h-5 w-5 text-[#FF5C07]" aria-hidden="true" />
            </div>
            <h2 className="mt-6 font-heading text-2xl font-semibold text-[#202735]">
              Upcoming Events & Webinars
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#202735]/75">
              Scheduled leadership conversations, industry webinars and executive workshops will be
              announced here once dates and speakers are confirmed.
            </p>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Executive Briefings"
        heading="Interested in a Private Executive Workshop?"
        description="Contact Prime Pitch Consulting to discuss tailored briefings for your leadership team."
        ctaLabel="Contact Our Team"
        ctaTo="/contact"
      />
    </>
  );
}
