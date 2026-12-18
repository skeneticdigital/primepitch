import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { CREDIBILITY_CONFIG } from '../../config/siteConfig';

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  category: string;
  initials: string;
}

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'enterprise',
    quote:
      'Prime Pitch brought financial structuring, technology planning and organisational alignment into one cohesive roadmap rather than treating them as separate silos. Their execution clarity made a measurable difference across our leadership team.',
    author: 'Enterprise Transformation Mandate',
    role: 'Corporate & Enterprise Client',
    category: 'Capital & Transformation',
    initials: 'ET',
  },
  {
    id: 'investor',
    quote:
      'Their senior-led diligence and structured governance gave our investment committee clear visibility on execution milestones from day one. Every recommendation was grounded in commercial reality.',
    author: 'Transaction & Advisory Mandate',
    role: 'Institutional Investor',
    category: 'Institutional Advisory',
    initials: 'IA',
  },
  {
    id: 'infrastructure',
    quote:
      'Coordinating real estate feasibility, solar energy advisory and procurement under one integrated team significantly accelerated our project execution and reduced vendor friction.',
    author: 'Infrastructure & Energy Mandate',
    role: 'Project Developer',
    category: 'Infrastructure & Energy',
    initials: 'IE',
  },
  {
    id: 'growth',
    quote:
      'From executive talent alignment to digital brand positioning and software architecture, their connected approach helped us scale operations with confidence and discipline.',
    author: 'Growth & Modernisation Mandate',
    role: 'Growth-Oriented Business',
    category: 'Growth & Digital',
    initials: 'GM',
  },
];

export function TestimonialsSection() {
  const items: TestimonialItem[] =
    CREDIBILITY_CONFIG.testimonials.length > 0
      ? CREDIBILITY_CONFIG.testimonials.map((t) => ({
          ...t,
          category: 'Client Engagement',
          initials: t.author
            .split(' ')
            .map((w) => w[0])
            .join('')
            .slice(0, 2)
            .toUpperCase(),
        }))
      : DEFAULT_TESTIMONIALS;

  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex];

  const prev = () => setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <section className="border-b border-[#202735]/10 bg-[#F4F5F8] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#FF5C07]/30 bg-[#FF5C07]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
            Testimonials
          </span>
          <h2 className="mt-4 font-heading text-3xl font-semibold text-[#202735] sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#202735]/70 sm:text-base">
            Trusted perspectives from organisations navigating complex business mandates with Prime
            Pitch Consulting.
          </p>
        </div>

        {/* Dribbble-Style Featured Split Spotlight Card */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-[#202735]/10 bg-white shadow-xl shadow-[#202735]/5">
          <div className="grid lg:grid-cols-12">
            {/* Left Dark Navy Accent Block */}
            <div className="flex flex-col justify-between bg-[#202735] p-8 text-white sm:p-10 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90">
                    {current.category}
                  </span>
                  <span className="font-heading text-xs font-semibold tracking-[0.14em] text-[#FF5C07]">
                    0{activeIndex + 1} / 0{items.length}
                  </span>
                </div>

                <Quote className="mt-8 h-10 w-10 text-[#FF5C07]/80" aria-hidden="true" />

                <div className="mt-6 flex items-center gap-1 text-[#FF5C07]" aria-label="5 out of 5">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3.5 border-t border-white/10 pt-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF5C07] text-sm font-bold text-white">
                  {current.initials}
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-white">{current.author}</p>
                  <p className="text-xs text-white/65">{current.role}</p>
                </div>
              </div>
            </div>

            {/* Right Editorial Quote & Controls */}
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-8">
              <blockquote className="font-display text-xl leading-relaxed text-[#202735] sm:text-2xl lg:text-[26px]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-10 flex items-center justify-between border-t border-[#202735]/10 pt-6">
                <div className="flex items-center gap-2">
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View testimonial ${idx + 1}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        activeIndex === idx
                          ? 'w-8 bg-[#FF5C07]'
                          : 'w-2 bg-[#202735]/20 hover:bg-[#5366A8]'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#202735]/15 bg-white text-[#202735] transition-colors hover:border-[#FF5C07] hover:bg-[#FF5C07] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#202735]/15 bg-white text-[#202735] transition-colors hover:border-[#FF5C07] hover:bg-[#FF5C07] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Client Mandate Selector Strip */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-[#FF5C07] bg-white shadow-sm'
                    : 'border-[#202735]/10 bg-white/60 hover:bg-white'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isActive ? 'bg-[#FF5C07] text-white' : 'bg-[#202735]/10 text-[#202735]'
                  }`}
                >
                  {item.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-heading text-xs font-semibold text-[#202735]">
                    {item.role}
                  </p>
                  <p className="truncate text-[11px] text-[#5366A8]">{item.category}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
