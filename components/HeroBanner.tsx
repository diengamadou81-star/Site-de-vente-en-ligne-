'use client';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: "Électronique à Prix Choc",
    subtitle: "Jusqu'à -40% sur les smartphones, laptops et accessoires",
    cta: "Découvrir les offres",
    bg: "from-orange-500 to-orange-700",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&q=80",
    badge: "MÉGA PROMO",
  },
  {
    id: 2,
    title: "Mode Africaine & Internationale",
    subtitle: "Les dernières tendances pour hommes, femmes et enfants",
    cta: "Explorer la mode",
    bg: "from-purple-600 to-pink-600",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
    badge: "NOUVELLE COLLECTION",
  },
  {
    id: 3,
    title: "Maison & Décoration",
    subtitle: "Transformez votre intérieur avec nos produits tendance",
    cta: "Voir les produits",
    bg: "from-teal-500 to-green-600",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    badge: "TOP VENDEURS",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <div className="relative overflow-hidden rounded-xl h-56 sm:h-72 md:h-80">
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 bg-gradient-to-r ${slide.bg} flex items-center ${i === current ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          <div className="flex-1 px-8 md:px-12 text-white">
            <span className="inline-block bg-white/20 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
              {slide.badge}
            </span>
            <h2 className="text-2xl md:text-4xl font-black mb-2 leading-tight">{slide.title}</h2>
            <p className="text-sm md:text-base opacity-90 mb-4 max-w-xs">{slide.subtitle}</p>
            <button className="bg-white text-[#F37629] font-bold px-6 py-2 rounded-lg hover:bg-orange-50 transition-colors text-sm shadow-lg">
              {slide.cta} →
            </button>
          </div>
          <div className="hidden md:block w-64 h-full relative overflow-hidden">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/20" />
          </div>
        </div>
      ))}

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur text-white p-1.5 rounded-full hover:bg-white/40 transition-colors"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur text-white p-1.5 rounded-full hover:bg-white/40 transition-colors"
      >
        <ChevronRight size={18} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
}
