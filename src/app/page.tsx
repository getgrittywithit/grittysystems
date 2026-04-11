'use client';

import Navigation from '@/components/Navigation';
import SuiteSection from '@/components/SuiteSection';
import WaitlistForm from '@/components/WaitlistForm';
import { getSortedSuites, getAppsBySuite } from '@/lib/data';
import Link from 'next/link';

export default function HomePage() {
  const suites = getSortedSuites();

  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="hero-gradient py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Floating elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full float" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-white/10 rounded-full float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white/10 rounded-full float" style={{ animationDelay: '4s' }}></div>

          <div className="max-w-7xl mx-auto text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Building the Future with
              <span className="block bg-gradient-to-r from-teal-300 to-cyan-200 bg-clip-text text-transparent">
                Code & Purpose
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-4xl mx-auto leading-relaxed">
              A portfolio of micro-SaaS products for families, small businesses, and local communities.
              Each product suite is designed to solve real problems with AI-powered simplicity.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href="#suites" className="btn-primary pulse-glow transform hover:scale-105 transition-all duration-300 text-lg px-10 py-4">
                Explore Our Suites
              </a>
              <Link href="/products" className="btn-secondary transform hover:scale-105 transition-all duration-300 text-lg px-10 py-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30">
                View All Products
              </Link>
            </div>

            {/* Suite quick links */}
            <div className="mt-12 flex flex-wrap justify-center items-center gap-4">
              {suites.map((suite) => (
                <Link
                  key={suite.id}
                  href={`/products/${suite.id}`}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-white/90 hover:text-white transition-all"
                >
                  <span className="text-xl">{suite.icon}</span>
                  <span className="text-sm font-medium">{suite.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Value Proposition Section */}
        <section id="solutions" className="py-16 bg-gradient-to-r from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Approach</h2>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                We build technology that serves real needs - whether it's a family tool, a small business solution,
                or a cause we believe in. Each product reflects our commitment to quality and purpose.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-white rounded-xl shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Micro-SaaS Focus</h3>
                <p className="text-slate-600">
                  Small, focused products that do one thing exceptionally well. No bloat, no complexity.
                </p>
              </div>
              <div className="p-8 bg-white rounded-xl shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Suite Organization</h3>
                <p className="text-slate-600">
                  Products grouped by audience. Use them standalone or together for a complete solution.
                </p>
              </div>
              <div className="p-8 bg-white rounded-xl shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-4xl mb-4">💡</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">AI-Enhanced</h3>
                <p className="text-slate-600">
                  We leverage AI thoughtfully - automating where it helps, keeping humans in control where it matters.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Product Suites */}
        <section id="suites" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Product Suites</h2>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                Products organized by who they serve. Click any product to learn more,
                or explore an entire suite to see how they work together.
              </p>
            </div>

            {/* Suite Sections */}
            {suites.map((suite) => {
              const apps = getAppsBySuite(suite.id);
              return (
                <SuiteSection
                  key={suite.id}
                  suite={suite}
                  apps={apps}
                />
              );
            })}
          </div>
        </section>

        {/* Technology Showcase */}
        <section id="about" className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-teal-400 to-cyan-400 transform rotate-12 scale-150"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Why Product Suites?
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                We believe in focused products that can stand alone or work together.
                This approach lets you start small and grow with your needs.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">🧩</div>
                <h3 className="text-2xl font-bold text-white mb-4">Modular Design</h3>
                <p className="text-white/80">
                  Each product works independently. Buy just what you need today,
                  add more later as your needs grow.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-2xl font-bold text-white mb-4">Fair Pricing</h3>
                <p className="text-white/80">
                  Most products under $20/month. Platform bundles offer savings
                  when you need the full suite.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">🔗</div>
                <h3 className="text-2xl font-bold text-white mb-4">Built to Connect</h3>
                <p className="text-white/80">
                  Products within a suite share data seamlessly. Your meal plan
                  connects to your shopping list connects to your budget.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link href="/products" className="btn-primary text-lg px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600">
                Explore All Suites
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-teal-600 mb-2">5</div>
                <div className="text-slate-600">Product Suites</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-teal-600 mb-2">10+</div>
                <div className="text-slate-600">Total Products</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">5</div>
                <div className="text-slate-600">Live & Earning</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-amber-600 mb-2">4</div>
                <div className="text-slate-600">In Development</div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-2xl mx-auto">
            <WaitlistForm />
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
