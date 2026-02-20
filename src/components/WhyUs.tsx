import { motion } from 'motion/react';
import { FlaskConical, Clock, FileText, BadgeCheck, UserCheck, ShieldCheck } from 'lucide-react';

const benefits = [
    {
        icon: FlaskConical,
        title: '100% Odorless Chemicals',
        desc: 'Government-approved Bayer chemicals. Safe for kids, pets, and seniors. No need to empty your kitchen.'
    },
    {
        icon: Clock,
        title: 'Same Day Service',
        desc: 'Book before 2 PM for same-day treatment. We respect your time and arrive within the scheduled 1-hour window.'
    },
    {
        icon: ShieldCheck,
        title: 'Money Back Guarantee',
        desc: 'If pests return within the warranty period, we re-treat for free. If you are still not satisfied, we refund 100%.'
    },
    {
        icon: FileText,
        title: 'Written Warranty',
        desc: 'Transparent, signed warranty certificate provided after every treatment. Legitimacy you can trust.'
    },
    {
        icon: UserCheck,
        title: 'Certified Technicians',
        desc: 'All our staff are background-verified, NSDC-certified, and trained in the latest pest control techniques.'
    },
    {
        icon: BadgeCheck,
        title: 'Govt. Licensed (No. 123/WB)',
        desc: 'Fully licensed by the West Bengal Dept of Agriculture. Valid trade license and ISO certification.'
    }
];

export default function WhyUs() {
    return (
        <section className="py-24 bg-emerald-900 text-white" aria-label="Why choose Kolkata Pest Control">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Kolkata Trusts Us?</h2>
                    <p className="text-lg text-emerald-100/80">We don't just spray chemicals; we provide a complete pest elimination guarantee.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {benefits.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex gap-4"
                        >
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-emerald-800 rounded-xl flex items-center justify-center">
                                    <item.icon className="w-6 h-6 text-emerald-400" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                                <p className="text-emerald-100/70 leading-relaxed text-sm">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
