import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/Button';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { ServiceIcon } from '../components/ui/ServiceIcon';

export function ExpertisePage() {
  usePageMeta(
    'Our Expertise',
    'Nine specialist practices spanning capital & enterprise growth, technology & digital resilience, and infrastructure & operational excellence.'
  );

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
                Our Expertise
              </span>
            </div>
            <h1 className="text-3xl leading-tight font-semibold text-white sm:text-5xl">
              Nine Specialist Practices. One Integrated Advisory Approach.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#D9D9D9] sm:text-lg">
              Each practice delivers focused expertise while contributing to a broader,
              interconnected approach to business growth and transformation.
            </p>
          </div>

          {/* Quick Category Jump Links */}
          <div className="mt-10 flex flex-wrap gap-3">
            {SERVICE_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="border border-[#9DA8CF]/35 bg-white/5 px-4 py-2 text-xs font-medium tracking-[0.1em] text-[#D9D9D9] uppercase transition-colors hover:border-[#FF5C07] hover:text-white"
              >
                {category.number}: {category.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Three Service Categories & Nine Specialist Practices */}
      {SERVICE_CATEGORIES.map((category, categoryIdx) => {
        const isAlternate = categoryIdx % 2 === 1;
        return (
          <section
            key={category.id}
            id={category.id}
            className={`scroll-mt-24 border-b border-[#D9D9D9] py-20 lg:py-24 ${
              isAlternate ? 'bg-[#D9D9D9]/20' : 'bg-white'
            }`}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              {/* Category Header */}
              <div className="mb-12 border-b-2 border-[#202735] pb-6">
                <span className="text-xs font-semibold tracking-[0.22em] text-[#FF5C07] uppercase">
                  {category.number}
                </span>
                <h2 className="mt-2 text-2xl font-semibold text-[#202735] sm:text-3xl lg:text-4xl">
                  {category.title}
                </h2>
                <p className="mt-2 text-base text-[#5366A8]">{category.subtitle}</p>
              </div>

              {/* Individual Practice Sections */}
              <div className="space-y-8">
                {category.services.map((service) => (
                  <article
                    key={service.id}
                    id={service.id}
                    className="scroll-mt-28 border border-[#D9D9D9] bg-white p-7 sm:p-9"
                  >
                    <div className="grid gap-8 lg:grid-cols-12">
                      {/* Left: Practice Identity */}
                      <div className="lg:col-span-5">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#202735] text-white">
                            <ServiceIcon icon={service.icon} className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="text-xs font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
                              Service {service.number}
                            </span>
                            <h3 className="text-xl font-semibold text-[#202735] sm:text-2xl">
                              {service.name}
                            </h3>
                          </div>
                        </div>

                        <p className="mt-5 font-[var(--font-heading)] text-lg font-medium text-[#5366A8]">
                          {service.heading}
                        </p>

                        {service.value && (
                          <div className="mt-6 border-l-2 border-[#FF5C07] bg-[#D9D9D9]/20 px-4 py-3">
                            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#5366A8] uppercase">
                              Value Delivered
                            </p>
                            <p className="mt-1 text-sm font-medium text-[#202735]">
                              {service.value}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Right: Services List */}
                      <div className="flex flex-col justify-between border-t border-[#D9D9D9] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-9">
                        <div>
                          <p className="text-xs font-semibold tracking-[0.18em] text-[#7186B8] uppercase">
                            Core Capabilities
                          </p>
                          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {service.services.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#202735]"
                              >
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C07]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-8 flex justify-start">
                          <Button
                            to={`/contact?interest=${encodeURIComponent(service.name)}`}
                            variant="outline-dark"
                            size="sm"
                          >
                            <span>Enquire About This Practice</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Integrated Engagement Section */}
      <CtaSection
        eyebrow="Integrated Engagement"
        heading="Some Challenges Require More Than One Discipline."
        description="Relevant specialist practices can be considered together to address multiple dimensions of a business mandate through a coordinated engagement. A complex requirement may span financial advisory, technology implementation, organisational development and operational coordination. Our integrated approach helps clients bring the relevant expertise together around a shared business objective."
        ctaLabel="Discuss an Integrated Requirement"
        ctaTo={`/contact?interest=${encodeURIComponent('Multiple / Integrated Requirements')}`}
      />
    </>
  );
}
