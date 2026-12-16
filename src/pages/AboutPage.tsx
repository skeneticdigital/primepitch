import { CREDIBILITY_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';

const OPERATING_PRINCIPLES = [
  { number: '01', title: 'Strategic Perspective' },
  { number: '02', title: 'Professional Accountability' },
  { number: '03', title: 'Collaborative Expertise' },
  { number: '04', title: 'Outcome Orientation' },
  { number: '05', title: 'Integrity & Confidentiality' },
];

export function AboutPage() {
  usePageMeta(
    'About Us',
    'Prime Pitch Consulting is a management consulting and strategic advisory practice connecting financial intelligence, technology, human capital and infrastructure expertise.'
  );

  return (
    <>
      {/* Distinctive Editorial Split Hero (Light Surface + Dark Manifesto Panel) */}
      <section className="relative overflow-hidden border-b border-[#202735]/15 bg-white py-20 lg:py-28">
        <GeometricWaveBg variant="light" position="left" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="animate-editorial-in lg:col-span-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#5366A8] uppercase">
                  About Prime Pitch Consulting
                </span>
              </div>
              <h1 className="text-4xl leading-[1.1] font-medium text-[#202735] sm:text-5xl lg:text-[56px]">
                Bringing Strategic Perspective to Complex Business Decisions.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#202735]/85">
                Prime Pitch Consulting is a management consulting and strategic advisory practice
                connecting financial intelligence, technology, human capital and infrastructure
                expertise.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#202735]/75">
                We work with enterprises, institutional investors and growth leaders to address
                complex business requirements through integrated advisory capabilities and
                structured execution. Our approach is grounded in a simple belief: meaningful
                business progress requires the right expertise, connected thinking and clear
                accountability.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border-t-4 border-[#FF5C07] bg-[#202735] p-9 text-white sm:p-11">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                  Institutional Perspective
                </p>
                <p className="mt-5 font-[var(--font-heading)] text-2xl leading-snug font-medium text-white sm:text-3xl">
                  WE SEE BUSINESS AS AN INTERCONNECTED ECOSYSTEM.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Philosophy — Editorial Ruled Columns */}
      <section className="border-b border-[#202735]/15 bg-[#F4F5F8] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-px bg-[#202735]/10 lg:grid-cols-3">
            <div className="bg-white p-9 sm:p-10">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                01 — Our Mission
              </span>
              <h2 className="mt-5 text-2xl leading-snug font-medium text-[#202735] sm:text-3xl">
                Connect Expertise with Opportunity
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#202735]/75">
                Support organisations through specialised advisory capabilities, strategic
                alignment and execution-focused engagement.
              </p>
            </div>

            <div className="bg-white p-9 sm:p-10">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                02 — Our Vision
              </span>
              <h2 className="mt-5 text-2xl leading-snug font-medium text-[#202735] sm:text-3xl">
                Be a Trusted Partner in Business Transformation
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#202735]/75">
                Build a consulting practice recognised for integrated thinking, professional
                integrity and meaningful outcomes.
              </p>
            </div>

            <div className="bg-white p-9 sm:p-10">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                03 — Our Philosophy
              </span>
              <h2 className="mt-5 text-2xl leading-snug font-medium text-[#202735] sm:text-3xl">
                Think Beyond Functions
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#202735]/75">
                Bring financial, technological, human and operational expertise together to address
                interconnected business needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles — Editorial Numbered Band */}
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="How We Operate"
                title="Operating Principles"
                description="Five principles that guide every advisory engagement and client relationship."
              />
            </div>

            <div className="divide-y divide-[#202735]/10 border-t border-[#202735] lg:col-span-8">
              {OPERATING_PRINCIPLES.map((principle) => (
                <div
                  key={principle.number}
                  className="flex items-baseline gap-6 py-6 sm:gap-10"
                >
                  <span className="font-[var(--font-heading)] text-2xl text-[#FF5C07]">
                    {principle.number}
                  </span>
                  <h3 className="text-xl font-medium text-[#202735] sm:text-2xl">
                    {principle.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Configurable Credibility Section — Renders automatically when verified profiles are supplied */}
      {CREDIBILITY_CONFIG.leadershipProfiles.length > 0 && (
        <section className="border-t border-[#202735]/15 bg-[#F4F5F8] py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading eyebrow="Leadership" title="Practice Leadership" />
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {CREDIBILITY_CONFIG.leadershipProfiles.map((profile) => (
                <div key={profile.id} className="border-t border-[#202735] pt-6">
                  <h3 className="text-xl font-medium text-[#202735]">{profile.name}</h3>
                  <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[#5366A8] uppercase">
                    {profile.role}
                  </p>
                  <p className="mt-4 text-sm text-[#202735]/80">{profile.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection
        eyebrow="Work With Us"
        heading="Begin a Focused Conversation About Your Objectives."
        description="Explore how our integrated advisory practices can align with your strategic priorities."
        ctaLabel="Schedule an Executive Consultation"
        ctaTo="/contact?intent=consultation"
        secondaryLabel="Explore Our Expertise"
        secondaryTo="/expertise"
      />
    </>
  );
}
