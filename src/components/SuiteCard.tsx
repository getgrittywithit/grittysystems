'use client';

import Link from 'next/link';
import { Suite, App } from '@/types';
import { getAppsBySuite } from '@/lib/data';

interface SuiteCardProps {
  suite: Suite;
  showApps?: boolean;
}

const colorClasses: Record<Suite['accentColor'], { bg: string; border: string; text: string; badge: string; hover: string }> = {
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
    badge: 'bg-blue-100 text-blue-700',
    hover: 'hover:border-blue-400',
  },
  amber: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
    badge: 'bg-amber-100 text-amber-700',
    hover: 'hover:border-amber-400',
  },
  emerald: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-700',
    hover: 'hover:border-emerald-400',
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-700',
    badge: 'bg-purple-100 text-purple-700',
    hover: 'hover:border-purple-400',
  },
  rose: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-700',
    badge: 'bg-rose-100 text-rose-700',
    hover: 'hover:border-rose-400',
  },
};

export default function SuiteCard({ suite, showApps = true }: SuiteCardProps) {
  const colors = colorClasses[suite.accentColor];
  const apps = getAppsBySuite(suite.id);
  const liveApps = apps.filter(app => app.status === 'live');
  const devApps = apps.filter(app => app.status === 'development');

  return (
    <Link href={`/products/${suite.id}`}>
      <div className={`${colors.bg} ${colors.border} ${colors.hover} border-2 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{suite.icon}</span>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{suite.name}</h3>
              <p className={`text-sm ${colors.text}`}>{suite.tagline}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {suite.description}
        </p>

        {/* Target Audience */}
        <div className="mb-4">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">For:</span>
          <p className="text-sm text-slate-700">{suite.targetAudience}</p>
        </div>

        {/* Stats */}
        {showApps && apps.length > 0 && (
          <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors.badge}`}>
              {apps.length} {apps.length === 1 ? 'Product' : 'Products'}
            </span>
            {liveApps.length > 0 && (
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                {liveApps.length} Live
              </span>
            )}
            {devApps.length > 0 && (
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                {devApps.length} In Dev
              </span>
            )}
          </div>
        )}

        {/* View arrow */}
        <div className={`mt-4 flex items-center ${colors.text} text-sm font-medium`}>
          View Suite
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
