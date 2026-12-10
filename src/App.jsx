import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Work from './components/Work';
import About from './components/About';
import Contact from './components/Contact';
import arjayLogo from './assets/arjaylogo.jpeg';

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
        <Services />
        <Work />
        <About />
        <Contact />
      </main>

      <footer className="mt-16 py-10 px-6 border-t border-white/10 font-main">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <a href="#home" className="inline-flex items-center gap-3 group">
            <img
              src={arjayLogo}
              alt="Arjay Lalas Logo"
              className="h-10 w-10 rounded-xl object-cover border border-white/10 group-hover:border-accent/50 transition-all duration-300"
            />
            <span className="text-sm md:text-base font-extrabold tracking-tight text-white group-hover:text-accent transition-colors">
<<<<<<< HEAD
              A.L Creative Studio
=======
              A.L Creative Solution 
>>>>>>> 8ee6cf7 (work section alter)
            </span>
          </a>

          <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em] font-code">
<<<<<<< HEAD
            © {new Date().getFullYear()} A.L Creative Studio
=======
            © {new Date().getFullYear()} A.L Creative Solution
>>>>>>> 8ee6cf7 (work section alter)
          </p>
        </div>
      </footer>
    </div>
  );
}
