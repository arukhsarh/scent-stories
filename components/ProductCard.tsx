import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative bg-white flex flex-col h-full transition-transform hover:-translate-y-1 duration-300">
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-200">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        <button
          onClick={() => onAddToCart(product)}
          className="absolute bottom-4 right-4 bg-white text-brand-dark p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-gold hover:text-white"
          aria-label="Add to cart"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-xs text-brand-gold uppercase tracking-widest mb-1">{product.notes.join(' • ')}</p>
        <h3 className="font-serif text-2xl text-brand-dark mb-2">{product.name}</h3>
        <p className="text-sm text-gray-500 italic mb-4">{product.tagline}</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
          {product.description}
        </p>
        <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
          <span className="font-sans text-lg font-bold text-brand-dark">${product.price}</span>
          <span className="text-xs text-gray-400 uppercase tracking-wide">50ml / 1.7oz</span>
        </div>
      </div>
    </div>
  );
};