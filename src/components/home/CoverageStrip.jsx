import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';

const states = ['Texas','Missouri','Connecticut','New Jersey','Florida','Ohio','Nevada','Arizona','Oklahoma','Illinois','Massachusetts','Tennessee','Iowa','California','New Mexico','New York','Washington','Michigan','Pennsylvania'];

export default function CoverageStrip() {
  return (
    <section className="py-16 bg-arch-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
          <div className="lg:w-72 shrink-0">
            <div className="tech-label text-safety-orange mb-2">COVERAGE GRID</div>
            <h2 className="font-heading font-black text-ink-navy text-2xl sm:text-3xl tracking-tight mb-3">
              19 States.<br />One Trusted Team.
            </h2>
            <p className="text-steel-grey text-sm mb-4 leading-relaxed">
              Serving Far Rockaway, NY as our primary hub with coverage across the nation.
            </p>
            <Link
              to="/service-areas"
              className="inline-flex items-center gap-2 bg-safety-orange text-white font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-orange-600 transition-colors focus-orange"
            >
              View Coverage Map <ArrowRight size={14} />
            </Link>
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap gap-2">
              {states.map((s) => (
                <div
                  key={s}
                  className="flex items-center gap-1.5 bg-ink-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-safety-orange transition-colors cursor-default"
                >
                  <MapPin size={10} className="text-safety-orange" />
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}