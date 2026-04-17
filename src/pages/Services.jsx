import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Settings, Leaf, ArrowRight, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import ProjectGallerySection from '@/components/gallery/ProjectGallerySection';
import BookingWidget from '@/components/booking/BookingWidget';
import FAQSection from '@/components/faq/FAQSection';
import LocalBusinessSchema from '@/components/seo/LocalBusinessSchema';

const SERVICES = [
  {
    icon: Wrench,
    id: 'RPR-01',
    title: 'Property Repair',
    description: 'Full-scope property repair services for homes and residential units.',
    image: 'https://media.base44.com/images/public/69c776de52fdc62fe5f506f5/d9d92a820_generated_7bb6fe25.png',
    items: ['Doors & Windows', 'Locks & Hardware', 'Fixtures & Fittings', 'Structural Repairs'],
  },
  {
    icon: Settings,
    id: 'MNT-02',
    title: 'General Maintenance',
    description: 'Ongoing maintenance solutions to keep your property in top condition.',
    image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=800&q=80',
    items: ['Preventive Inspections', 'Minor Repairs', 'Appliance Upkeep', 'Seasonal Maintenance'],
  },
  {
    icon: Leaf,
    id: 'LND-03',
    title: 'Landscaping',
    description: 'Professional outdoor care to keep your property looking its best year-round.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    items: ['Lawn Mowing & Edging', 'Garden Bed Maintenance', 'Shrub & Hedge Trimming', 'Seasonal Cleanup'],
  },
];

export default function Services() {
  return (
    <div className="pt-24 lg:pt-32">
      <LocalBusinessSchema />
      {/* Header */}
      <section className="py-16 bg-muted/50 blueprint-line">
        <div className="max-w-7xl mx-auto px-6">
          <span className="tech-label text-accent mb-4 block">SERVICE CATALOG</span>
          <h1 className="font-heading font-black text-4xl lg:text-5xl tracking-tight text-foreground mb-4">
            Our Handyman Services
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Precision-engineered solutions for every property repair and maintenance need. Each service delivered with professional excellence.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              <div className={i % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="relative overflow-hidden rounded-sm group">
                  <img
                    src={service.image}
                    alt={`${service.title} - Professional handyman service`}
                    className="w-full aspect-[4/3] object-cover transition-all duration-500 group-hover:scale-105 group-hover:grayscale"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/80 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="text-center text-primary-foreground px-6">
                      <p className="tech-label text-accent mb-2">SERVICE ID: {service.id}</p>
                      <p className="font-heading font-bold text-lg">ANSI Compliant | Est. 2-4 Hours</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-accent/10 rounded-sm flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-accent" />
                  </div>
                  <div>
                    <span className="tech-label text-muted-foreground/50 text-[10px] block">
                      SVC:{service.id}
                    </span>
                    <h2 className="font-heading font-extrabold text-2xl tracking-tight">
                      {service.title}
                    </h2>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                      <span className="text-sm text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3">
                  <Link to="/contact">
                    <Button className="bg-accent hover:bg-accent/90 text-white font-heading font-bold text-sm rounded-sm h-10 px-6 gap-2">
                      REQUEST SERVICE <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <ProjectGallerySection />
      <BookingWidget />
      <FAQSection variant="services" />
    </div>
  );
}