import { motion } from 'motion/react';
import { CalendarCheck, Search, Zap, CheckCircle2 } from 'lucide-react';

const steps = [
    {
        icon: CalendarCheck,
        title: 'Book Inspection',
        desc: 'Call us or book online. We schedule a visit at your convenience (same-day available).'
    },
    {
        icon: Search,
        title: 'Free Expert Audit',
        desc: 'Our certified technician scans your property to find hiding spots and infestation levels.'
    },
    {
        icon: Zap,
        title: 'Safe Treatment',
        desc: 'We use odorless, govt-approved Bayer chemicals safe for kids and pets.'
    },
    {
        icon: CheckCircle2,
        title: 'Warranty Certificate',
        desc: 'Get a signed warranty certificate. If pests return, we re-treat for free.'
    }
];

export default function Process() {
    return (
        <section className="py-24 bg-white" aria-label="How our pest control process works">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How We Eliminate Pests</h2>
                    <p className="text-lg text-gray-600">A simple, transparent 4-step process to get your home pest-free.</p>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gray-100 z-0 transform -translate-y-1/2 mx-16"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="flex flex-col items-center text-center"
                            >
                                <div className="w-24 h-24 bg-white border-4 border-emerald-50 rounded-full flex items-center justify-center mb-6 shadow-sm relative">
                                    <span className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md border-2 border-white">
                                        {index + 1}
                                    </span>
                                    <step.icon className="w-10 h-10 text-emerald-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                                <p className="text-gray-600 leading-relaxed text-sm">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <a
                        href="#callback"
                        className="inline-flex items-center gap-2 text-emerald-700 font-bold hover:text-emerald-800 transition-colors text-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
                    >
                        Start with a Free Audit <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
