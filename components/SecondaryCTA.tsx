import React from 'react';
import { MessageCircle } from 'lucide-react';

export const SecondaryCTA: React.FC = () => {
  return (
    <section className="py-24 bg-white text-center">
      <div className="max-w-[800px] mx-auto px-4">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-selva-dark mb-8">
          Garanta a data perfeita para sua celebração
        </h2>
        <p className="text-gray-600 mb-10">
          As datas de dezembro costumam esgotar rapidamente. <br/>
          Clique abaixo e verifique a disponibilidade com nossa equipe.
        </p>
        
        <a 
          href="https://wa.me/5527999999999" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl hover:-translate-y-1 hover:shadow-2xl"
        >
          <MessageCircle className="w-7 h-7" />
          <span>Falar com a Selva Pelo WhatsApp</span>
        </a>
      </div>
    </section>
  );
};