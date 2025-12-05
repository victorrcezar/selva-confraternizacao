import React from 'react';
import { MapPin, Instagram, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-selva-dark text-white pt-20 pb-10">
      <div className="max-w-[1100px] mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Info Column */}
          <div className="space-y-8">
            <div>
              <img 
                src="https://static.wixstatic.com/media/1f17f3_3930e4dea898411e95810ab096731d82~mv2.png" 
                alt="Selva Pizza e Cozinha" 
                className="h-24 md:h-32 w-auto mb-6 brightness-0 invert opacity-90"
              />
              <p className="text-gray-400 text-sm tracking-widest uppercase ml-1">Pizza & Cozinha</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="text-selva-gold mt-1 shrink-0" />
                <p className="text-gray-300">
                  R. Quinze de Novembro, 600<br/>
                  Vila Velha – ES
                </p>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="text-selva-gold mt-1 shrink-0" />
                <p className="text-gray-300">
                  Terça a Domingo<br/>
                  Das 18h às 23:30h
                </p>
              </div>
            </div>

            <a 
              href="https://instagram.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-selva-gold hover:text-white transition-colors border border-selva-gold hover:border-white px-6 py-2 rounded-full text-sm font-bold"
            >
              <Instagram size={18} />
              <span>@selvapizza</span>
            </a>
          </div>

          {/* Map Column */}
          <div className="w-full h-[300px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3741.218559098934!2d-40.28699502497676!3d-20.3325608811492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xb817d23d8544c9%3A0xc33e21815d117d91!2sR.%20Quinze%20de%20Novembro%2C%20600%20-%20Praia%20da%20Costa%2C%20Vila%20Velha%20-%20ES%2C%2029101-050!5e0!3m2!1spt-BR!2sbr!4v1709240000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Selva Pizza"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Selva Pizza e Cozinha. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};