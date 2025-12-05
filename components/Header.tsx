import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-selva-dark/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 flex justify-between items-center">
        {/* Logo Image - Always white/bright to contrast with dark hero or dark sticky header */}
        <div className="flex items-center">
          <img 
            src="https://static.wixstatic.com/media/1f17f3_3930e4dea898411e95810ab096731d82~mv2.png" 
            alt="Selva Pizza e Cozinha" 
            className={`w-auto object-contain brightness-0 invert opacity-95 transition-all duration-300 ${
              isScrolled ? 'h-12 md:h-16' : 'h-20 md:h-28'
            }`}
          />
        </div>
        
        <a 
          href="https://wa.me/5527999999999" // Replace with actual number
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:scale-105 hover:shadow-xl ${
            isScrolled 
              ? 'bg-green-600 text-white hover:bg-green-700' 
              : 'bg-selva-gold text-selva-dark hover:bg-white'
          }`}
        >
          <MessageCircle size={18} />
          <span>RESERVAR AGORA</span>
        </a>
      </div>
    </header>
  );
};