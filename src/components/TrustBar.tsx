import { motion } from 'motion/react';
import { ShieldCheck, Award, FileCheck, Building2, FlaskConical, History } from 'lucide-react';

const credentials = [
    { icon: ShieldCheck, label: 'Govt. Licensed', sub: 'License No. 123/WB' },
    { icon: Award, label: 'ISO 9001:2015', sub: 'Certified Company' },
    { icon: FileCheck, label: 'CIB Approved', sub: 'Central Insecticides Board' },
    { icon: FlaskConical, label: 'HACCP Compliant', sub: 'Food Safety Standard' },
    { icon: Building2, label: 'MSME Registered', sub: 'Govt of India' },
    { icon: History, label: '10+ Years', sub: 'Serving Since 2016' },
];

export default function TrustBar() {
    return (
        <section className="bg-emerald-900 py-10 text-white overflow-hidden relative" aria-label="Our certifications and credentials">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-emerald-200/80 text-center text-sm font-semibold uppercase tracking-widest mb-8">Trusted by Govt. & Corporate Clients</p>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                    {credentials.map((cred, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center text-center group"
                        >
                            <div className="w-12 h-12 rounded-full bg-emerald-800/50 flex items-center justify-center mb-3 group-hover:bg-emerald-500/20 transition-colors">
                                <cred.icon className="w-6 h-6 text-emerald-400 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-sm mb-0.5">{cred.label}</h3>
                            <p className="text-xs text-emerald-300/70">{cred.sub}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
