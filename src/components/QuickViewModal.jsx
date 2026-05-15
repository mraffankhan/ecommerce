import { X, ShoppingCart } from 'lucide-react';
import { useEffect } from 'react';
import { useStore } from '../context/StoreContext';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useStore();
  useEffect(() => {
    if (product) {
      // Prevent scrolling when modal is open
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = 'auto';
      };
    }
  }, [product]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-4xl shadow-2xl flex flex-col md:flex-row overflow-hidden animate-fade-in-up rounded-sm">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm text-black rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-[600px] bg-gray-100">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
          <span className="text-sm tracking-widest text-gray-500 uppercase mb-4">{product.category}</span>
          <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
          <p className="text-2xl font-medium mb-6">${product.price.toFixed(2)}</p>
          
          <div className="h-px w-full bg-gray-200 mb-6"></div>
          
          <p className="text-gray-600 leading-relaxed mb-8 font-light">
            {product.description || "Premium quality materials engineered for maximum comfort and style. A perfect addition to your minimal wardrobe."}
          </p>

          <button 
            onClick={() => {
              addToCart(product);
              onClose();
            }}
            className="w-full bg-black text-white py-4 font-semibold text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 rounded-sm"
          >
            <ShoppingCart className="w-5 h-5" /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
