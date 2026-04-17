import { Link } from 'react-router-dom';
import { Star, ArrowRight, Quote } from 'lucide-react';

const reviews = [
  { name: 'Maria S.', rating: 5, text: 'Quick, professional, and very reliable. RPC fixed our property issue same day!', service: 'Property Repair' },
  { name: 'James T.', rating: 5, text: 'Highly recommended for any maintenance needs. Clean, fast, and fairly priced.', service: 'General Maintenance' },
  { name: 'Linda K.', rating: 5, text: 'Our yard has never looked better. Outstanding landscaping service!', service: 'Landscaping' },
];

export default function ReviewsPreview() {
  return (
    <section className="py-20 bg-arch-white blueprint-grid">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="tech-label text-safety-orange mb-2">CLIENT FEEDBACK LOG</div>
            <h2 className="font-heading font-black text-ink-navy text-3xl sm:text-4xl tracking-tight">
              What Our Clients Say
            </h2>
          </div>
          <Link
            to="/reviews"
            className="hidden sm:flex items-center gap-2 text-ink-navy font-bold text-sm border border-ink-navy px-5 py-3 rounded-lg hover:bg-ink-navy hover:text-white transition-colors focus-orange"
          >
            Read More Reviews <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white rounded-xl p-6 border border-gray-200 hover:border-safety-orange hover:shadow-lg transition-all duration-300 relative">
              <Quote size={32} className="text-safety-orange/20 absolute top-4 right-4" />
              <div className="flex gap-0.5 mb-3">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} size={14} className="text-safety-orange fill-safety-orange" />
                ))}
              </div>
              <p className="text-ink-navy text-sm leading-relaxed mb-4 font-medium">"{r.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-heading font-bold text-ink-navy text-sm">{r.name}</div>
                  <div className="tech-label text-steel-grey">{r.service}</div>
                </div>
                <div className="tech-label text-green-600 bg-green-50 px-2 py-1 rounded">VERIFIED</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:hidden text-center">
          <Link to="/reviews" className="inline-flex items-center gap-2 text-ink-navy font-bold text-sm border border-ink-navy px-6 py-3 rounded-lg hover:bg-ink-navy hover:text-white transition-colors">
            Read More Reviews <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}