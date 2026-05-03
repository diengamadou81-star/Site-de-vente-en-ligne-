'use client';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShoppingCart } from 'lucide-react';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/components/CartContext';
import { products, formatPrice } from '@/data/products';

const DELIVERY_FEE = 2500;

export default function CartPage() {
  const { state, removeFromCart, updateQuantity, totalPrice } = useCart();
  const { items } = state;

  const freeDelivery = totalPrice >= 50000;
  const deliveryCost = freeDelivery ? 0 : items.length > 0 ? DELIVERY_FEE : 0;
  const total = totalPrice + deliveryCost;

  const suggested = products.filter((p) => !items.find((i) => i.product.id === p.id)).slice(0, 3);

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-2">
          <ShoppingCart className="text-[#F37629]" /> Mon Panier
          {items.length > 0 && (
            <span className="text-base font-normal text-gray-500">({items.length} article{items.length > 1 ? 's' : ''})</span>
          )}
        </h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <div className="text-7xl mb-4">🛒</div>
            <h2 className="text-xl font-bold text-gray-700 mb-2">Votre panier est vide</h2>
            <p className="text-gray-500 mb-6">Découvrez nos produits et ajoutez-les à votre panier</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#F37629] text-white font-bold px-8 py-3 rounded-xl hover:bg-[#D4611A] transition-colors"
            >
              <ShoppingBag size={18} /> Continuer mes achats
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-3">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="bg-white rounded-xl p-4 shadow-sm flex gap-4 items-start">
                  <Link href={`/products/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-lg bg-gray-50 hover:opacity-90 transition-opacity"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${product.id}`} className="text-sm font-semibold text-gray-800 hover:text-[#F37629] line-clamp-2">
                      {product.name}
                    </Link>
                    <p className="text-xs text-gray-400 mt-0.5">{product.category}</p>
                    <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                      <div>
                        <span className="text-[#F37629] font-bold">{formatPrice(product.price)}</span>
                        <span className="text-gray-400 text-xs line-through ml-2">{formatPrice(product.originalPrice)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="px-2 py-1 hover:bg-gray-100 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-3 py-1 text-sm font-bold border-x border-gray-200">{quantity}</span>
                          <button
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="px-2 py-1 hover:bg-gray-100 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-red-400 hover:text-red-600 p-1 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="mt-1 text-xs text-gray-500">
                      Sous-total : <span className="font-semibold text-gray-700">{formatPrice(product.price * quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}

              <Link href="/" className="inline-flex items-center gap-2 text-[#F37629] font-medium text-sm hover:underline">
                ← Continuer mes achats
              </Link>
            </div>

            {/* Summary */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <h2 className="font-bold text-gray-800 text-lg mb-4">Récapitulatif</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Sous-total</span>
                    <span className="font-medium">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Livraison</span>
                    <span className={freeDelivery ? 'text-green-600 font-medium' : 'font-medium'}>
                      {freeDelivery ? 'GRATUITE' : formatPrice(deliveryCost)}
                    </span>
                  </div>
                  {!freeDelivery && (
                    <p className="text-xs text-orange-600 bg-orange-50 rounded p-2">
                      Ajoutez {formatPrice(50000 - totalPrice)} pour la livraison gratuite !
                    </p>
                  )}
                  <div className="border-t pt-3 flex justify-between font-black text-lg">
                    <span>Total</span>
                    <span className="text-[#F37629]">{formatPrice(total)}</span>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  className="mt-4 w-full flex items-center justify-center gap-2 bg-[#F37629] text-white font-bold py-3 rounded-xl hover:bg-[#D4611A] transition-colors"
                >
                  Commander <ArrowRight size={18} />
                </Link>
                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-400">
                  🔒 Paiement 100% sécurisé
                </div>
              </div>

              {/* Payment methods */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-xs text-gray-500 font-medium mb-2">Modes de paiement acceptés :</p>
                <div className="flex flex-wrap gap-2">
                  {['Wave', 'Orange Money', 'MTN MoMo', 'Carte Visa', 'À la livraison'].map((m) => (
                    <span key={m} className="bg-gray-100 text-gray-600 text-[10px] px-2 py-1 rounded font-medium">{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* You may also like */}
        {suggested.length > 0 && (
          <div className="mt-8 bg-white rounded-xl p-4 shadow-sm">
            <h2 className="font-bold text-gray-800 text-lg mb-4">Vous aimerez aussi</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {suggested.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
