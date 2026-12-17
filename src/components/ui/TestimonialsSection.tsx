import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { CREDIBILITY_CONFIG } from '../../config/siteConfig';

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
}

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'enterprise',
    quote:
      'Prime Pitch brought financial structuring, technology planning and organisational alignment into one cohesive roadmap rather than treating them as separate silos.',
    author: 'Enterprise Transformation Mandate',
    role: 'Corporate & Enterprise Client',
    initials: 'ET',
  },
  {
    id: 'investor',
    quote:
      'Their senior-led diligence and structured governance gave our investment committee clear visibility on execution milestones from day one.',
    author: 'Transaction & Advisory Mandate',
    role: 'Institutional Investor',
    initials: 'IA',
  },
  {
    id: 'infrastructure',
    quote:
      'Coordinating real estate feasibility, solar energy advisory and procurement under one integrated team significantly accelerated our project execution.',
    author: 'Infrastructure & Energy Mandate',
    role: 'Project Developer',
    initials: 'IE',
  },
  {
    id: 'growth',
    quote:
      'From executive talent alignment to digital brand positioning and software architecture, their connected approach helped us scale with clarity.',
    author: 'Growth & Modernisation Mandate',
    role: 'Growth-Oriented Business',
    initials: 'GM',
  },
];

export function TestimonialsSection() {
  const items: TestimonialItem[] =
    CREDIBILITY_CONFIG.testimonials.length > 0
      ? CREDIBILITY_CONFIG.testimonials.map((t) => ({
          ...t,
          initials: t.author
            .split(' ')
            .map((w) => w[0])
            .join('')
            .slice(0, 2)
            .toUpperCase(),
        }))
      : DEFAULT_TESTIMONIALS;

  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  // Show 3 cards on desktop starting from activeIndex (wrapping around)
  const visibleItems = [
    items[activeIndex % items.length],
    items[(activeIndex + 1) % items.length],
    items[(activeIndex + 2) % items.length],
  ];

  return (
    <section className="border-b border-[#202735]/10 bg-[#F4F5F8] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* SecureFlow-style Header with Prev / Next Controls */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#5366A8] uppercase">
                Testimonials
              </span>
            </div>
            <h2 className="font-heading text-3xl font-semibold text-[#202735] sm:text-4xl">
              What Our Clients Say
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#202735]/20 bg-white text-[#202735] transition-colors hover:border-[#FF5C07] hover:bg-[#FF5C07] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#202735]/20 bg-white text-[#202735] transition-colors hover:border-[#FF5C07] hover:bg-[#FF5C07] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3-Card Interactive Testimonial Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {visibleItems.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-[#202735]/10 bg-white p-8 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div>
                {/* 5-Star Row */}
                <div className="flex items-center gap-1 text-[#FF5C07]" aria-label="5 out of 5">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#202735]/85 sm:text-[15px]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-7 flex items-center gap-3.5 border-t border-[#202735]/10 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#202735] text-xs font-semibold text-white">
                  {item.initials}
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-[#202735]">{item.author}</p>
                  <p className="text-xs text-[#5366A8]">{item.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View testimonial ${idx + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                activeIndex === idx ? 'w-7 bg-[#FF5C07]' : 'w-2 bg-[#202735]/25 hover:bg-[#5366A8]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
