import React from 'react';
import { Check } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const benefits = [
    "Espaço familiar e altamente instagramável",
    "Atendimento acolhedor e ágil",
    "Cardápio variado para todos os gostos",
    "Memórias que marcam sua equipe"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1100px] mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        
        {/* Image Side */}
        <div className="w-full md:w-1/2 relative">
          <div className="absolute -top-4 -left-4 w-full h-full border-2 border-selva-gold rounded-2xl z-0 hidden md:block"></div>
          <img 
            src="https://static.wixstatic.com/media/1f17f3_25277367fb2d4ee8a9d91ab6b2532581~mv2.webp" 
            alt="Fachada Selva Pizza" 
            className="w-full h-auto rounded-2xl shadow-xl relative z-10 aspect-[4/3] object-cover"
          />
        </div>

        {/* Text Side */}
        <div className="w-full md:w-1/2">
          <span className="text-selva-gold font-bold uppercase tracking-widest text-sm mb-2 block">Experiência Única</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-selva-dark mb-6">
            Por que confraternizar na Selva?
          </h2>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">
            Não somos apenas um restaurante, somos um destino. Aqui, cada detalhe foi pensado para criar conexões verdadeiras. Deixe a preocupação de lado e venha aproveitar o melhor final de ano.
          </p>

          <ul className="space-y-4">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-center gap-3 text-selva-dark font-medium">
                <span className="bg-green-100 text-green-700 p-1 rounded-full">
                  <Check size={16} />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};