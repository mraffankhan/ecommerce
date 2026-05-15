import { Globe, Mail, Phone, MessageSquare } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 px-4 md:px-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-2xl font-bold tracking-tighter uppercase mb-6">Velora</h3>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed max-w-xs">
            Redefining modern luxury through minimalist design, premium materials, and unparalleled craftsmanship.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-black transition-colors"><Globe className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-black transition-colors"><Mail className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-black transition-colors"><Phone className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-black transition-colors"><MessageSquare className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-6">Shop</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#" className="hover:text-black transition-colors">All Products</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Clothing</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Tech</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Accessories</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-black transition-colors">FAQs</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Order Tracking</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#" className="hover:text-black transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Sustainability</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Press</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400">
        <p>&copy; {new Date().getFullYear()} Velora. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-gray-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-600 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
