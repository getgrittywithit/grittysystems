'use client';

import Navigation from '@/components/Navigation';
import SuiteCard from '@/components/SuiteCard';
import { getSortedSuites } from '@/lib/data';

export default function ProductsPage() {
  const suites = getSortedSuites();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Product Suites
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              A portfolio of micro-SaaS products organized by audience. Each suite contains
              focused tools that work independently or together.
            </p>
          </div>
        </section>

        {/* Suite Grid */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {suites.map((suite) => (
                <SuiteCard key={suite.id} suite={suite} />
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Overview */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Portfolio at a Glance</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Our products span multiple audiences and revenue models, creating a diversified
                micro-SaaS portfolio.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-teal-600 mb-2">{suites.length}</div>
                <div className="text-slate-600">Product Suites</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-teal-600 mb-2">10+</div>
                <div className="text-slate-600">Total Products</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">5</div>
                <div className="text-slate-600">Live & Earning</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-amber-600 mb-2">4</div>
                <div className="text-slate-600">In Development</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Interested in What We're Building?
            </h2>
            <p className="text-slate-600 mb-6">
              Whether you're a potential customer, investor, or partner, we'd love to hear from you.
            </p>
            <a
              href="/contact"
              className="inline-block bg-teal-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors"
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
