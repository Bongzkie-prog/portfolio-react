import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check } from 'lucide-react';

export default function Contact() {
    const [copiedField, setCopiedField] = useState(null);

    const handleCopy = (e, text, field) => {
        e.preventDefault();
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    return (
        <section id="contact" className="relative mt-32 md:mt-52 px-6 max-w-7xl mx-auto pb-16 font-main">
            <div className="text-left mb-14 space-y-4">
                <span className="font-code text-accent text-xs uppercase tracking-[0.25em]">
                    Get_In_Touch
                </span>
                <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tighter text-white">
                    Let's <span className="text-accent">Connect.</span>
                </h2>
                <p className="text-slate-400 max-w-xl font-normal text-lg leading-relaxed">
                    Ready to bring your vision to life with high-performance web solutions and intuitive
                    designs. I help businesses build a{' '}
                    <span className="text-white font-medium">premium digital presence</span> that actually
                    results in growth.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Email Card */}
                <motion.a
                    href="mailto:lalasarjay24@gmail.com"
                    whileHover={{ y: -8 }}
                    className="group p-8 rounded-[35px] border border-white/10 bg-gradient-to-br from-slate-900 to-black hover:border-accent/40 transition-all duration-500 relative overflow-hidden"
                >
                    <div className="absolute -right-3 -top-4 text-accent/10 text-8xl font-black group-hover:text-accent/20 transition-colors select-none">
                        @
                    </div>
                    <div className="relative z-10 space-y-10">
                        <div className="flex items-center justify-between">
                            <div className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent border border-accent/20">
                                <Mail className="w-5 h-5" />
                            </div>
                            <button
                                type="button"
                                onClick={(e) => handleCopy(e, 'lalasarjay24@gmail.com', 'email')}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-code uppercase tracking-wider text-slate-300 hover:border-accent/50 hover:text-white transition-colors"
                            >
                                {copiedField === 'email' ? (
                                    <>
                                        <Check className="w-3 h-3 text-green-400" />
                                        <span className="text-green-400">Copied</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="w-3 h-3" />
                                        <span>Copy</span>
                                    </>
                                )}
                            </button>
                        </div>
                        <div>
                            <p className="font-code text-[10px] text-slate-500 uppercase tracking-widest mb-1">
                                Email Address
                            </p>
                            <p className="text-base lg:text-lg font-bold text-white group-hover:text-accent transition-colors tracking-tight break-all">
                                lalasarjay24@gmail.com
                            </p>
                        </div>
                    </div>
                </motion.a>

                {/* Phone Card */}
                <motion.a
                    href="tel:+639927633339"
                    whileHover={{ y: -8 }}
                    className="group p-8 rounded-[35px] border border-white/10 bg-gradient-to-br from-slate-900 to-black hover:border-accent/40 transition-all duration-500 relative overflow-hidden"
                >
                    <div className="absolute -right-3 -top-4 text-accent/10 text-8xl font-black group-hover:text-accent/20 transition-colors select-none">
                        #
                    </div>
                    <div className="relative z-10 space-y-10">
                        <div className="flex items-center justify-between">
                            <div className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent border border-accent/20">
                                <Phone className="w-5 h-5" />
                            </div>
                            <button
                                type="button"
                                onClick={(e) => handleCopy(e, '+639927633339', 'phone')}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-code uppercase tracking-wider text-slate-300 hover:border-accent/50 hover:text-white transition-colors"
                            >
                                {copiedField === 'phone' ? (
                                    <>
                                        <Check className="w-3 h-3 text-green-400" />
                                        <span className="text-green-400">Copied</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="w-3 h-3" />
                                        <span>Copy</span>
                                    </>
                                )}
                            </button>
                        </div>
                        <div>
                            <p className="font-code text-[10px] text-slate-500 uppercase tracking-widest mb-1">
                                Contact Number
                            </p>
                            <p className="text-lg font-bold text-white group-hover:text-accent transition-colors tracking-tight">
                                0992-763-3339
                            </p>
                            <p className="text-lg font-bold text-white group-hover:text-accent transition-colors tracking-tight">
                                0927-602-4018
                            </p>
                        </div>
                    </div>
                </motion.a>

                {/* Location Card */}
                <motion.div
                    whileHover={{ y: -8 }}
                    className="group p-8 rounded-[35px] border border-white/10 bg-gradient-to-br from-slate-900 to-black hover:border-accent/40 transition-all duration-500 relative overflow-hidden"
                >
                    <div className="absolute -right-3 -top-4 text-accent/10 text-8xl font-black group-hover:text-accent/20 transition-colors select-none">
                        ⌖
                    </div>
                    <div className="relative z-10 space-y-10">
                        <div className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent border border-accent/20">
                            <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-code text-[10px] text-slate-500 uppercase tracking-widest mb-1">
                                Current Location
                            </p>
                            <p className="text-lg font-bold text-white tracking-tight">Binalonan, Pangasinan</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}