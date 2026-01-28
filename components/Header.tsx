
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Utensils, Zap } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Our Story', href: '#about', id: 'about' },
    { name: 'The Menu', href: '#menu', id: 'menu' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Reviews', href: '#reviews', id: 'reviews' },
    { name: 'Visit Us', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className={`bg-[#d32f2f] text-white text-[10px] py-1.5 px-8 flex justify-between items-center font-extrabold tracking-[0.2em] uppercase transition-all ${isScrolled ? 'h-0 py-0 overflow-hidden' : 'h-7'}`}>
        <span>Demopolis, AL • (334) 289-4000</span>
        <span className="hidden sm:block">Every Meal is a Celebration</span>
      </div>

      <div className="mx-4 mt-2">
        <nav className={`container mx-auto px-6 h-20 rounded-2xl border-2 border-[#ff8c00]/20 shadow-xl flex justify-between items-center transition-all ${isScrolled ? 'bg-white/95 backdrop-blur-md scale-95' : 'bg-white'}`}>
          <div className="flex items-center gap-3">
            <div className="bg-[#ff8c00] p-2.5 rounded-xl text-white shadow-lg rotate-3">
              <Utensils size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-stone-900 leading-none tracking-tighter">LA GRAN FIESTA</span>
              <span className="text-[10px] font-black text-[#2e7d32] uppercase tracking-widest mt-0.5">Mexican Kitchen</span>
            </div>
          </div>

          <ul className="hidden lg:flex gap-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`text-[11px] font-black uppercase tracking-widest transition-all relative py-2 ${activeSection === link.id ? 'text-[#ff8c00]' : 'text-stone-400 hover:text-[#d32f2f]'
                    }`}
                >
                  {link.name}
                  {activeSection === link.id && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#ff8c00]"></span>}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="tel:3342894000"
              className="hidden sm:flex items-center gap-2 bg-[#2e7d32] text-white px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#1b5e20] transition-all shadow-md active:scale-95"
            >
              <Phone size={14} /> Order To-Go
            </a>
            <button className="lg:hidden p-2 text-[#d32f2f]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-[#1a1a1a] z-[60] transition-all duration-500 lg:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end p-10">
          <button onClick={() => setIsMenuOpen(false)} className="text-white p-2">
            <X size={32} />
          </button>
        </div>
        <ul className="flex flex-col items-center gap-10 mt-10 px-8 text-center">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="text-4xl font-black text-white uppercase tracking-tighter hover:text-[#ff8c00]"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li className="mt-12 w-full max-w-sm">
            <a href="tel:3342894000" className="flex items-center justify-center gap-4 bg-[#ff8c00] text-white w-full py-6 rounded-2xl text-xl font-black shadow-2xl">
              <Phone size={24} /> Call Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
