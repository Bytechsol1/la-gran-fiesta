import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Utensils, Star, Heart } from 'lucide-react';
import tacosImage from '../src/assets/tacos.jpg';
import chickenRiceImage from '../src/assets/chicken_rice.jpg';

const spotlightImages = [
  {
    src: tacosImage,
    title: 'Street Taco Fiesta',
    subtitle: 'Traditionally Prepared',
    desc: 'Hand-pressed tortillas filled with marinated meats, fresh cilantro, and onions.',
    accent: '#ff8c00'
  },
  {
    src: chickenRiceImage,
    title: 'Arroz con Pollo',
    subtitle: 'Chef\'s Special',
    desc: 'Tender chicken served over a bed of savory Mexican rice with grilled vegetables.',
    accent: '#2e7d32'
  },
  {
    src: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&q=80&w=1200',
    title: 'Signature Sopes',
    subtitle: 'Authentic Flavor',
    desc: 'Thick corn cakes topped with refried beans, meat, and fresh queso fresco.',
    accent: '#d32f2f'
  },
  {
    src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200',
    title: 'Gold Margarita',
    subtitle: 'From The Cantina',
    desc: 'Premium tequila, fresh lime juice, and a splash of organic agave nectar.',
    accent: '#ff8c00'
  }
];

const Gallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % spotlightImages.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + spotlightImages.length) % spotlightImages.length);

  return (
    <section id="gallery" className="py-24 md:py-40 bg-[#1a1a1a] overflow-hidden relative">
      <div className="absolute inset-0 opacity-5 mexican-pattern"></div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">

          {/* Text Content */}
          <div className="lg:w-2/5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-6 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
              <Star size={14} className="text-[#ff8c00]" fill="currentColor" />
              <span className="text-white/60 text-[10px] uppercase font-black tracking-[0.2em]">Chef's Selection</span>
            </div>

            <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.85]">
              Flavor <br />
              <span className="text-[#ff8c00]">Spotlight.</span>
            </h2>

            <div className="relative mb-12 h-40">
              {spotlightImages.map((item, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-all duration-700 transform ${idx === activeIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}
                >
                  <span className="text-[#2e7d32] font-accent text-3xl mb-4 block">{item.subtitle}</span>
                  <h3 className="text-4xl font-black text-white mb-4 uppercase tracking-tight">{item.title}</h3>
                  <p className="text-stone-400 text-lg leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-4 justify-center lg:justify-start">
              <button
                onClick={prevSlide}
                className="bg-white/5 hover:bg-white/10 text-white p-5 rounded-full transition-all border border-white/10 active:scale-90"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextSlide}
                className="bg-[#ff8c00] text-white p-5 rounded-full transition-all shadow-xl shadow-[#ff8c00]/20 hover:scale-110 active:scale-90"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Visual Showcase */}
          <div className="lg:w-3/5 relative w-full aspect-square md:aspect-[4/3] group">
            <div className="absolute inset-0 bg-stone-800 rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white/5">
              {spotlightImages.map((item, idx) => (
                <img
                  key={idx}
                  src={item.src}
                  alt={item.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${idx === activeIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-10 -right-10 md:right-10 bg-white p-10 rounded-[3rem] shadow-2xl z-20 border-b-[8px] border-[#2e7d32] animate-float">
              <div className="flex items-center gap-4 mb-3">
                <Heart size={24} className="text-[#d32f2f]" fill="currentColor" />
                <span className="text-stone-900 font-black text-2xl">98%</span>
              </div>
              <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest text-center">Guest Love</p>
            </div>

            {/* Indicator Dots */}
            <div className="absolute bottom-10 left-10 flex gap-2">
              {spotlightImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-500 ${idx === activeIndex ? 'w-12 bg-[#ff8c00]' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Gallery;
