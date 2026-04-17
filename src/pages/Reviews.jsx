import { useState } from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const staticReviews = [
  { name: 'Maria S.', rating: 5, text: 'Very professional and efficient service. RPC had our property issue fixed same day — couldn\'t be happier!', service: 'Property Repair' },
  { name: 'James T.', rating: 5, text: 'Reliable and easy to work with. They showed up on time and did an excellent job keeping our place maintained.', service: 'General Maintenance' },
  { name: 'Linda K.', rating: 5, text: 'Great experience from start to finish. The team was respectful, clean, and the quality was top notch.', service: 'Property Repair' },
  { name: 'David M.', rating: 5, text: 'Our lawn and garden have never looked better. Highly recommended for landscaping!', service: 'Landscaping' },
  { name: 'Susan R.', rating: 5, text: 'The maintenance team is thorough and proactive. They caught issues before they became costly problems.', service: 'General Maintenance' },
  { name: 'Carlos V.', rating: 5, text: 'Outstanding service! Roy Property Care is now my go-to for all property needs. Professional team.', service: 'Property Repair' },
];

export default function Reviews() {
  const [form, setForm] = useState({ name: '', rating: 5, text: '', service_type: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.Review.create({ ...form, approved: false });
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div className="bg-arch-white">
      {/* Header */}
      <div className="bg-ink-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="tech-label text-safety-orange mb-2">CLIENT FEEDBACK LOG</div>
          <h1 className="font-heading font-black text-white text-4xl sm:text-5xl tracking-tight mb-4">Customer Reviews</h1>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => <Star key={i} size={24} className="text-safety-orange fill-safety-orange" />)}
            <span className="text-white font-bold text-lg ml-2">5.0 Average</span>
          </div>
          <p className="text-white/70 text-lg">Trusted by homeowners and property managers across New York.</p>
        </div>
      </div>

      {/* Reviews grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {staticReviews.map((r, i) => (
            <div key={i} className="bg-white rounded-xl p-6 border border-gray-200 hover:border-safety-orange hover:shadow-xl transition-all duration-300 relative">
              <Quote size={40} className="text-safety-orange/15 absolute top-4 right-4" />
              <div className="flex gap-0.5 mb-3">
                {[...Array(r.rating)].map((_, j) => <Star key={j} size={14} className="text-safety-orange fill-safety-orange" />)}
              </div>
              <p className="text-ink-navy text-sm leading-relaxed mb-5 font-medium">"{r.text}"</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <div className="font-heading font-bold text-ink-navy">{r.name}</div>
                  <div className="tech-label text-steel-grey">{r.service}</div>
                </div>
                <div className="flex items-center gap-1 tech-label text-green-600">
                  <CheckCircle size={12} /> VERIFIED
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leave a review form */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-lg">
            <div className="bg-ink-navy px-8 py-6">
              <div className="tech-label text-safety-orange mb-1">SUBMIT FEEDBACK</div>
              <h2 className="font-heading font-black text-white text-2xl">Leave a Review</h2>
            </div>
            <div className="p-8">
              {submitted ? (
                <div className="text-center py-8">
                  <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                  <h3 className="font-heading font-black text-ink-navy text-xl mb-2">Thank You!</h3>
                  <p className="text-steel-grey">Your review has been submitted and will appear after approval.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="tech-label text-ink-navy block mb-1.5">Your Name *</label>
                      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm" placeholder="John Smith" />
                    </div>
                    <div>
                      <label className="tech-label text-ink-navy block mb-1.5">Service Type</label>
                      <select value={form.service_type} onChange={(e) => setForm({ ...form, service_type: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm bg-white">
                        <option value="">Select a service...</option>
                        <option value="Property Repair">Property Repair</option>
                        <option value="General Maintenance">General Maintenance</option>
                        <option value="Landscaping">Landscaping</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="tech-label text-ink-navy block mb-1.5">Rating *</label>
                    <div className="flex gap-2">
                      {[1,2,3,4,5].map((r) => (
                        <button key={r} type="button" onClick={() => setForm({ ...form, rating: r })} className="focus-orange rounded">
                          <Star size={28} className={r <= form.rating ? 'text-safety-orange fill-safety-orange' : 'text-gray-300'} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="tech-label text-ink-navy block mb-1.5">Your Review *</label>
                    <textarea required rows={4} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm resize-none" placeholder="Tell us about your experience..." />
                  </div>
                  <button type="submit" disabled={loading} className="w-full bg-safety-orange text-white font-black py-4 rounded-lg hover:bg-orange-600 transition-colors focus-orange text-lg disabled:opacity-60">
                    {loading ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}