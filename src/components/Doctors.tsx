import React from 'react';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import { DOCTORS } from '../data';

export const Doctors: React.FC = () => {
  return (
    <section id="doctors" className="py-20 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200/60">
            Medical Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight font-sans">
            Meet Our Specialist Doctors
          </h2>
          <p className="text-slate-600 text-lg">
            Our clinical team consists of internationally trained leaders dedicated to clinical research, patient empathy, and surgical mastery.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200/80 hover:shadow-xl hover:border-teal-500/50 transition-all duration-300 flex flex-col group"
            >
              {/* Doctor Image Container */}
              <div className="relative h-72 overflow-hidden bg-slate-100">
                <img
                  src={doc.image}
                  alt={`${doc.name} - ${doc.role}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-teal-700 uppercase tracking-wider shadow-xs border border-teal-100">
                  {doc.department}
                </div>
              </div>

              {/* Bio Content */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-teal-600 font-semibold text-sm mt-0.5">
                    {doc.role}
                  </p>
                  
                  <div className="pt-4 mt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="line-clamp-1">{doc.qualifications}</span>
                    </div>
                    <div className="flex items-center gap-2 font-medium text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>{doc.experience}</span>
                    </div>
                  </div>
                </div>

                {/* Book Action Button */}
                <a
                  href="#services"
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-teal-600 hover:text-white text-slate-800 font-semibold py-3 rounded-2xl text-xs uppercase tracking-wider transition-all active:scale-95 group-hover:bg-teal-50"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Appointment</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Directory CTA */}
        <div className="mt-16 text-center">
          <a
            href="#services"
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-800 px-6 py-3 rounded-full bg-teal-50 hover:bg-teal-100 transition-colors border border-teal-200/60"
          >
            <span>View Full Physician Directory (120+ Doctors)</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
