import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand & About */}
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg w-fit" aria-label="Kolkata Pest Control — Home">
              <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl" aria-hidden="true">KP</span>
              </div>
              <span className="font-bold text-xl tracking-tight">Kolkata Pest</span>
            </a>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Kolkata's most trusted pest control service. Protecting homes and businesses with safe, effective, and guaranteed solutions.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                aria-label="Follow us on Facebook"
              >
                <span className="text-sm font-bold" aria-hidden="true">FB</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                aria-label="Follow us on Instagram"
              >
                <span className="text-sm font-bold" aria-hidden="true">IG</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer service links">
            <h3 className="text-lg font-bold mb-6">Services</h3>
            <ul className="space-y-4">
              <li><a href="#services" className="text-gray-400 hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">Termite Control</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">Cockroach Treatment</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">Rodent Removal</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">Bed Bug Treatment</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">Commercial Services</a></li>
            </ul>
          </nav>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-gray-400 text-sm">Toll-Free Helpline</p>
                  <a href="tel:18001234567" className="font-semibold hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">1800-123-4567</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-gray-400 text-sm">WhatsApp</p>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">+91 98765 43210</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-gray-400 text-sm">Email Support</p>
                  <a href="mailto:info@kolkatapestcontrol.com" className="font-semibold hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">info@kolkatapestcontrol.com</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-gray-400 text-sm">Head Office</p>
                  <address className="font-semibold not-italic">Sector V, Salt Lake,<br />Kolkata 700091</address>
                </div>
              </li>
            </ul>
          </div>

          {/* Lead Form */}
          <div id="callback">
            <h3 className="text-lg font-bold mb-6">Request Callback</h3>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()} aria-label="Request a callback">
              <div>
                <label htmlFor="footer-name" className="sr-only">Your Name</label>
                <input
                  id="footer-name"
                  type="text"
                  placeholder="Your Name"
                  autoComplete="name"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>
              <div>
                <label htmlFor="footer-phone" className="sr-only">Phone Number</label>
                <input
                  id="footer-phone"
                  type="tel"
                  placeholder="Phone Number"
                  autoComplete="tel"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>
              <div>
                <label htmlFor="footer-service" className="sr-only">Select Service</label>
                <select
                  id="footer-service"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="">Select Service</option>
                  <option value="termite">Termite Control</option>
                  <option value="cockroach">Cockroach Control</option>
                  <option value="rodent">Rodent Removal</option>
                  <option value="bedbug">Bed Bug Treatment</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors mt-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
              >
                Get Free Quote
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2026 Kolkata Pest Control. All rights reserved.</p>
          <nav className="flex gap-6 text-sm text-gray-500" aria-label="Legal links">
            <a href="#" className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">Terms of Service</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
