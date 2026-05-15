import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react';

export default function Navbar({ cartCount }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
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
            <a href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Shop</a>
            <a href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Collections</a>
            <a href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">About</a>
            <a href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Journal</a>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-5">
            <button className="hidden md:block hover:text-gray-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="hidden md:block hover:text-gray-600 transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button className="relative hover:text-gray-600 transition-colors">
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
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass-dark text-white shadow-lg py-4 px-4 flex flex-col space-y-4">
          <a href="#" className="text-lg font-medium">Shop</a>
          <a href="#" className="text-lg font-medium">Collections</a>
          <a href="#" className="text-lg font-medium">About</a>
          <a href="#" className="text-lg font-medium">Journal</a>
          <div className="h-px bg-white/20 w-full my-2"></div>
          <a href="#" className="text-lg font-medium flex items-center gap-2"><User className="w-5 h-5"/> Account</a>
          <a href="#" className="text-lg font-medium flex items-center gap-2"><Search className="w-5 h-5"/> Search</a>
        </div>
      )}
    </header>
  );
}
