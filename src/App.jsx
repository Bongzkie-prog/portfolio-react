import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import myLogo from './assets/logo.png';
import heroImg1 from './assets/hero.jpg';
import heroImg2 from './assets/hero2.jpg';
import dashboardOffice from './assets/dashboard_law_office.png';
import port1 from './assets/portfolio1.png';

const SkillBadge = ({ name }) => (
  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-code uppercase tracking-widest text-white/50 hover:text-accent hover:border-accent/50 transition-all">
    {name}
  </span>
);

export default function App() {
  const [isVersionOne, setIsVersionOne] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Project', id: 'project' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      <nav className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[100] w-[92%] max-w-4xl font-main">
        <div className="flex items-center justify-between p-2 bg-black/60 backdrop-blur-2xl border border-white/10 rounded-full shadow-2xl relative">

          <div className="flex items-center pl-2">
            <div className="h-9 w-9 md:h-11 md:w-11 flex items-center justify-center rounded-full border border-white/10 bg-white/5 overflow-hidden">
              <img src={myLogo} alt="Logo" className="w-full h-full object-contain p-1.5" />
            </div>
          </div>

          <div className="hidden md:flex gap-1 bg-white/5 rounded-full p-1 border border-white/5">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="px-5 py-2 text-[12px] font-semibold text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all">
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 pr-1">
            <a href="#contact" className="hidden sm:inline-block px-6 py-2.5 bg-accent text-white font-bold text-[11px] rounded-full hover:scale-105 transition-all">
              Hire Me
            </a>

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden h-10 w-10 flex flex-col items-center justify-center gap-1.5 border border-white/10 rounded-full bg-white/5">
              <motion.span animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="w-5 h-0.5 bg-white rounded-full" />
              <motion.span animate={isOpen ? { opacity: 0 } : { opacity: 1 }} className="w-5 h-0.5 bg-white rounded-full" />
              <motion.span animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="w-5 h-0.5 bg-white rounded-full" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute top-20 left-0 w-full p-2 md:hidden"
            >
              <div className="bg-zinc-950/95 backdrop-blur-3xl border border-white/10 rounded-[30px] p-8 shadow-2xl space-y-8">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <a key={link.id} href={`#${link.id}`} onClick={() => setIsOpen(false)} className="text-4xl font-black italic tracking-tighter text-white/20 hover:text-accent transition-colors">
                      {link.name}.
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <header id="home" className="relative pt-32 md:pt-48 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <p className="font-code text-accent text-xl tracking-[0.3em] uppercase">Arjay_Lalas.dev</p>
              <h1 className="text-5xl md:text-7xl lg:text-[65px] font-extrabold leading-[1.1] tracking-tight text-white uppercase">
                UI/UX Designer <br className="hidden md:block" />
                <span className="text-accent">&</span> Web Developer.
              </h1>
            </motion.div>
            <p className="text-lg md:text-2xl text-slate-400 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed font-main">
              Helping businesses stand out with <span className="text-white">premium digital experiences</span>.
              I combine the art of UI/UX design with <span className="text-accent">modern web development</span> to create
              websites and systems that are both beautiful and high-performing.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-4">
              {[
                { name: 'Instagram', icon: 'IG', link: 'https://www.instagram.com/bongzki3e/', color: 'hover:text-pink-500' },
                { name: 'GitHub', icon: 'GH', link: 'https://github.com/Bongzkie-prog', color: 'hover:text-white' },
                { name: 'LinkedIn', icon: 'IN', link: 'https://www.linkedin.com/in/arjay-lalas-988705292/', color: 'hover:text-blue-500' },
                { name: 'Indeed', icon: 'ID', link: 'https://profile.indeed.com/?hl=en_PH&co=PH&from=gnav-homepage', color: 'hover:text-blue-400' }
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.link}
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-3 px-5 py-2.5 bg-white/5 border border-white/10 rounded-full 
                 text-[11px] font-code uppercase tracking-[0.2em] text-white/50 
                 transition-all duration-300 ${social.color} hover:border-white/20 hover:bg-white/10`}
                >
                  {/* Icon Placeholder (Pwede mong palitan ng Lucide Icons) */}
                  <span className="text-[10px] font-black opacity-80">{social.icon}</span>
                  <span className="hidden sm:block">{social.name}</span>
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            onMouseEnter={() => setIsVersionOne(false)}
            onMouseLeave={() => setIsVersionOne(true)}
            className="lg:col-span-5 relative group w-full max-w-md mx-auto mt-12 lg:mt-0"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-[200px] h-[200px] bg-blue-600/10 blur-[80px] rounded-full pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity" />

            <div className="relative border border-white/10 p-3 md:p-4 rounded-[2.5rem] 
            bg-gradient-to-br from-slate-900 via-blue-950/40 to-slate-900 
            backdrop-blur-md shadow-2xl overflow-hidden transition-all duration-500 
            hover:border-accent/40 hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.3)]"
            >

              <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/10 via-transparent to-blue-900/10 pointer-events-none" />

              <div className="relative h-72 md:h-96 w-full overflow-hidden rounded-[1.5rem] border border-white/5 bg-slate-950/50">
                <img
                  src={isVersionOne ? heroImg1 : heroImg2}
                  className="w-full h-full object-contain p-4 grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                  alt="Arjay Lalas"
                />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(255,255,255,0.02)_50%),linear-gradient(90deg,rgba(59,130,246,0.05),rgba(0,0,0,0),rgba(168,85,247,0.05))] bg-[size:100%_4px,4px_100%] pointer-events-none" />
              </div>

              <div className="mt-4 flex justify-between px-2 font-code text-[10px] text-slate-400 uppercase tracking-widest relative z-10">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
                  {isVersionOne ? 'LALAS_SYSTEM_V1' : 'LALAS_SYSTEM_V2'}
                </span>
                <span className="text-accent/60 group-hover:text-accent transition-colors">
                  [ STABLE ]
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </header>

      <section id="about" className="mt-32 md:mt-60 px-6 max-w-7xl mx-auto font-main">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 relative">
            <div className="absolute inset-0 bg-accent/5 blur-[100px] -z-10" />
            <div className="col-span-2 h-72 md:h-96 rounded-[40px] overflow-hidden border border-white/10 group bg-panel">
              <img src={"https://i.pinimg.com/736x/69/60/03/696003e0f60df2812913bd14c19e2e79.jpg"} alt="Development" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block px-3 py-1 border border-white/10 rounded-full bg-white/5">
              <span className="font-code text-accent text-[10px] uppercase tracking-widest">Profile_Overview</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight uppercase">
              Hi, I'm <span className="text-accent">Arjay.</span>
            </h2>

            <div className="space-y-6 text-slate-400 text-lg font-normal leading-relaxed max-w-2xl">
              <p>
                I'm a <span className="text-white font-semibold">Frontend Developer and UI/UX Enthusiast</span> focused on building interactive, user-friendly, and high-converting web experiences.
              </p>

              <p>
                I specialize in crafting responsive websites with clean design and smooth interactions, while continuously leveling up my skills in modern technologies like <span className="text-white font-semibold text-accent">React</span>.
              </p>

              <p>
                Beyond typical development, I explore <span className="text-white font-semibold">automation, sales funnels, and SaaS systems</span> using GoHighLevel — helping businesses streamline processes, capture leads, and turn visitors into customers.
              </p>
            </div>

            <div className="pt-10 overflow-hidden relative">
              <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-bg to-transparent z-10" />
              <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-bg to-transparent z-10" />

              <motion.div
                className="flex gap-4 whitespace-nowrap"
                animate={{ x: [0, -1000] }}
                transition={{
                  repeat: Infinity,
                  duration: 20,
                  ease: "linear"
                }}
              >
                {[
                  'React', 'Laravel', 'GoHighLevel', 'Tailwind CSS', 'MySQL', 'Figma', 'Flutter', 'JavaScript', 'PHP', 
                  'React', 'Laravel', 'GoHighLevel', 'Tailwind CSS', 'MySQL', 'Figma', 'Flutter', 'JavaScript', 'PHP', 
                ].map((skill, index) => (
                  <span
                    key={index}
                    className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-sm font-code text-slate-300 backdrop-blur-sm hover:border-accent/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section id="project" className="mt-32 md:mt-60 px-6 max-w-7xl mx-auto font-main">
        <div className="space-y-4 mb-12">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
            My <span className="text-accent">Projects.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 group relative h-[500px] border border-white/10 rounded-[40px] overflow-hidden bg-panel"
          >
            <img src={dashboardOffice} alt="Laravel Dashboard" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />

            <div className="absolute bottom-10 left-8 md:left-12 z-20 space-y-4">
              <div className="flex gap-2 font-code text-[10px]">
                <span className="px-3 py-1 bg-accent/20 text-accent border border-accent/30 rounded-full uppercase tracking-widest font-bold">Management System</span>
                <span className="px-3 py-1 bg-white/5 text-white/50 border border-white/10 rounded-full uppercase tracking-widest font-bold">PHP / Laravel / MySQL</span>
              </div> 
              <h3 className="text-3xl md:text-5xl font-extrabold text-white uppercase">Law Office Management System</h3>
             
              </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group border border-white/10 rounded-[40px] overflow-hidden bg-panel flex flex-col"
          >
            <div className="h-64 overflow-hidden relative">
              <img src={port1} alt="Portfolio Site" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="p-8 space-y-4">
              <div className="flex gap-2 font-code text-[9px]">
                <span className="text-accent uppercase tracking-widest">Static Site</span>
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">Personal Brand Portfolio</h3>
              <p className="text-slate-500 text-sm font-normal">
                Focusing on high-performance CSS animations and clean UI/UX layout using HTML, CSS, JS.
              </p>
              <div className="flex gap-3 pt-2">
                {['HTML', 'CSS', 'JS'].map(t => <span key={t} className="text-[10px] font-code text-slate-600 tracking-tighter">#{t}</span>)}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group border border-white/10 rounded-[40px] p-10 bg-gradient-to-br from-slate-900 to-black flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-tight leading-none">Sales Funnel Automation</h3>
              <p className="text-slate-500 text-sm">Automated lead capture systems and CRM setup using GoHighLevel.</p>
            </div>
          </motion.div>
        </div>
      </section>
     
      <section id="contact" className="relative mt-40 md:mt-60 px-6 max-w-7xl mx-auto pb-20 font-main">

        <div className="text-left mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">
            Let's <span className="text-accent">Connect.</span>
          </h2>
          <p className="text-slate-500 max-w-xl font-normal text-lg md:text-xl leading-relaxed">
            Ready to bring your vision to life with high-performance web solutions and intuitive designs.
            I help businesses build a <span className="text-white">premium digital presence</span> that actually results in growth.
            Let’s discuss your next project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.a
            href="mailto:lalasarjay24@gmail.com"
            whileHover={{ y: -10 }}
            className="group p-8 rounded-[35px] border border-white/5 bg-gradient-to-br from-slate-900 to-black hover:border-accent/40 transition-all duration-500 relative overflow-hidden"
          >
            <div className="absolute -right-4 -top-4 text-accent/10 text-8xl font-black group-hover:text-accent/20 transition-colors">@</div>
            <div className="relative z-10 space-y-10">
              <div className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent text-xl border border-accent/20">✉</div>
              <div>
                <p className="font-code text-[10px] text-slate-500 uppercase tracking-widest mb-1">Email Address</p>
                <p className="text-lg font-bold text-white group-hover:text-accent transition-colors tracking-tight">lalasarjay24@gmail.com</p>
              </div>
            </div>
          </motion.a>

          <motion.a
            href="tel:+639927633339"
            whileHover={{ y: -10 }}
            className="group p-8 rounded-[35px] border border-white/5 bg-gradient-to-br from-slate-900 to-black hover:border-accent/40 transition-all duration-500 relative overflow-hidden"
          >
            <div className="absolute -right-4 -top-4 text-accent/10 text-8xl font-black group-hover:text-accent/20 transition-colors">#</div>
            <div className="relative z-10 space-y-10">
              <div className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent text-xl border border-accent/20">✆</div>
              <div>
                <p className="font-code text-[10px] text-slate-500 uppercase tracking-widest mb-1">Contact Number</p>
                <p className="text-lg font-bold text-white group-hover:text-accent transition-colors tracking-tight">+63 992 763 3339</p>
              </div>
            </div>
          </motion.a>

          <motion.div
            whileHover={{ y: -10 }}
            className="group p-8 rounded-[35px] border border-white/5 bg-gradient-to-br from-slate-900 to-black hover:border-accent/40 transition-all duration-500 relative overflow-hidden"
          >
            <div className="absolute -right-4 -top-4 text-accent/10 text-8xl font-black group-hover:text-accent/20 transition-colors">📍</div>
            <div className="relative z-10 space-y-10">
              <div className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent text-xl border border-accent/20">⌖</div>
              <div>
                <p className="font-code text-[10px] text-slate-500 uppercase tracking-widest mb-1">Current Location</p>
                <p className="text-lg font-bold text-white tracking-tight">Binalonan, Pangasinan</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="mt-20 py-12 px-6 border-t border-white/5 font-main">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-600 text-[10px] uppercase tracking-[0.2em] font-code">
              © 2026 Arjay Lalas. All Rights Reserved.
            </p>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-slate-600 text-[10px] uppercase tracking-[0.2em] font-code">
                Available for new projects
              </span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}