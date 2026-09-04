import React from 'react';
import { BreadcrumbItem } from '../../types';
import { Link } from '../../lib/router';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  if (!items || items.length <= 1) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center text-xs text-slate-400 py-3 overflow-x-auto scrollbar-hide ${className}`}
    >
      <ol className="flex items-center space-x-2 whitespace-nowrap">
        {items.map((crumb, idx) => {
          const isLast = idx === items.length - 1;
          const isHome = idx === 0;

          // Strip domain for client routing if needed
          const localHref = crumb.item.replace('https://posterscraft.com', '') || '/';

          return (
            <li key={crumb.item + idx} className="flex items-center">
              {idx > 0 && (
                <ChevronRight className="w-3.5 h-3.5 mx-1.5 text-slate-600 flex-shrink-0" aria-hidden="true" />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className="font-medium text-teal-400 truncate max-w-[200px] sm:max-w-none"
                >
                  {crumb.name}
                </span>
              ) : (
                <Link
                  href={localHref}
                  className="hover:text-slate-200 transition-colors flex items-center gap-1"
                >
                  {isHome && <Home className="w-3 h-3 text-slate-400" aria-hidden="true" />}
                  <span>{crumb.name}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
