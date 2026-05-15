import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const StoreContext = createContext();

export function useStore() {
  return useContext(StoreContext);
}

export function StoreProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  
  // UI State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('velora_cart');
    const savedWishlist = localStorage.getItem('velora_wishlist');
    if (savedCart) setCartItems(JSON.parse(savedCart));
    if (savedWishlist) setWishlistItems(JSON.parse(savedWishlist));
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('velora_cart', JSON.stringify(cartItems));
    localStorage.setItem('velora_wishlist', JSON.stringify(wishlistItems));
  }, [cartItems, wishlistItems]);

  const addToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        toast.success(`Increased ${product.name} quantity`);
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      toast.success('Added to Cart');
      return [...prev, { ...product, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
    toast.success('Item removed from cart');
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleWishlist = (product) => {
    setWishlistItems(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        toast('Removed from Wishlist', { icon: '🤍' });
        return prev.filter(item => item.id !== product.id);
      } else {
        toast('Added to Wishlist', { icon: '❤️' });
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <StoreContext.Provider value={{
      cartItems, cartCount, cartTotal, addToCart, removeFromCart, updateQuantity, clearCart,
      wishlistItems, toggleWishlist, isInWishlist,
      isCartOpen, setIsCartOpen,
      isLoginOpen, setIsLoginOpen,
      isCheckoutOpen, setIsCheckoutOpen,
      isOrderSuccessOpen, setIsOrderSuccessOpen
    }}>
      {children}
    </StoreContext.Provider>
  );
}
