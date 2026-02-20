import { motion } from 'motion/react';
import { Bug, Rat, Droplets, Home, ShieldAlert, Sparkles, Check } from 'lucide-react';

const services = [
  {
    id: 'termites',
    title: 'Anti-Termite Treatment',
    description: 'Drill-fill-seal technology blocks termites from the root. 100% eradication guarantee.',
    icon: Home,
    price: 'Starts ₹3/sqft',
    warranty: '5-Year Warranty',
    features: ['Drill-Fill-Seal Tech', 'Odorless Chemicals', 'Preventive Layer']
  },
  {
    id: 'cockroaches',
    title: 'Cockroach Control',
    description: 'Advanced gel baiting system stops breeding cycle. Safe for kitchen & cabinets.',
    icon: Bug,
    price: 'Starts ₹999',
    warranty: '90-Day Warranty',
    features: ['Gel Baiting', 'No Need to Vacate', 'Kitchen Safe']
  },
  {
    id: 'rodents',
    title: 'Rodent Removal',
    description: 'Strategic trapping and baiting solutions to catch rats and seal entry points.',
    icon: Rat,
    price: 'Custom Quote',
    warranty: 'Service Warranty',
    features: ['Industrial Glues', 'Entry Point Sealing', 'Carcass Removal']
  },
  {
    id: 'bedbugs',
    title: 'Bed Bug Treatment',
    description: 'Intensive spray treatment kills adults and eggs. 2 visits required for full removal.',
    icon: ShieldAlert,
    price: 'Starts ₹1500',
    warranty: '45-Day Warranty',
    features: ['Deep Spray', 'Egg Elimination', '2-Visit Plan']
  },
  {
    id: 'mosquitoes',
    title: 'Mosquito Control',
    description: 'Cold fogging for indoor and thermal fogging for outdoor areas.',
    icon: Droplets,
    price: 'Starts ₹500',
    warranty: 'Per Service',
    features: ['Cold Fogging', 'Larva Treatment', 'Dengue Protection']
  },
  {
    id: 'sanitization',
    title: 'Deep Sanitization',
    description: 'Hospital-grade viral disinfection for homes, offices, and shops.',
    icon: Sparkles,
    price: 'Starts ₹1/sqft',
    warranty: 'Certified',
    features: ['Viral Protection', 'Bacterial Control', 'Non-Toxic']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50" aria-label="Our pest control services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Targeted Pest Solutions</h2>
          <p className="text-lg text-gray-600">Specialized treatments with written warranties and transparent pricing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              role="listitem"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-emerald-100 transition-all group cursor-pointer focus-within:ring-2 focus-within:ring-emerald-500 flex flex-col h-full"
              tabIndex={0}
              aria-label={`${service.title} — ${service.description}`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                  <service.icon className="w-7 h-7 text-emerald-600 group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                {service.warranty && (
                  <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
                    {service.warranty}
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>

              <ul className="space-y-2 mb-6">
                {service.features?.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-500">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-auto">
                <span className="font-bold text-gray-900">{service.price}</span>
                <span className="text-emerald-600 font-semibold text-sm group-hover:underline decoration-2 underline-offset-4">
                  Book Now →
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
