import React from 'react';
import { Palmtree, Users, UtensilsCrossed } from 'lucide-react';

const Card = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-selva-gold hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center group">
    <div className="w-16 h-16 bg-selva-light rounded-full flex items-center justify-center mb-6 group-hover:bg-selva-green/10 transition-colors">
      <Icon className="w-8 h-8 text-selva-green" />
    </div>
    <h3 className="font-serif text-2xl font-bold text-selva-dark mb-4">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

export const Benefits: React.FC = () => {
  return (
    <section className="py-20 bg-selva-light relative">
      {/* Decorative leaf texture simplified */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-5 pointer-events-none">
         <div className="absolute -left-20 top-20 w-64 h-64 bg-green-900 rounded-full blur-3xl"></div>
         <div className="absolute -right-20 bottom-20 w-64 h-64 bg-selva-gold rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-[1100px] mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card 
            icon={Palmtree}
            title="Ambiente Temático"
            description="Uma selva encantadora com decoração única que transporta seus convidados para uma experiência imersiva."
          />
          <Card 
            icon={Users}
            title="Espaço para Equipes"
            description="Conforto, organização e estrutura completa para receber pequenos e grandes grupos com privacidade."
          />
          <Card 
            icon={UtensilsCrossed}
            title="Gastronomia Premium"
            description="Pizzas artesanais, pratos executivos e uma experiência gastronômica impecável para todos os gostos."
          />
        </div>
      </div>
    </section>
  );
};