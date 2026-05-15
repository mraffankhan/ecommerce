import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function AuthModal() {
  const { isLoginOpen, setIsLoginOpen } = useStore();
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <AnimatePresence>
      {isLoginOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLoginOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white w-full max-w-md rounded-sm shadow-2xl overflow-hidden"
          >
            <button 
              onClick={() => setIsLoginOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-2 text-center tracking-tight">
                {isLoginView ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-gray-500 text-center mb-8 text-sm">
                {isLoginView ? 'Sign in to access your orders, saved items and more.' : 'Sign up to get early access to drops and exclusive content.'}
              </p>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsLoginOpen(false); }}>
                {!isLoginView && (
                  <input type="text" required placeholder="Full Name" className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black text-sm" />
                )}
                <input type="email" required placeholder="Email address" className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black text-sm" />
                <input type="password" required placeholder="Password" className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black text-sm" />
                
                {isLoginView && (
                  <div className="flex justify-end">
                    <a href="#" className="text-xs text-gray-500 hover:text-black underline">Forgot password?</a>
                  </div>
                )}
                
                <button type="submit" className="w-full bg-black text-white py-4 text-sm font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors rounded-sm mt-2">
                  {isLoginView ? 'Sign In' : 'Sign Up'}
                </button>
              </form>

              <div className="mt-6 text-center text-sm">
                <span className="text-gray-500">
                  {isLoginView ? "Don't have an account? " : "Already have an account? "}
                </span>
                <button 
                  onClick={() => setIsLoginView(!isLoginView)}
                  className="font-semibold underline hover:text-gray-600 transition-colors"
                >
                  {isLoginView ? 'Sign Up' : 'Sign In'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
