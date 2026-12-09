import { motion } from 'framer-motion';
import { Layout, Code2, Smartphone, Sparkles, ArrowUpRight, Check } from 'lucide-react';

const servicesList = [
    {
        icon: Layout,
        tag: '01 • Web Design',
        title: 'Web Design & Layout Systems',
        desc: 'Clean, modern, and easy-to-navigate website layouts tailored to your brand tone, typography, and visual hierarchy.',
        deliverables: [
            'Custom section layouts & visual structure',
            'Cohesive dark/teal or brand color palette',
            'Clear typography & content hierarchy',
        ],
    },
    {
        icon: Code2,
        tag: '02 • Front-End Development',
        title: 'Front-End Web Development',
        desc: 'Responsive and structured front-end interfaces built with modern web tools for smooth browser performance.',
        deliverables: [
            'React & Tailwind CSS component architecture',
            'Interactive states, hover & motion polish',
            'Clean, maintainable front-end code',
        ],
    },
    {
        icon: Smartphone,
        tag: '03 • Mobile Application',
        title: 'Flutter Mobile Applications',
        desc: 'Clean, responsive mobile applications built with Flutter and integrated with Firebase for real-time data and database support.',
        deliverables: [
            'Cross-screen Flutter UI & navigation flows',
            'Firebase database & real-time data integration',
            'Touch-friendly layouts & consistent states',
        ],
    },
    {
        icon: Sparkles,
        tag: '04 • Redesign & Polish',
        title: 'Interface Redesign & UI Polish',
        desc: 'Refining existing web or mobile interfaces to improve layout balance, visual consistency, and overall user clarity.',
        deliverables: [
            'Layout cleanup & section restructuring',
            'Modern card, button & badge styling',
            'Visual consistency across views and sections',
        ],
    },
];

export default function Services() {
    return (
        <section id="services" className="mt-32 md:mt-52 px-6 max-w-6xl mx-auto font-main">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-aqua-soft/25">
                        <span className="font-code text-aqua-soft text-[10px] uppercase tracking-[0.22em]">
                            Studio_Services
                        </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-[1.08]">
                        WHAT I <span className="text-aqua-soft">BUILD</span> &amp; <span className="text-accent">DESIGN.</span>
                    </h2>
                </div>

                <p className="text-slate-400 text-sm md:text-base max-w-md leading-relaxed">
                    Focused on <span className="text-aqua-soft font-medium">Web Design</span>,{' '}
                    <span className="text-aqua-soft font-medium">Front-End Development</span>, and{' '}
                    <span className="text-aqua-soft font-medium">Flutter Mobile Applications</span> with Firebase—clean interfaces and practical workflows.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {servicesList.map((service, index) => {
                    const Icon = service.icon;
                    return (
                        <motion.article
                            key={service.title}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.4, delay: index * 0.06 }}
                            className="group relative rounded-[30px] p-6 sm:p-8 bg-gradient-to-br from-[#0B252B]/95 via-[#061A1E] to-[#0B252B]/95 border border-white/10 hover:border-aqua-soft/35 transition-all duration-300 shadow-xl flex flex-col justify-between text-left overflow-hidden"
                        >
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-accent/10 group-hover:bg-accent/20 blur-3xl transition-colors duration-500"
                            />

                            <div className="relative space-y-5">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="font-code text-[10px] uppercase tracking-[0.2em] text-aqua-soft/80">
                                        {service.tag}
                                    </span>

                                    <div className="h-10 w-10 rounded-2xl bg-accent/15 border border-aqua-soft/20 flex items-center justify-center text-aqua-soft group-hover:border-aqua-soft/45 transition-colors">
                                        <Icon className="w-4 h-4" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-aqua-soft transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        {service.desc}
                                    </p>
                                </div>

                                <ul className="space-y-2 pt-1 border-t border-white/10">
                                    {service.deliverables.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5 text-xs text-slate-300">
                                            <Check className="w-3.5 h-3.5 text-aqua-soft shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="relative mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                                <span className="font-code text-[10px] uppercase tracking-[0.18em] text-slate-500">
                                    Web • Flutter + Firebase • Front-End
                                </span>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-1 font-code text-[10px] uppercase tracking-[0.2em] text-aqua-soft hover:text-white transition-colors"
                                >
                                    <span>Inquire</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </motion.article>
                    );
                })}
            </div>

            <div className="mt-8 rounded-[26px] px-6 py-5 bg-gradient-to-r from-[#0B252B]/90 via-[#061A1E] to-[#0B252B]/90 border border-aqua-soft/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <span className="text-aqua-soft font-semibold">Scope Note:</span> Focused on web design, front-end development, and Flutter mobile applications backed by Firebase. For complex custom server architectures or heavy backend systems, we can discuss scope and feasibility upfront.
                </p>
                <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent hover:bg-[#198ca0] text-aqua-soft font-code text-[10px] uppercase tracking-[0.2em] font-bold border border-aqua-soft/25 shrink-0 transition-all"
                >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
            </div>
        </section>
    );
}