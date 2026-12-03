import { motion } from 'framer-motion';
import { Code2, Layout } from 'lucide-react';

const services = [
    {
        id: 'web-application',
        title: 'Web Application',
        icon: Code2,
        description:
            'Responsive web interfaces and practical web systems built for usability, organized data, and everyday functionality.',
        points: [
            'Clean layouts built for desktop and mobile screens',
            'Structured forms, dashboards, and record-tracking views',
            'Maintainable frontend code focused on real-world use',
        ],
    },
    {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        icon: Layout,
        description:
            'Clear visual hierarchy, intuitive user flows, and straightforward interfaces that make navigation effortless.',
        points: [
            'Readable typography and balanced spacing across sections',
            'Simple user journeys without unnecessary clutter',
            'Consistent component states and visual polish',
        ],
    },
];

export default function Services() {
    return (
        <section id="services" className="mt-32 md:mt-52 px-6 max-w-7xl mx-auto font-main">
            <div className="mb-12">
                <span className="font-code text-accent text-xs uppercase tracking-[0.25em]">
                    What_I_Offer
                </span>
                <h2 className="text-4xl md:text-6xl font-extrabold text-white uppercase tracking-tighter mt-2">
                    My <span className="text-accent">Services.</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="border border-white/10 rounded-[36px] p-8 md:p-10 bg-panel hover:border-accent/40 transition-colors space-y-6"
                        >
                            <div className="h-12 w-12 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                                <Icon className="w-6 h-6" />
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-2xl font-bold text-white uppercase tracking-tight">
                                    {service.title}
                                </h3>
                                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                                    {service.description}
                                </p>
                            </div>

                            <ul className="space-y-2.5 pt-2 border-t border-white/10">
                                {service.points.map((point) => (
                                    <li key={point} className="text-sm text-slate-300 flex items-center gap-2.5">
                                        <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}