import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FolderGit2,
    Layers,
    Clock,
    ArrowUpRight,
    Sparkles,
    Terminal,
    Images,
    X,
    ChevronLeft,
    ChevronRight,
    Maximize2,
} from 'lucide-react';
import inv1 from '../assets/dashboard_contruction_inventory.png';
import inv2 from '../assets/stock_management_construction_inventory.png';
import inv3 from '../assets/stock_management_construction_inventory_2.png';
import hours1 from '../assets/hours_track_overview.png';
import hours2 from '../assets/monthly_progress_hours_track.png';

const workProjects = [
    {
        id: 'construction-inventory',
        title: 'Construction Inventory System',
        category: 'Custom Web Application',
        icon: Layers,
        summary:
            'Custom inventory and materials tracking web application built to streamline stock-in/stock-out logs, real-time item balances, and multi-site resource monitoring.',
        techStack: ['Web App', 'Database Sync', 'HTML/CSS/JS', 'Workflow Automation'],
        highlights: [
            'Real-time stock updates and automated balance validation',
            'Streamlined logging for construction materials and site usage',
            'Structured, easy-to-audit records for daily inventory tracking',
        ],
        images: [
            {
                src: inv1,
                title: 'Dashboard & Overview',
                caption: 'Main inventory dashboard showing live stock metrics and system status.',
            },
            {
                src: inv2,
                title: 'Stock Management',
                caption: 'Inventory management interface for tracking materials and stock balances.',
            },
            {
                src: inv3,
                title: 'Stock Movement & Logs',
                caption: 'Detailed transaction and stock movement log for real-time site tracking.',
            },
        ],
    },
    {
        id: 'hours-tracking',
        title: 'Hours Tracking',
        category: 'Productivity Web App',
        icon: Clock,
        summary:
            'Dedicated time and hours-tracking web application engineered for fast daily time logging, automated hour calculations, and monthly target monitoring.',
        techStack: ['Web Application', 'JavaScript', 'UI/UX Design', 'Automation'],
        highlights: [
            'Automated hour computation and daily log summaries',
            'Monthly and cumulative progress tracking toward target goals',
            'Clean, responsive interface for quick and reliable daily entries',
        ],
        images: [
            {
                src: hours1,
                title: 'Hours Track Overview',
                caption: 'Overview screen showing logged hours and quick entry controls.',
            },
            {
                src: hours2,
                title: 'Monthly Progress View',
                caption: 'Monthly progress breakdown tracking rendered hours against target milestones.',
            },
        ],
    },
];

