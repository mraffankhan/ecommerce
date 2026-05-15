import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoriesSection from './components/CategoriesSection';
import TrendingProducts from './components/TrendingProducts';
import FeaturedProducts from './components/FeaturedProducts';
import ProductGrid from './components/ProductGrid';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import CartSidebar from './components/CartSidebar';
import CheckoutModal from './components/CheckoutModal';
import OrderSuccessModal from './components/OrderSuccessModal';
import AuthModal from './components/AuthModal';

function App() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const handleQuickView = (product) => {
    setQuickViewProduct(product);
  };

  const closeQuickView = () => {
    setQuickViewProduct(null);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-black overflow-x-hidden">
      <Toaster position="bottom-right" toastOptions={{
        style: {
          background: '#000',
          color: '#fff',
          borderRadius: '4px',
          fontSize: '14px',
        },
      }} />
      
      <Navbar />
      
      <main>
        <Hero />
        <CategoriesSection />
        <TrendingProducts onQuickView={handleQuickView} />
        <FeaturedProducts onQuickView={handleQuickView} />
        <ProductGrid onQuickView={handleQuickView} />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />

      {/* Global Modals & Sidebars */}
      <CartSidebar />
      <CheckoutModal />
      <OrderSuccessModal />
      <AuthModal />
      <QuickViewModal 
        product={quickViewProduct} 
        onClose={closeQuickView} 
      />
    </div>
  );
}

export default App;
