import React from 'react';
import * as Icons from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 lg:py-32 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-400 bg-teal-500/10 border border-teal-500/20 px-3.5 py-1.5 rounded-full">
            The WeCare Standard
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-sans text-white">
            Why Patients Choose WeCare
          </h2>
          <p className="text-slate-400 text-lg">
            We hold ourselves to the highest global medical standards, ensuring safety, clinical efficacy, and holistic healing.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item) => {
            const IconComponent = (Icons as Record<string, React.ComponentType<{ className?: string }>>)[item.iconName] || Icons.ShieldCheck;

            return (
              <div
                key={item.id}
                className="group bg-slate-800/60 border border-slate-700/80 rounded-3xl p-8 hover:bg-slate-800 hover:border-teal-500/50 hover:shadow-2xl hover:shadow-teal-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-6 group-hover:bg-teal-500 group-hover:text-slate-950 transition-colors duration-300">
                    <IconComponent className="w-7 h-7 stroke-[2]" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-700/60 flex items-center gap-2 text-xs font-semibold text-teal-400 group-hover:translate-x-1 transition-transform">
                  <span>Learn Protocol</span>
                  <Icons.ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner callout */}
        <div className="mt-16 bg-gradient-to-r from-teal-900/60 to-cyan-900/60 border border-teal-500/30 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-sm">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-teal-500 flex items-center justify-center text-slate-950 shrink-0 shadow-lg shadow-teal-500/30 hidden sm:flex">
              <Icons.HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Looking for a second medical opinion?</h4>
              <p className="text-sm text-teal-200/80 mt-0.5">Upload your medical files securely for confidential expert review within 48 hours.</p>
            </div>
          </div>
          <a
            href="#services"
            className="bg-white hover:bg-slate-100 text-slate-900 font-bold px-6 py-3.5 rounded-full text-sm transition-all shadow-md shrink-0 active:scale-95"
          >
            Request Second Opinion
          </a>
        </div>

      </div>
    </section>
  );
};
