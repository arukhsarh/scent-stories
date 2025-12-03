import React from 'react';

interface HeroProps {
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <div className="relative bg-brand-dark text-brand-cream h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-60">
        <img 
          src="https://images.unsplash.com/photo-1557827983-012eb6ea8dc1?auto=format&fit=crop&q=80&w=1600" 
          alt="Luxury perfume bottles collection" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4">Artisanal Perfumery</p>
        <h2 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">
          Every Bottle Tells <br/><span className="italic text-brand-gold">A Story</span>
        </h2>
        <p className="text-lg md:text-xl font-light mb-10 text-gray-200">
          Scents that bring back memories. <br/>
          Simple. Elegant. Yours.
        </p>
        <button 
          onClick={onExplore}
          className="bg-brand-gold text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-white hover:text-brand-dark transition-all duration-300 border border-transparent hover:border-brand-dark"
        >
          Find Your Scent
        </button>
      </div>
    </div>
  );
};