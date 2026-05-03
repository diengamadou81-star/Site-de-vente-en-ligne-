'use client';
import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Zap, ShoppingCart, Star } from 'lucide-react';
import Link from 'next/link';
import { products, formatPrice } from '@/data/products';
import { useCart } from './CartContext';

const flashProducts = products.filter((p) => p.discount >= 20).slice(0, 6);

function useCountdown() {
  const getNext24h = () => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(end.getHours() + 24, 0, 0, 0);
    return end;
  };

  const endRef = useRef<Date>(getNext24h());
  const [time, setTime] = useState({ h: 23, m: 59, s: 59 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, endRef.current.getTime() - Date.now());
      if (diff === 0) {
        endRef.current = getNext24h();
      }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTime({ h, m, s });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function FlashSale() {
  const { addToCart } = useCart();
  const { h, m, s } = useCountdown();
  const [startIdx, setStartIdx] = useState(0);
  const visible = 2;

  const pad = (n: number) => String(n).padStart(2, '0');

  const prev = () => setStartIdx(Math.max(0, startIdx - 1));
  const next = () => setStartIdx(Math.min(flashProducts.length - visible, startIdx + 1));

  return (
    <section className="bg-white rounded-xl overflow-hidden shadow-sm">
      {/* Header */}
      <div className="bg-[#F37629] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white font-black text-lg">
          <Zap size={20} fill="white" />
          VENTES FLASH
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/80 text-sm">Se termine dans :</span>
          <div className="flex gap-1">
            {[pad(h), pad(m), pad(s)].map((val, i) => (
              <span key={i} className="flex items-center gap-1">
                <span className="bg-gray-900 text-white font-mono font-bold text-sm px-2 py-1 rounded">
                  {val}
                </span>
                {i < 2 && <span className="text-white font-bold">:</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="p-4 relative">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {flashProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group flex flex-col border border-gray-100 rounded-lg overflow-hidden hover:border-[#F37629] transition-colors"
            >
              <div className="relative aspect-square bg-gray-50 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-1.5 left-1.5 bg-[#E53935] text-white text-[10px] font-black px-1.5 py-0.5 rounded">
                  -{product.discount}%
                </span>
              </div>
              <div className="p-2">
                <p className="text-xs text-gray-700 line-clamp-2 mb-1">{product.name}</p>
                <div className="flex items-center gap-0.5 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={9} className={i < Math.floor(product.rating) ? 'text-[#F37629] fill-[#F37629]' : 'text-gray-200'} />
                  ))}
                </div>
                <div className="text-[#F37629] font-bold text-xs">{formatPrice(product.price)}</div>
                <div className="text-gray-400 text-[10px] line-through">{formatPrice(product.originalPrice)}</div>
                <button
                  onClick={(e) => { e.preventDefault(); addToCart(product); }}
                  className="mt-2 w-full bg-[#F37629] text-white text-xs py-1.5 rounded hover:bg-[#D4611A] transition-colors flex items-center justify-center gap-1"
                >
                  <ShoppingCart size={10} /> Ajouter
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
