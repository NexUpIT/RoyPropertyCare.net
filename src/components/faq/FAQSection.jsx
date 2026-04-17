import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const HOME_FAQS = [
  { q: 'What areas do you serve?', a: 'We are based in Far Rockaway, NY (11691) and serve the entire New York metro area including Queens, Brooklyn, Nassau County, and Long Island. We also have partner coverage across 19 states nationwide.' },
  { q: 'How quickly can you respond to a repair request?', a: 'For local service requests, our average response time is same-day or next morning. For urgent repairs, call us directly at (518) 888-3007 and we\'ll dispatch a technician as fast as possible.' },
  { q: 'Do you offer free estimates?', a: 'Yes! We provide free estimates for all services. Simply fill out our contact form or call us and we\'ll assess your needs before any work begins — no hidden fees.' },
  { q: 'Are your technicians licensed and insured?', a: 'All RPC technicians are experienced, background-checked professionals. We carry full liability insurance for your peace of mind on every job.' },
  { q: 'What payment methods do you accept?', a: 'We accept cash, check, Zelle, Venmo, and all major credit/debit cards. Payment is collected upon job completion unless otherwise arranged.' },
  { q: 'Do you guarantee your work?', a: 'Absolutely. We stand behind every job with a 100% satisfaction guarantee. If you\'re not happy with the result, we\'ll return to make it right at no additional cost.' },
];

const SERVICE_FAQS = [
  { q: 'How long does a typical handyman job take?', a: 'Most standard repairs take 1–4 hours. Larger projects like painting a full room or extensive plumbing work may take a full day. We\'ll give you an accurate time estimate before starting.' },
  { q: 'Do I need to supply any materials or tools?', a: 'No — our technicians arrive fully equipped with professional-grade tools. For materials (paint, fixtures, hardware), we can supply them or work with materials you provide, whichever you prefer.' },
  { q: 'Can you handle both small and large jobs?', a: 'Yes. From hanging a single shelf to a full room repaint or multi-room repair job, we scale to your needs. No job is too small or too large for our team.' },
  { q: 'What if I need repairs in multiple service categories?', a: 'No problem at all. Our technicians are multi-skilled and can handle combinations of repairs in a single visit — for example, patching drywall and repainting in the same appointment.' },
  { q: 'Do you work on rental properties and apartments?', a: 'Yes, we work with landlords, property managers, and individual tenants. We can coordinate directly with property owners or tenants to schedule access and complete repairs efficiently.' },
  { q: 'Can I book recurring maintenance visits?', a: 'Absolutely. We offer recurring maintenance plans for landlords and property managers. Contact us to discuss a schedule tailored to your property needs.' },
];

export default function FAQSection({ variant = 'home' }) {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = variant === 'home' ? HOME_FAQS : SERVICE_FAQS;
  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-20 bg-arch-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="tech-label text-safety-orange mb-2">KNOWLEDGE BASE</div>
          <h2 className="font-heading font-black text-ink-navy text-3xl sm:text-4xl tracking-tight">Frequently Asked Questions</h2>
          <p className="text-steel-grey mt-3 text-lg">Everything you need to know about our services.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className={`border-2 rounded-xl overflow-hidden transition-all duration-200 ${openIndex === i ? 'border-safety-orange' : 'border-gray-200'}`}>
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                aria-expanded={openIndex === i}
              >
                <span className="font-heading font-bold text-ink-navy text-base pr-4">{faq.q}</span>
                <ChevronDown
                  size={20}
                  className={`text-safety-orange shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 pt-0 bg-white">
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-steel-grey leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-ink-navy rounded-2xl p-8">
          <div className="tech-label text-safety-orange mb-2">STILL HAVE QUESTIONS?</div>
          <h3 className="font-heading font-black text-white text-xl mb-4">We're here to help</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="tel:5188883007" className="bg-safety-orange text-white font-bold px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors text-sm">Call (518) 888-3007</a>
            <button onClick={() => window.dispatchEvent(new CustomEvent('openChat'))} className="border border-white/20 text-white font-bold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors text-sm">Start Live Chat</button>
          </div>
        </div>
      </div>
    </section>
  );
}