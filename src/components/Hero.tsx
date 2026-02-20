import { motion } from 'motion/react';
import { ShieldCheck, Award, Leaf, Clock, MapPin, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden" aria-label="Hero — Kolkata's #1 Trusted Pest Control">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/sunlit-living-room/1920/1080"
          alt="Bright, sunlit modern living room interior — a pest-free home"
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-emerald-100 text-emerald-800 text-sm font-semibold tracking-wide border border-emerald-200">
                <MapPin className="w-3.5 h-3.5" />
                Serving All Kolkata & Howrah
              </span>
              <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-amber-100 text-amber-800 text-sm font-semibold tracking-wide border border-amber-200">
                <Clock className="w-3.5 h-3.5" />
                Same Day Service
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6">
              Pest-Free Home, <span className="text-emerald-600">Guaranteed</span> <br className="hidden lg:block" />
              <span className="text-4xl lg:text-5xl text-gray-600 font-bold block mt-2">or your money back.</span>
            </h1>

            <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-2xl font-medium">
              Join 12,000+ Kolkata families. Government-approved, odor-free treatments starting at <span className="bg-emerald-100 px-1 rounded text-emerald-800 font-bold">₹999</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#callback"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transform hover:-translate-y-1"
              >
                <span>Book Free Inspection</span>
                <span className="bg-emerald-800 text-xs py-0.5 px-2 rounded-full uppercase tracking-wider">₹0 Cost</span>
              </a>
              <a
                href="tel:18001234567"
                className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                Call 1800-123-4567
              </a>
            </div>

            {/* Stat Strip */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-8 border-t border-gray-200/60 text-gray-600 font-medium">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-600" />
                <span>12,000+ Homes Treated</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>60-Day Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <span className="text-gray-900 font-bold">4.9/5 on Google</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
