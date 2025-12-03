import React, { useState } from 'react';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { getScentRecommendation } from '../services/geminiService';
import { Product, RecommendationResponse } from '../types';

interface ScentMatcherProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onClose: () => void;
}

export const ScentMatcher: React.FC<ScentMatcherProps> = ({ products, onAddToCart, onClose }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<{ product: Product; story: string } | null>(null);

  const handleMatch = async () => {
    if (!input.trim()) return;
    
    setIsLoading(true);
    setRecommendation(null);
    
    const result = await getScentRecommendation(input);
    
    if (result) {
      const product = products.find(p => p.id === result.recommendedProductId);
      if (product) {
        setRecommendation({ product, story: result.story });
      }
    }
    
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-brand-dark z-10"
        >
          Close
        </button>

        {!recommendation ? (
          <div className="p-8 md:p-12 text-center">
            <div className="mb-6 flex justify-center text-brand-gold">
              <Sparkles size={48} />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl mb-4 text-brand-dark">Find Your Narrative</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Tell us a memory, a feeling, or a dream. Our AI perfumer will analyze the sentiment and recommend the perfect scent from our collection to match your story.
            </p>
            
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., I remember walking through a pine forest after rain, feeling calm but a little lonely..."
              className="w-full p-4 border border-gray-300 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none min-h-[120px] mb-6 text-gray-700 resize-none font-sans"
            />
            
            <button
              onClick={handleMatch}
              disabled={isLoading || !input.trim()}
              className="bg-brand-dark text-white px-8 py-3 uppercase tracking-widest text-sm hover:bg-brand-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full flex justify-center items-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={16} />
                  Analyzing Notes...
                </>
              ) : (
                'Reveal My Scent'
              )}
            </button>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row h-full">
            <div className="md:w-1/2 relative h-64 md:h-auto">
              <img 
                src={recommendation.product.image} 
                alt={recommendation.product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 md:hidden">
                <h3 className="text-white font-serif text-2xl">{recommendation.product.name}</h3>
              </div>
            </div>
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-brand-cream">
               <p className="text-xs text-brand-gold uppercase tracking-widest mb-4">Your Matched Story</p>
               <div className="font-serif text-xl md:text-2xl text-brand-dark italic mb-8 leading-relaxed">
                 "{recommendation.story}"
               </div>
               
               <h3 className="hidden md:block font-serif text-3xl mb-2 text-brand-dark">{recommendation.product.name}</h3>
               <p className="text-sm text-gray-500 mb-6">{recommendation.product.tagline}</p>
               
               <div className="mt-auto space-y-3">
                 <button
                    onClick={() => {
                      onAddToCart(recommendation.product);
                      onClose();
                    }}
                    className="w-full bg-brand-dark text-white py-4 uppercase tracking-widest text-sm hover:bg-brand-gold transition-colors"
                  >
                    Add to Cart — ${recommendation.product.price}
                 </button>
                 <button
                    onClick={() => setRecommendation(null)}
                    className="w-full border border-gray-300 text-gray-600 py-3 uppercase tracking-widest text-xs hover:border-brand-dark hover:text-brand-dark transition-colors flex items-center justify-center gap-2"
                  >
                    <RefreshCw size={14} /> Try Another Story
                 </button>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};