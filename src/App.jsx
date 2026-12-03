import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
// import Projects from './components/Projects';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen pb-12 overflow-x-hidden bg-[#061A1E] text-slate-100 relative">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(22,125,141,0.18),transparent_55%)]"
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        {/* <Projects /> */}
        <Contact />
      </main>

      <footer className="mt-16 py-10 px-6 border-t border-white/5 font-main">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.2em] font-code">
            © {new Date().getFullYear()} Arjay Lalas. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-slate-500 text-[10px] uppercase tracking-[0.2em] font-code">
              Available for new projects
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}