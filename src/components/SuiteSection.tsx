'use client';

import Link from 'next/link';
import { Suite, App } from '@/types';
import { getRevenueModelLabel } from '@/lib/data';

interface SuiteSectionProps {
  suite: Suite;
  apps: App[];
}

const accentColors = {
  emerald: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    header: 'bg-gradient-to-r from-emerald-600 to-emerald-500',
    text: 'text-emerald-600',
    badge: 'bg-emerald-100 text-emerald-700',
    button: 'bg-emerald-600 hover:bg-emerald-700',
  },
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    header: 'bg-gradient-to-r from-blue-600 to-blue-500',
    text: 'text-blue-600',
    badge: 'bg-blue-100 text-blue-700',
    button: 'bg-blue-600 hover:bg-blue-700',
  },
  amber: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    header: 'bg-gradient-to-r from-amber-600 to-amber-500',
    text: 'text-amber-600',
    badge: 'bg-amber-100 text-amber-700',
    button: 'bg-amber-600 hover:bg-amber-700',
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    header: 'bg-gradient-to-r from-purple-600 to-purple-500',
    text: 'text-purple-600',
    badge: 'bg-purple-100 text-purple-700',
    button: 'bg-purple-600 hover:bg-purple-700',
  },
  rose: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    header: 'bg-gradient-to-r from-rose-600 to-rose-500',
    text: 'text-rose-600',
    badge: 'bg-rose-100 text-rose-700',
    button: 'bg-rose-600 hover:bg-rose-700',
  },
};

function ProductCard({ app, suite, colors }: { app: App; suite: Suite; colors: typeof accentColors.blue }) {
  const isLive = app.status === 'live';
  const isFeatured = app.featured;

  return (
    <Link href={`/products/${suite.id}/${app.id}`}>
      <div className={`
        bg-white rounded-xl shadow-md border border-slate-200 p-5
        hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer
        ${isFeatured ? 'ring-2 ring-teal-400 ring-offset-2' : ''}
      `}>
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-bold text-slate-900 truncate">{app.name}</h4>
              {app.isUmbrella && (
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors.badge}`}>
                  Platform
                </span>
              )}
            </div>
            <p className="text-slate-600 text-sm line-clamp-1">{app.tagline}</p>
          </div>
          <span className={`
            px-2 py-1 rounded-full text-xs font-medium ml-2 flex-shrink-0
            ${isLive ? 'bg-green-100 text-green-700' :
              app.status === 'development' ? 'bg-yellow-100 text-yellow-700' :
              'bg-slate-100 text-slate-600'}
          `}>
            {app.status === 'live' ? 'Live' : app.status === 'development' ? 'In Dev' : 'Planned'}
          </span>
        </div>

        {/* Problem */}
        <p className="text-slate-600 text-sm line-clamp-2 mb-3">{app.problem}</p>

        {/* Features preview */}
        <div className="flex flex-wrap gap-1 mb-3">
          {app.features.slice(0, 3).map((feature, i) => (
            <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
              {feature.split(' ').slice(0, 3).join(' ')}...
            </span>
          ))}
          {app.features.length > 3 && (
            <span className="text-xs text-slate-400">+{app.features.length - 3} more</span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="text-xs text-slate-500">
            {getRevenueModelLabel(app.revenueModel)}
            {app.priceRange && <span className="ml-1 font-medium text-slate-700">{app.priceRange}</span>}
          </div>
          <span className={`text-sm font-medium ${colors.text}`}>
            View Details &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function SuiteSection({ suite, apps }: SuiteSectionProps) {
  const colors = accentColors[suite.accentColor];

  if (apps.length === 0) return null;

  const liveCount = apps.filter(a => a.status === 'live').length;
  const devCount = apps.filter(a => a.status === 'development').length;

  return (
    <div className={`rounded-2xl ${colors.bg} ${colors.border} border-2 overflow-hidden mb-8`}>
      {/* Suite Header */}
      <div className={`${colors.header} px-6 py-4 text-white`}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{suite.icon}</span>
            <div>
              <h3 className="text-xl font-bold">{suite.name}</h3>
              <p className="text-white/90 text-sm">{suite.tagline}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              {apps.length} {apps.length === 1 ? 'Product' : 'Products'}
            </span>
            {liveCount > 0 && (
              <span className="bg-green-500/30 px-3 py-1 rounded-full text-sm font-medium">
                {liveCount} Live
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Suite Info */}
      <div className="px-6 py-3 border-b border-white/50 bg-white/50 flex items-center justify-between flex-wrap gap-2">
        <p className="text-slate-600 text-sm">{suite.description}</p>
        <span className="text-xs text-slate-500">
          For: <span className="font-medium text-slate-700">{suite.targetAudience}</span>
        </span>
      </div>

      {/* Products Grid */}
      <div className="p-6">
        <div className={`grid gap-4 ${
          apps.length === 1
            ? 'grid-cols-1 max-w-xl mx-auto'
            : apps.length === 2
            ? 'grid-cols-1 md:grid-cols-2'
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}>
          {apps.map((app) => (
            <ProductCard key={app.id} app={app} suite={suite} colors={colors} />
          ))}
        </div>

        {/* View Suite Link */}
        <div className="mt-6 text-center">
          <Link
            href={`/products/${suite.id}`}
            className={`inline-flex items-center px-4 py-2 ${colors.button} text-white rounded-lg text-sm font-medium transition-colors`}
          >
            View {suite.name} Suite
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
