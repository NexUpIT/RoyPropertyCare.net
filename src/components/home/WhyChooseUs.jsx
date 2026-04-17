import { Shield, Clock, Star, Heart } from 'lucide-react';

const reasons = [
  {
    icon: Shield,
    code: 'SPEC-01',
    title: 'Experienced & Skilled Team',
    desc: 'Our technicians are vetted professionals with years of hands-on experience across all trades.'
  },
  {
    icon: Clock,
    code: 'SPEC-02',
    title: 'Fast & Dependable Service',
    desc: 'Average response time of 22 minutes. We show up on time, every time, ready to work.'
  },
  {
    icon: Star,
    code: 'SPEC-03',
    title: 'Professional & Respectful',
    desc: 'We treat your home like our own. Clean, courteous, and communicative from start to finish.'
  },
  {
    icon: Heart,
    code: 'SPEC-04',
    title: 'Customer Satisfaction Focused',
    desc: '100% satisfaction guarantee. We don\'t stop until the job is done right.'
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-ink-navy">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="tech-label text-safety-orange mb-2">SYSTEM SPECIFICATIONS</div>
          <h2 className="font-heading font-black text-white text-3xl sm:text-4xl tracking-tight">
            Why Choose RPC?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.code}
                className="group bg-white/5 border border-white/10 hover:border-safety-orange rounded-xl p-6 transition-all duration-300 hover:bg-white/10"
              >
                <div className="tech-label text-steel-grey mb-3">{r.code}</div>
                <div className="w-12 h-12 bg-safety-orange/10 border border-safety-orange/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-safety-orange group-hover:border-safety-orange transition-colors">
                  <Icon size={22} className="text-safety-orange group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-white text-lg mb-2 tracking-tight">{r.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{r.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}