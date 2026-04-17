import { Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTABanner() {
  return (
    <section className="py-20 bg-safety-orange relative overflow-hidden">
      {/* Blueprint lines */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />
      <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4" />

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <div className="tech-label text-white/70 mb-3">DISPATCH READY</div>
        <h2 className="font-heading font-black text-white text-3xl sm:text-5xl tracking-tight mb-4">
          Need a Repair Today?
        </h2>
        <p className="text-white/80 text-lg mb-10">
          Our team is standing by. Call now or start a live chat — fast response guaranteed.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="tel:5188883007"
            className="bg-white text-safety-orange font-black px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-3 text-lg focus-orange shadow-xl"
          >
            <Phone size={22} /> (518) 888-3007
          </a>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('openChat'))}
            className="bg-ink-navy text-white font-bold px-8 py-4 rounded-lg hover:bg-ink-navy/80 transition-colors flex items-center gap-3 text-lg focus-orange"
          >
            <MessageSquare size={22} /> Start Live Chat
          </button>
        </div>
      </div>
    </section>
  );
}