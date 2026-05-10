'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle, Award, Users, Building2 } from 'lucide-react';

const highlights = [
  'Licensed & certified construction professionals',
  'In-house architecture and 3D design team',
  'Premium materials sourced from trusted suppliers',
  'On-time delivery with zero compromise on quality',
  'Post-construction support & maintenance',
];

const badges = [
  { icon: Award, label: 'ISO Certified', sub: 'Quality Assured' },
  { icon: Users, label: '1200+ Clients', sub: 'Across Tamil Nadu' },
  { icon: Building2, label: '500+ Projects', sub: 'Delivered On Time' },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-5"
        style={{ background: 'radial-gradient(circle, #D4AF37, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image collage */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80"
                alt="Luxury home construction"
                className="rounded-2xl w-full h-64 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
                alt="Architecture design"
                className="rounded-2xl w-full h-64 object-cover mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&q=80"
                alt="Interior design"
                className="rounded-2xl w-full h-48 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80"
                alt="Modern villa"
                className="rounded-2xl w-full h-48 object-cover mt-4"
              />
            </div>
            {/* Years badge */}
            <motion.div
              className="absolute -bottom-4 -right-4 glass-gold rounded-2xl p-5 text-center shadow-gold"
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 0.4, type: 'spring' }}
            >
              <p className="font-heading text-4xl font-bold text-gold-400">15+</p>
              <p className="text-white/60 text-sm mt-1">Years of<br />Excellence</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="gold-divider mb-6" />
            <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">About Us</p>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Crafting Spaces That<br />
              <span className="text-gold-gradient">Inspire Lives</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-6">
              Founded by Vasanthakumar, Nachiyar Homes has been the most trusted name in construction
              and architecture across Chennai and Devakottai for over 15 years. We combine traditional
              Tamil craftsmanship with modern engineering precision.
            </p>
            <p className="text-white/60 leading-relaxed mb-8">
              Every project we undertake is a promise — a commitment to deliver not just a structure,
              but a home where memories are made and legacies are built.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-10">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-white/70">
                  <CheckCircle size={16} className="text-gold-400 mt-0.5 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>

            {/* Badges */}
            <div className="flex flex-wrap gap-4">
              {badges.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-center gap-3 glass px-4 py-3 rounded-xl">
                  <div className="w-9 h-9 rounded-lg glass-gold flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{label}</p>
                    <p className="text-white/40 text-xs">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
