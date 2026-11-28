import {
  Brain,
  Briefcase,
  Compass,
  FileText,
  HeartPulse,
  MessageSquare,
  Scale,
  ShieldCheck,
  Wallet,
  Wrench,
} from 'lucide-react';
import { CategoryId } from '../types/guide';

interface CategoryIconProps {
  categoryId: CategoryId | string;
  className?: string;
}

export function CategoryIcon({ categoryId, className = 'w-4 h-4' }: CategoryIconProps) {
  switch (categoryId) {
    case 'home-auto':
      return <Wrench aria-hidden="true" className={className} />;
    case 'first-aid':
      return <HeartPulse aria-hidden="true" className={className} />;
    case 'mental-health':
      return <Brain aria-hidden="true" className={className} />;
    case 'social':
      return <MessageSquare aria-hidden="true" className={className} />;
    case 'finance':
      return <Wallet aria-hidden="true" className={className} />;
    case 'paperwork':
      return <FileText aria-hidden="true" className={className} />;
    case 'cyber':
      return <ShieldCheck aria-hidden="true" className={className} />;
    case 'legal':
      return <Scale aria-hidden="true" className={className} />;
    case 'career':
      return <Briefcase aria-hidden="true" className={className} />;
    case 'travel':
      return <Compass aria-hidden="true" className={className} />;
    default:
      return <FileText aria-hidden="true" className={className} />;
  }
}
