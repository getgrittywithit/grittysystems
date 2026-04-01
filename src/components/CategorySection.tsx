'use client';

import { Category, App } from '@/types';
import AppCard from './AppCard';

interface CategorySectionProps {
  category: Category;
  apps: App[];
}

const accentColors = {
  emerald: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    header: 'bg-gradient-to-r from-emerald-600 to-emerald-500',
    text: 'text-emerald-600',
  },
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    header: 'bg-gradient-to-r from-blue-600 to-blue-500',
    text: 'text-blue-600',
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    header: 'bg-gradient-to-r from-purple-600 to-purple-500',
    text: 'text-purple-600',
  },
  rose: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    header: 'bg-gradient-to-r from-rose-600 to-rose-500',
    text: 'text-rose-600',
  },
};

export default function CategorySection({ category, apps }: CategorySectionProps) {
  const colors = accentColors[category.accentColor];

  if (apps.length === 0) return null;

  return (
    <div className={`rounded-2xl ${colors.bg} ${colors.border} border-2 overflow-hidden mb-8`}>
      {/* Category Header */}
      <div className={`${colors.header} px-6 py-4 text-white`}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">{category.icon}</span>
          <div>
            <h3 className="text-xl font-bold">{category.name}</h3>
            <p className="text-white/90 text-sm">{category.tagline}</p>
          </div>
          <div className="ml-auto">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              {apps.length} {apps.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>
        </div>
      </div>

      {/* Category Description */}
      <div className="px-6 py-3 border-b border-white/50 bg-white/50">
        <p className="text-slate-600 text-sm">{category.description}</p>
      </div>

      {/* Projects Grid */}
      <div className="p-6">
        <div
          className={`grid gap-6 ${
            apps.length === 1
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : apps.length === 2
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {apps.map((app) => (
            <AppCard key={app.id} app={app} compact={apps.length > 3} />
          ))}
        </div>
      </div>
    </div>
  );
}
