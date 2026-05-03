'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Heart, User, Search, Menu, X, ChevronDown, Zap, Tag, Star, Store } from 'lucide-react';
import { useCart } from './CartContext';
import { categories } from '@/data/products';

interface HeaderProps {
  onSearch?: (query: string, category: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const { totalItems } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('Toutes');
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery, selectedCat);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top bar */}
      <div className="bg-[#F37629] text-white text-xs py-1 text-center">
        🚚 Livraison gratuite pour toute commande supérieure à 50 000 FCFA | 🔒 Paiement 100% sécurisé
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="bg-[#F37629] text-white p-1.5 rounded-lg">
            <Store size={22} />
          </div>
          <span className="font-black text-xl text-[#F37629] hidden sm:block">
            Jumi<span className="text-gray-800">Clone</span>
          </span>
        </Link>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex-1 flex items-center border-2 border-[#F37629] rounded-lg overflow-hidden">
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="hidden md:block bg-gray-100 text-gray-700 text-sm px-2 py-2.5 border-r border-gray-300 outline-none cursor-pointer"
          >
            <option>Toutes</option>
            {categories.map((c) => (
              <option key={c.name}>{c.name}</option>
            ))}
          </select>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Que cherchez-vous ?"
            className="flex-1 px-4 py-2.5 text-sm outline-none"
          />
          <button
            type="submit"
            className="bg-[#F37629] text-white px-4 py-2.5 hover:bg-[#D4611A] transition-colors"
          >
            <Search size={18} />
          </button>
        </form>

        {/* Icons */}
        <div className="flex items-center gap-3 shrink-0">
          <button className="hidden sm:flex flex-col items-center text-gray-600 hover:text-[#F37629] transition-colors text-xs gap-0.5">
            <Heart size={20} />
            <span>Favoris</span>
          </button>
          <button className="hidden sm:flex flex-col items-center text-gray-600 hover:text-[#F37629] transition-colors text-xs gap-0.5">
            <User size={20} />
            <span>Compte</span>
          </button>
          <Link href="/cart" className="flex flex-col items-center text-gray-600 hover:text-[#F37629] transition-colors text-xs gap-0.5 relative">
            <div className="relative">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#E53935] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold text-[10px]">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </div>
            <span>Panier</span>
          </Link>
          <button
            className="sm:hidden text-gray-600"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Secondary nav */}
      <nav className="hidden md:block border-t bg-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 text-sm py-2">
          <div className="flex items-center gap-1 font-semibold text-gray-700 hover:text-[#F37629] cursor-pointer">
            <Menu size={16} /> Catégories <ChevronDown size={14} />
          </div>
          <Link href="/" className="flex items-center gap-1 text-[#E53935] font-semibold hover:text-red-700">
            <Zap size={14} /> Ventes Flash
          </Link>
          <Link href="/" className="flex items-center gap-1 text-gray-600 hover:text-[#F37629]">
            <Tag size={14} /> Offres du Jour
          </Link>
          <Link href="/" className="flex items-center gap-1 text-gray-600 hover:text-[#F37629]">
            <Star size={14} /> Top Vendeurs
          </Link>
          <div className="flex-1" />
          {categories.slice(0, 6).map((c) => (
            <span key={c.name} className="text-gray-600 hover:text-[#F37629] cursor-pointer whitespace-nowrap">
              {c.name}
            </span>
          ))}
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-3 flex flex-col gap-3">
            <form onSubmit={(e) => { handleSearch(e); setMobileOpen(false); }} className="flex border border-gray-300 rounded overflow-hidden">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher..."
                className="flex-1 px-3 py-2 text-sm outline-none"
              />
              <button type="submit" className="bg-[#F37629] text-white px-3 py-2">
                <Search size={16} />
              </button>
            </form>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((c) => (
                <button
                  key={c.name}
                  onClick={() => { onSearch?.('', c.name); setMobileOpen(false); }}
                  className="text-left text-sm text-gray-700 hover:text-[#F37629] py-1"
                >
                  {c.icon} {c.name}
                </button>
              ))}
            </div>
            <div className="flex gap-4 pt-2 border-t">
              <button className="flex items-center gap-2 text-sm text-gray-600"><Heart size={16} /> Favoris</button>
              <button className="flex items-center gap-2 text-sm text-gray-600"><User size={16} /> Mon Compte</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
