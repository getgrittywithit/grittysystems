'use client';

import { App } from '@/types';
import { getStatusColor } from '@/lib/utils';
import { useState } from 'react';

interface AppCardProps {
  app: App;
  compact?: boolean;
}

export default function AppCard({ app, compact = false }: AppCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLive = app.status === 'live';
  const isFeatured = app.featured;

  // Featured cards get a subtle highlight
  if (isFeatured && !compact) {
    return (
      <div className="relative bg-gradient-to-br from-teal-50 via-white to-slate-50 rounded-xl shadow-lg border-2 border-teal-200 p-6 transform hover:-translate-y-1 transition-all duration-300 hover:shadow-xl">
        {/* Featured badge */}
        {isLive && (
          <div className="absolute -top-2 -right-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
            Featured
          </div>
        )}

        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">{app.name}</h3>
            <p className="text-slate-600 text-sm">{app.tagline}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
          </span>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-slate-700 mb-1">Problem Solved:</p>
            <p className="text-slate-600 text-sm">{app.problem}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">Key Features:</p>
            <ul className="space-y-1">
              {app.features.slice(0, isExpanded ? undefined : 4).map((feature, index) => (
                <li key={index} className="text-slate-600 text-sm flex items-start">
                  <span className="text-teal-500 mr-2">•</span>
                  {feature}
                </li>
              ))}
            </ul>
            {app.features.length > 4 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-teal-500 text-sm hover:text-teal-600 mt-2 font-medium"
              >
                {isExpanded ? 'Show less' : `Show ${app.features.length - 4} more`}
              </button>
            )}
          </div>

          {app.url && (
            <div className="flex items-center justify-center pt-4 border-t border-teal-100">
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-teal-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors"
              >
                Visit Site →
              </a>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Standard card (with compact mode support)
  const featureLimit = compact ? 2 : 3;

  return (
    <div className={`card ${compact ? 'p-4' : 'p-6'}`}>
      <div className={`flex items-start justify-between ${compact ? 'mb-3' : 'mb-4'}`}>
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold text-slate-900 ${compact ? 'text-lg' : 'text-xl'} mb-1 truncate`}>
            {app.name}
          </h3>
          <p className={`text-slate-600 ${compact ? 'text-xs' : 'text-sm'} line-clamp-2`}>{app.tagline}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ml-2 flex-shrink-0 ${getStatusColor(app.status)}`}>
          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
        </span>
      </div>

      <div className="space-y-3">
        {!compact && (
          <div>
            <p className="text-sm font-medium text-slate-700 mb-1">Problem Solved:</p>
            <p className="text-slate-600 text-sm line-clamp-3">{app.problem}</p>
          </div>
        )}

        <div>
          <p className={`font-medium text-slate-700 mb-2 ${compact ? 'text-xs' : 'text-sm'}`}>
            {compact ? 'Features:' : 'Key Features:'}
          </p>
          <ul className="space-y-1">
            {app.features.slice(0, isExpanded ? undefined : featureLimit).map((feature, index) => (
              <li key={index} className={`text-slate-600 flex items-start ${compact ? 'text-xs' : 'text-sm'}`}>
                <span className="text-teal-500 mr-2">•</span>
                <span className={compact ? 'line-clamp-1' : ''}>{feature}</span>
              </li>
            ))}
          </ul>
          {app.features.length > featureLimit && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`text-teal-500 hover:text-teal-600 mt-1 font-medium ${compact ? 'text-xs' : 'text-sm'}`}
            >
              {isExpanded ? 'Show less' : `+${app.features.length - featureLimit} more`}
            </button>
          )}
        </div>

        {app.url && (
          <div className={`flex items-center justify-center ${compact ? 'pt-3' : 'pt-4'} border-t border-slate-200`}>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-teal-500 font-medium hover:text-teal-600 ${compact ? 'text-xs' : 'text-sm'}`}
            >
              Visit Site →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
