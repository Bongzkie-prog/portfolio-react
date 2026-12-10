import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from 'lucide-react';

function MessengerIcon({ className = 'w-5 h-5' }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.91 1.45 5.51 3.72 7.21V22l3.4-1.87c.91.25 1.88.39 2.88.39 5.52 0 10-4.14 10-9.25S17.52 2 12 2Z" />
            <path d="m7.5 13.2 3.2-3.4 2.4 2.2 3.4-3.2-3.2 3.4-2.4-2.2-3.4 3.2Z" />
        </svg>
    );
}

function FacebookIcon({ className = 'w-5 h-5' }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
    );
}

function InstagramIcon({ className = 'w-5 h-5' }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
    );
}

const socialLinks = [
    {
        name: 'Messenger',
        handle: 'A.L Creative Studio',
        href: 'https://www.facebook.com/share/19vNwTLJpX/',
        icon: MessengerIcon,
    },
    {
        name: 'Facebook',
        handle: 'A.L Creative Studio',
        href: 'https://www.facebook.com/share/19vNwTLJpX/',
        icon: FacebookIcon,
    },
    {
        name: 'Instagram',
        handle: 'A.L Creative Studio',
        href: 'https://www.instagram.com/a.lcreativestudio?lqvp=MXZqZTJ2YTJzdDQ5Zw%3D%3D',
        icon: InstagramIcon,
    },
];

export default function Contact() {
    const [copiedField, setCopiedField] = useState(null);

    const handleCopy = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    return (
        <section id="contact" className="relative mt-32 md:mt-52 px-6 max-w-7xl mx-auto pb-16 font-main space-y-6">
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
                        href="mailto:lalasarjay24@gmail.com?subject=Project%20Inquiry%20-%20Arjay%20Lalas"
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

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-[#0B252B] via-[#061A1E] to-[#0B252B] p-8 md:p-10 shadow-2xl hover:border-accent/40 transition-colors duration-500"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 bg-accent/15 blur-[90px] rounded-full"
                />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-1.5">
                        <p className="font-code text-[10px] text-aqua-soft uppercase tracking-[0.22em]">
                            Social_Channels
                        </p>
                        <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                            Message me directly
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400">
                            Reach out anytime on Messenger, Facebook, or Instagram for quick inquiries.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full lg:w-auto">
                        {socialLinks.map((social) => {
                            const Icon = social.icon;
                            return (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -2, scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="group flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-white/[0.04] hover:bg-accent/15 border border-white/10 hover:border-aqua-soft/40 transition-all duration-300"
                                >
                                    <div className="flex items-center gap-3.5">
                                        <span className="h-10 w-10 rounded-xl bg-accent/15 border border-aqua-soft/25 flex items-center justify-center text-aqua-soft group-hover:bg-accent group-hover:text-white transition-colors shrink-0">
                                            <Icon className="w-5 h-5" />
                                        </span>
                                        <div>
                                            <p className="text-sm font-bold text-white group-hover:text-aqua-soft transition-colors">
                                                {social.name}
                                            </p>
                                            <p className="font-code text-[11px] text-slate-400">
                                                {social.handle}
                                            </p>
                                        </div>
                                    </div>

                                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-aqua-soft transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                                </motion.a>
                            );
                        })}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}