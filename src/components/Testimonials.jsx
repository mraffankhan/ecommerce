import { testimonials } from '../data/products';

export default function Testimonials() {
  return (
    <section className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <span className="text-sm font-semibold tracking-widest uppercase text-white/60 mb-12 block">The Word</span>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="flex flex-col items-center">
              <p className="text-lg md:text-xl font-light italic leading-relaxed mb-6 text-balance">
                "{testimonial.content}"
              </p>
              <div>
                <h4 className="font-semibold text-sm uppercase tracking-wider">{testimonial.name}</h4>
                <span className="text-xs text-white/60">{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
