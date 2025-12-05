import React from 'react';

// Floating WhatsApp Component defined locally to avoid import errors
const FloatingWhatsApp: React.FC = () => {
  const handleWhatsAppClick = () => {
    // Track 'Contact' event on Facebook Pixel
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Contact');
    }
  };

  return (
    <a
      href="https://api.whatsapp.com/send/?phone=5527988286687&text=Quero+Fazer+uma+Reserva+de+Confraterniza%C3%A7%C3%A3o&type=phone_number&app_absent=0"
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3 rounded-full shadow-2xl hover:bg-[#20bd5a] transition-all duration-300 hover:scale-110 flex items-center justify-center animate-pulse-slow md:hidden"
      aria-label="Fale conosco no WhatsApp"
    >
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
    </a>
  );
};

export default function App() {
  const handleWhatsAppClick = () => {
    // Track 'Contact' event on Facebook Pixel
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Contact');
    }
  };

  return (
    <main className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-selva-dark">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://static.wixstatic.com/media/1f17f3_a338bf6e636b4f248adb3078f1e48f29~mv2.jpg"
          alt="Ambiente Selva Pizza e Cozinha"
          className="w-full h-full object-cover"
        />
        {/* Elegant Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-selva-dark/90 via-selva-green/80 to-selva-dark/95 backdrop-blur-[1px]"></div>
      </div>

      {/* Subtle Texture Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-5 pointer-events-none" 
        style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}
      ></div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[640px] mx-auto px-6 text-center flex flex-col items-center justify-center h-full py-12">
        
        {/* Logo */}
        <div className="mb-8 md:mb-12 animate-fade-in-down" style={{ animationDelay: '0.1s' }}>
          <img
            src="https://static.wixstatic.com/media/1f17f3_3930e4dea898411e95810ab096731d82~mv2.png"
            alt="Selva Pizza e Cozinha"
            className="w-40 md:w-56 h-auto object-contain brightness-0 invert opacity-95 drop-shadow-2xl"
          />
        </div>

        {/* Main Title - Changed animation to fade-in-down */}
        <h1 className="font-serif text-3xl md:text-5xl text-white font-bold leading-tight mb-6 drop-shadow-lg animate-fade-in-down" style={{ animationDelay: '0.3s' }}>
          Confraternizações de Final de Ano 2025 na <span className="text-selva-gold italic">Selva Pizza e Cozinha</span>
        </h1>

        {/* Subtitle */}
        <p className="font-sans text-gray-200 text-lg md:text-xl font-light leading-relaxed mb-10 drop-shadow-md max-w-md mx-auto animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          Um ambiente temático, aconchegante e perfeito para reunir sua equipe, família ou amigos neste final de ano.
        </p>

        {/* CTA Button */}
        <div className="w-full flex justify-center animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          <a
            href="https://api.whatsapp.com/send/?phone=5527988286687&text=Quero+Fazer+uma+Reserva+de+Confraterniza%C3%A7%C3%A3o&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="group relative flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebc57] text-white px-8 py-4 rounded-full font-bold text-lg md:text-xl transition-all duration-300 shadow-xl hover:shadow-[#25D366]/30 hover:-translate-y-1 w-full md:w-auto min-w-[320px]"
          >
            {/* Official WhatsApp SVG */}
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 md:w-7 md:h-7 fill-white"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            <span>Falar com a Selva pelo WhatsApp</span>
            
            {/* Gentle shimmer effect on button */}
            <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
        </div>
      </div>
      
      {/* Floating WhatsApp for Mobile (Inlined Component) */}
      <FloatingWhatsApp />
    </main>
  );
}