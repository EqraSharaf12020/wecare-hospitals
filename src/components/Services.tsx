import React from 'react';
import * as Icons from 'lucide-react';
import { HOSPITAL_SERVICES } from '../data';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1.5 rounded-full">
            Clinical Departments
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight font-sans">
            Comprehensive Medical Services
          </h2>
          <p className="text-slate-600 text-lg">
            We provide specialized inpatient and outpatient care across all major medical disciplines, led by internationally recognized clinical teams.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HOSPITAL_SERVICES.map((service) => {
            // Dynamically retrieve lucide icon component safely
            const IconComponent = (Icons as Record<string, React.ComponentType<{ className?: string }>>)[service.iconName] || Icons.Stethoscope;

            return (
              <div
                key={service.id}
                className="group relative bg-slate-50/60 rounded-3xl p-8 border border-slate-200/80 hover:bg-white hover:border-teal-500 hover:shadow-2xl hover:shadow-teal-600/10 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon & ID header */}
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center text-teal-600 shadow-sm mb-6 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-colors duration-300">
                    <IconComponent className="w-7 h-7 stroke-[2]" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Bullet checklist */}
                <div className="pt-6 border-t border-slate-200/60 space-y-2.5">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">
                    Key Specialties
                  </span>
                  {service.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                      <Icons.CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-12 text-white flex flex-col sm:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl font-bold">Need specialized diagnostic consultation?</h3>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl">
              Our patient coordinators can help schedule immediate appointments with the right department specialists.
            </p>
          </div>
          <a
            href="tel:1800555999"
            className="shrink-0 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-7 py-4 rounded-full transition-all shadow-lg shadow-teal-500/20"
          >
            Call Helpline: 1-800-WECARE
          </a>
        </div>

      </div>
    </section>
  );
};
