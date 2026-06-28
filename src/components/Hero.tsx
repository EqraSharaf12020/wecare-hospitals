import React from 'react';
import { ShieldCheck, Calendar, ArrowRight, Award, Clock } from 'lucide-react';
import { HERO_STATS } from '../data';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-12 pb-20 lg:pt-20 lg:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/60 text-teal-700 text-xs sm:text-sm font-semibold shadow-xs">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>JCI Accredited Multi-Specialty Hospital</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1] font-sans">
              Compassionate Care, <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">
                Advanced Medicine.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              At WeCare Hospitals, we combine world-class medical specialists with state-of-the-art diagnostic technology to deliver personalized healthcare when you need it most.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-7 py-4 rounded-full shadow-lg shadow-teal-600/25 transition-all hover:shadow-xl hover:-translate-y-0.5"
              >
                <Calendar className="w-5 h-5" />
                <span>Explore Medical Services</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
              <a
                href="#emergency"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-7 py-4 rounded-full border border-slate-200 shadow-sm transition-all hover:border-slate-300"
              >
                <Clock className="w-5 h-5 text-rose-500" />
                <span>24/7 Emergency Ward</span>
              </a>
            </div>

            {/* Quick trust notes */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-teal-600" />
                <span>Top Ranked Hospital 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <span>Zero Wait-Time Emergency</span>
              </div>
            </div>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 relative">
            
            {/* Decorative background blur blobs */}
            <div className="absolute -top-6 -left-6 w-72 h-72 bg-teal-400/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />

            {/* Main Image Card */}
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80"
                alt="Modern Hospital Facility and Medical Professionals"
                className="w-full h-[420px] sm:h-[480px] object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Overlay Badge 1 */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Dedicated Patient First Protocol</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Over 120+ specialized doctors on duty</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Stats Grid Bar */}
        <div className="mt-16 sm:mt-24 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
            {HERO_STATS.map((stat, idx) => (
              <div key={stat.label} className={`flex flex-col items-center justify-center text-center ${idx > 0 && 'pt-6 lg:pt-0'}`}>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-teal-600 font-sans tracking-tight">
                  {stat.value}
                </span>
                <span className="text-sm sm:text-base font-medium text-slate-600 mt-2">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
