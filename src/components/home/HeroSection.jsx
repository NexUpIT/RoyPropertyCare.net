import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden blueprint-line">
      {/* Padding for header */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40" />
        <img
          src="https://media.base44.com/images/public/69c776de52fdc62fe5f506f5/1125540b6_generated_06ae3357.png"
          alt="Precision level tool on oak surface representing professional property care"
          className="absolute right-0 top-0 w-full h-full object-cover opacity-30 lg:opacity-50"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="tech-label text-accent inline-block mb-6 border border-accent/20 px-3 py-1 rounded-sm">
              TRUSTED PROPERTY REPAIR & HANDYMAN EXPERTS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-foreground tracking-tight leading-[1.1] mb-6"
          >
            Your Trusted Property Repair &{' '}
            <span className="text-accent">Handyman Experts</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg"
          >
            Professional, reliable, and fast handyman services for homes and apartments. 
            Precision-engineered solutions for every repair.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/contact">
              <Button className="bg-accent hover:bg-accent/90 text-white font-heading font-bold text-sm tracking-wide rounded-sm h-12 px-8 gap-2">
                GET FREE ESTIMATE
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="tel:5188883007">
              <Button variant="outline" className="font-heading font-bold text-sm tracking-wide rounded-sm h-12 px-8 gap-2 border-foreground/20">
                <Phone className="w-4 h-4" />
                CALL NOW
              </Button>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 flex gap-12"
          >
            {[
              { value: '19', label: 'STATES COVERED' },
              { value: '24/7', label: 'SUPPORT' },
              { value: '100%', label: 'SATISFACTION' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading font-black text-3xl text-foreground">{stat.value}</p>
                <p className="tech-label text-muted-foreground mt-1 text-[10px]">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}