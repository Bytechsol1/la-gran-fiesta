
import React from 'react';
import { ChevronRight, Flame, Music } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden bg-stone-900">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1920)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-8 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-8 bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 shadow-2xl">
            <Flame size={18} className="text-[#ff8c00]" />
            <span className="text-white font-black uppercase tracking-[0.3em] text-[11px]">Best Mexican in Marengo County</span>
            <Music size={18} className="text-[#2e7d32]" />
          </div>

          <h1 className="text-7xl md:text-[10rem] font-black mb-8 leading-[0.85] tracking-tighter text-white uppercase drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            Authentic <br />
            <span className="text-[#ff8c00] font-accent capitalize tracking-normal leading-tight block -mt-4">Fiesta.</span>
          </h1>

          <p className="text-lg md:text-2xl mb-12 text-stone-200 leading-relaxed font-bold max-w-2xl mx-auto drop-shadow-md">
            The heart of Demopolis beats with the spice of Mexico. From sizzling fajitas to our signature top-shelf margaritas.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="#menu"
              className="bg-[#d32f2f] text-white px-14 py-6 rounded-full font-black uppercase tracking-widest text-xs transition-all shadow-2xl hover:bg-[#b71c1c] hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            >
              Explore Menu <ChevronRight size={18} />
            </a>
            <a
              href="#contact"
              className="bg-[#ff8c00] text-white px-14 py-6 rounded-full font-black uppercase tracking-widest text-xs transition-all shadow-2xl hover:bg-[#f57c00] hover:scale-105 active:scale-95"
            >
              Find Us In Demopolis
            </a>
          </div>

          <div className="mt-20 flex justify-center gap-12 text-white/50">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-white">4.7</span>
              <span className="text-[9px] uppercase tracking-[0.2em] font-black">Google Rating</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-white">100%</span>
              <span className="text-[9px] uppercase tracking-[0.2em] font-black">Family Owned</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-white">Daily</span>
              <span className="text-[9px] uppercase tracking-[0.2em] font-black">Fresh Salsas</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Floating Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-[#2e7d32]/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-[#ff8c00]/20 rounded-full blur-3xl animate-pulse delay-700"></div>
    </div>
  );
};

export default Hero;
