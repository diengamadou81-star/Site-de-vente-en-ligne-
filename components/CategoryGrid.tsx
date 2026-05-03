'use client';
import { categories } from '@/data/products';

interface CategoryGridProps {
  onSelect?: (category: string) => void;
  active?: string;
}

export default function CategoryGrid({ onSelect, active }: CategoryGridProps) {
  return (
    <section className="bg-white rounded-xl p-4 shadow-sm">
      <h2 className="font-bold text-gray-800 text-lg mb-3">Catégories</h2>
      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
        <button
          onClick={() => onSelect?.('Toutes')}
          className={`flex flex-col items-center gap-1 min-w-[72px] p-3 rounded-xl transition-colors ${
            active === 'Toutes' || !active
              ? 'bg-[#F37629] text-white'
              : 'bg-gray-50 text-gray-700 hover:bg-orange-50 hover:text-[#F37629]'
          }`}
        >
          <span className="text-2xl">🛍️</span>
          <span className="text-xs font-medium whitespace-nowrap">Toutes</span>
        </button>
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => onSelect?.(cat.name)}
            className={`flex flex-col items-center gap-1 min-w-[72px] p-3 rounded-xl transition-colors ${
              active === cat.name
                ? 'bg-[#F37629] text-white'
                : 'bg-gray-50 text-gray-700 hover:bg-orange-50 hover:text-[#F37629]'
            }`}
          >
            <span className="text-2xl">{cat.icon}</span>
            <span className="text-xs font-medium whitespace-nowrap">{cat.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
