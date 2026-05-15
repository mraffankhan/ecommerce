import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto flex flex-col items-center mt-16">
        <span className="text-white/80 uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-4 animate-fade-in-up">
          New Collection
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          ELEVATE YOUR <br className="hidden md:block"/> EVERYDAY
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 font-light max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          Discover the intersection of minimalist design and uncompromising quality. Crafted for the modern individual.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <a href="#shop" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold text-sm uppercase tracking-wider hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 rounded-sm">
            Shop Now <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#trending" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white text-white font-semibold text-sm uppercase tracking-wider hover:bg-white/10 transition-colors rounded-sm flex items-center justify-center">
            Explore Lookbook
          </a>
        </div>
      </div>
    </section>
  );
}
