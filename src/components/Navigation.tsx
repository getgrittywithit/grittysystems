'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { getSortedSuites } from '@/lib/data';

export default function Navigation() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const suites = getSortedSuites();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProductsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-slate-900">
              GrittySystems
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Products Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsProductsOpen(!isProductsOpen)}
                className="flex items-center text-slate-700 hover:text-slate-900 transition-colors"
              >
                Products
                <svg
                  className={`ml-1 w-4 h-4 transition-transform ${isProductsOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isProductsOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-slate-200 py-2 z-50">
                  <Link
                    href="/products"
                    className="block px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 border-b border-slate-100"
                    onClick={() => setIsProductsOpen(false)}
                  >
                    View All Suites
                  </Link>
                  <div className="py-2">
                    {suites.map((suite) => (
                      <Link
                        key={suite.id}
                        href={`/products/${suite.id}`}
                        className="flex items-center px-4 py-2 hover:bg-slate-50 transition-colors"
                        onClick={() => setIsProductsOpen(false)}
                      >
                        <span className="text-xl mr-3">{suite.icon}</span>
                        <div>
                          <div className="text-sm font-medium text-slate-900">{suite.name}</div>
                          <div className="text-xs text-slate-500">{suite.tagline}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/#suites" className="text-slate-700 hover:text-slate-900 transition-colors">
              Projects
            </Link>
            <Link href="https://gritcollectiveco.com" target="_blank" className="text-slate-700 hover:text-slate-900 transition-colors">
              Live Demo
            </Link>
            <Link href="/contact" className="text-slate-700 hover:text-slate-900 transition-colors">
              Contact
            </Link>
            <Link href="/admin" className="text-slate-500 hover:text-slate-700 transition-colors text-sm">
              Admin
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="text-slate-700 hover:text-slate-900"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileOpen && (
          <div className="md:hidden border-t border-slate-200">
            <div className="py-3 space-y-1">
              {/* Products Section */}
              <div className="px-3 py-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Product Suites
                </div>
                <Link
                  href="/products"
                  className="block px-3 py-2 text-slate-900 font-medium hover:bg-slate-50 rounded-lg"
                  onClick={() => setIsMobileOpen(false)}
                >
                  View All Suites
                </Link>
                {suites.map((suite) => (
                  <Link
                    key={suite.id}
                    href={`/products/${suite.id}`}
                    className="flex items-center px-3 py-2 text-slate-700 hover:bg-slate-50 rounded-lg"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    <span className="mr-2">{suite.icon}</span>
                    {suite.name}
                  </Link>
                ))}
              </div>

              <div className="border-t border-slate-200 pt-2">
                <Link
                  href="/#suites"
                  className="block px-3 py-2 text-slate-700 hover:text-slate-900"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Projects
                </Link>
                <Link
                  href="https://gritcollectiveco.com"
                  target="_blank"
                  className="block px-3 py-2 text-slate-700 hover:text-slate-900"
                >
                  Live Demo
                </Link>
                <Link
                  href="/contact"
                  className="block px-3 py-2 text-slate-700 hover:text-slate-900"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Contact
                </Link>
                <Link
                  href="/admin"
                  className="block px-3 py-2 text-slate-500 hover:text-slate-700"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Admin
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
