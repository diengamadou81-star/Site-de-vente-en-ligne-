'use client';
import { useState } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ShoppingCart, Zap, Star, Package, Shield, RotateCcw, ChevronRight, Minus, Plus } from 'lucide-react';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import { getProductById, getProductsByCategory, formatPrice, products } from '@/data/products';
import { useCart } from '@/components/CartContext';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(Number(params.id));
  if (!product) notFound();

  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [added, setAdded] = useState(false);

  const similar = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const reviews = [
    { name: "Fatou D.", rating: 5, date: "Il y a 2 jours", comment: "Très satisfaite de mon achat, livraison rapide et produit conforme à la description !" },
    { name: "Moussa K.", rating: 4, date: "Il y a 1 semaine", comment: "Bon rapport qualité-prix. L'emballage était soigné et le produit est exactement comme sur les photos." },
    { name: "Aminata S.", rating: 5, date: "Il y a 2 semaines", comment: "Excellent produit ! Je recommande vivement. Le service client est également très réactif." },
  ];

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-[#F37629]">Accueil</Link>
          <ChevronRight size={12} />
          <span>{product.category}</span>
          <ChevronRight size={12} />
          <span className="text-gray-700 truncate max-w-xs">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-6 bg-white rounded-xl p-4 md:p-6 shadow-sm">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 mb-3">
              <img
                src={product.images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${activeImg === i ? 'border-[#F37629]' : 'border-gray-200'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-4">
            {product.badge && (
              <span className={`self-start text-white text-xs font-bold px-3 py-1 rounded-full ${
                product.badge === 'PROMO' ? 'bg-[#E53935]' :
                product.badge === 'NOUVEAU' ? 'bg-green-600' : 'bg-[#F37629]'
              }`}>
                {product.badge}
              </span>
            )}

            <h1 className="text-xl md:text-2xl font-bold text-gray-800">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'text-[#F37629] fill-[#F37629]' : 'text-gray-300'} />
                ))}
              </div>
              <span className="text-sm text-gray-600 font-medium">{product.rating}</span>
              <span className="text-sm text-gray-400">({product.reviews} avis)</span>
            </div>

            {/* Price */}
            <div className="bg-[#FFF3EC] rounded-xl p-4">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-[#F37629]">{formatPrice(product.price)}</span>
                <span className="text-gray-400 line-through text-lg">{formatPrice(product.originalPrice)}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="bg-[#E53935] text-white text-xs font-bold px-2 py-0.5 rounded">
                  -{product.discount}% de réduction
                </span>
                <span className="text-green-600 text-sm font-medium">
                  Économisez {formatPrice(product.originalPrice - product.price)}
                </span>
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 font-medium">Quantité :</span>
              <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 py-2 font-bold text-gray-800 border-x-2 border-gray-200">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <span className={`text-sm font-medium ${product.inStock ? 'text-green-600' : 'text-red-500'}`}>
                {product.inStock ? '✓ En stock' : '✗ Rupture'}
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAdd}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white transition-all ${
                  added ? 'bg-green-500' : 'bg-[#F37629] hover:bg-[#D4611A]'
                } disabled:opacity-50`}
              >
                <ShoppingCart size={18} />
                {added ? '✓ Ajouté au panier !' : 'Ajouter au panier'}
              </button>
              <Link
                href="/checkout"
                onClick={() => addToCart(product, quantity)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-gray-800 text-white hover:bg-gray-700 transition-colors"
              >
                <Zap size={18} /> Acheter maintenant
              </Link>
            </div>

            {/* Delivery info */}
            <div className="border border-gray-100 rounded-xl p-4 space-y-2">
              {[
                { icon: Package, text: product.price > 50000 ? 'Livraison GRATUITE' : 'Livraison: 2 500 FCFA', sub: 'Livraison sous 24-72 heures' },
                { icon: Shield, text: 'Paiement sécurisé', sub: 'Wave, Orange Money, MTN, Carte bancaire' },
                { icon: RotateCcw, text: 'Retour sous 15 jours', sub: 'Retour gratuit si défaut du produit' },
              ].map(({ icon: Icon, text, sub }) => (
                <div key={text} className="flex items-start gap-3">
                  <Icon size={16} className="text-[#F37629] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{text}</p>
                    <p className="text-xs text-gray-500">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mt-4 overflow-hidden">
          <div className="flex border-b">
            {(['desc', 'specs', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-[#F37629] text-[#F37629]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'desc' ? 'Description' : tab === 'specs' ? 'Spécifications' : `Avis (${product.reviews})`}
              </button>
            ))}
          </div>
          <div className="p-6">
            {activeTab === 'desc' && (
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            )}
            {activeTab === 'specs' && (
              <ul className="space-y-2">
                {product.specs.map((spec) => {
                  const [key, val] = spec.split(': ');
                  return (
                    <li key={spec} className="flex gap-2 text-sm border-b border-gray-50 pb-2">
                      <span className="text-gray-500 w-36 shrink-0">{key}</span>
                      <span className="text-gray-800 font-medium">{val}</span>
                    </li>
                  );
                })}
              </ul>
            )}
            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {reviews.map((r) => (
                  <div key={r.name} className="border-b border-gray-100 pb-4">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#F37629] text-white rounded-full flex items-center justify-center font-bold text-sm">
                          {r.name[0]}
                        </div>
                        <span className="font-semibold text-sm text-gray-800">{r.name}</span>
                      </div>
                      <span className="text-xs text-gray-400">{r.date}</span>
                    </div>
                    <div className="flex mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className={i < r.rating ? 'text-[#F37629] fill-[#F37629]' : 'text-gray-300'} />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Similar products */}
        {similar.length > 0 && (
          <div className="bg-white rounded-xl p-4 shadow-sm mt-4">
            <h2 className="font-bold text-gray-800 text-lg mb-4">Produits Similaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {similar.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
