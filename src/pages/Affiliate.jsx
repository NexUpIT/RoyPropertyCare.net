import { useState } from 'react';
import { Users, CheckCircle, ArrowRight, Star, Shield, Zap } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function Affiliate() {
  const [form, setForm] = useState({
    full_name: '', phone: '', email: '', city_location: '',
    skills: '', experience: '', notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.AffiliateApplication.create({ ...form, status: 'pending' });
    setSubmitted(true);
    setLoading(false);
  };

  const benefits = [
    { icon: Star, title: 'Steady Work Pipeline', desc: 'Access a consistent flow of repair jobs in your area.' },
    { icon: Shield, title: 'Trusted Brand', desc: 'Operate under the RPC brand with established credibility.' },
    { icon: Zap, title: 'Fast Payments', desc: 'Competitive rates with reliable, on-time payment.' },
    { icon: Users, title: 'Growing Network', desc: 'Join a nationwide team of skilled professionals.' },
  ];

  return (
    <div className="bg-arch-white">
      {/* Header */}
      <div className="bg-ink-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute right-0 top-0 w-64 h-64 bg-safety-orange/10 rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="tech-label text-safety-orange mb-2">RPC NETWORK PORTAL</div>
          <h1 className="font-heading font-black text-white text-4xl sm:text-5xl tracking-tight mb-4">
            Become a Partner.<br />Join Roy Property Care.
          </h1>
          <p className="text-white/70 text-xl max-w-2xl">
            Interested in joining our team or becoming an affiliate partner? Fill out the form below and we'll contact you with next steps.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Benefits */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="bg-white rounded-xl p-6 border border-gray-200 hover:border-safety-orange hover:shadow-lg transition-all text-center group">
                <div className="w-14 h-14 bg-safety-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-safety-orange transition-colors">
                  <Icon size={24} className="text-safety-orange group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-ink-navy text-lg mb-2">{b.title}</h3>
                <p className="text-steel-grey text-sm leading-relaxed">{b.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Application form */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
            <div className="bg-ink-navy px-8 py-6">
              <div className="tech-label text-safety-orange mb-1">APPLICATION FORM</div>
              <h2 className="font-heading font-black text-white text-2xl">Join the RPC Network</h2>
            </div>
            <div className="p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-50 border-2 border-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} className="text-green-500" />
                  </div>
                  <h3 className="font-heading font-black text-ink-navy text-2xl mb-3">Application Received!</h3>
                  <p className="text-steel-grey text-lg mb-2">
                    Thank you! We have received your application and will contact you shortly.
                  </p>
                  <p className="tech-label text-safety-orange">STATUS: PENDING REVIEW</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="tech-label text-ink-navy block mb-1.5">Full Name *</label>
                      <input required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm" placeholder="John Smith" />
                    </div>
                    <div>
                      <label className="tech-label text-ink-navy block mb-1.5">Phone Number *</label>
                      <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm" placeholder="(555) 000-0000" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="tech-label text-ink-navy block mb-1.5">Email Address *</label>
                      <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="tech-label text-ink-navy block mb-1.5">City / Location *</label>
                      <input required value={form.city_location} onChange={(e) => setForm({ ...form, city_location: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm" placeholder="Brooklyn, NY" />
                    </div>
                  </div>
                  <div>
                    <label className="tech-label text-ink-navy block mb-1.5">Skills / Area of Service *</label>
                    <input required value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm" placeholder="e.g. Plumbing, Electrical, Painting..." />
                  </div>
                  <div>
                    <label className="tech-label text-ink-navy block mb-1.5">Experience / Short Bio</label>
                    <textarea rows={3} value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm resize-none" placeholder="Briefly describe your experience and background..." />
                  </div>
                  <div>
                    <label className="tech-label text-ink-navy block mb-1.5">Message / Notes</label>
                    <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm resize-none" placeholder="Any additional information or questions..." />
                  </div>
                  <button type="submit" disabled={loading} className="w-full bg-safety-orange text-white font-black py-4 rounded-lg hover:bg-orange-600 transition-colors focus-orange text-xl flex items-center justify-center gap-3 disabled:opacity-60">
                    {loading ? 'Submitting...' : <><Users size={20} /> Join RPC</>}
                  </button>
                  <p className="text-center text-steel-grey text-xs font-mono">
                    Your data is securely submitted and reviewed by our admin team.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}