import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { navLinks } from '../data/portfolioData';
import arjayLogo from '../assets/arjaylogo.jpeg';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    const orderedNavLinks = useMemo(() => {
        const withoutWork = navLinks.filter((link) => link.id !== 'work');
        const workLink = navLinks.find((link) => link.id === 'work') || {
            id: 'work',
            name: 'Work',
        };
        const aboutIndex = withoutWork.findIndex((link) => link.id === 'about');

        if (aboutIndex === -1) {
            return [...withoutWork, workLink];
        }

        return [
            ...withoutWork.slice(0, aboutIndex),
            workLink,
            ...withoutWork.slice(aboutIndex),
        ];
    }, []);

    useEffect(() => {
        const sections = orderedNavLinks
            .map((link) => document.getElementById(link.id))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: '-40% 0px -50% 0px' }
        );

        sections.forEach((sec) => observer.observe(sec));
        return () => observer.disconnect();
    }, [orderedNavLinks]);

    return (
        <nav className="fixed top-0 left-0 right-0 z-[100] w-full bg-[#061A1E]/85 backdrop-blur-2xl border-b border-white/10 shadow-2xl font-main">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
                <a href="#home" className="inline-flex items-center gap-3 group shrink-0">
                    <img
                        src={arjayLogo}
                        alt="Arjay Lalas Logo"
                        className="h-10 w-10 md:h-11 md:w-11 rounded-xl object-cover border border-white/10 group-hover:border-accent/50 transition-all duration-300"
                    />
                    <span className="text-sm md:text-base font-extrabold tracking-tight text-white group-hover:text-accent transition-colors whitespace-nowrap">
<<<<<<< HEAD
                        A.L Creative Studio
=======
                        A.L Creative Solution
>>>>>>> 8ee6cf7 (work section alter)
                    </span>
                </a>

                <div className="hidden md:flex gap-1 bg-white/5 rounded-full p-1 border border-white/5">
                    {orderedNavLinks.map((link) => {
                        const isActive = activeSection === link.id;
                        return (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                className={`relative px-5 py-2 text-[12px] font-semibold rounded-full whitespace-nowrap transition-colors ${isActive ? 'text-white' : 'text-white/60 hover:text-white'
                                    }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="activeNav"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        className="absolute inset-0 bg-white/10 border border-white/10 rounded-full -z-10"
                                    />
                                )}
                                {link.name}
                            </a>
                        );
                    })}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <a
                        href="#contact"
                        className="group hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 bg-accent text-white font-bold text-[11px] rounded-full whitespace-nowrap hover:scale-105 hover:shadow-[0_0_20px_rgba(22,125,141,0.5)] transition-all"
                    >
                        <span>Start a New Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <button
                        type="button"
                        aria-label="Toggle Navigation Menu"
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden h-10 w-10 flex flex-col items-center justify-center gap-1.5 border border-white/10 rounded-full bg-white/5"
                    >
                        <motion.span
                            animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                            className="w-5 h-0.5 bg-white rounded-full"
                        />
                        <motion.span
                            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                            className="w-5 h-0.5 bg-white rounded-full"
                        />
                        <motion.span
                            animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                            className="w-5 h-0.5 bg-white rounded-full"
                        />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="w-full md:hidden border-t border-white/10 bg-[#061A1E]/95 backdrop-blur-3xl"
                    >
                        <div className="p-8 space-y-6">
                            <div className="flex flex-col gap-4">
                                {orderedNavLinks.map((link) => (
                                    <a
                                        key={link.id}
                                        href={`#${link.id}`}
                                        onClick={() => setIsOpen(false)}
                                        className={`text-4xl font-extrabold italic tracking-tighter transition-colors ${activeSection === link.id
                                            ? 'text-accent'
                                            : 'text-white/30 hover:text-accent'
                                            }`}
                                    >
                                        {link.name}.
                                    </a>
                                ))}
                            </div>

                            <div className="pt-4 border-t border-white/10">
                                <a
                                    href="#contact"
                                    onClick={() => setIsOpen(false)}
                                    className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-white font-bold text-xs uppercase tracking-[0.18em] rounded-full shadow-[0_0_20px_rgba(22,125,141,0.4)]"
                                >
                                    <span>Start a New Project</span>
                                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
