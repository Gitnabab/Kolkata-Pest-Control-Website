import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Process from './components/Process';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';
import { PhoneCall } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-emerald-200 selection:text-emerald-900">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <Process />
        <Services />
        <WhyUs />
        <Reviews />
        <FAQ />

        {/* CTA Banner */}
        <section className="bg-emerald-600 py-16 px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Live Pest-Free?</h2>
            <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
              Don't let pests take over your home. Get a same-day inspection from our government-licensed experts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:18001234567"
                className="bg-white text-emerald-800 hover:bg-emerald-50 px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-5 h-5" />
                Call 1800-123-4567
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-800 text-white hover:bg-emerald-900 px-8 py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
