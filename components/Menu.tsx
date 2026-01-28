
import React, { useState } from 'react';
import { Star, Flame, GlassWater, Utensils, Zap, Award } from 'lucide-react';

const mainDishes = [
  { 
    name: 'Sizzling Fajitas Jalisco', 
    desc: 'Tender steak, shrimp, and chicken strips grilled with sautéed onions and bell peppers. Served with rice, beans, and warm tortillas.', 
    price: '$18.95', 
    img: 'https://images.unsplash.com/photo-1541518763531-4430e54859ac?auto=format&fit=crop&q=80&w=600',
    tag: 'House Special'
  },
  { 
    name: 'Tacos Al Pastor', 
    desc: 'Three corn tortillas filled with marinated pork, pineapple, cilantro, and onions. Served with our spicy verde sauce.', 
    price: '$13.50', 
    img: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&q=80&w=600',
    tag: 'Popular'
  },
  { 
    name: 'Enchiladas Supremas', 
    desc: 'Four enchiladas: one beef, one chicken, one cheese, and one bean. Topped with lettuce, sour cream, and tomatoes.', 
    price: '$14.25', 
    img: 'https://images.unsplash.com/photo-1614030424754-24d0617304e2?auto=format&fit=crop&q=80&w=600'
  },
  { 
    name: 'Chiles Rellenos', 
    desc: 'Poblano peppers stuffed with cheese and dipped in egg batter. Fried to perfection and topped with ranchero sauce.', 
    price: '$15.95', 
    img: 'https://images.unsplash.com/photo-1582234372722-50d7ccc30e50?auto=format&fit=crop&q=80&w=600' 
  },
];

const cantinaItems = [
  { 
    name: 'Gran Fiesta Margarita', 
    desc: 'Our house signature. Premium tequila, triple sec, and fresh-squeezed lime juice. Salted or sugared rim.', 
    price: '$8.50', 
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=600',
    tag: 'Top Shelf'
  },
  { 
    name: 'Michelada Tradicional', 
    desc: 'Spicy and refreshing. Your choice of Mexican beer mixed with lime, tomato juice, and house spices.', 
    price: '$7.00', 
    img: 'https://images.unsplash.com/photo-1563223552-30d01fda3ead?auto=format&fit=crop&q=80&w=600'
  },
  { 
    name: 'Skinny Mango Marg', 
    desc: 'Fresh mango purée, silver tequila, agave nectar, and a touch of tajin for that perfect kick.', 
    price: '$9.25', 
    img: 'https://images.unsplash.com/photo-1623428454614-abaf00244e52?auto=format&fit=crop&q=80&w=600' 
  },
];

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="talavera-bg absolute inset-0 pointer-events-none"></div>
      
      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <span className="bg-[#2e7d32] text-white px-6 py-2 rounded-full font-black uppercase tracking-[0.4em] text-[10px] mb-8 shadow-xl">The Flavor of Mexico</span>
          <h2 className="text-6xl md:text-8xl font-black text-stone-900 tracking-tighter uppercase mb-6 drop-shadow-sm">Fiesta <span className="text-[#d32f2f]">Menu.</span></h2>
          <p className="text-stone-500 text-xl font-bold max-w-2xl">From Grandma's recipes to modern Mexican delights. Prepared fresh every single day.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20">
          {/* THE KITCHEN */}
          <div className="space-y-12">
            <div className="flex items-center gap-4 border-b-4 border-[#ff8c00] pb-6 mb-12">
              <div className="bg-[#ff8c00] p-4 rounded-2xl text-white shadow-lg">
                <Utensils size={32} />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tight">From The Grill</h3>
            </div>
            
            <div className="space-y-10">
              {mainDishes.map((item, idx) => (
                <div key={idx} className="group flex flex-col md:flex-row gap-8 bg-white p-6 rounded-[3rem] shadow-xl border border-stone-100 hover:border-[#ff8c00] transition-all duration-500">
                  <div className="md:w-1/3 aspect-square rounded-[2rem] overflow-hidden relative">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    {item.tag && <span className="absolute top-4 left-4 bg-[#d32f2f] text-white text-[8px] font-black uppercase px-3 py-1 rounded-full">{item.tag}</span>}
                  </div>
                  <div className="md:w-2/3 flex flex-col justify-center">
                    <div className="flex justify-between items-baseline mb-3">
                      <h4 className="text-2xl font-black text-stone-900 uppercase leading-none tracking-tight">{item.name}</h4>
                      <span className="text-[#2e7d32] font-black text-xl">{item.price}</span>
                    </div>
                    <p className="text-stone-400 text-sm font-medium leading-relaxed mb-4">{item.desc}</p>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase text-[#ff8c00]">
                      <Flame size={14} /> Traditional Prep
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* THE CANTINA */}
          <div id="cantina" className="space-y-12">
            <div className="flex items-center gap-4 border-b-4 border-[#2e7d32] pb-6 mb-12">
              <div className="bg-[#2e7d32] p-4 rounded-2xl text-white shadow-lg">
                <GlassWater size={32} />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tight">The Cantina</h3>
            </div>
            
            <div className="space-y-10">
              {cantinaItems.map((item, idx) => (
                <div key={idx} className="group flex flex-col md:flex-row gap-8 bg-stone-900 p-6 rounded-[3rem] shadow-xl text-white hover:bg-stone-800 transition-all duration-500">
                  <div className="md:w-1/3 aspect-square rounded-[2rem] overflow-hidden relative">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110" />
                    {item.tag && <span className="absolute top-4 left-4 bg-[#ff8c00] text-white text-[8px] font-black uppercase px-3 py-1 rounded-full">{item.tag}</span>}
                  </div>
                  <div className="md:w-2/3 flex flex-col justify-center">
                    <div className="flex justify-between items-baseline mb-3">
                      <h4 className="text-2xl font-black text-white uppercase leading-none tracking-tight">{item.name}</h4>
                      <span className="text-[#ff8c00] font-black text-xl">{item.price}</span>
                    </div>
                    <p className="text-stone-400 text-sm font-medium leading-relaxed mb-4">{item.desc}</p>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase text-[#2e7d32]">
                      <Zap size={14} /> Hand Shaken
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Specials Card */}
            <div className="bg-[#ff8c00] p-12 rounded-[3.5rem] shadow-2xl mt-12 text-white relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
               <div className="flex items-center gap-4 mb-8">
                 <Award size={40} className="text-white" strokeWidth={2.5} />
                 <h4 className="text-3xl font-black uppercase tracking-tight">Taco Tuesday</h4>
               </div>
               <p className="text-white/90 font-bold text-lg mb-8 italic">Enjoy $2.50 Traditional Tacos all day every Tuesday. Mix and match your favorites!</p>
               <div className="flex justify-between items-center pt-8 border-t border-white/20">
                 <span className="text-[10px] font-black uppercase tracking-widest">Available 11am - 9pm</span>
                 <span className="font-accent text-3xl">Delicioso!</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
