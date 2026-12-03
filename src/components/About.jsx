import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';

export default function About() {
    return (
        <section id="about" className="mt-32 md:mt-52 px-6 max-w-7xl mx-auto font-main">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
                {/* Left Image */}
                <div className="lg:col-span-5 relative">
                    <div className="absolute inset-0 bg-accent/10 blur-[100px] -z-10" />
                    <div className="h-80 md:h-[420px] rounded-[40px] overflow-hidden border border-white/10 group bg-panel">
                        <img
                            src="https://i.pinimg.com/736x/69/60/03/696003e0f60df2812913bd14c19e2e79.jpg"
                            alt="Workspace and Development"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                </div>

                {/* Right Bio & Seamless Marquee */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="inline-block px-3.5 py-1 border border-white/10 rounded-full bg-white/5">
                        <span className="font-code text-accent text-[10px] uppercase tracking-widest">
                            Profile_Overview
                        </span>
                    </div>

                    <div className="space-y-5 text-slate-400 text-lg font-normal leading-relaxed max-w-2xl">
                        <p>
                            I'm a{' '}
                            <span className="text-white font-semibold">
                                Front End Developer
                            </span>{' '}
                            who designs clean interfaces and builds functional, user-friendly websites.
                        </p>

                        <p>
                            I focus on clear structure, responsive layouts, and practical features—turning concepts
                            into real, working web pages without unnecessary complexity.
                        </p>

                        <p>
                            Currently growing as an{' '}
                            <span className="text-white font-semibold">Aspiring Full Stack Developer</span>, I'm
                            expanding into backend logic and record-keeping web systems one project at a time.
                        </p>
                    </div>

                    {/* Seamless Infinite Skills Marquee */}
                    <div className="pt-8 overflow-hidden relative">
                        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
                        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

                        <motion.div
                            className="flex w-max gap-4"
                            animate={{ x: ['0%', '-50%'] }}
                            transition={{
                                repeat: Infinity,
                                duration: 22,
                                ease: 'linear',
                            }}
                        >
                            {[...skills, ...skills].map((skill, index) => (
                                <span
                                    key={`${skill}-${index}`}
                                    className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-sm font-code text-slate-300 backdrop-blur-sm hover:border-accent/50 hover:text-white transition-colors"
                                >
                                    {skill}
                                </span>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}