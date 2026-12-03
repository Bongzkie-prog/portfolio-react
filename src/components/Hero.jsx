import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { socialLinks } from '../data/portfolioData';
import heroImg1 from '../assets/hero.jpg';
import heroImg2 from '../assets/hero2.jpg';

export default function Hero() {
    const [isVersionOne, setIsVersionOne] = useState(true);

    return (
        <header id="home" className="relative pt-32 md:pt-48 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Column */}
                <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <p className="font-code text-accent text-sm md:text-base tracking-[0.3em] uppercase">
                            Arjay_Lalas.studio
                        </p>

                        <h1 className="text-5xl md:text-7xl lg:text-[64px] font-extrabold leading-[1.08] tracking-tight text-white uppercase">
                            Front End <br className="hidden md:block" />
                            Developer<span className="text-accent">.</span>
                        </h1>

                        <p className="font-code text-accent text-xs md:text-sm tracking-[0.2em] uppercase mt-2">
                            Aspiring Full Stack Developer
                        </p>

                        <p className="text-slate-400 text-base md:text-lg max-w-xl leading-relaxed mt-4">
                            Building clean, responsive interfaces and practical web systems—turning ideas into real, working websites through modern web tools and continuous learning.
                        </p>
                    </motion.div>

                    {/* Social Pills */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2"
                    >
                        {socialLinks.map((social) => (
                            <motion.a
                                key={social.name}
                                href={social.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -4, scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                                className={`group flex items-center gap-2.5 px-5 py-2.5 bg-white/5 border border-white/10 rounded-full 
                text-[11px] font-code uppercase tracking-[0.2em] text-white/60 
                transition-all duration-300 ${social.hoverColor} hover:border-white/25 hover:bg-white/10`}
                            >
                                <span className="text-[10px] font-bold text-accent">{social.handle}</span>
                                <span>{social.name}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                            </motion.a>
                        ))}
                    </motion.div>
                </div>

                {/* Right Column: Interactive Dual-State Portrait */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 }}
                    onMouseEnter={() => setIsVersionOne(false)}
                    onMouseLeave={() => setIsVersionOne(true)}
                    onClick={() => setIsVersionOne((prev) => !prev)}
                    title="Hover or tap to switch system state"
                    className="lg:col-span-5 relative group w-full max-w-md mx-auto mt-8 lg:mt-0 cursor-pointer select-none"
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-600/15 blur-[100px] rounded-full pointer-events-none" />
                    <div className="absolute -bottom-10 -right-10 w-[150px] h-[150px] bg-blue-600/15 blur-[80px] rounded-full pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity" />

                    <div
                        className="relative border border-white/10 p-3 md:p-4 rounded-[2.5rem] 
            bg-gradient-to-br from-slate-900 via-blue-950/40 to-slate-900 
            backdrop-blur-md shadow-2xl overflow-hidden transition-all duration-500 
            hover:border-accent/40 hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.35)]"
                    >
                        <div className="relative w-full h-[420px] rounded-[34px] overflow-hidden border border-white/10">
                            <img
                                src={isVersionOne ? heroImg1 : heroImg2}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                alt="Arjay Lalas"
                            />
                            {/* Scanline Overlay */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(255,255,255,0.02)_50%),linear-gradient(90deg,rgba(59,130,246,0.05),rgba(0,0,0,0),rgba(168,85,247,0.05))] bg-[size:100%_4px,4px_100%] pointer-events-none" />
                        </div>

                        <div className="mt-4 flex justify-between items-center px-2 font-code text-[10px] text-slate-400 uppercase tracking-widest relative z-10">
                            <span className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
                                {isVersionOne ? 'LALAS_SYSTEM_V1' : 'LALAS_SYSTEM_V2'}
                            </span>
                            <span className="text-accent/70 group-hover:text-accent transition-colors">
                                [ {isVersionOne ? 'TAP / HOVER' : 'ACTIVE'} ]
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </header>
    );
}