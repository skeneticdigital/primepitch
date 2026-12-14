import {
  Building2,
  Code2,
  Factory,
  Landmark,
  Megaphone,
  ShieldCheck,
  Sun,
  Truck,
  Users,
} from 'lucide-react';
import type { ServiceIconKey } from '../../data/services';

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ icon, className = 'h-5 w-5' }: ServiceIconProps) {
  switch (icon) {
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'factory':
      return <Factory className={className} aria-hidden="true" />;
    case 'truck':
      return <Truck className={className} aria-hidden="true" />;
  }
}
