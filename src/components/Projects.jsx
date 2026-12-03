import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, X, CheckCircle2, ExternalLink, GitBranch } from "lucide-react";
import { projectsData } from '../data/portfolioData';
import dashboardOffice from '../assets/dashboard_law_office.png';
import port1 from '../assets/portfolio1.png';

const projectImages = {
    'law-office-system': dashboardOffice,
    'personal-brand-portfolio': port1,
};

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setSelectedProject(null);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const [featuredProject, secondProject, thirdProject] = projectsData;

    return (
        <section id="project" className="mt-32 md:mt-52 px-6 max-w-7xl mx-auto font-main">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                <div>
                    <span className="font-code text-accent text-xs uppercase tracking-[0.25em]">
                        Selected_Works
                    </span>
                    <h2 className="text-4xl md:text-6xl font-extrabold text-white uppercase tracking-tighter mt-2">
                        My <span className="text-accent">Projects.</span>
                    </h2>
                </div>
                <p className="text-slate-500 text-sm font-code">Click any card to view case study →</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Card 1: Featured Wide Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    onClick={() => setSelectedProject(featuredProject)}
                    className="md:col-span-2 group relative h-[480px] border border-white/10 rounded-[40px] overflow-hidden bg-panel cursor-pointer hover:border-accent/50 transition-colors"
                >
                    <img
                        src={projectImages[featuredProject.id]}
                        alt={featuredProject.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

                    {/* Top Right Action Pill */}
                    <div className="absolute top-6 right-6 z-20 h-11 w-11 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white group-hover:bg-accent group-hover:border-accent transition-all">
                        <ArrowUpRight className="w-5 h-5" />
                    </div>

                    <div className="absolute bottom-8 left-8 right-8 md:left-12 z-20 space-y-3">
                        <div className="flex flex-wrap gap-2 font-code text-[10px]">
                            <span className="px-3 py-1 bg-accent/20 text-accent border border-accent/30 rounded-full uppercase tracking-widest font-bold">
                                {featuredProject.category}
                            </span>
                            <span className="px-3 py-1 bg-black/50 backdrop-blur-md text-white/70 border border-white/10 rounded-full uppercase tracking-widest font-bold">
                                {featuredProject.stackLabel}
                            </span>
                        </div>
                        <h3 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
                            {featuredProject.title}
                        </h3>
                        <p className="text-slate-300 text-sm md:text-base max-w-xl line-clamp-2">
                            {featuredProject.shortDesc}
                        </p>
                    </div>
                </motion.div>

                {/* Card 2: Portfolio Site */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 }}
                    onClick={() => setSelectedProject(secondProject)}
                    className="group border border-white/10 rounded-[40px] overflow-hidden bg-panel flex flex-col justify-between cursor-pointer hover:border-accent/50 transition-colors"
                >
                    <div>
                        <div className="h-60 overflow-hidden relative">
                            <img
                                src={projectImages[secondProject.id]}
                                alt={secondProject.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute top-5 right-5 h-10 w-10 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white group-hover:bg-accent transition-colors">
                                <ArrowUpRight className="w-4 h-4" />
                            </div>
                        </div>
                        <div className="p-8 space-y-3">
                            <span className="font-code text-[10px] text-accent uppercase tracking-widest">
                                {secondProject.category}
                            </span>
                            <h3 className="text-xl font-bold text-white uppercase tracking-tight">
                                {secondProject.title}
                            </h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{secondProject.shortDesc}</p>
                        </div>
                    </div>

                    <div className="px-8 pb-8 flex flex-wrap gap-2">
                        {secondProject.tags.map((tag) => (
                            <span
                                key={tag}
                                className="text-[10px] font-code text-slate-400 bg-white/5 px-2.5 py-1 rounded-md"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </motion.div>
                {/* Card 3: Interactive Digital Greeting Cards */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 }}
                    onClick={() => setSelectedProject(thirdProject)}
                    className="md:col-span-2 lg:col-span-3 group border border-white/10 rounded-[40px] p-8 md:p-10 bg-gradient-to-r from-slate-900/90 via-panel to-purple-950/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 cursor-pointer hover:border-accent/50 transition-all"
                >
                    <div className="flex items-start gap-6">
                        <div className="h-14 w-14 shrink-0 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                            <Sparkles className="w-7 h-7" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center gap-3">
                                <span className="font-code text-[10px] text-accent uppercase tracking-widest">
                                    {thirdProject.category}
                                </span>
                                <span className="text-white/20">•</span>
                                <span className="font-code text-[10px] text-slate-400 uppercase tracking-widest">
                                    {thirdProject.stackLabel}
                                </span>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tight">
                                {thirdProject.title}
                            </h3>
                            <p className="text-slate-400 text-sm md:text-base max-w-2xl">
                                {thirdProject.shortDesc}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                        <span className="font-code text-xs uppercase tracking-widest text-white/70 group-hover:text-accent transition-colors">
                            View Details
                        </span>
                        <div className="h-11 w-11 rounded-full border border-white/15 flex items-center justify-center text-white group-hover:bg-accent group-hover:border-accent transition-all">
                            <ArrowUpRight className="w-5 h-5" />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Case Study Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 md:p-6"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.94, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-2xl bg-panel border border-white/15 rounded-[36px] overflow-hidden shadow-2xl"
                        >
                            {projectImages[selectedProject.id] && (
                                <div className="h-56 md:h-64 w-full relative overflow-hidden border-b border-white/10">
                                    <img
                                        src={projectImages[selectedProject.id]}
                                        alt={selectedProject.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-black/40" />
                                </div>
                            )}

                            <div className="p-8 md:p-10 space-y-6 relative">
                                <button
                                    type="button"
                                    aria-label="Close modal"
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-6 right-6 h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                <div className="space-y-2 pr-10">
                                    <span className="font-code text-xs text-accent uppercase tracking-widest">
                                        {selectedProject.category} — {selectedProject.stackLabel}
                                    </span>
                                    <h3 className="text-2xl md:text-4xl font-extrabold text-white uppercase tracking-tight">
                                        {selectedProject.title}
                                    </h3>
                                </div>

                                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                                    {selectedProject.overview}
                                </p>

                                <div className="space-y-3">
                                    <h4 className="font-code text-xs uppercase tracking-widest text-slate-400">
                                        Key Deliverables
                                    </h4>
                                    <ul className="space-y-2.5">
                                        {selectedProject.highlights.map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                                                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap gap-2 pt-2">
                                    {selectedProject.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-code text-slate-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {(selectedProject.liveUrl || selectedProject.repoUrl) && (
                                    <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                                        {selectedProject.liveUrl && (
                                            <a
                                                href={selectedProject.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white font-bold text-xs uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                                Live Demo
                                            </a>
                                        )}
                                        {selectedProject.repoUrl && (
                                            <a
                                                href={selectedProject.repoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/15 text-white font-bold text-xs uppercase tracking-wider rounded-full hover:bg-white/10 transition-colors"
                                            >
                                                <GitBranch className="w-4 h-4" />
                                                View Source
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}