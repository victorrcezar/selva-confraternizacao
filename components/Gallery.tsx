import React from 'react';

const images = [
  "https://static.wixstatic.com/media/1f17f3_3bcce8178a614f678a1741ecd4da9fd9~mv2.webp",
  "https://static.wixstatic.com/media/1f17f3_7d8b1399a98d4a3b825b571f15e79b97~mv2.webp",
  "https://static.wixstatic.com/media/1f17f3_46ecf261c4b74234a70d4bd424237b90~mv2.webp",
  "https://static.wixstatic.com/media/1f17f3_704d78de548c4e9886fad5f2490740a1~mv2.webp",
  "https://static.wixstatic.com/media/1f17f3_92db44140035419893ce2734f841ff76~mv2.jpg",
  "https://static.wixstatic.com/media/1f17f3_0f98c8f8c2a049ab8c68d55964f9d9cf~mv2.jpg",
];

export const Gallery: React.FC = () => {
  return (
    <section className="py-20 bg-selva-light">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-selva-dark mb-4">
            Um Olhar Pela Selva
          </h2>
          <div className="w-20 h-1 bg-selva-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((src, idx) => (
            <div key={idx} className="relative group overflow-hidden rounded-xl aspect-square shadow-md">
              <img 
                src={src} 
                alt={`Galeria Selva ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};