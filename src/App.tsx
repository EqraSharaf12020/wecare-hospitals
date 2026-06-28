/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { EmergencySection } from './components/EmergencySection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-teal-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <EmergencySection />
      </main>
      <Footer />
    </div>
  );
}

