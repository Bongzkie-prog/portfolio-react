import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from 'lucide-react';

export default function Contact() {
    const [copiedField, setCopiedField] = useState(null);

    const handleCopy = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    return (
        <section id="contact" className="relative mt-32 md:mt-52 px-6 max-w-7xl mx-auto pb-16 font-main">
            <div className="text-left mb-12 space-y-4">
                <h2 className="text-4xl md:text-4xl font-extrabold uppercase tracking-tighter text-white">
                    Contact
                </h2>
                <p className="text-sm text-slate-400">
                    Have a project in mind? Send a direct message and let&apos;s discuss your goals.
                </p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-[#0B252B] via-[#061A1E] to-[#0B252B] p-8 md:p-12 shadow-2xl hover:border-accent/40 transition-colors duration-500"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 bg-accent/15 blur-[90px] rounded-full"
                />

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 pb-8 border-b border-white/10">
                    <div className="space-y-4 pb-8 md:pb-0 md:pr-8">
                        <div className="flex items-center justify-between gap-2">
                            <div className="h-11 w-11 rounded-2xl bg-accent/10 flex items-center justify-center text-accent border border-accent/25">
                                <Mail className="w-5 h-5" />
                            </div>
                            <button
                                type="button"
                                onClick={() => handleCopy('lalasarjay24@gmail.com', 'email')}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-code uppercase tracking-wider text-slate-300 hover:border-accent/50 hover:text-white transition-colors"
                            >
                                {copiedField === 'email' ? (
                                    <>
                                        <Check className="w-3 h-3 text-emerald-400" />
                                        <span className="text-emerald-400">Copied</span>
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
                            <p className="font-code text-[10px] text-slate-400 uppercase tracking-widest mb-1">
                                Email Address
                            </p>
                            <a
                                href="mailto:lalasarjay24@gmail.com"
                                className="text-base lg:text-lg font-bold text-white hover:text-accent transition-colors tracking-tight break-all"
                            >
                                lalasarjay24@gmail.com
                            </a>
                        </div>
                    </div>

                    <div className="space-y-4 py-8 md:py-0 md:px-8">
                        <div className="flex items-center justify-between gap-2">
                            <div className="h-11 w-11 rounded-2xl bg-accent/10 flex items-center justify-center text-accent border border-accent/25">
                                <Phone className="w-5 h-5" />
                            </div>
                            <button
                                type="button"
                                onClick={() => handleCopy('0992-763-3339 / 0927-602-4018', 'phone')}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-code uppercase tracking-wider text-slate-300 hover:border-accent/50 hover:text-white transition-colors"
                            >
                                {copiedField === 'phone' ? (
                                    <>
                                        <Check className="w-3 h-3 text-emerald-400" />
                                        <span className="text-emerald-400">Copied</span>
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
                            <p className="font-code text-[10px] text-slate-400 uppercase tracking-widest mb-1">
                                Contact Number
                            </p>
                            <div className="flex flex-col">
                                <a
                                    href="tel:+639927633339"
                                    className="text-base lg:text-lg font-bold text-white hover:text-accent transition-colors tracking-tight"
                                >
                                    0992-763-3339
                                </a>
                                <a
                                    href="tel:+639276024018"
                                    className="text-base lg:text-lg font-bold text-white hover:text-accent transition-colors tracking-tight"
                                >
                                    0927-602-4018
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-8 md:pt-0 md:pl-8">
                        <div className="h-11 w-11 rounded-2xl bg-accent/10 flex items-center justify-center text-accent border border-accent/25">
                            <MapPin className="w-5 h-5" />
                        </div>

                        <div>
                            <p className="font-code text-[10px] text-slate-400 uppercase tracking-widest mb-1">
                                Address
                            </p>
                            <p className="text-base lg:text-lg font-bold text-white tracking-tight">
                                Binalonan, Pangasinan
                            </p>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 pt-8 flex flex-wrap items-center gap-4">
                    <motion.a
                        href="mailto:lalasarjay24@gmail.com?subject=Project%20Inquiry%20-%20A.L%20Creative%20Studio"
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-accent text-white rounded-full font-code text-xs uppercase tracking-[0.2em] font-bold shadow-[0_0_25px_rgba(22,125,141,0.35)] hover:shadow-[0_0_32px_rgba(22,125,141,0.55)] transition-all duration-300 shrink-0"
                    >
                        <span>Send an Email</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </motion.a>

                    <span aria-hidden="true" className="hidden sm:block h-6 w-px bg-white/15" />

                    <a
                        href="#services"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white hover:border-accent/40 hover:bg-white/10 font-code text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 shrink-0"
                    >
                        <span>View Services</span>
                    </a>
                </div>
            </motion.div>
        </section>
    );
}