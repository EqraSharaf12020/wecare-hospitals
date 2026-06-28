import React, { useState } from 'react';
import { PhoneCall, Menu, X, Activity } from 'lucide-react';
import { NAV_ITEMS } from '../data';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-600/20 group-hover:bg-teal-700 transition-colors">
            <Activity className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-slate-900 font-sans flex items-center gap-1">
              WeCare <span className="text-teal-600 font-semibold">Hospitals</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
              Excellence in Healthcare
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Emergency CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:911"
            className="inline-flex items-center gap-2 bg-rose-50 text-rose-600 hover:bg-rose-100 px-4 py-2.5 rounded-full text-sm font-semibold border border-rose-200/60 transition-colors shadow-xs"
          >
            <PhoneCall className="w-4 h-4 animate-pulse" />
            <span>Emergency: 911</span>
          </a>
          <a
            href="#services"
            className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm shadow-teal-600/25 transition-all hover:shadow-md active:scale-95"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-3 pb-6 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <a
              href="tel:911"
              className="w-full flex items-center justify-center gap-2 bg-rose-600 text-white px-4 py-3 rounded-xl font-semibold shadow-md shadow-rose-600/20"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Emergency 24/7 Hotline</span>
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-teal-600 hover:bg-teal-700 text-white px-4 py-3 rounded-xl font-semibold transition-colors"
            >
              Book an Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
