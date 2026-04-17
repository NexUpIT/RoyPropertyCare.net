import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-navy text-white">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-safety-orange rounded flex items-center justify-center font-heading font-black text-white text-lg">
              RPC
            </div>
            <div>
              <div className="font-heading font-black text-white text-base leading-none">Roy Property Care</div>
              <div className="tech-label text-steel-grey mt-1">Reliable Repairs. Quality Care</div>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Trusted handyman and property repair services in Far Rockaway, NY and surrounding areas.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="tech-label text-safety-orange mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {[
              { label: 'Home', path: '/' },
              { label: 'Services', path: '/services' },
              { label: 'About', path: '/about' },
              { label: 'Reviews', path: '/reviews' },
              { label: 'Contact', path: '/contact' },
              { label: 'Affiliate / Join Us', path: '/affiliate' },
            ].map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="text-white/70 hover:text-safety-orange text-sm transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="tech-label text-safety-orange mb-4">Contact Info</h3>
          <ul className="space-y-3">
            <li>
              <a href="tel:5188883007" className="flex items-start gap-2 text-white/70 hover:text-safety-orange text-sm transition-colors">
                <Phone size={14} className="mt-0.5 shrink-0" /> (518) 888-3007
              </a>
            </li>
            <li>
              <a href="mailto:office@roypropertycare.com" className="flex items-start gap-2 text-white/70 hover:text-safety-orange text-sm transition-colors break-all">
                <Mail size={14} className="mt-0.5 shrink-0" /> office@roypropertycare.com
              </a>
            </li>
            <li className="flex items-start gap-2 text-white/70 text-sm">
              <MapPin size={14} className="mt-0.5 shrink-0" />
              5145 Almeda Ave, Apt 6F,<br />Far Rockaway, NY 11691
            </li>
          </ul>
        </div>

        {/* Live Chat */}
        <div>
          <h3 className="tech-label text-safety-orange mb-4">Live Support</h3>
          <p className="text-white/60 text-sm mb-4">Need help right now? Start a live chat with our team.</p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('openChat'))}
            className="flex items-center gap-2 bg-safety-orange text-white font-bold text-sm px-4 py-2.5 rounded hover:bg-orange-600 transition-colors focus-orange"
          >
            <MessageSquare size={16} /> Start Live Chat
          </button>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="tech-label text-steel-grey">© {year} ROY PROPERTY CARE — ALL RIGHTS RESERVED</span>
          <span className="tech-label text-steel-grey">SYS: ONLINE | LOC: FAR ROCKAWAY, NY</span>
        </div>
      </div>
    </footer>
  );
}