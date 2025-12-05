import React from 'react';
import { MessageCircle, ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://static.wixstatic.com/media/1f17f3_a338bf6e636b4f248adb3078f1e48f29~mv2.jpg" 
          alt="Ambiente Selva Pizza" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-selva-dark/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1100px] mx-auto px-4 text-center flex flex-col items-center">
        <span className="text-selva-gold font-bold tracking-[0.2em] text-sm md:text-base uppercase mb-4 animate-fade-in-up">
          Confraternizações 2024
        </span>
        
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white font-bold leading-tight mb-6 drop-shadow-lg">
          Celebre momentos únicos na <span className="text-selva-gold italic">Selva</span>
        </h1>
        
        <p className="font-sans text-gray-200 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-light">
          Um ambiente temático, acolhedor e perfeito para reunir sua equipe, sua família ou seus amigos neste final de ano.
        </p>
        
        <a 
          href="https://wa.me/5527999999999" 
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-green-500/30 transform hover:-translate-y-1"
        >
          <MessageCircle className="w-6 h-6" />
          <span>Chamar no WhatsApp</span>
        </a>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/50 animate-bounce">
        <ArrowDown size={32} />
      </div>
    </section>
  );
};