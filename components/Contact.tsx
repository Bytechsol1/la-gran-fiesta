
import React from 'react';
import { Phone, MapPin, Clock, ExternalLink, Calendar } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-[#1a1a1a] text-white overflow-hidden relative">
      <div className="talavera-bg absolute inset-0 opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-stretch">
          <div className="lg:w-1/2 flex flex-col">
            <span className="text-[#ff8c00] font-black uppercase tracking-[0.4em] text-xs mb-8 block">Visit Us</span>
            <h2 className="text-6xl md:text-8xl font-black text-white mb-14 tracking-tighter uppercase leading-[0.85]">Join The <br /><span className="text-[#2e7d32] font-accent capitalize tracking-normal leading-none">Gran Fiesta.</span></h2>

            <div className="grid sm:grid-cols-2 gap-12 mb-16">
              <div className="flex flex-col items-start gap-6 group">
                <div className="bg-white/10 p-6 rounded-3xl text-[#ff8c00] h-fit border border-white/10 shadow-xl transition-all group-hover:bg-[#ff8c00] group-hover:text-white">
                  <MapPin size={32} />
                </div>
                <div>
                  <h4 className="font-black text-white mb-3 uppercase text-[10px] tracking-widest">Address</h4>
                  <p className="text-stone-300 text-xl leading-relaxed font-bold italic">951 US Hwy 80 W<br />Demopolis, AL 36732</p>
                  <a href="https://maps.google.com/?q=La+Gran+Fiesta+Demopolis+AL" target="_blank" rel="noopener noreferrer" className="text-[#2e7d32] text-[11px] font-black uppercase tracking-widest mt-6 flex items-center gap-3 hover:underline">Get Directions <ExternalLink size={16} /></a>
                </div>
              </div>

              <div className="flex flex-col items-start gap-6 group">
                <div className="bg-white/10 p-6 rounded-3xl text-[#2e7d32] h-fit border border-white/10 shadow-xl transition-all group-hover:bg-[#2e7d32] group-hover:text-white">
                  <Phone size={32} />
                </div>
                <div>
                  <h4 className="font-black text-white mb-3 uppercase text-[10px] tracking-widest">Call To Order</h4>
                  <a href="tel:3342894000" className="text-white text-3xl font-black block hover:text-[#ff8c00] transition-colors tracking-tighter leading-none mb-2">(334) 289-4000</a>
                  <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest mt-3 italic">Perfect for Take-Out & Groups</p>
                </div>
              </div>
            </div>

            <div className="bg-white text-stone-900 p-16 rounded-[4rem] shadow-2xl relative overflow-hidden mt-auto border-b-[12px] border-[#d32f2f]">
              <h4 className="text-3xl font-black mb-12 uppercase tracking-tight flex items-center gap-5">
                <Clock size={40} className="text-[#ff8c00]" /> Kitchen Hours
              </h4>
              <div className="space-y-6">
                {[
                  { day: 'Mon - Thu', hours: '11:00 AM - 9:00 PM' },
                  { day: 'Fri - Sat', hours: '11:00 AM - 10:00 PM' },
                  { day: 'Sunday', hours: '11:00 AM - 9:00 PM' }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center py-4 border-b border-stone-100 last:border-0">
                    <span className="font-black text-stone-400 uppercase tracking-widest text-[11px]">{item.day}</span>
                    <span className="font-black text-xl tracking-tighter">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 h-[500px] lg:h-auto">
            <div className="h-full rounded-[4rem] overflow-hidden shadow-2xl relative border-[12px] border-white/10 transition-all duration-1000 group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13472.456!2d-87.842!3d32.515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x888f4c17296064d1%3A0xc6226fd845f77891!2sLa%20Gran%20Fiesta!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="La Gran Fiesta Location"
                className="w-full h-full grayscale invert opacity-70 group-hover:grayscale-0 group-hover:invert-0 group-hover:opacity-100 transition-all duration-1000"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
