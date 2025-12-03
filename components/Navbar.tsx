import React from 'react';
import { ShoppingBag, Search } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onLogoClick: () => void;
  onSearchClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onLogoClick, onSearchClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-brand-cream/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <button onClick={onSearchClick} className="p-2 text-brand-dark hover:text-brand-gold transition-colors">
               <span className="sr-only">Find a scent</span>
               <Search size={24} />
            </button>
          </div>

          <div className="flex-shrink-0 flex items-center justify-center cursor-pointer" onClick={onLogoClick}>
            <h1 className="font-serif text-3xl tracking-wider font-bold text-brand-dark">SCENT & STORIES</h1>
          </div>

          <div className="flex items-center">
            <button onClick={onCartClick} className="p-2 text-brand-dark hover:text-brand-gold transition-colors relative">
              <span className="sr-only">Open cart</span>
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-0 bg-brand-gold text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};