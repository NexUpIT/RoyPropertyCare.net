import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const COVERAGE_STATES = [
  'Texas', 'Missouri', 'Connecticut', 'New Jersey', 'Florida', 'Ohio',
  'Nevada', 'Arizona', 'Oklahoma', 'Illinois', 'Massachusetts', 'Tennessee',
  'Iowa', 'California', 'New Mexico', 'New York', 'Washington', 'Michigan', 'Pennsylvania',
];

const NEARBY_AREAS = ['Queens', 'Brooklyn', 'Nassau County', 'Long Island', 'Manhattan'];

export default function Coverage() {
  return (
    <div className="pt-24 lg:pt-32">
      {/* Header */}
      <section className="py-16 bg-muted/50 blueprint-line">
        <div className="max-w-7xl mx-auto px-6">
          <span className="tech-label text-accent mb-4 block">SERVICE TERRITORY</span>
          <h1 className="font-heading font-black text-4xl lg:text-5xl tracking-tight text-foreground mb-4">
            Service Areas & Coverage
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Full coverage across 19 states with our primary operations in Far Rockaway, NY.
          </p>
        </div>
      </section>

      {/* Primary location */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="p-8 border border-accent/20 bg-accent/5 rounded-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-accent rounded-sm flex items-center justify-center">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <span className="tech-label text-accent text-[10px] block">PRIMARY HQ</span>
                    <h2 className="font-heading font-extrabold text-2xl tracking-tight">Far Rockaway, NY</h2>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our home base of operations. We provide comprehensive handyman and repair services 
                  throughout the Far Rockaway area and all surrounding neighborhoods.
                </p>
                <h3 className="font-heading font-bold text-sm mb-4">Nearby Service Areas</h3>
                <div className="flex flex-wrap gap-2">
                  {NEARBY_AREAS.map((area) => (
                    <span key={area} className="px-3 py-1.5 bg-background border border-border rounded-sm text-sm font-heading font-medium">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              {/* Map embed */}
              <div className="rounded-sm overflow-hidden border border-border h-full min-h-[300px]">
                <iframe
                  title="Roy Property Care Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3029.8!2d-73.7546!3d40.6055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2447e0c7cfbf1%3A0x0!2s5145+Almeda+Ave%2C+Far+Rockaway%2C+NY+11691!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '300px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Coverage States */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="tech-label text-accent mb-4 block">FULL COVERAGE NETWORK</span>
            <h2 className="font-heading font-extrabold text-3xl lg:text-4xl tracking-tight text-foreground mb-4">
              19 States. One Standard of Excellence.
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              We carry full coverage in the following states. Contact us to confirm availability in your area.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {COVERAGE_STATES.map((state, i) => (
              <motion.div
                key={state}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                className="p-4 bg-card border border-border rounded-sm text-center hover:border-accent/30 hover:shadow-md transition-all cursor-default group"
              >
                <div className="w-2 h-2 bg-accent/40 group-hover:bg-accent rounded-full mx-auto mb-3 transition-colors" />
                <span className="font-heading font-semibold text-sm tracking-tight">{state}</span>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/contact">
              <Button className="bg-accent hover:bg-accent/90 text-white font-heading font-bold text-sm rounded-sm h-11 px-8 gap-2">
                <Phone className="w-4 h-4" />
                CONTACT US FOR AVAILABILITY
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}