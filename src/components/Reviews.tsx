import { motion } from 'motion/react';
import { Star, CheckCircle, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Arijit Banerjee',
    location: 'Salt Lake, Kolkata',
    text: 'Excellent service! The team was very professional and explained the entire termite treatment process. Haven\'t seen a single termite since.',
    rating: 5,
    service: 'Termite Control'
  },
  {
    id: 2,
    name: 'Priya Das',
    location: 'New Town',
    text: 'Booked them for cockroach control in my kitchen. The gel treatment is completely odorless and very effective. Highly recommended.',
    rating: 5,
    service: 'Cockroach Control',
    date: '1 week ago'
  },
  {
    id: 3,
    name: 'Sourav Ghosh',
    location: 'South Kolkata',
    text: 'Very prompt response. They handled the rodent issue in my warehouse perfectly. The technicians were polite and knowledgeable.',
    rating: 5,
    service: 'Rodent Removal'
  },
  {
    id: 4,
    name: 'Megha Sen',
    location: 'Ballygunge',
    text: 'I was worried about chemicals because of my dog. They used safe Bayer products, and my pet is totally fine. Great job!',
    rating: 5,
    service: 'Pet-Friendly Pest Control'
  },
  {
    id: 5,
    name: 'Rahul Roy',
    location: 'Howrah',
    text: 'Needed urgent bed bug treatment. They came within 2 hours of calling. Two treatments later, sleep is peaceful again.',
    rating: 5,
    service: 'Bed Bug Treatment'
  },
  {
    id: 6,
    name: 'TechSolutions Pvt Ltd',
    location: 'Sector V Office',
    text: 'We have an annual contract for our office. Professional staff, timely service, and proper GST billing. Best for corporates.',
    rating: 5,
    service: 'Commercial AMC'
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white" aria-label="Customer reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 sticky top-24">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Trusted by 12,000+ happy families</h2>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex gap-1" role="img" aria-label="Rated 4.9 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" aria-hidden="true" />
                ))}
              </div>
              <span className="text-2xl font-bold text-gray-900">4.9/5</span>
            </div>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We take pride in being Kolkata's highest-rated pest control service.
              <span className="block mt-2 font-medium text-gray-900">500+ Verified Google Reviews</span>
            </p>
            <a
              href="https://www.google.com/search?q=kolkata+pest+control+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-100 hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-lg font-bold transition-colors inline-flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              Read all reviews on Google <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review, index) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 relative group hover:shadow-md transition-shadow"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-emerald-100 group-hover:text-emerald-200 transition-colors" aria-hidden="true" />

                <div className="flex gap-1 mb-4" role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>

                <p className="text-gray-700 mb-6 italic text-sm leading-relaxed relative z-10">"{review.text}"</p>

                <footer className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full inline-block mb-1">
                      {review.service}
                    </p>
                    <div className="flex items-center gap-1 text-gray-400 text-xs justify-end">
                      <CheckCircle className="w-3 h-3 text-emerald-500" aria-hidden="true" />
                      <span>Verified</span>
                    </div>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
