import { ArrowRight } from 'lucide-react';
import { products } from '../data/products';

import { useStore } from '../context/StoreContext';

export default function FeaturedProducts({ onQuickView }) {
  const { addToCart } = useStore();
  const featured = products.filter(p => p.isFeatured).slice(0, 2);

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-sm font-semibold tracking-widest uppercase text-gray-500 mb-2 block">Curated Selection</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Featured Edit</h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-gray-600 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featured.map(product => (
            <div key={product.id} className="group relative overflow-hidden bg-white group cursor-pointer" onClick={() => onQuickView(product)}>
              <div className="aspect-[4/3] md:aspect-[3/4] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex justify-between items-end">
                <div className="text-white">
                  <span className="text-xs font-medium tracking-widest uppercase mb-1 block opacity-80">{product.category}</span>
                  <h3 className="text-2xl font-bold mb-1">{product.name}</h3>
                  <p className="text-lg font-medium">${product.price.toFixed(2)}</p>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                  className="bg-white text-black p-3 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <a href="#" className="md:hidden flex items-center justify-center gap-2 text-sm font-medium hover:text-gray-600 transition-colors mt-8">
          View All <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
