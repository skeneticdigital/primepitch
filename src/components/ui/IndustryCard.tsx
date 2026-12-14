import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { IndustryEnvironment } from '../../data/industries';

interface IndustryCardProps {
  industry: IndustryEnvironment;
}

export function IndustryCard({ industry }: IndustryCardProps) {
  return (
    <article className="flex flex-col justify-between border border-[#D9D9D9] bg-white p-7 transition-colors duration-200 hover:border-[#5366A8]">
      <div>
        <div className="mb-4 flex items-center justify-between border-b border-[#D9D9D9] pb-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#FF5C07]">
            {industry.number}
          </span>
          <span className="text-[11px] tracking-[0.14em] text-[#7186B8] uppercase">
            Client Environment
          </span>
        </div>
        <h3 className="text-xl font-semibold text-[#202735]">{industry.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-[#202735]/80">{industry.description}</p>

        <div className="mt-6">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[#5366A8] uppercase">
            Relevant Practices
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {industry.connectedPractices.map((practice) => (
              <li
                key={practice}
                className="border border-[#D9D9D9] bg-[#D9D9D9]/20 px-2.5 py-1 text-xs text-[#202735]"
              >
                {practice}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 border-t border-[#D9D9D9]/70 pt-4">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#202735] uppercase transition-colors hover:text-[#FF5C07]"
        >
          <span>Discuss Requirements</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
