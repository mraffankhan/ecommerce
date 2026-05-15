import { ShoppingCart, Eye } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  return (
    <div className="group relative flex flex-col bg-white">
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4 rounded-sm">
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Quick View & Add to Cart Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col gap-2 translate-y-4 group-hover:translate-y-0">
          <button 
            onClick={() => onQuickView(product)}
            className="w-full glass py-3 text-sm font-medium flex items-center justify-center gap-2 hover:bg-white transition-colors"
          >
            <Eye className="w-4 h-4" /> Quick View
          </button>
          <button 
            onClick={() => onAddToCart(product)}
            className="w-full bg-black text-white py-3 text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
          >
            <ShoppingCart className="w-4 h-4" /> Add to Cart
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-grow text-center">
        <span className="text-xs text-gray-500 uppercase tracking-widest mb-1">{product.category}</span>
        <h3 className="text-base font-medium text-gray-900 mb-2 truncate px-2">{product.name}</h3>
        <span className="text-sm font-semibold">${product.price.toFixed(2)}</span>
      </div>
    </div>
  );
}
