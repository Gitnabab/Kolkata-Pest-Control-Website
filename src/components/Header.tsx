import { PhoneCall } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg" aria-label="Kolkata Pest Control — Home">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl" aria-hidden="true">KP</span>
          </div>
          <span className="font-bold text-xl text-gray-900 tracking-tight">Kolkata Pest</span>
        </a>
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          <a href="#services" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded px-1 py-0.5">Services</a>
          <a href="#reviews" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded px-1 py-0.5">Reviews</a>
          <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded px-1 py-0.5">FAQ</a>
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col items-end mr-4">
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">24/7 Helpline</span>
            <a href="tel:18001234567" className="text-lg font-bold text-emerald-700 hover:text-emerald-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">1800-123-4567</a>
          </div>
          <a
            href="tel:18001234567"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full font-medium text-sm transition-colors shadow-sm shadow-emerald-600/20 flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            aria-label="Book now — call 1800-123-4567"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>Book Now</span>
          </a>
        </div>
      </div>
    </header>
  );
}
