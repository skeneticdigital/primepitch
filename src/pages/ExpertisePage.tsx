import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/Button';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';

export function ExpertisePage() {
  usePageMeta(
    'Our Expertise',
    'Nine specialist practices spanning capital & enterprise growth, technology & digital resilience, and infrastructure & operational excellence.'
  );

  return (
    <>
      {/* Distinctive Architectural Navy Hero with 3-Pillar Index Bar */}
      <section className="bg-architectural-grid relative overflow-hidden bg-[#101D35] pt-24 pb-16 text-white lg:pt-28 lg:pb-20">
        <GeometricWaveBg variant="dark" position="full" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#C5A36A]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C5A36A] uppercase">
                Our Expertise
              </span>
            </div>
            <h1 className="text-4xl leading-[1.1] font-medium text-white sm:text-5xl lg:text-[58px]">
              Nine Specialist Practices.
              <br />
              <span className="italic text-[#D9D9D9]">One Integrated Advisory Approach.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed font-light text-[#D9D9D9] sm:text-lg">
              Each practice delivers focused expertise while contributing to a broader,
              interconnected approach to business growth and transformation.
            </p>
          </div>

          {/* 3-Pillar Horizontal Index Bar */}
          <div className="mt-14 grid gap-px bg-[#C5A36A]/20 border border-[#C5A36A]/20 sm:grid-cols-3">
            {SERVICE_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="group bg-[#101D35]/95 p-6 transition-colors hover:bg-[#203D65]/20"
              >
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C5A36A] uppercase">
                  {category.number}
                </span>
                <p className="mt-2 font-[var(--font-heading)] text-xl font-medium text-white group-hover:text-[#D9D9D9]">
                  {category.title}
                </p>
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
            className={`scroll-mt-24 border-b border-[#101D35]/15 py-24 lg:py-28 ${
              isAlternate ? 'bg-[#F5F4F0]' : 'bg-white'
            }`}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              {/* Category Header */}
              <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#101D35] pb-7 lg:flex-row lg:items-end">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C5A36A] uppercase">
                    {category.number}
                  </span>
                  <h2 className="mt-2 text-3xl font-medium text-[#101D35] sm:text-4xl">
                    {category.title}
                  </h2>
                </div>
                <p className="max-w-md text-sm text-[#203D65]">{category.subtitle}</p>
              </div>

              {/* Editorial Practice Rows */}
              <div className="divide-y divide-[#101D35]/10">
                {category.services.map((service) => (
                  <article
                    key={service.id}
                    id={service.id}
                    className="scroll-mt-28 py-12 first:pt-0 last:pb-0"
                  >
                    <div className="grid gap-10 lg:grid-cols-12">
                      {/* Left: Practice Number, Name & Heading */}
                      <div className="lg:col-span-5">
                        <div className="flex items-baseline gap-4">
                          <span className="font-[var(--font-heading)] text-3xl text-[#C5A36A]">
                            {service.number}
                          </span>
                          <h3 className="text-2xl leading-snug font-medium text-[#101D35] sm:text-3xl">
                            {service.name}
                          </h3>
                        </div>

                        <p className="mt-4 font-[var(--font-heading)] text-xl italic text-[#203D65]">
                          {service.heading}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[#101D35]/75">
                          {service.shortDescription}
                        </p>

                        {service.value && (
                          <div className="mt-6 border-l-2 border-[#C5A36A] pl-4">
                            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#203D65] uppercase">
                              Value Delivered
                            </p>
                            <p className="mt-1 text-sm font-medium text-[#101D35]">
                              {service.value}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Right: Capabilities & Enquiry Link */}
                      <div className="flex flex-col justify-between lg:col-span-7 lg:border-l lg:border-[#101D35]/15 lg:pl-10">
                        <div>
                          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#203D65] uppercase">
                            Core Capabilities
                          </p>
                          <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                            {service.services.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#101D35]"
                              >
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A36A]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-8">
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
