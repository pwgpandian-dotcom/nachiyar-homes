'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Home, Building2, Layers, Palette, Ruler, Wrench } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Construction',
    desc: 'Custom luxury homes and villas built to your exact specifications with premium materials and expert craftsmanship.',
    tag: 'Most Popular',
  },
  {
    icon: Building2,
    title: 'Commercial Buildings',
    desc: 'Office complexes, retail spaces, and industrial facilities designed for functionality and aesthetic appeal.',
    tag: null,
  },
  {
    icon: Layers,
    title: '3D Elevation Design',
    desc: 'Photorealistic 3D renderings and elevations so you visualize your dream home before a single brick is laid.',
    tag: 'New',
  },
  {
    icon: Palette,
    title: 'Interior Design',
    desc: 'End-to-end interior solutions — from concept to execution — with curated materials and bespoke furniture.',
    tag: null,
  },
  {
    icon: Ruler,
    title: 'Architecture Planning',
    desc: 'Comprehensive architectural drawings, structural plans, and approvals handled by our in-house team.',
    tag: null,
  },
  {
    icon: Wrench,
    title: 'Renovation & Remodelling',
    desc: 'Transform existing spaces with precision renovation work that respects your budget and timeline.',
    tag: null,
  },
];

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="section-padding bg-dark-800 relative overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, #D4AF37 0px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, #D4AF37 0px, transparent 1px, transparent 80px)' }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="gold-divider mx-auto mb-6" />
            <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">What We Offer</p>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-4">
              Our <span className="text-gold-gradient">Services</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              From the first sketch to the final finish — every service is delivered with
              uncompromising quality and attention to detail.
            </p>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                className="gradient-border p-6 card-hover group"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                {/* Tag */}
                {s.tag && (
                  <span className="inline-block glass-gold text-gold-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    {s.tag}
                  </span>
                )}

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl glass-gold flex items-center justify-center mb-5 group-hover:shadow-gold transition-shadow duration-300">
                  <Icon size={22} className="text-gold-400" />
                </div>

                <h3 className="font-heading text-xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>

                <div className="mt-6 flex items-center gap-2 text-gold-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn more</span>
                  <span>→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
