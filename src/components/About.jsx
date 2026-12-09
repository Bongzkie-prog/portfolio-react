import { motion } from 'framer-motion';
import {
    Code2,
    Palette,
    Smartphone,
    MapPin,
    CheckCircle2,
    GraduationCap,
    Download,
    ArrowUpRight,
    FileCode2,
    Braces,
    Layers,
    GitBranch,
    Database,
    Globe,
    Terminal,
    Sparkles,
} from 'lucide-react';
import { skills } from '../data/portfolioData';
import aboutPhoto from '../assets/hero.jpg';

const studioPillars = [
    {
        icon: Code2,
        title: 'Clean Frontend Architecture',
        desc: 'Fast, responsive web interfaces built with modern React, Tailwind CSS, and maintainable code.',
    },
    {
        icon: Palette,
        title: 'Intentional UI/UX & Design',
        desc: 'Visual clarity, cohesive layouts, and clean interfaces tailored to your goals.',
    },
    {
        icon: Smartphone,
        title: 'Flutter Mobile Applications',
        desc: 'Responsive mobile apps built with Flutter and integrated with Firebase for real-time data.',
    },
];

function getSkillIcon(skillName = '') {
    const normalized = skillName.toLowerCase();

    if (
        normalized.includes('flutter') ||
        normalized.includes('mobile') ||
        normalized.includes('app') ||
        normalized.includes('android') ||
        normalized.includes('ios')
    ) {
        return Smartphone;
    }
    if (normalized.includes('react') || normalized.includes('vite') || normalized.includes('next')) {
        return Braces;
    }
    if (normalized.includes('html') || normalized.includes('css') || normalized.includes('tailwind')) {
        return FileCode2;
    }
    if (normalized.includes('ui') || normalized.includes('ux') || normalized.includes('design') || normalized.includes('figma')) {
        return Layers;
    }
    if (normalized.includes('git') || normalized.includes('github') || normalized.includes('vercel') || normalized.includes('netlify')) {
        return GitBranch;
    }
    if (normalized.includes('sql') || normalized.includes('database') || normalized.includes('sheet') || normalized.includes('firebase')) {
        return Database;
    }
    if (normalized.includes('js') || normalized.includes('javascript') || normalized.includes('node') || normalized.includes('api')) {
        return Terminal;
    }
    if (normalized.includes('web')) {
        return Globe;
    }

    return Sparkles;
}

