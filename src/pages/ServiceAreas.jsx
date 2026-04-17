import { MapPin, Phone, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const states = [
  'Texas','Missouri','Connecticut','New Jersey','Florida','Ohio','Nevada','Arizona',
  'Oklahoma','Illinois','Massachusetts','Tennessee','Iowa','California','New Mexico',
  'New York','Washington','Michigan','Pennsylvania'
];

const nearbyAreas = [
  { name: 'Far Rockaway', note: 'PRIMARY HQ', primary: true },
  { name: 'Queens', note: 'FULL COVERAGE' },
  { name: 'Brooklyn', note: 'FULL COVERAGE' },
  { name: 'Nassau County', note: 'FULL COVERAGE' },
  { name: 'Long Island', note: 'AVAILABLE' },
  { name: 'Manhattan', note: 'AVAILABLE' },
];

export default function ServiceAreas() {
  return (
    <div className="bg-arch-white">
      {/* Header */}
      <div className="bg-ink-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="tech-label text-safety-orange mb-2">COVERAGE TERRITORY</div>
          <h1 className="font-heading font-black text-white text-4xl sm:text-5xl tracking-tight mb-4">Service Areas & Coverage</h1>
          <p className="text-white/70 text-xl max-w-2xl">From our Far Rockaway headquarters, we deploy across 19 states nationwide.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        {/* Local coverage */}
        <div>
          <div className="tech-label text-safety-orange mb-2">LOCAL DEPLOYMENT ZONE</div>
          <h2 className="font-heading font-black text-ink-navy text-3xl tracking-tight mb-8">New York Metro Area</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {nearbyAreas.map((area) => (
              <div
                key={area.name}
                className={`flex items-center gap-4 p-5 rounded-xl border-2 transition-all ${
                  area.primary
                    ? 'border-safety-orange bg-safety-orange/5'
                    : 'border-gray-200 bg-white hover:border-safety-orange hover:shadow-md'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${area.primary ? 'bg-safety-orange' : 'bg-gray-100'}`}>
                  <MapPin size={18} className={area.primary ? 'text-white' : 'text-steel-grey'} />
                </div>
                <div>
                  <div className="font-heading font-bold text-ink-navy">{area.name}</div>
                  <div className={`tech-label ${area.primary ? 'text-safety-orange' : 'text-steel-grey'}`}>{area.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map embed */}
        <div>
          <div className="tech-label text-safety-orange mb-2">HQ LOCATION</div>
          <h2 className="font-heading font-black text-ink-navy text-3xl tracking-tight mb-6">Our Headquarters</h2>
          <div className="rounded-xl overflow-hidden border-2 border-gray-200 shadow-xl">
            <iframe
              title="Roy Property Care location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3028.1!2d-73.7559!3d40.6026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c27f7d5e3af7b3%3A0x1!2s5145+Almeda+Ave%2C+Far+Rockaway%2C+NY+11691!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-4 flex items-center gap-2 text-steel-grey text-sm">
            <MapPin size={14} className="text-safety-orange" />
            Mailing: 5145 Almeda Ave, Apt 6F, Far Rockaway, NY 11691 &nbsp;|&nbsp; Registered: 418 Broadway, Ste N, Albany, NY 12207
          </div>
        </div>

        {/* National coverage */}
        <div>
          <div className="tech-label text-safety-orange mb-2">NATIONAL COVERAGE GRID</div>
          <h2 className="font-heading font-black text-ink-navy text-3xl tracking-tight mb-4">19 States. One Trusted Network.</h2>
          <p className="text-steel-grey mb-8 text-lg">We carry full coverage in the following states. Contact us to confirm availability in your specific area.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {states.map((s) => (
              <div key={s} className="flex items-center gap-2 bg-white border border-gray-200 hover:border-safety-orange rounded-lg p-3 transition-all group">
                <CheckCircle size={14} className="text-safety-orange shrink-0" />
                <span className="text-ink-navy text-sm font-semibold">{s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Confirm availability CTA */}
        <div className="bg-ink-navy rounded-2xl p-10 text-center">
          <div className="tech-label text-safety-orange mb-3">AVAILABILITY CHECK</div>
          <h2 className="font-heading font-black text-white text-3xl mb-4">Not Sure If We Cover Your Area?</h2>
          <p className="text-white/70 mb-8">Contact us to confirm availability in your area. We're expanding our network constantly.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="tel:5188883007" className="bg-safety-orange text-white font-black px-8 py-4 rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-3 text-lg focus-orange">
              <Phone size={20} /> Call to Confirm
            </a>
            <Link to="/contact" className="border border-white/20 text-white font-bold px-8 py-4 rounded-lg hover:bg-white/10 transition-colors text-lg focus-orange">
              Send a Message
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}