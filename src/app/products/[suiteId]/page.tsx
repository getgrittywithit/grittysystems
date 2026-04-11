'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import AppCard from '@/components/AppCard';
import { getSuiteById, getAppsBySuite, getSubProducts, getSortedSuites, getRevenueModelLabel } from '@/lib/data';
import { App } from '@/types';

const colorClasses: Record<string, { gradient: string; badge: string; border: string; text: string; button: string }> = {
  blue: {
    gradient: 'from-blue-600 via-blue-700 to-slate-900',
    badge: 'bg-blue-100 text-blue-700',
    border: 'border-blue-200',
    text: 'text-blue-600',
    button: 'bg-blue-600 hover:bg-blue-700',
  },
  amber: {
    gradient: 'from-amber-600 via-amber-700 to-slate-900',
    badge: 'bg-amber-100 text-amber-700',
    border: 'border-amber-200',
    text: 'text-amber-600',
    button: 'bg-amber-600 hover:bg-amber-700',
  },
  emerald: {
    gradient: 'from-emerald-600 via-emerald-700 to-slate-900',
    badge: 'bg-emerald-100 text-emerald-700',
    border: 'border-emerald-200',
    text: 'text-emerald-600',
    button: 'bg-emerald-600 hover:bg-emerald-700',
  },
  purple: {
    gradient: 'from-purple-600 via-purple-700 to-slate-900',
    badge: 'bg-purple-100 text-purple-700',
    border: 'border-purple-200',
    text: 'text-purple-600',
    button: 'bg-purple-600 hover:bg-purple-700',
  },
  rose: {
    gradient: 'from-rose-600 via-rose-700 to-slate-900',
    badge: 'bg-rose-100 text-rose-700',
    border: 'border-rose-200',
    text: 'text-rose-600',
    button: 'bg-rose-600 hover:bg-rose-700',
  },
};

