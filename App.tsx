import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { ScentMatcher } from './components/ScentMatcher';
import { PRODUCTS } from './constants';
import { CartItem, Product } from './types';

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMatcherOpen, setIsMatcherOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-cream text-brand-dark font-sans selection:bg-brand-gold selection:text-white">
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        onLogoClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onSearchClick={() => setIsMatcherOpen(true)}
      />

      <main>
        <Hero onExplore={() => setIsMatcherOpen(true)} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl mb-4 text-brand-dark">The Collection</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Curated scents designed to evoke memory, emotion, and presence. 
              Each bottle contains a world waiting to be unfolded.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {PRODUCTS.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart} 
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-brand-dark text-white py-16 px-4">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
             <h2 className="font-serif text-2xl mb-6">Scent & Stories</h2>
             <p className="text-gray-400 mb-8 max-w-md">
               Crafting memories through the art of perfumery. 
               Sustainable ingredients, ethical sourcing, and timeless stories.
             </p>
             <div className="text-xs text-gray-600 uppercase tracking-widest">
               © 2024 Scent & Stories. All rights reserved.
             </div>
          </div>
        </footer>
      </main>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />

      {isMatcherOpen && (
        <ScentMatcher 
          products={PRODUCTS}
          onAddToCart={addToCart}
          onClose={() => setIsMatcherOpen(false)}
        />
      )}
    </div>
  );
}

export default App;