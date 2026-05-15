import { CheckCircle, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function OrderSuccessModal() {
  const { isOrderSuccessOpen, setIsOrderSuccessOpen } = useStore();

  return (
    <AnimatePresence>
      {isOrderSuccessOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOrderSuccessOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-md rounded-sm shadow-2xl p-8 text-center"
          >
            <button 
              onClick={() => setIsOrderSuccessOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10" />
            </motion.div>
            
            <h2 className="text-2xl font-bold mb-2">Order Confirmed</h2>
            <p className="text-gray-500 mb-8">
              Thank you for your purchase. We've received your order and will email you the details shortly.
            </p>
            
            <button 
              onClick={() => setIsOrderSuccessOpen(false)}
              className="w-full bg-black text-white py-4 text-sm font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors rounded-sm"
            >
              Continue Shopping
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
