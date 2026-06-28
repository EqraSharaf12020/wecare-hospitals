import React from 'react';
import { Siren, PhoneCall, HeartPulse, Clock, Ambulance } from 'lucide-react';

export const EmergencySection: React.FC = () => {
  return (
    <section id="emergency" className="py-20 bg-rose-950 text-white relative overflow-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-rose-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 h-80 bg-red-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-rose-900/40 border border-rose-800/80 backdrop-blur-md rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/30 text-rose-200 text-xs sm:text-sm font-semibold animate-pulse">
                <Siren className="w-4 h-4 text-rose-400" />
                <span>Priority Emergency & Trauma Response</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Medical Emergency? <br />
                We Are Ready 24 Hours A Day.
              </h2>

              <p className="text-rose-100/80 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Our critical care resuscitation bays and fully equipped advanced cardiac ambulances are on standby 365 days a year. Immediate triage with zero delays.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-left">
                <div className="bg-rose-950/60 p-4 rounded-2xl border border-rose-800/50 flex items-start gap-3">
                  <Ambulance className="w-5 h-5 text-rose-400 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Rapid Ambulance</h3>
                    <p className="text-xs text-rose-200/70 mt-0.5">GPS dispatched mobile ICU</p>
                  </div>
                </div>

                <div className="bg-rose-950/60 p-4 rounded-2xl border border-rose-800/50 flex items-start gap-3">
                  <HeartPulse className="w-5 h-5 text-rose-400 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Trauma Team</h3>
                    <p className="text-xs text-rose-200/70 mt-0.5">Surgeons on site 24/7</p>
                  </div>
                </div>

                <div className="bg-rose-950/60 p-4 rounded-2xl border border-rose-800/50 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-rose-400 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Instant Triage</h3>
                    <p className="text-xs text-rose-200/70 mt-0.5">Immediate resuscitation</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Hotline CTA Card */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center bg-white text-slate-900 rounded-3xl p-8 shadow-2xl text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center animate-bounce">
                <PhoneCall className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">
                  Direct Emergency Hotline
                </span>
                <a
                  href="tel:911"
                  className="text-4xl sm:text-5xl font-black text-rose-600 tracking-tighter hover:text-rose-700 transition-colors block font-mono"
                >
                  911
                </a>
                <span className="text-xs font-medium text-slate-500 mt-2 block">
                  Or Call Hospital Reception: (555) 019-2834
                </span>
              </div>

              <a
                href="tel:911"
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-rose-600/30 transition-all hover:shadow-xl block text-center"
              >
                Call Ambulance Immediately
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
