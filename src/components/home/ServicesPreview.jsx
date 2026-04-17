import { Link } from 'react-router-dom';
import { Wrench, Settings, Leaf, ArrowRight } from 'lucide-react';

const services = [
  {
    id: 'RPR-01',
    icon: Wrench,
    title: 'Property Repair',
    desc: 'Doors, windows, locks, fixtures & structural repairs.',
    img: 'https://media.base44.com/images/public/69c776de52fdc62fe5f506f5/d9d92a820_generated_7bb6fe25.png',
  },
  {
    id: 'MNT-02',
    icon: Settings,
    title: 'General Maintenance',
    desc: 'Preventive inspections, minor repairs & seasonal upkeep.',
    img: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600&q=80',
  },
  {
    id: 'LND-03',
    icon: Leaf,
    title: 'Landscaping',
    desc: 'Lawn care, garden maintenance & seasonal cleanup.',
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-arch-white blueprint-grid">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="tech-label text-safety-orange mb-2">SERVICE INDEX</div>
            <h2 className="font-heading font-black text-ink-navy text-3xl sm:text-4xl tracking-tight">
              Our Handyman Services
            </h2>
          </div>
          <Link
            to="/services"
            className="hidden sm:flex items-center gap-2 bg-ink-navy text-white font-bold text-sm px-5 py-3 rounded-lg hover:bg-ink-navy/80 transition-colors focus-orange"
          >
            View All Services <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className="service-card group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-safety-orange hover:shadow-xl transition-all duration-300"
                aria-label={`Service: ${s.title}`}
              >
                <div className="relative overflow-hidden h-44">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="service-card-img w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-ink-navy/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="tech-label text-safety-orange mb-1">SERVICE ID: {s.id}</div>
                      <div className="text-white text-sm font-semibold">Click to learn more</div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon size={16} className="text-safety-orange" />
                    <span className="font-heading font-bold text-ink-navy text-sm">{s.title}</span>
                  </div>
                  <p className="text-steel-grey text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 sm:hidden text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-ink-navy text-white font-bold text-sm px-6 py-3 rounded-lg hover:bg-ink-navy/80 transition-colors focus-orange"
          >
            View All Services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}