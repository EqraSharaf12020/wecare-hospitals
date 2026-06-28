import React from 'react';
import { Activity, MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import { NAV_ITEMS } from '../data';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-600/20">
                <Activity className="w-6 h-6 stroke-[2.5]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                WeCare <span className="text-teal-400">Hospitals</span>
              </span>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              Leading the way in modern medical excellence. Providing compassionate, patient-centered clinical care and advanced surgical solutions 24/7.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-teal-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Internationally Accredited Care</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Departments */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Centers of Excellence
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">Cardiology & Heart Surgery</li>
              <li className="hover:text-white transition-colors cursor-pointer">Neurology & Neurosurgery</li>
              <li className="hover:text-white transition-colors cursor-pointer">Orthopedics & Joint Care</li>
              <li className="hover:text-white transition-colors cursor-pointer">Pediatrics & Neonatology</li>
              <li className="hover:text-white transition-colors cursor-pointer">Emergency & Trauma Ward</li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Hospital Contact
            </h3>
            
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
                <span>1200 Healthcare Blvd, Suite 400<br />Medical District, CA 90210</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span>+1 (555) 019-2834</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>contact@wecarehospitals.org</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Emergency Ward: Open 24/7</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} WeCare Hospitals Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Terms of Medical Service</span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Patient Bill of Rights</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
