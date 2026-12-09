import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Smartphone, Compass } from 'lucide-react';
import arjayLogo from '../assets/arjaylogo.jpeg';

const bottomTags = [
    { icon: Smartphone, label: 'Mobile Application' },
    { icon: Compass, label: 'Web Designer' },
];

export default function Hero() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <header id="home" className="relative pt-32 md:pt-44 px-6 max-w-6xl mx-auto font-main">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[540px] h-[340px] bg-accent/15 blur-[135px] rounded-full -z-10"
            />

            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative rounded-[36px] px-6 py-8 sm:px-10 sm:py-10 lg:px-12 bg-gradient-to-br from-[#0B252B]/95 via-[#061A1E] to-[#0B252B]/95 border border-white/10 shadow-2xl overflow-hidden"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                        opacity: isHovered ? 1 : 0,
                        background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(22, 125, 141, 0.14), transparent 70%)`,
                    }}
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 rounded-full bg-accent/15 blur-3xl"
                />

                <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    <div className="lg:col-span-4 flex flex-col items-center justify-center">
                        <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-[28px] p-2.5 bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/10 hover:border-accent/50 shadow-xl transition-colors duration-300 group">
                            <div
                                aria-hidden="true"
                                className="absolute -inset-1 rounded-[30px] bg-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                            />
                            <img
                                src={arjayLogo}
                                alt="A.L Creative Studio Logo"
                                className="w-full h-full object-cover rounded-[22px] transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <span className="mt-3.5 font-code text-[10px] uppercase tracking-[0.22em] text-slate-300">
                            A.L Creative Studio
                        </span>
                    </div>

                    <div className="lg:col-span-8 text-center lg:text-left space-y-5">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 shadow-[0_0_16px_rgba(16,185,129,0.15)]">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="font-main font-semibold text-emerald-300 text-[10px] sm:text-[11px] tracking-wider uppercase">
                                Open to new project
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl md:text-[54px] font-extrabold leading-[1.08] tracking-tight text-white uppercase">
                            ARJAY.LALAS <br className="hidden sm:block" />
                            CREATIVE <span className="text-accent">STUDIO.</span>
                        </h1>

                        <p className="font-code font-bold text-accent text-xs md:text-sm tracking-[0.22em] uppercase">
                            Code | Create | Captivate
                        </p>

                        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            Building clean, responsive interfaces and practical web systems—turning ideas into real, working websites through modern web tools and continuous learning.
                        </p>

                        <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
                            <motion.a
                                href="#contact"
                                whileHover={{ y: -2, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-accent text-white rounded-full font-code text-xs uppercase tracking-[0.2em] font-bold shadow-[0_0_25px_rgba(22,125,141,0.35)] hover:shadow-[0_0_32px_rgba(22,125,141,0.55)] transition-all duration-300"
                            >
                                <span>Start a new Project</span>
                                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </motion.a>

                            <a
                                href="#services"
                                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white hover:border-accent/40 hover:bg-white/10 font-code text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 shrink-0"
                            >
                                <span>View Services</span>
                            </a>
                        </div>
                    </div>
                </div>

            </motion.div>
        </header>
    );
}