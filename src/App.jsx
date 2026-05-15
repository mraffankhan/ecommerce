import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import ProductGrid from './components/ProductGrid';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const handleAddToCart = (product) => {
    // In a real app we'd manage a cart state with items, quantities, etc.
    // Here we just increment a counter.
    setCartCount(prev => prev + 1);
  };

  const handleQuickView = (product) => {
    setQuickViewProduct(product);
  };

  const closeQuickView = () => {
    setQuickViewProduct(null);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-black">
      <Navbar cartCount={cartCount} />
      
      <main>
        <Hero />
        <FeaturedProducts onAddToCart={handleAddToCart} onQuickView={handleQuickView} />
        <ProductGrid onAddToCart={handleAddToCart} onQuickView={handleQuickView} />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />

      {/* Modals */}
      <QuickViewModal 
        product={quickViewProduct} 
        onClose={closeQuickView} 
        onAddToCart={handleAddToCart} 
      />
    </div>
  );
}

export default App;
