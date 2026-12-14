import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PracticeService } from '../../data/services';
import { ServiceIcon } from './ServiceIcon';

interface ServiceCardProps {
  service: PracticeService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      to={`/expertise#${service.id}`}
      className="group flex flex-col justify-between border border-[#D9D9D9] bg-white p-6 transition-colors duration-200 hover:border-[#5366A8]"
    >
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center bg-[#202735] text-white transition-colors duration-200 group-hover:bg-[#5366A8]">
            <ServiceIcon icon={service.icon} className="h-5 w-5" />
          </div>
          <span className="text-xs font-semibold tracking-[0.16em] text-[#7186B8]">
            {service.number}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-[#202735] group-hover:text-[#5366A8]">
          {service.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#202735]/75">
          {service.shortDescription}
        </p>
      </div>
      <div className="mt-6 flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#5366A8] uppercase group-hover:text-[#FF5C07]">
        <span>View Practice</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
