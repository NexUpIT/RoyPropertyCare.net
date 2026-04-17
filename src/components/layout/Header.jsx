import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Service Areas', path: '/service-areas' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Contact', path: '/contact' },
  { label: 'Affiliate / Join Us', path: '/affiliate' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="w-full bg-ink-navy sticky top-0 z-50 shadow-lg">
      {/* Top bar */}
      <div className="bg-ink-navy border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="tech-label text-steel-grey hidden sm:block">
            LOC: FAR ROCKAWAY, NY 11691 | OPEN MON–SAT 8AM–6PM
          </span>
          <div className="flex items-center gap-4">
            <a href="tel:5188883007" className="flex items-center gap-1.5 text-white/80 hover:text-safety-orange transition-colors text-sm font-mono">
              <Phone size={13} /> (518) 888-3007
            </a>
            <a href="mailto:office@roypropertycare.com" className="flex items-center gap-1.5 text-white/80 hover:text-safety-orange transition-colors text-sm font-mono hidden md:flex">
              <Mail size={13} /> office@roypropertycare.com
            </a>
            <Link
              to="/contact"
              className="bg-safety-orange text-white text-xs font-bold px-3 py-1.5 rounded focus-orange tracking-wide hover:bg-orange-600 transition-colors"
            >
              GET FREE ESTIMATE
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-safety-orange rounded flex items-center justify-center font-heading font-black text-white text-lg tracking-tight">
            RPC
          </div>
          <div>
            <div className="font-heading font-black text-white text-lg leading-none tracking-tight">
              Roy Property Care
            </div>
            <div className="tech-label text-steel-grey mt-0.5">Reliable Repairs. Quality Care</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 text-sm font-semibold tracking-wide transition-colors rounded focus-orange ${
                pathname === link.path
                  ? 'text-safety-orange border-b-2 border-safety-orange'
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-white p-2 focus-orange rounded"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-ink-navy border-t border-white/10 px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={`block py-3 border-b border-white/5 text-sm font-semibold tracking-wide transition-colors ${
                pathname === link.path ? 'text-safety-orange' : 'text-white/80 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}