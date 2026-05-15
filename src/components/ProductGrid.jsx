import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import LoadingSkeleton from './LoadingSkeleton';
import { products, categories } from '../data/products';

export default function ProductGrid({ onAddToCart, onQuickView }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    // Simulate network delay
    setIsLoading(true);
    const timer = setTimeout(() => {
      let result = products;
      if (activeCategory !== 'All') {
        result = result.filter(p => p.category === activeCategory);
      }
      if (searchQuery) {
        result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
      }
      setFilteredProducts(result);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [activeCategory, searchQuery]);

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <h2 className="text-3xl font-bold tracking-tight">The Collection</h2>
        
        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="flex overflow-x-auto pb-2 sm:pb-0 gap-2 hide-scrollbar">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
                  activeCategory === category 
                    ? 'bg-black text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 bg-gray-100 border-none rounded-full text-sm focus:ring-2 focus:ring-black outline-none w-full sm:w-64"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, i) => <LoadingSkeleton key={i} />)
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-gray-500">
            No products found matching your criteria.
          </div>
        )}
      </div>
    </section>
  );
}
