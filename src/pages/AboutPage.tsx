import { Compass, Eye, Layers, ShieldCheck, Target, Users } from 'lucide-react';
import { CREDIBILITY_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';

const OPERATING_PRINCIPLES = [
  {
    number: '01',
    title: 'Strategic Perspective',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Professional Accountability',
    icon: Target,
  },
  {
    number: '03',
    title: 'Collaborative Expertise',
    icon: Users,
  },
  {
    number: '04',
    title: 'Outcome Orientation',
    icon: Layers,
  },
  {
    number: '05',
    title: 'Integrity & Confidentiality',
    icon: ShieldCheck,
  },
];

export function AboutPage() {
  usePageMeta(
    'About Us',
    'Prime Pitch Consulting is a management consulting and strategic advisory practice connecting financial intelligence, technology, human capital and infrastructure expertise.'
  );

  return (
    <>
      {/* Section 1: Page Introduction */}
      <section className="bg-architectural-grid relative overflow-hidden bg-[#202735] py-20 text-white lg:py-24">
        <GeometricWaveBg variant="dark" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#9DA8CF] uppercase">
                About Prime Pitch Consulting
              </span>
            </div>
            <h1 className="text-3xl leading-tight font-semibold text-white sm:text-5xl">
              Bringing Strategic Perspective to Complex Business Decisions.
            </h1>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-[#D9D9D9] bg-white py-20 lg:py-24">
        <GeometricWaveBg variant="light" position="bottom-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <p className="text-lg leading-relaxed text-[#202735]">
                Prime Pitch Consulting is a management consulting and strategic advisory practice
                connecting financial intelligence, technology, human capital and infrastructure
                expertise.
              </p>
              <p className="text-base leading-relaxed text-[#202735]/80">
                We work with enterprises, institutional investors and growth leaders to address
                complex business requirements through integrated advisory capabilities and
                structured execution. Our approach is grounded in a simple belief: meaningful
                business progress requires the right expertise, connected thinking and clear
                accountability.
              </p>
            </div>
            <div className="flex items-center lg:col-span-5">
              <div className="w-full border-l-4 border-[#FF5C07] bg-[#202735] p-8 text-white">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#9DA8CF] uppercase">
                  Core Belief
                </p>
                <p className="mt-3 font-[var(--font-heading)] text-xl leading-snug font-semibold tracking-[0.06em] uppercase sm:text-2xl">
                  WE SEE BUSINESS AS AN INTERCONNECTED ECOSYSTEM.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sections 2, 3, 4: Mission, Vision, Philosophy */}
      <section className="border-b border-[#D9D9D9] bg-[#D9D9D9]/20 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Section 2: Our Mission */}
            <div className="flex flex-col border border-[#D9D9D9] bg-white p-8">
              <div className="mb-6 flex items-center justify-between border-b border-[#D9D9D9] pb-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                  Our Mission
                </span>
                <Target className="h-5 w-5 text-[#5366A8]" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-semibold text-[#202735]">
                Connect Expertise with Opportunity
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#202735]/80">
                Support organisations through specialised advisory capabilities, strategic
                alignment and execution-focused engagement.
              </p>
            </div>

            {/* Section 3: Our Vision */}
            <div className="flex flex-col border border-[#D9D9D9] bg-white p-8">
              <div className="mb-6 flex items-center justify-between border-b border-[#D9D9D9] pb-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                  Our Vision
                </span>
                <Eye className="h-5 w-5 text-[#5366A8]" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-semibold text-[#202735]">
                Be a Trusted Partner in Business Transformation
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#202735]/80">
                Build a consulting practice recognised for integrated thinking, professional
                integrity and meaningful outcomes.
              </p>
            </div>

            {/* Section 4: Our Philosophy */}
            <div className="flex flex-col border border-[#D9D9D9] bg-white p-8">
              <div className="mb-6 flex items-center justify-between border-b border-[#D9D9D9] pb-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                  Our Philosophy
                </span>
                <Layers className="h-5 w-5 text-[#5366A8]" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-semibold text-[#202735]">Think Beyond Functions</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#202735]/80">
                Bring financial, technological, human and operational expertise together to address
                interconnected business needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Operating Principles */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Operate"
            title="Operating Principles"
            description="Five principles that guide every advisory engagement and client relationship."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {OPERATING_PRINCIPLES.map((principle) => {
              const Icon = principle.icon;
              return (
                <div
                  key={principle.number}
                  className="flex flex-col justify-between border border-[#D9D9D9] bg-white p-6 transition-colors hover:border-[#5366A8]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-heading)] text-xl font-semibold text-[#FF5C07]">
                      {principle.number}
                    </span>
                    <Icon className="h-5 w-5 text-[#5366A8]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 text-base font-semibold text-[#202735]">{principle.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Configurable Credibility Section — Renders automatically when verified profiles are supplied */}
      {CREDIBILITY_CONFIG.leadershipProfiles.length > 0 && (
        <section className="border-t border-[#D9D9D9] bg-[#D9D9D9]/20 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading eyebrow="Leadership" title="Practice Leadership" />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {CREDIBILITY_CONFIG.leadershipProfiles.map((profile) => (
                <div key={profile.id} className="border border-[#D9D9D9] bg-white p-6">
                  <h3 className="text-lg font-semibold text-[#202735]">{profile.name}</h3>
                  <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-[#5366A8] uppercase">
                    {profile.role}
                  </p>
                  <p className="mt-3 text-sm text-[#202735]/80">{profile.bio}</p>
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
