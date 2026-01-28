
import React from 'react';
import { Heart, Home, Star, Users, Music } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-48 bg-[#fffaf0] overflow-hidden relative">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="flex-1 text-center lg:text-left">
            <span className="text-[#d32f2f] font-black uppercase tracking-[0.4em] text-xs mb-8 block">Authentic Roots</span>
            <h2 className="text-6xl md:text-8xl font-black text-stone-900 mb-10 tracking-tighter uppercase leading-[0.85]">The Heart <br />Of <span className="text-[#2e7d32] font-accent capitalize tracking-normal leading-none">Demopolis.</span></h2>
            <p className="text-stone-500 text-xl md:text-2xl mb-12 font-bold leading-relaxed italic">
              "La Gran Fiesta isn't just a restaurant; it's a piece of our heritage shared with our Alabama family."
            </p>
            <p className="text-stone-400 text-lg mb-16 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
              Since opening our doors, La Gran Fiesta has been dedicated to bringing the true spirit of Mexico to Demopolis. We believe in big flavors, warm hospitality, and the kind of atmosphere where every guest feels like kin. Our salsas are made at the crack of dawn, and our marinades are family secrets guarded for generations.
            </p>

            <div className="grid sm:grid-cols-2 gap-10">
              <div className="flex items-start gap-4">
                <div className="bg-white p-4 rounded-2xl text-[#d32f2f] shadow-lg border border-[#d32f2f]/10">
                  <Heart size={28} />
                </div>
                <div>
                  <h4 className="font-black text-stone-900 text-base uppercase mb-2">Passion for Food</h4>
                  <p className="text-sm text-stone-400 font-medium">Every ingredient is chosen for its quality and freshness.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white p-4 rounded-2xl text-[#ff8c00] shadow-lg border border-[#ff8c00]/10">
                  <Music size={28} />
                </div>
                <div>
                  <h4 className="font-black text-stone-900 text-base uppercase mb-2">Vibrant Vibe</h4>
                  <p className="text-sm text-stone-400 font-medium">A festive atmosphere perfect for families and celebrations.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 relative w-full">
            <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] rotate-2 group">
              <img
                src="https://images.unsplash.com/photo-1512132411229-c30391241dd8?auto=format&fit=crop&q=80&w=1200"
                alt="La Gran Fiesta Authentic Food"
                className="w-full h-full object-cover aspect-[4/5] transition-transform duration-[10s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            {/* Retro Badge Floating */}
            <div className="absolute -bottom-10 -right-10 bg-[#ff8c00] text-white p-10 rounded-full shadow-2xl z-20 border-8 border-white animate-bounce-slow">
              <Users size={40} className="mb-2 mx-auto" strokeWidth={2.5} />
              <h4 className="text-xl font-black uppercase text-center leading-none">Mi Casa <br /> Su Casa</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
