import { ShoppingCart, Eye, Heart, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { motion } from 'framer-motion';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const isWishlisted = isInWishlist(product.id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col bg-white"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4 rounded-sm">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {product.isSale && (
            <span className="bg-red-500 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm">
              Sale
            </span>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="bg-orange-500 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm">
              Low Stock
            </span>
          )}
          {product.stock === 0 && (
            <span className="bg-gray-800 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm">
              Out of Stock
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
          className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors"
        >
          <Heart className={`w-4 h-4 transition-colors ${isWishlisted ? 'fill-black text-black' : 'text-gray-600'}`} />
        </button>

        <img 
          src={product.image} 
          alt={product.name} 
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Quick View & Add to Cart Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col gap-2 translate-y-4 group-hover:translate-y-0">
          <button 
            onClick={() => onQuickView(product)}
            className="w-full glass py-3 text-sm font-medium flex items-center justify-center gap-2 hover:bg-white transition-colors rounded-sm"
          >
            <Eye className="w-4 h-4" /> Quick View
          </button>
          <button 
            onClick={() => product.stock > 0 && addToCart(product)}
            disabled={product.stock === 0}
            className={`w-full py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors rounded-sm ${
              product.stock === 0 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            <ShoppingCart className="w-4 h-4" /> {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-grow text-center px-2">
        <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">{product.category}</span>
        <h3 className="text-sm md:text-base font-medium text-gray-900 mb-1 truncate">{product.name}</h3>
        
        {/* Rating */}
        <div className="flex items-center justify-center gap-1 mb-2">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-medium text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center justify-center gap-2">
          {product.isSale && (
            <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
          )}
          <span className="text-sm font-semibold text-red-600">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </motion.div>
  );
}
