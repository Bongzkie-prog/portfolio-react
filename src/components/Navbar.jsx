import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/portfolioData';
import arjayLogo from '../assets/arjaylogo.jpg';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const sections = navLinks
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
    }, []);

    return (
        <nav className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[100] w-[92%] max-w-4xl font-main">
            <div className="flex items-center justify-between p-2 bg-black/70 backdrop-blur-2xl border border-white/10 rounded-full shadow-2xl relative">
                <a href="#home" className="inline-flex items-center group">
                    <img
                        src={arjayLogo}
                        alt="<Arjay/> Logo"
                        className="h-10 w-10 md:h-11 md:w-11 rounded-xl object-cover border border-white/10 group-hover:border-accent/50 transition-all duration-300"
                    />
                </a>

                {/* Desktop Links with Animated Active Pill */}
                <div className="hidden md:flex gap-1 bg-white/5 rounded-full p-1 border border-white/5">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.id;
                        return (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                className={`relative px-5 py-2 text-[12px] font-semibold rounded-full transition-colors ${isActive ? 'text-white' : 'text-white/60 hover:text-white'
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

                {/* CTA & Mobile Hamburger */}
                <div className="flex items-center gap-2 pr-1">
                    <a
                        href="#contact"
                        className="hidden sm:inline-block px-6 py-2.5 bg-accent text-white font-bold text-[11px] rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(22,125,141,0.5)] transition-all"
                    >
                        Hire Me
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

            {/* Mobile Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute top-20 left-0 w-full p-2 md:hidden"
                    >
                        <div className="bg-zinc-950/95 backdrop-blur-3xl border border-white/10 rounded-[30px] p-8 shadow-2xl space-y-6">
                            <div className="flex flex-col gap-4">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.id}
                                        href={`#${link.id}`}
                                        onClick={() => setIsOpen(false)}
                                        className={`text-4xl font-extrabold italic tracking-tighter transition-colors ${activeSection === link.id ? 'text-accent' : 'text-white/30 hover:text-accent'
                                            }`}
                                    >
                                        {link.name}.
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}