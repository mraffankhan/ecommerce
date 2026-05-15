import { products } from '../data/products';
import ProductCard from './ProductCard';
import { ArrowRight } from 'lucide-react';

export default function TrendingProducts({ onQuickView }) {
  const trending = products.filter(p => p.isTrending);

  return (
    <section id="trending" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Now Trending</h2>
            <p className="text-gray-500 mt-2">Most wanted pieces of the season.</p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-gray-600 transition-colors">
            Shop Trending <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trending.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
