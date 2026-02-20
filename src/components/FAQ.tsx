import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How much does pest control cost in Kolkata?',
    answer: 'The cost varies depending on the type of pest and property size. Our basic cockroach treatment starts at ₹999 for a 1BHK. Termite treatments are priced per sqft. We offer a free inspection to give you an exact quote.'
  },
  {
    question: 'Are the chemicals safe for pests and children?',
    answer: 'Yes, absolutely. We use eco-friendly, Bayer-certified, and government-approved chemicals (CIB approved) that are completely safe for humans and pets. For spray treatments, we recommend keeping pets away for 2-3 hours.'
  },
  {
    question: 'How long does the treatment take?',
    answer: 'A standard 2BHK apartment usually takes about 45 minutes to 1 hour for a general pest control treatment. Specialized treatments like termite control naturally take longer (3-4 hours).'
  },
  {
    question: 'Do I need to vacate my house during the service?',
    answer: 'For gel-baiting (cockroaches) and most modern treatments, you do NOT need to vacate or empty your kitchen. For intensive bed bug sprays, we recommend leaving the room for 2-4 hours.'
  },
  {
    question: 'Do you offer a warranty?',
    answer: 'Yes! We provide a written warranty for all our services. Cockroach control comes with a 90-day warranty. Termite control includes a 5-year warranty. If pests return, we re-treat for FREE.'
  },
  {
    question: 'How often should I get pest control done?',
    answer: 'For residential homes, we recommend a general pest control service once every 4-6 months as a preventive measure. Commercial spaces (restaurants, offices) should be treated monthly.'
  },
  {
    question: ' What areas do you serve in Kolkata?',
    answer: 'We cover all of Kolkata and Howrah, including Salt Lake, New Town, Dum Dum, Ballygunge, Behala, Jadavpur, and surrounding areas. We have teams stationed across the city for fast response.'
  },
  {
    question: 'Can I pay online?',
    answer: 'Yes, we accept all payment modes including UPI (GPay/PhonePe), Credit/Debit Cards, Net Banking, and Cash. You receive a proper GST invoice for every payment.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gray-50" aria-label="Frequently asked questions">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-emerald-100 rounded-full mb-4">
            <HelpCircle className="w-6 h-6 text-emerald-600" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Common Questions</h2>
          <p className="text-lg text-gray-600">Answers to your questions about safety, pricing, and warranty.</p>
        </div>

        <div className="space-y-4" role="list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const headerId = `faq-header-${index}`;

            return (
              <div key={index} className="bg-white rounded-2xl border border-gray-200 overflow-hidden" role="listitem">
                <button
                  id={headerId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-inset transition-colors hover:bg-gray-50"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="font-semibold text-gray-900 pr-8">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={headerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
