'use client';
import Link from 'next/link';
import { ShoppingCart, Star } from 'lucide-react';
import { Product, formatPrice } from '@/data/products';
import { useCart } from './CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <Link href={`/products/${product.id}`} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 flex flex-col">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.badge && (
          <span className={`absolute top-2 left-2 text-white text-[10px] font-bold px-2 py-0.5 rounded ${
            product.badge === 'PROMO' ? 'bg-[#E53935]' :
            product.badge === 'NOUVEAU' ? 'bg-green-600' :
            'bg-[#F37629]'
          }`}>
            {product.badge}
          </span>
        )}
        <span className="absolute top-2 right-2 bg-[#E53935] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
          -{product.discount}%
        </span>
        {/* Add to cart hover button */}
        <button
          onClick={handleAdd}
          className="absolute bottom-0 left-0 right-0 bg-[#F37629] text-white text-sm font-semibold py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-200 flex items-center justify-center gap-2"
        >
          <ShoppingCart size={14} /> Ajouter au panier
        </button>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-sm text-gray-800 font-medium line-clamp-2 mb-1 flex-1">{product.name}</h3>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={11}
                className={i < Math.floor(product.rating) ? 'text-[#F37629] fill-[#F37629]' : 'text-gray-300'}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="mt-1">
          <div className="text-[#F37629] font-bold text-base">{formatPrice(product.price)}</div>
          <div className="text-gray-400 text-xs line-through">{formatPrice(product.originalPrice)}</div>
        </div>

        {product.price > 50000 && (
          <div className="mt-1.5 text-[10px] text-green-600 font-medium">✓ Livraison gratuite</div>
        )}
      </div>
    </Link>
  );
}
