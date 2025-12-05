import React from 'react';
import { Briefcase } from 'lucide-react';

export const Corporate: React.FC = () => {
  return (
    <section className="w-full bg-selva-green text-white py-24 relative overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm">
          <Briefcase className="text-selva-gold w-8 h-8" />
        </div>
        
        <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
          Para Empresas & Times
        </h2>
        
        <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-light mb-8 max-w-2xl mx-auto">
          "Se você busca um local organizado, bonito e acolhedor para encerrar o ano com sua equipe, a Selva oferece a estrutura perfeita para o seu momento."
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 text-sm font-bold tracking-wide text-selva-gold uppercase">
          <span className="bg-black/20 px-4 py-2 rounded-lg">✓ Comandas Individuais</span>
          <span className="bg-black/20 px-4 py-2 rounded-lg">✓ Áreas Reservadas</span>
          <span className="bg-black/20 px-4 py-2 rounded-lg">✓ Pacotes Personalizados</span>
        </div>
      </div>
    </section>
  );
};