'use client';

import Navigation from '@/components/Navigation';
import CategorySection from '@/components/CategorySection';
import WaitlistForm from '@/components/WaitlistForm';
import { getSortedCategories, getAppsByCategory } from '@/lib/data';

export default function HomePage() {
  const categories = getSortedCategories();
  const appsByCategory = getAppsByCategory();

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
              We create meaningful applications that solve real problems - from AI-powered tools to local services and heartfelt non-profits.
              Explore our portfolio of purposeful ventures.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href="#apps" className="btn-primary pulse-glow transform hover:scale-105 transition-all duration-300 text-lg px-10 py-4">
                View Our Projects
              </a>
              <a href="#about" className="btn-secondary transform hover:scale-105 transition-all duration-300 text-lg px-10 py-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30">
                Our Story
              </a>
            </div>

            {/* What we build */}
            <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-white/80">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📍</span>
                <span>Local Services</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🛠️</span>
                <span>AI Applications</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🛍️</span>
                <span>E-Commerce</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">💜</span>
                <span>Non-Profit</span>
              </div>
            </div>
          </div>
        </section>

        {/* Value Proposition Section */}
        <section id="solutions" className="py-16 bg-gradient-to-r from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Approach</h2>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                We build technology that serves real needs - whether it's a local business, a family tool, or a cause we believe in.
                Each project reflects our commitment to quality and purpose.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-white rounded-xl shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Practical Solutions</h3>
                <p className="text-slate-600">
                  We focus on solving real problems with technology that actually works - no hype, just results.
                </p>
              </div>
              <div className="p-8 bg-white rounded-xl shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-4xl mb-4">🏠</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Local First</h3>
                <p className="text-slate-600">
                  Many of our projects serve our Boerne, Texas community - strengthening local connections through technology.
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

        {/* Featured Projects by Category */}
        <section id="apps" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Projects</h2>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                From local services to AI-powered applications, each project represents our commitment to
                building technology that matters. Organized by focus area.
              </p>
            </div>

            {/* Category Sections */}
            {categories.map((category) => (
              <CategorySection
                key={category.id}
                category={category}
                apps={appsByCategory.get(category.id) || []}
              />
            ))}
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
                How We Build
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                We combine modern technologies with thoughtful design to create applications that
                genuinely improve people's lives. Here's our approach to building meaningful software.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-2xl font-bold text-white mb-4">Purpose-Driven</h3>
                <p className="text-white/80">
                  Every project starts with a real problem. We build technology to serve people,
                  not the other way around.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">🔗</div>
                <h3 className="text-2xl font-bold text-white mb-4">Independent Ventures</h3>
                <p className="text-white/80">
                  Each project operates independently while showcasing what we can build.
                  Real businesses solving real problems.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-2xl font-bold text-white mb-4">Thoughtful Technology</h3>
                <p className="text-white/80">
                  We carefully choose our tech stack for each project, prioritizing maintainability,
                  performance, and long-term sustainability.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <a href="#apps" className="btn-primary text-lg px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600">
                Explore All Projects
              </a>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <WaitlistForm />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">
            © 2026 GrittySystems. Building technology with purpose and heart.
          </p>
        </div>
      </footer>
    </div>
  );
}
