import { ShieldCheck, Target, Users } from 'lucide-react';
import { CREDIBILITY_CONFIG } from '../config/siteConfig';
import { CORPORATE_MEDIA } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';

export function OurPeoplePage() {
  usePageMeta(
    'Leadership & Our People',
    'Our strength lies in the people, perspectives and collaborative thinking that contribute to meaningful business outcomes.'
  );

  return (
    <>
      {/* Photographic Hero */}
      <section className="relative overflow-hidden bg-[#202735] py-24 text-white lg:py-28">
        <img
          src={CORPORATE_MEDIA.peopleHero.url}
          alt={CORPORATE_MEDIA.peopleHero.alt}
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
                Leadership & Our People
              </span>
            </div>
            <h1 className="font-display text-4xl leading-[1.1] font-medium text-white sm:text-5xl lg:text-[56px]">
              The People Behind the Perspective.
            </h1>
            <p className="mt-6 text-base leading-relaxed font-light text-white/85 sm:text-lg">
              Our strength lies in the people, perspectives and collaborative thinking that
              contribute to meaningful business outcomes. We value diverse expertise, professional
              integrity and a shared commitment to helping organizations move forward.
            </p>
          </div>
        </div>
      </section>

      {/* Senior-Led Operating Model */}
      <section className="relative overflow-hidden border-b border-[#202735]/10 bg-white py-24 lg:py-28">
        <GeometricWaveBg variant="light" position="left" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Advisory Model"
            title="Senior-Led, Multidisciplinary Teams"
            description="Every engagement brings together experienced operators and domain specialists aligned to the specific mandate."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            <div className="border-t-2 border-[#FF5C07] bg-[#F4F5F8] p-8">
              <Target className="h-6 w-6 text-[#5366A8]" aria-hidden="true" />
              <h2 className="mt-5 font-heading text-xl font-semibold text-[#202735]">
                Senior-Led Engagement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#202735]/75">
                Direct involvement of experienced operators and domain specialists throughout the
                engagement lifecycle.
              </p>
            </div>
            <div className="border-t-2 border-[#5366A8] bg-[#F4F5F8] p-8">
              <Users className="h-6 w-6 text-[#5366A8]" aria-hidden="true" />
              <h2 className="mt-5 font-heading text-xl font-semibold text-[#202735]">
                Collaborative Expertise
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#202735]/75">
                Relevant specialists from across our nine practices coordinate around a shared
                business objective.
              </p>
            </div>
            <div className="border-t-2 border-[#202735] bg-[#F4F5F8] p-8">
              <ShieldCheck className="h-6 w-6 text-[#5366A8]" aria-hidden="true" />
              <h2 className="mt-5 font-heading text-xl font-semibold text-[#202735]">
                Professional Accountability
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#202735]/75">
                Clear ownership, transparent governance and professional discretion remain central
                to how our teams work.
              </p>
            </div>
          </div>

          {CREDIBILITY_CONFIG.leadershipProfiles.length > 0 && (
            <div className="mt-20">
              <SectionHeading eyebrow="Leadership" title="Practice Leaders" />
              <div className="mt-10 grid gap-8 md:grid-cols-3">
                {CREDIBILITY_CONFIG.leadershipProfiles.map((profile) => (
                  <article key={profile.id} className="border border-[#202735]/15 bg-white p-8">
                    <h3 className="font-heading text-xl font-semibold text-[#202735]">
                      {profile.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[#FF5C07] uppercase">
                      {profile.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#202735]/75">{profile.bio}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaSection
        eyebrow="Connect With Our Team"
        heading="Engage Experienced Advisors for Your Next Priority."
        description="Begin a confidential conversation with Prime Pitch Consulting."
        ctaLabel="Schedule an Executive Consultation"
        ctaTo="/contact?intent=consultation"
      />
    </>
  );
}
