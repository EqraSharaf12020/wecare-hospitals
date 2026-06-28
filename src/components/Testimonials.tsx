import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200/60">
            Patient Impact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight font-sans">
            Stories of Hope & Recovery
          </h2>
          <p className="text-slate-600 text-lg">
            Read firsthand accounts from patients and families who entrusted their health and recovery journeys to WeCare Hospitals.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-slate-50/80 rounded-3xl p-8 border border-slate-200/80 shadow-xs hover:bg-white hover:shadow-xl hover:border-teal-200 transition-all duration-300 flex flex-col justify-between relative"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-teal-600/10 pointer-events-none" />

              <div className="space-y-4">
                {/* Star Rating */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Treatment badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100/60 text-teal-800 text-[11px] font-bold tracking-wide uppercase">
                  <CheckCircle className="w-3 h-3 text-teal-600" />
                  <span>{test.treatment}</span>
                </div>

                {/* Quote */}
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic pt-2">
                  "{test.comment}"
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-6 mt-6 border-t border-slate-200/80 flex items-center gap-4">
                <img
                  src={test.avatar}
                  alt={test.patientName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {test.patientName}
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">Verified Patient</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badge summary */}
        <div className="mt-16 bg-teal-50/60 border border-teal-100 rounded-3xl p-8 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-8">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-black text-teal-600">4.9/5</span>
            <div className="text-left">
              <p className="text-sm font-bold text-slate-900">Overall Patient Satisfaction Score</p>
              <p className="text-xs text-slate-500">Based on 12,400+ post-discharge surveys</p>
            </div>
          </div>
          <div className="hidden sm:block h-10 w-px bg-teal-200"></div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <CheckCircle className="w-5 h-5 text-teal-600" />
            <span>100% Transparent Clinical Feedback</span>
          </div>
        </div>

      </div>
    </section>
  );
};
