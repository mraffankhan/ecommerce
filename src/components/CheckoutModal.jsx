import { X, CheckCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function CheckoutModal() {
  const { isCheckoutOpen, setIsCheckoutOpen, cartTotal, setIsOrderSuccessOpen, clearCart } = useStore();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsCheckoutOpen(false);
      setIsOrderSuccessOpen(true);
      clearCart();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCheckoutOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white w-full max-w-xl rounded-sm shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h2 className="text-xl font-bold">Secure Checkout</h2>
              <button 
                onClick={() => setIsCheckoutOpen(false)}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto">
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-500">Contact Information</h3>
                  <input type="email" required placeholder="Email address" className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black mb-3 text-sm" />
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="newsletter" className="accent-black w-4 h-4" />
                    <label htmlFor="newsletter" className="text-sm text-gray-600">Email me with news and offers</label>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-500">Shipping Address</h3>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <input type="text" required placeholder="First name" className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black text-sm" />
                    <input type="text" required placeholder="Last name" className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black text-sm" />
                  </div>
                  <input type="text" required placeholder="Address" className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black mb-3 text-sm" />
                  <div className="grid grid-cols-3 gap-3">
                    <input type="text" required placeholder="City" className="col-span-1 border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black text-sm" />
                    <input type="text" required placeholder="State" className="col-span-1 border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black text-sm" />
                    <input type="text" required placeholder="ZIP code" className="col-span-1 border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black text-sm" />
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-500">Payment (Demo)</h3>
                  <div className="border border-gray-300 p-4 rounded-sm bg-gray-50 flex items-center justify-center">
                    <p className="text-sm text-gray-500 text-center">No actual payment is required. This is a demo.</p>
                  </div>
                </div>
              </form>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-medium">Total</span>
                <span className="text-2xl font-bold">${cartTotal.toFixed(2)}</span>
              </div>
              <button 
                type="submit"
                form="checkout-form"
                disabled={isProcessing}
                className={`w-full py-4 text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 rounded-sm transition-colors ${
                  isProcessing ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                {isProcessing ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
