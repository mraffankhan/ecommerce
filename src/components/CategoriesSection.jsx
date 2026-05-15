import { motion } from 'framer-motion';

const categoryData = [
  { name: "Outerwear", image: "https://images.unsplash.com/photo-1551028719-012581461146?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { name: "Footwear", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
];

export default function CategoriesSection() {
  return (
    <section id="categories" className="py-24 max-w-7xl mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight mb-4">Shop by Category</h2>
        <p className="text-gray-500">Discover our meticulously curated collections.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categoryData.map((cat, i) => (
          <motion.div 
            key={cat.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group relative h-[400px] overflow-hidden rounded-sm cursor-pointer"
          >
            <img 
              src={cat.image} 
              alt={cat.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-white text-2xl font-bold uppercase tracking-widest bg-black/40 px-6 py-3 backdrop-blur-sm rounded-sm">
                {cat.name}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
