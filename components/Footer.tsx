
import React from 'react';
import { Facebook, Instagram, Utensils, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#fffaf0] pt-24 pb-12 overflow-hidden relative border-t-2 border-[#ff8c00]/10">
      <div className="container mx-auto px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-[#ff8c00] p-2.5 rounded-xl shadow-lg rotate-3">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="text-2xl font-black text-stone-900 leading-none tracking-tighter">LA GRAN FIESTA</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed font-bold mb-8">
              Authentic Mexican flavors served with passion in Demopolis, AL. Experience the heart of Mexico.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="bg-white p-4 rounded-2xl text-[#d32f2f] hover:text-white hover:bg-[#d32f2f] transition-all shadow-md">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black text-[10px] uppercase tracking-widest mb-8 text-[#ff8c00]">Explore</h4>
            <ul className="space-y-4 text-xs font-black text-stone-500 uppercase tracking-widest">
              <li><a href="#menu" className="hover:text-[#d32f2f] transition-colors">Our Menu</a></li>
              <li><a href="#gallery" className="hover:text-[#d32f2f] transition-colors">Gallery</a></li>
              <li><a href="#reviews" className="hover:text-[#d32f2f] transition-colors">Reviews</a></li>
              <li><a href="#contact" className="hover:text-[#d32f2f] transition-colors">Find Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-[10px] uppercase tracking-widest mb-8 text-[#2e7d32]">Local Info</h4>
            <ul className="space-y-4 text-xs font-black text-stone-500 uppercase tracking-widest">
              <li>(334) 289-4000</li>
              <li>951 US Hwy 80 W</li>
              <li>Demopolis, AL 36732</li>
              <li>Open 7 Days</li>
            </ul>
          </div>

          <div className="bg-stone-900 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group border-t-8 border-[#2e7d32]">
            <h4 className="font-black text-xl mb-4 uppercase tracking-tight text-white">Fiesta Club</h4>
            <p className="text-[10px] text-stone-400 mb-6 leading-relaxed font-black uppercase tracking-widest">Get exclusive access to secret specials and fiesta news.</p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-white/10 border-white/10 rounded-xl px-4 py-4 text-xs font-black text-white focus:ring-2 focus:ring-[#ff8c00] outline-none w-full"
              />
              <button className="bg-[#ff8c00] text-white px-4 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl hover:bg-[#d32f2f]">
                Sign Me Up
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest italic">© 2024 La Gran Fiesta Mexican Kitchen. Demopolis, AL.</p>
          <div className="flex items-center gap-3 text-stone-300">
            <Heart size={18} className="text-[#d32f2f]" fill="currentColor" />
            <span className="text-[10px] font-black uppercase tracking-widest">Hecho en Alabama</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
