import { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, CheckCircle, Clock } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const serviceOptions = [
  'Property Repair', 'General Maintenance', 'Landscaping', 'Other'
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service_needed: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.ContactSubmission.create({ ...form, status: 'new' });
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div className="bg-arch-white">
      {/* Header */}
      <div className="bg-ink-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="tech-label text-safety-orange mb-2">DISPATCH CONSOLE</div>
          <h1 className="font-heading font-black text-white text-4xl sm:text-5xl tracking-tight mb-3">Contact Us</h1>
          <p className="text-white/70 text-xl max-w-xl">Submit a request, call directly, or start a live chat. We respond fast.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-3 gap-10">
        {/* Contact info */}
        <div className="space-y-6">
          <div>
            <div className="tech-label text-safety-orange mb-4">CONTACT DIRECTORY</div>
            <div className="space-y-4">
              {[
                { icon: Phone, label: 'Phone', value: '(518) 888-3007', href: 'tel:5188883007' },
                { icon: Mail, label: 'Email', value: 'office@roypropertycare.com', href: 'mailto:office@roypropertycare.com' },
                { icon: MapPin, label: 'Mailing Address', value: '5145 Almeda Ave, Apt 6F,\nFar Rockaway, NY 11691', href: null },
                { icon: MapPin, label: 'Registered Address', value: '418 Broadway, Ste N\nAlbany, NY 12207, USA', href: null },
                { icon: Clock, label: 'Hours', value: 'Mon – Sat: 8:00 AM – 6:00 PM\nSun: By Appointment', href: null },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.label} className="bg-white rounded-xl p-4 border border-gray-200 flex items-start gap-3 hover:border-safety-orange transition-colors group">
                    <div className="w-10 h-10 bg-safety-orange/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-safety-orange transition-colors">
                      <Icon size={18} className="text-safety-orange group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="tech-label text-steel-grey">{c.label}</div>
                      {c.href ? (
                        <a href={c.href} className="text-ink-navy font-semibold text-sm hover:text-safety-orange transition-colors whitespace-pre-wrap">{c.value}</a>
                      ) : (
                        <p className="text-ink-navy font-semibold text-sm whitespace-pre-wrap">{c.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => window.dispatchEvent(new CustomEvent('openChat'))}
            className="w-full bg-ink-navy text-white font-bold py-4 rounded-xl hover:bg-ink-navy/80 transition-colors flex items-center justify-center gap-2 focus-orange"
          >
            <MessageSquare size={18} /> Start Live Chat
          </button>
        </div>

        {/* Contact form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="bg-ink-navy px-8 py-6">
              <div className="tech-label text-safety-orange mb-1">SERVICE REQUEST FORM</div>
              <h2 className="font-heading font-black text-white text-2xl">Submit a Request</h2>
            </div>
            <div className="p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle size={56} className="text-green-500 mx-auto mb-5" />
                  <h3 className="font-heading font-black text-ink-navy text-2xl mb-3">Request Received!</h3>
                  <p className="text-steel-grey text-lg mb-2">Thank you for contacting Roy Property Care.</p>
                  <p className="text-steel-grey">We'll get back to you within 1 business hour.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="tech-label text-ink-navy block mb-1.5">Full Name *</label>
                      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm" placeholder="John Smith" />
                    </div>
                    <div>
                      <label className="tech-label text-ink-navy block mb-1.5">Phone Number</label>
                      <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm" placeholder="(555) 000-0000" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="tech-label text-ink-navy block mb-1.5">Email Address *</label>
                      <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="tech-label text-ink-navy block mb-1.5">Service Needed</label>
                      <select value={form.service_needed} onChange={(e) => setForm({ ...form, service_needed: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm bg-white">
                        <option value="">Select a service...</option>
                        {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="tech-label text-ink-navy block mb-1.5">Message *</label>
                    <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-ink-navy focus:outline-none focus:border-safety-orange transition-colors font-mono text-sm resize-none" placeholder="Describe the repair needed, your address, and the best time to reach you..." />
                  </div>
                  <button type="submit" disabled={loading} className="w-full bg-safety-orange text-white font-black py-4 rounded-lg hover:bg-orange-600 transition-colors focus-orange text-lg disabled:opacity-60">
                    {loading ? 'Submitting Request...' : 'Submit Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="tech-label text-safety-orange mb-3">HQ LOCATION MAP</div>
        <div className="rounded-2xl overflow-hidden border-2 border-gray-200 shadow-xl">
          <iframe
            title="Roy Property Care Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3028.1!2d-73.7559!3d40.6026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c27f7d5e3af7b3%3A0x1!2s5145+Almeda+Ave%2C+Far+Rockaway%2C+NY+11691!5e0!3m2!1sen!2sus!4v1"
            width="100%"
            height="420"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="mt-3 flex items-center gap-2 text-steel-grey text-sm font-mono">
          <MapPin size={14} className="text-safety-orange" />
          5145 Almeda Ave, Apt 6F, Far Rockaway, NY 11691
        </div>
      </div>
    </div>
  );
}