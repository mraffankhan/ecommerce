import { ArrowRight } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-24 border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-4">Join the Club</h2>
        <p className="text-gray-500 mb-8 max-w-lg mx-auto">
          Subscribe to receive updates, access to exclusive deals, and more.
        </p>
        <form className="flex flex-col sm:flex-row max-w-md mx-auto gap-4" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-grow bg-gray-50 border border-gray-200 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
            required
          />
          <button 
            type="submit" 
            className="bg-black text-white px-8 py-3 rounded-sm font-semibold text-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
          >
            Subscribe <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
