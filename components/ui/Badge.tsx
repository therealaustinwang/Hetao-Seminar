import React from 'react';
import { SessionType } from '../../types';

interface BadgeProps {
  type: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ type, className = '' }) => {
  let colorClass = 'bg-slate-100 text-slate-800';

  switch (type) {
    case SessionType.KEYNOTE:
    case 'Keynote':
      colorClass = 'bg-purple-100 text-purple-800 border border-purple-200';
      break;
    case SessionType.PANEL:
    case 'Panel':
      colorClass = 'bg-blue-100 text-blue-800 border border-blue-200';
      break;
    case SessionType.BREAK:
      colorClass = 'bg-amber-50 text-amber-700 border border-amber-100';
      break;
    case SessionType.YOUTH_FORUM:
      colorClass = 'bg-green-100 text-green-800 border border-green-200';
      break;
    case 'Organizer':
      colorClass = 'bg-slate-800 text-white';
      break;
    default:
      colorClass = 'bg-slate-100 text-slate-700 border border-slate-200';
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass} ${className}`}>
      {type}
    </span>
  );
};
