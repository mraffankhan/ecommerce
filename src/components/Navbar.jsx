import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, User, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen, wishlistItems, setIsLoginOpen } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="text-2xl font-bold tracking-tighter uppercase">
            Velora
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#shop" className="text-sm font-medium hover:text-gray-600 transition-colors">Shop</a>
            <a href="#categories" className="text-sm font-medium hover:text-gray-600 transition-colors">Categories</a>
            <a href="#trending" className="text-sm font-medium hover:text-gray-600 transition-colors">Trending</a>
            <a href="#about" className="text-sm font-medium hover:text-gray-600 transition-colors">About</a>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-5">
            <button className="hidden md:block hover:text-gray-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button 
              className="hidden md:block hover:text-gray-600 transition-colors"
              onClick={() => setIsLoginOpen(true)}
            >
              <User className="w-5 h-5" />
            </button>
            <button className="relative hidden md:block hover:text-gray-600 transition-colors">
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </button>
            <button 
              className="relative hover:text-gray-600 transition-colors"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className="md:hidden hover:text-gray-600 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full glass-dark text-white shadow-lg py-4 px-4 flex flex-col space-y-4"
          >
            <a href="#shop" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium">Shop</a>
            <a href="#categories" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium">Categories</a>
            <a href="#trending" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium">Trending</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium">About</a>
            <div className="h-px bg-white/20 w-full my-2"></div>
            <button onClick={() => setIsLoginOpen(true)} className="text-lg font-medium flex items-center gap-2"><User className="w-5 h-5"/> Account</button>
            <a href="#" className="text-lg font-medium flex items-center gap-2">
              <Heart className="w-5 h-5"/> Wishlist {wishlistItems.length > 0 && `(${wishlistItems.length})`}
            </a>
            <a href="#" className="text-lg font-medium flex items-center gap-2"><Search className="w-5 h-5"/> Search</a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