export default function About() {
    const requiredStackItems = ['Mobile Application', 'Flutter'];
    const marqueeSkills = [
        ...skills,
        ...requiredStackItems.filter(
            (item) => !skills.some((existing) => existing.toLowerCase() === item.toLowerCase())
        ),
    ];

    return (
        <section id="about" className="mt-28 md:mt-36 px-6 max-w-7xl mx-auto font-main relative">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-1/4 w-[420px] h-[320px] bg-accent/15 blur-[130px] rounded-full -z-10"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
                <div className="lg:col-span-5 space-y-4 relative">
                    <div className="absolute inset-0 bg-accent/15 blur-[110px] -z-10" />

                    <div className="relative h-80 md:h-[420px] rounded-[36px] overflow-hidden border border-aqua-soft/20 group bg-panel shadow-2xl">
                        <img
                            src={aboutPhoto}
                            alt="Arjay Lalas - Founder of A.L Creative Studio"
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#061A1E] via-[#061A1E]/20 to-transparent" />

                        <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#061A1E]/85 backdrop-blur-md border border-aqua-soft/20 flex items-center justify-between gap-3">
                            <div>
                                <p className="font-code text-[10px] text-aqua-soft uppercase tracking-[0.2em]">
                                    Founder &amp; Developer
                                </p>
                                <p className="text-sm font-bold text-white">Arjay Lalas</p>
                            </div>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-aqua-soft/20 font-code text-[10px] text-aqua-soft/90">
                                <MapPin className="w-3 h-3 text-accent" />
                                Pangasinan, PH
                            </span>
                        </div>
                    </div>

                    <div className="p-5 rounded-3xl bg-gradient-to-br from-[#0B252B] to-[#061A1E] border border-white/10 hover:border-aqua-soft/35 transition-colors flex items-start gap-4">
                        <div className="h-11 w-11 rounded-2xl bg-accent/15 border border-aqua-soft/25 flex items-center justify-center text-aqua-soft shrink-0 mt-0.5">
                            <GraduationCap className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                            <p className="font-code text-[10px] text-aqua-soft uppercase tracking-[0.2em]">
                                Education
                            </p>
                            <h3 className="text-sm md:text-base font-bold text-white leading-snug">
                                Bachelor Degree, BS Information Technology
                            </h3>
                            <p className="text-xs text-slate-400">
                                Pangasinan State University
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 rounded-3xl bg-gradient-to-br from-[#0B252B] to-[#061A1E] border border-white/10">
                            <p className="font-code text-[10px] text-aqua-soft uppercase tracking-widest mb-1">
                                Studio Motto
                            </p>
                            <p className="text-sm font-bold text-white">Code | Create | Captivate</p>
                        </div>

                        <div className="p-5 rounded-3xl bg-gradient-to-br from-[#0B252B] to-[#061A1E] border border-white/10">
                            <p className="font-code text-[10px] text-aqua-soft uppercase tracking-widest mb-1">
                                Collaboration
                            </p>
                            <p className="text-sm font-bold text-white flex items-center gap-1.5">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                Remote &amp; Local
                            </p>
                        </div>
                    </div>

                    <div className="p-6 rounded-[28px] bg-gradient-to-br from-[#0B252B] via-[#061A1E] to-[#0B252B] border border-aqua-soft/20 hover:border-aqua-soft/35 transition-colors space-y-4 shadow-xl">
                        <div className="space-y-1">
                            <p className="text-base font-bold text-white">
                                Have a project in mind?
                            </p>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Let&apos;s build a clean, practical web or Flutter mobile application tailored to your goals.
                            </p>
                        </div>

                        <motion.a
                            href="#contact"
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="group w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-accent hover:bg-[#198ca0] text-aqua-soft rounded-full font-code text-xs uppercase tracking-[0.2em] font-bold border border-aqua-soft/25 shadow-[0_0_25px_rgba(22,125,141,0.35)] hover:shadow-[0_0_32px_rgba(185,228,232,0.2)] transition-all duration-300"
                        >
                            <span>Start a new Project</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                    </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-aqua-soft/25 rounded-full bg-accent/10">
                        <span className="font-code text-aqua-soft text-[10px] uppercase tracking-[0.22em]">
                            About_The_Studio
                        </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-[1.1]">
                        Turning Ideas Into <span className="text-aqua-soft">Functional Digital Craft.</span>
                    </h2>

                    <div className="space-y-4 text-slate-300/85 text-base md:text-lg font-normal leading-relaxed max-w-2xl">
                        <p>
                            I&apos;m <span className="text-white font-semibold">Arjay Lalas</span>, the founder and
                            developer behind{' '}
                            <span className="text-aqua-soft font-semibold">A.L Creative Studio</span>. I design clean
                            interfaces and build responsive websites and{' '}
                            <span className="text-aqua-soft font-semibold">Flutter mobile applications</span> backed by
                            Firebase to help individuals and businesses establish a strong digital presence.
                        </p>

                        <p className="text-slate-400 text-base leading-relaxed">
                            Guided by <span className="text-aqua-soft font-medium">Code | Create | Captivate</span>, I
                            focus on clear structure, modern visual polish, and practical front-end and mobile
                            application experiences—continually growing my craft one project at a time.
                        </p>
                    </div>

                    <div className="pt-1">
                        <motion.a
                            href="/Arjay-Lalas-CV.pdf"
                            download="Arjay-Lalas-CV.pdf"
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/5 border border-aqua-soft/20 text-aqua-soft/90 hover:text-aqua-soft hover:border-aqua-soft/45 hover:bg-white/10 font-code text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300"
                        >
                            <Download className="w-4 h-4 text-aqua-soft transition-transform duration-300 group-hover:translate-y-0.5" />
                            <span>Download CV</span>
                        </motion.a>
                    </div>

                    {/* 3 Studio Pillars */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        {studioPillars.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="p-5 rounded-3xl bg-gradient-to-br from-[#0B252B]/90 to-[#061A1E] border border-white/10 hover:border-aqua-soft/35 transition-colors space-y-3"
                                >
                                    <div className="h-10 w-10 rounded-2xl bg-accent/15 border border-aqua-soft/25 flex items-center justify-center text-aqua-soft">
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <h3 className="text-sm font-bold text-white leading-snug">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="pt-4 space-y-3">
                        <p className="font-code text-[10px] text-aqua-soft/80 uppercase tracking-[0.22em]">
                            Core_Stack_&_Tools
                        </p>
                        <div className="overflow-hidden relative py-1">
                            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#061A1E] to-transparent z-10 pointer-events-none" />
                            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#061A1E] to-transparent z-10 pointer-events-none" />

                            <motion.div
                                className="flex w-max gap-4"
                                animate={{ x: ['0%', '-50%'] }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 24,
                                    ease: 'linear',
                                }}
                            >
                                {[...marqueeSkills, ...marqueeSkills].map((skill, index) => {
                                    const SkillIcon = getSkillIcon(skill);
                                    return (
                                        <div
                                            key={`${skill}-${index}`}
                                            className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-br from-[#0B252B] to-[#061A1E] border border-white/10 hover:border-aqua-soft/45 transition-all duration-300 shadow-md"
                                        >
                                            <span className="h-8 w-8 rounded-xl bg-accent/15 border border-aqua-soft/25 flex items-center justify-center text-aqua-soft group-hover:bg-accent/25 transition-colors shrink-0">
                                                <SkillIcon className="w-4 h-4" />
                                            </span>
                                            <span className="text-xs font-code text-slate-200 group-hover:text-aqua-soft tracking-wide whitespace-nowrap transition-colors">
                                                {skill}
                                            </span>
                                        </div>
                                    );
                                })}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}