'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import EarlyAccessForm from '@/components/EarlyAccessForm';
import { getSuiteById, apps, getSubProducts, getRevenueModelLabel } from '@/lib/data';
import { App, SuiteId } from '@/types';

const colorClasses: Record<string, {
  gradient: string;
  badge: string;
  text: string;
  button: string;
  lightBg: string;
  border: string;
}> = {
  blue: {
    gradient: 'from-blue-600 via-blue-700 to-slate-900',
    badge: 'bg-blue-100 text-blue-700',
    text: 'text-blue-600',
    button: 'bg-blue-600 hover:bg-blue-700',
    lightBg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  amber: {
    gradient: 'from-amber-600 via-amber-700 to-slate-900',
    badge: 'bg-amber-100 text-amber-700',
    text: 'text-amber-600',
    button: 'bg-amber-600 hover:bg-amber-700',
    lightBg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  emerald: {
    gradient: 'from-emerald-600 via-emerald-700 to-slate-900',
    badge: 'bg-emerald-100 text-emerald-700',
    text: 'text-emerald-600',
    button: 'bg-emerald-600 hover:bg-emerald-700',
    lightBg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  purple: {
    gradient: 'from-purple-600 via-purple-700 to-slate-900',
    badge: 'bg-purple-100 text-purple-700',
    text: 'text-purple-600',
    button: 'bg-purple-600 hover:bg-purple-700',
    lightBg: 'bg-purple-50',
    border: 'border-purple-200',
  },
  rose: {
    gradient: 'from-rose-600 via-rose-700 to-slate-900',
    badge: 'bg-rose-100 text-rose-700',
    text: 'text-rose-600',
    button: 'bg-rose-600 hover:bg-rose-700',
    lightBg: 'bg-rose-50',
    border: 'border-rose-200',
  },
};

function getAppById(id: string): App | undefined {
  return apps.find(app => app.id === id);
}

function getRelatedApps(currentApp: App, suiteId: SuiteId): App[] {
  return apps.filter(app =>
    app.suite === suiteId &&
    app.id !== currentApp.id &&
    app.visible !== false &&
    !app.parentApp // Don't show sub-products as related
  ).slice(0, 3);
}

export default function ProductDetailPage() {
  const params = useParams();
  const suiteId = params.suiteId as string;
  const productId = params.productId as string;

  const suite = getSuiteById(suiteId as SuiteId);
  const app = getAppById(productId);

  if (!suite || !app) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Product Not Found</h1>
          <p className="text-slate-600 mb-6">The product you're looking for doesn't exist.</p>
          <Link href="/products" className="text-teal-600 hover:text-teal-700 font-medium">
            &larr; Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const colors = colorClasses[suite.accentColor];
  const subProducts = getSubProducts(app.id, false);
  const relatedApps = getRelatedApps(app, suite.id);
  const isLive = app.status === 'live';
  const showEarlyAccess = !isLive && !app.isNonProfit;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <main>
        {/* Hero */}
        <section className={`bg-gradient-to-br ${colors.gradient} py-12 px-4 sm:px-6 lg:px-8`}>
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <div className="mb-6 flex items-center gap-2 text-sm">
              <Link href="/products" className="text-white/70 hover:text-white">
                Products
              </Link>
              <span className="text-white/50">/</span>
              <Link href={`/products/${suite.id}`} className="text-white/70 hover:text-white">
                {suite.name}
              </Link>
              <span className="text-white/50">/</span>
              <span className="text-white">{app.name}</span>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Left: Product Info */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <h1 className="text-3xl md:text-4xl font-bold text-white">{app.name}</h1>
                  <span className={`
                    px-3 py-1 rounded-full text-sm font-medium
                    ${isLive ? 'bg-green-500 text-white' :
                      app.status === 'development' ? 'bg-yellow-500 text-white' :
                      'bg-slate-500 text-white'}
                  `}>
                    {app.status === 'live' ? 'Live' :
                     app.status === 'development' ? 'In Development' :
                     'Coming Soon'}
                  </span>
                </div>

                <p className="text-xl text-white/90 mb-6">{app.tagline}</p>

                <p className="text-white/80 mb-6 leading-relaxed">{app.description}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {app.isUmbrella && (
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm text-white">
                      Platform Product
                    </span>
                  )}
                  {app.canStandalone && (
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm text-white">
                      Standalone Available
                    </span>
                  )}
                  {app.isNonProfit && (
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm text-white">
                      Non-Profit
                    </span>
                  )}
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-4">
                  {app.url && (
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 bg-white text-slate-900 rounded-lg font-medium hover:bg-slate-100 transition-colors"
                    >
                      {isLive ? 'Visit Site' : 'View Preview'}
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-6 py-3 bg-white/20 text-white rounded-lg font-medium hover:bg-white/30 transition-colors border border-white/30"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>

              {/* Right: Pricing/Status Card */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <h3 className="text-lg font-semibold text-white mb-4">Product Details</h3>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-white/70">Suite</span>
                    <span className="text-white font-medium">{suite.name}</span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-white/70">Revenue Model</span>
                    <span className="text-white font-medium">{getRevenueModelLabel(app.revenueModel)}</span>
                  </div>

                  {app.priceRange && (
                    <div className="flex justify-between items-center py-2 border-b border-white/10">
                      <span className="text-white/70">Price Range</span>
                      <span className="text-white font-medium">{app.priceRange}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-white/70">Target Audience</span>
                    <span className="text-white font-medium text-right max-w-[60%]">{suite.targetAudience}</span>
                  </div>

                  <div className="flex justify-between items-center py-2">
                    <span className="text-white/70">Status</span>
                    <span className={`
                      px-2 py-1 rounded text-sm font-medium
                      ${isLive ? 'bg-green-500/30 text-green-200' :
                        app.status === 'development' ? 'bg-yellow-500/30 text-yellow-200' :
                        'bg-slate-500/30 text-slate-200'}
                    `}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Problem */}
              <div className={`${colors.lightBg} ${colors.border} border rounded-xl p-6`}>
                <h3 className={`text-lg font-semibold ${colors.text} mb-3`}>The Problem</h3>
                <p className="text-slate-700 leading-relaxed">{app.problem}</p>
              </div>

              {/* Solution */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Our Solution</h3>
                <p className="text-slate-700 leading-relaxed">{app.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Features</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {app.features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-4 border border-slate-200 flex items-start gap-3"
                >
                  <span className={`${colors.text} mt-0.5`}>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-slate-700 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sub-products (if umbrella) */}
        {subProducts.length > 0 && (
          <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Also Available Separately</h2>
              <p className="text-slate-600 mb-8">
                These products are included in {app.name}, but can also be purchased standalone.
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subProducts.map((subApp) => (
                  <Link
                    key={subApp.id}
                    href={`/products/${suite.id}/${subApp.id}`}
                    className="bg-slate-50 rounded-xl p-5 border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-slate-900">{subApp.name}</h4>
                      <span className={`
                        px-2 py-0.5 rounded-full text-xs font-medium
                        ${subApp.status === 'live' ? 'bg-green-100 text-green-700' :
                          subApp.status === 'development' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-slate-100 text-slate-600'}
                      `}>
                        {subApp.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{subApp.tagline}</p>
                    {subApp.priceRange && (
                      <p className="text-xs text-slate-500">
                        {getRevenueModelLabel(subApp.revenueModel)} &middot; {subApp.priceRange}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Early Access Form (for non-live products) */}
        {showEarlyAccess && (
          <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
            <div className="max-w-xl mx-auto">
              <EarlyAccessForm app={app} accentColor={suite.accentColor} />
            </div>
          </section>
        )}

        {/* Related Products */}
        {relatedApps.length > 0 && (
          <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 mb-8">
                More from {suite.name}
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {relatedApps.map((relatedApp) => (
                  <Link
                    key={relatedApp.id}
                    href={`/products/${suite.id}/${relatedApp.id}`}
                    className="bg-slate-50 rounded-xl p-5 border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-slate-900">{relatedApp.name}</h4>
                      <span className={`
                        px-2 py-0.5 rounded-full text-xs font-medium
                        ${relatedApp.status === 'live' ? 'bg-green-100 text-green-700' :
                          relatedApp.status === 'development' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-slate-100 text-slate-600'}
                      `}>
                        {relatedApp.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{relatedApp.tagline}</p>
                  </Link>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Link
                  href={`/products/${suite.id}`}
                  className={`inline-flex items-center px-4 py-2 ${colors.button} text-white rounded-lg text-sm font-medium transition-colors`}
                >
                  View All {suite.name} Products
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </section>
        )}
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
