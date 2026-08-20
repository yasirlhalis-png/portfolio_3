import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative py-24 bg-slate-950 text-white min-h-[70vh] flex flex-col justify-center items-center overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950 -z-10"></div>

      <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
        Hi, I'm Yasir
      </h1>
      
      <p className="text-2xl md:text-3xl text-slate-300 font-light mb-4">
        Transforming Raw Data into <span className="font-semibold text-white">Actionable Insights</span>
      </p>
      
      <div className="flex flex-wrap justify-center gap-3 mt-4 text-slate-400 text-sm md:text-base uppercase tracking-widest">
        <span>Excel</span> • <span>SQL</span> • <span>Python</span> • <span>Pandas</span> • <span>Visualization</span>
      </div>

      <div className="flex gap-4 mt-10">
        <Link 
          to="/projects" 
          className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-bold transition-all duration-300 shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_30px_rgba(79,70,229,0.6)]"
        >
          View My Work
        </Link>
        <Link 
          to="/contact" 
          className="px-8 py-4 bg-transparent border border-slate-600 hover:border-indigo-400 hover:bg-indigo-950/30 rounded-lg font-bold transition-all duration-300"
        >
          Contact Me
        </Link>
      </div>
    </section>
  );
};

export default Hero;