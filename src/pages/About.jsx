import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="pt-24 lg:pt-32">
      {/* Header */}
      <section className="py-16 bg-muted/50 blueprint-line">
        <div className="max-w-7xl mx-auto px-6">
          <span className="tech-label text-accent mb-4 block">ABOUT RPC</span>
          <h1 className="font-heading font-black text-4xl lg:text-5xl tracking-tight text-foreground mb-4">
            About Roy Property Care
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Trusted handyman service in Far Rockaway, NY providing reliable, professional repair and maintenance services.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-sm overflow-hidden">
                <img
                  src="https://media.base44.com/images/public/69c776de52fdc62fe5f506f5/360d42499_generated_88924275.png"
                  alt="Professional organized tool workspace at Roy Property Care"
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-primary/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <span className="tech-label text-accent text-[10px]">EST. FAR ROCKAWAY, NY</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-heading font-extrabold text-2xl tracking-tight mb-4">Who We Are</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Roy Property Care (RPC) is a trusted handyman service based in Far Rockaway, NY. 
                  We provide reliable, professional repair and maintenance services for homes and 
                  apartments. Our team of skilled professionals is committed to delivering precision-engineered 
                  solutions with the highest level of craftsmanship and care.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 border border-border rounded-sm">
                  <div className="w-12 h-12 bg-accent/10 rounded-sm flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-heading font-bold text-lg tracking-tight mb-2">Our Mission</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Provide dependable property care services with professionalism and integrity.
                  </p>
                </div>

                <div className="p-6 border border-border rounded-sm">
                  <div className="w-12 h-12 bg-accent/10 rounded-sm flex items-center justify-center mb-4">
                    <Eye className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-heading font-bold text-lg tracking-tight mb-2">Our Vision</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Become a trusted name in handyman and repair services across New York and beyond.
                  </p>
                </div>
              </div>

              <Link to="/contact">
                <Button className="bg-accent hover:bg-accent/90 text-white font-heading font-bold text-sm rounded-sm h-11 px-6 gap-2 mt-4">
                  WORK WITH US <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}