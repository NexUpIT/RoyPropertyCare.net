import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const STATES = [
  'Texas', 'Missouri', 'Connecticut', 'New Jersey', 'Florida', 'Ohio',
  'Nevada', 'Arizona', 'Oklahoma', 'Illinois', 'Massachusetts', 'Tennessee',
  'Iowa', 'California', 'New Mexico', 'New York', 'Washington', 'Michigan', 'Pennsylvania',
];

export default function CoverageHighlight() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="tech-label text-accent mb-4 block">SERVICE TERRITORY</span>
            <h2 className="font-heading font-extrabold text-3xl lg:text-4xl tracking-tight text-foreground mb-6">
              Nationwide Coverage
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Based in Far Rockaway, NY, Roy Property Care provides professional handyman services 
              across 19 states. Our network ensures quality care wherever you need it.
            </p>
            <div className="flex items-center gap-3 mb-8 p-4 bg-accent/5 border border-accent/10 rounded-sm">
              <MapPin className="w-5 h-5 text-accent shrink-0" />
              <div>
                <p className="font-heading font-bold text-sm">Primary Location</p>
                <p className="text-sm text-muted-foreground">Far Rockaway, NY & surrounding areas</p>
              </div>
            </div>
            <Link to="/coverage">
              <Button className="bg-accent hover:bg-accent/90 text-white font-heading font-bold text-sm rounded-sm h-11 px-6 gap-2">
                VIEW FULL COVERAGE <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {STATES.map((state, i) => (
                <motion.div
                  key={state}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="px-4 py-3 border border-border rounded-sm text-center hover:border-accent/30 hover:bg-accent/5 transition-all"
                >
                  <span className="font-heading font-semibold text-sm tracking-tight">{state}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}