export default function Work() {
    const [activeGallery, setActiveGallery] = useState(null);

    const openGallery = (project, index = 0) => {
        setActiveGallery({ project, index });
    };

    const closeGallery = useCallback(() => {
        setActiveGallery(null);
    }, []);

    const showPrev = useCallback(() => {
        setActiveGallery((prev) => {
            if (!prev) return null;
            const total = prev.project.images.length;
            return {
                ...prev,
                index: (prev.index - 1 + total) % total,
            };
        });
    }, []);

    const showNext = useCallback(() => {
        setActiveGallery((prev) => {
            if (!prev) return null;
            const total = prev.project.images.length;
            return {
                ...prev,
                index: (prev.index + 1) % total,
            };
        });
    }, []);

    useEffect(() => {
        if (!activeGallery) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') closeGallery();
            if (e.key === 'ArrowLeft') showPrev();
            if (e.key === 'ArrowRight') showNext();
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeGallery, closeGallery, showPrev, showNext]);

    return (
        <section
            id="work"
            className="mt-28 md:mt-36 px-6 max-w-7xl mx-auto font-main relative text-left"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 right-1/4 w-[420px] h-[320px] bg-accent/15 blur-[130px] rounded-full -z-10"
            />

            <div className="space-y-4 max-w-2xl mb-12">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-aqua-soft/25 rounded-full bg-accent/10">
                    <FolderGit2 className="w-3.5 h-3.5 text-aqua-soft" />
                    <span className="font-code text-aqua-soft text-[10px] uppercase tracking-[0.22em]">
                        Studio_Work
                    </span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-[1.1]">
                    Sample <span className="text-aqua-soft">Builds.</span>
                </h2>

                <p className="text-slate-300/85 text-base md:text-lg leading-relaxed">
                    Tailored web apps and workflow tools built to cut manual work and speed up daily operations.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {workProjects.map((project) => {
                    const Icon = project.icon;
                    const coverImage = project.images[0];

                    return (
                        <motion.article
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.45 }}
                            className="group relative rounded-[32px] bg-gradient-to-br from-[#0B252B] via-[#081F24] to-[#061A1E] border border-white/10 hover:border-aqua-soft/40 transition-all duration-300 overflow-hidden shadow-2xl flex flex-col"
                        >
                            <button
                                type="button"
                                onClick={() => openGallery(project, 0)}
                                aria-label={`Open gallery for ${project.title}`}
                                className="relative w-full h-64 sm:h-72 overflow-hidden bg-[#061A1E] text-left cursor-pointer focus:outline-none"
                            >
                                <img
                                    src={coverImage.src}
                                    alt={`${project.title} preview`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B252B] via-[#061A1E]/30 to-transparent opacity-90" />

                                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#061A1E]/85 backdrop-blur-md border border-aqua-soft/25 font-code text-[10px] uppercase tracking-[0.18em] text-aqua-soft">
                                        <Icon className="w-3.5 h-3.5 text-accent" />
                                        {project.category}
                                    </span>

                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#061A1E]/85 backdrop-blur-md border border-white/15 font-code text-[10px] text-white">
                                        <Images className="w-3.5 h-3.5 text-aqua-soft" />
                                        {project.images.length} Photos
                                    </span>
                                </div>

                                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/90 group-hover:bg-[#198ca0] text-white font-code text-[10px] uppercase tracking-[0.18em] font-bold shadow-lg transition-all">
                                        <Maximize2 className="w-3 h-3" />
                                        Click to View Screenshots
                                    </span>
                                </div>
                            </button>

                            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                                <div className="space-y-4">
                                    <h3 className="text-2xl font-extrabold text-white tracking-tight group-hover:text-aqua-soft transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-sm text-slate-300/85 leading-relaxed">
                                        {project.summary}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-aqua-soft/20 font-code text-[10px] text-aqua-soft/90"
                                            >
                                                <Terminal className="w-3 h-3 text-accent" />
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <ul className="space-y-2 pt-1">
                                        {project.highlights.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
                                            >
                                                <Sparkles className="w-3.5 h-3.5 text-aqua-soft shrink-0 mt-0.5" />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                                    <button
                                        type="button"
                                        onClick={() => openGallery(project, 0)}
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-aqua-soft/25 hover:border-aqua-soft/50 font-code text-[11px] uppercase tracking-[0.16em] text-aqua-soft font-semibold transition-all cursor-pointer"
                                    >
                                        <Images className="w-3.5 h-3.5" />
                                        <span>View Gallery ({project.images.length})</span>
                                    </button>

                                    <a
                                        href="#contact"
                                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-accent hover:bg-[#198ca0] text-white font-code text-[11px] uppercase tracking-[0.16em] font-bold transition-all"
                                    >
                                        <span>Inquire</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" />
                                    </a>
                                </div>
                            </div>
                        </motion.article>
                    );
                })}
            </div>

            <AnimatePresence>
                {activeGallery && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeGallery}
                        className="fixed inset-0 z-[200] bg-[#041114]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 12 }}
                            transition={{ duration: 0.25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-5xl rounded-[32px] bg-gradient-to-br from-[#0B252B] to-[#061A1E] border border-aqua-soft/25 shadow-2xl overflow-hidden"
                        >
                            {/* Modal Top Bar */}
                            <div className="px-5 sm:px-7 py-4 border-b border-white/10 flex items-center justify-between gap-4">
                                <div>
                                    <p className="font-code text-[10px] uppercase tracking-[0.2em] text-aqua-soft">
                                        {activeGallery.project.category} •{' '}
                                        {activeGallery.index + 1} / {activeGallery.project.images.length}
                                    </p>
                                    <h4 className="text-lg sm:text-xl font-extrabold text-white">
                                        {activeGallery.project.title}
                                    </h4>
                                </div>

                                <button
                                    type="button"
                                    onClick={closeGallery}
                                    aria-label="Close gallery"
                                    className="h-10 w-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Active Image Stage */}
                            <div className="relative bg-[#041114] flex items-center justify-center h-[52vh] sm:h-[60vh]">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={`${activeGallery.project.id}-${activeGallery.index}`}
                                        src={activeGallery.project.images[activeGallery.index].src}
                                        alt={activeGallery.project.images[activeGallery.index].title}
                                        initial={{ opacity: 0, x: 16 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -16 }}
                                        transition={{ duration: 0.2 }}
                                        className="max-h-full max-w-full object-contain p-3 sm:p-6 select-none"
                                    />
                                </AnimatePresence>

                                {activeGallery.project.images.length > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            onClick={showPrev}
                                            aria-label="Previous screenshot"
                                            className="absolute left-3 sm:left-5 h-11 w-11 rounded-full bg-[#061A1E]/85 hover:bg-accent border border-aqua-soft/30 flex items-center justify-center text-white shadow-lg transition-colors cursor-pointer"
                                        >
                                            <ChevronLeft className="w-5 h-5" />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={showNext}
                                            aria-label="Next screenshot"
                                            className="absolute right-3 sm:right-5 h-11 w-11 rounded-full bg-[#061A1E]/85 hover:bg-accent border border-aqua-soft/30 flex items-center justify-center text-white shadow-lg transition-colors cursor-pointer"
                                        >
                                            <ChevronRight className="w-5 h-5" />
                                        </button>
                                    </>
                                )}
                            </div>

                            <div className="px-5 sm:px-7 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm font-bold text-white">
                                        {activeGallery.project.images[activeGallery.index].title}
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        {activeGallery.project.images[activeGallery.index].caption}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2.5 shrink-0">
                                    {activeGallery.project.images.map((img, idx) => {
                                        const isSelected = idx === activeGallery.index;
                                        return (
                                            <button
                                                key={img.title}
                                                type="button"
                                                onClick={() =>
                                                    setActiveGallery((prev) =>
                                                        prev ? { ...prev, index: idx } : null
                                                    )
                                                }
                                                className={`relative h-14 w-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${isSelected
                                                    ? 'border-aqua-soft scale-105 shadow-[0_0_15px_rgba(22,125,141,0.5)]'
                                                    : 'border-white/10 opacity-60 hover:opacity-100'
                                                    }`}
                                            >
                                                <img
                                                    src={img.src}
                                                    alt={img.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}