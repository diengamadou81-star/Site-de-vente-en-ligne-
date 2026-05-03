'use client';
import { useState, useMemo } from 'react';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import CategoryGrid from '@/components/CategoryGrid';
import ProductGrid from '@/components/ProductGrid';
import FlashSale from '@/components/FlashSale';
import { products } from '@/data/products';
import { Package, Shield, RotateCcw, Headphones } from 'lucide-react';

const trustItems = [
  { icon: Package, title: "Livraison Rapide", desc: "Livraison en 24-72h partout en Afrique de l'Ouest" },
  { icon: Shield, title: "Paiement Sécurisé", desc: "Mobile Money, carte bancaire et paiement à la livraison" },
  { icon: RotateCcw, title: "Retours Faciles", desc: "15 jours pour retourner tout article non satisfaisant" },
  { icon: Headphones, title: "Support 24/7", desc: "Notre équipe vous répond à tout moment" },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Toutes');

  const handleSearch = (query: string, category: string) => {
    setSearchQuery(query);
    setActiveCategory(category === 'Toutes' ? 'Toutes' : category);
  };

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat);
    setSearchQuery('');
  };

  const filtered = useMemo(() => {
    let result = products;
    if (activeCategory && activeCategory !== 'Toutes') {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [searchQuery, activeCategory]);

  const featured = filtered.slice(0, 12);
  const bestSellers = products.filter((p) => p.badge === 'TOP VENTE');

  return (
    <>
      <Header onSearch={handleSearch} />
      <main className="max-w-7xl mx-auto px-4 py-4 space-y-6">
        {/* Hero */}
        <HeroBanner />

        {/* Categories */}
        <CategoryGrid onSelect={handleCategorySelect} active={activeCategory} />

        {/* Flash Sale */}
        <FlashSale />

        {/* Promo banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-xl p-6 text-white flex items-center justify-between overflow-hidden relative">
            <div>
              <p className="text-xs font-semibold opacity-80 uppercase tracking-wider">Offre spéciale</p>
              <h3 className="text-xl font-black mt-1">Smartphones<br />à partir de</h3>
              <p className="text-3xl font-black text-yellow-300">45 000 FCFA</p>
              <button className="mt-3 bg-white text-purple-700 text-sm font-bold px-4 py-2 rounded-lg hover:bg-purple-50">
                Voir les offres
              </button>
            </div>
            <div className="text-7xl opacity-20 absolute right-4 top-1/2 -translate-y-1/2">📱</div>
          </div>
          <div className="bg-gradient-to-r from-[#F37629] to-red-500 rounded-xl p-6 text-white flex items-center justify-between overflow-hidden relative">
            <div>
              <p className="text-xs font-semibold opacity-80 uppercase tracking-wider">Mode & Style</p>
              <h3 className="text-xl font-black mt-1">Collections<br />Africaines</h3>
              <p className="text-sm opacity-90 mt-1">Ankara, Dashiki & tendances</p>
              <button className="mt-3 bg-white text-[#F37629] text-sm font-bold px-4 py-2 rounded-lg hover:bg-orange-50">
                Explorer
              </button>
            </div>
            <div className="text-7xl opacity-20 absolute right-4 top-1/2 -translate-y-1/2">👗</div>
          </div>
        </div>

        {/* Products */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <ProductGrid
            products={featured}
            title={
              searchQuery
                ? `Résultats pour "${searchQuery}" (${filtered.length})`
                : activeCategory !== 'Toutes'
                ? `${activeCategory} (${filtered.length} produits)`
                : '🔥 Produits en Vedette'
            }
          />
          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-lg font-semibold">Aucun produit trouvé</p>
              <p className="text-sm">Essayez d'autres mots-clés ou une autre catégorie</p>
            </div>
          )}
        </div>

        {/* Best sellers */}
        {bestSellers.length > 0 && !searchQuery && activeCategory === 'Toutes' && (
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <ProductGrid products={bestSellers} title="⭐ Meilleures Ventes" />
          </div>
        )}

        {/* Trust section */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-center text-xl font-bold text-gray-800 mb-6">Pourquoi choisir JumiClone ?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustItems.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center text-center gap-3">
                <div className="bg-[#FFF3EC] p-4 rounded-full">
                  <Icon size={24} className="text-[#F37629]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-sm">{title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