function ProductWithSubProducts({ app, colors }: { app: App; colors: typeof colorClasses.blue }) {
  const subProducts = getSubProducts(app.id, true);
  const hasSubProducts = subProducts.length > 0;

  return (
    <div className="space-y-4">
      {/* Main umbrella product */}
      <div className={`relative ${hasSubProducts ? 'border-l-4 ' + colors.border + ' pl-4' : ''}`}>
        {app.isUmbrella && (
          <div className={`absolute -left-3 top-0 ${colors.badge} px-2 py-0.5 rounded-full text-xs font-medium`}>
            Platform
          </div>
        )}
        <div className="pt-6">
          <AppCard app={app} />

          {/* Pricing info */}
          {app.priceRange && (
            <div className="mt-2 flex items-center gap-4 text-sm">
              <span className="text-slate-500">
                {getRevenueModelLabel(app.revenueModel)}
              </span>
              <span className="font-medium text-slate-700">{app.priceRange}</span>
            </div>
          )}
        </div>
      </div>

      {/* Sub-products */}
      {hasSubProducts && (
        <div className="ml-8 space-y-4">
          <p className="text-sm text-slate-500 font-medium">
            Also available as standalone products:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subProducts.map((subApp) => (
              <div key={subApp.id} className="relative">
                <div className="absolute -left-4 top-1/2 w-4 border-t border-slate-300" />
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-slate-900">{subApp.name}</h4>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      subApp.status === 'live' ? 'bg-green-100 text-green-700' :
                      subApp.status === 'development' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {subApp.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{subApp.tagline}</p>
                  {subApp.priceRange && (
                    <p className="text-xs text-slate-500">
                      {getRevenueModelLabel(subApp.revenueModel)} &middot; {subApp.priceRange}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SuitePage() {
  const params = useParams();
  const suiteId = params.suiteId as string;
  const suite = getSuiteById(suiteId as any);
  const allSuites = getSortedSuites();

  if (!suite) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Suite Not Found</h1>
          <p className="text-slate-600 mb-6">The product suite you're looking for doesn't exist.</p>
          <Link href="/products" className="text-teal-600 hover:text-teal-700 font-medium">
            &larr; Back to All Products
          </Link>
        </div>
      </div>
    );
  }

  const apps = getAppsBySuite(suite.id, true); // Include hidden for suite view
  const visibleApps = apps.filter(app => app.visible !== false);
  const umbrellaApps = apps.filter(app => app.isUmbrella);
  const standaloneApps = apps.filter(app => !app.isUmbrella && !app.parentApp);
  const colors = colorClasses[suite.accentColor];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <main>
        {/* Hero */}
        <section className={`bg-gradient-to-br ${colors.gradient} py-16 px-4 sm:px-6 lg:px-8`}>
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <div className="mb-6">
              <Link href="/products" className="text-white/70 hover:text-white text-sm">
                &larr; All Products
              </Link>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">{suite.icon}</span>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white">{suite.name}</h1>
                <p className="text-xl text-white/80 mt-2">{suite.tagline}</p>
              </div>
            </div>

            <p className="text-lg text-white/90 max-w-3xl mb-8">
              {suite.description}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="text-white/70 text-sm">Target Audience</span>
                <p className="text-white font-medium">{suite.targetAudience}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="text-white/70 text-sm">Products</span>
                <p className="text-white font-medium">{visibleApps.length} available</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="text-white/70 text-sm">Status</span>
                <p className="text-white font-medium">
                  {visibleApps.filter(a => a.status === 'live').length} live, {' '}
                  {visibleApps.filter(a => a.status === 'development').length} in development
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Products in this Suite</h2>

            {/* Umbrella Products (with sub-products) */}
            {umbrellaApps.length > 0 && (
              <div className="mb-12">
                <h3 className={`text-lg font-semibold ${colors.text} mb-6`}>Platform Products</h3>
                <div className="space-y-8">
                  {umbrellaApps.filter(app => app.visible !== false).map((app) => (
                    <ProductWithSubProducts key={app.id} app={app} colors={colors} />
                  ))}
                </div>
              </div>
            )}

            {/* Standalone Products (no parent, not umbrella) */}
            {standaloneApps.length > 0 && (
              <div>
                {umbrellaApps.length > 0 && (
                  <h3 className={`text-lg font-semibold ${colors.text} mb-6`}>Standalone Products</h3>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {standaloneApps.filter(app => app.visible !== false).map((app) => (
                    <div key={app.id}>
                      <AppCard app={app} />
                      {app.priceRange && (
                        <div className="mt-2 flex items-center gap-4 text-sm">
                          <span className="text-slate-500">
                            {getRevenueModelLabel(app.revenueModel)}
                          </span>
                          <span className="font-medium text-slate-700">{app.priceRange}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {visibleApps.length === 0 && (
              <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
                <p className="text-slate-600">No products in this suite yet. Check back soon!</p>
              </div>
            )}
          </div>
        </section>

        {/* Other Suites */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Explore Other Suites</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {allSuites
                .filter(s => s.id !== suite.id)
                .map((otherSuite) => (
                  <Link
                    key={otherSuite.id}
                    href={`/products/${otherSuite.id}`}
                    className="bg-slate-50 rounded-lg p-4 hover:bg-slate-100 transition-colors border border-slate-200"
                  >
                    <span className="text-2xl">{otherSuite.icon}</span>
                    <h3 className="font-semibold text-slate-900 mt-2">{otherSuite.name}</h3>
                    <p className="text-sm text-slate-600 line-clamp-1">{otherSuite.tagline}</p>
                  </Link>
                ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Interested in {suite.name}?
            </h2>
            <p className="text-slate-600 mb-6">
              Get early access, provide feedback, or explore partnership opportunities.
            </p>
            <a
              href="/contact"
              className={`inline-block ${colors.button} text-white px-8 py-3 rounded-lg font-medium transition-colors`}
            >
              Get in Touch
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">
            &copy; 2026 GrittySystems. Building technology with purpose and heart.
          </p>
        </div>
      </footer>
    </div>
  );
}
