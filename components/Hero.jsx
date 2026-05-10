'use client';
import { motion } from 'framer-motion';
import { ArrowDown, Play, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&q=80"
          alt="Luxury architecture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/90 via-dark-900/60 to-transparent" />
      </div>

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D4AF37, transparent)' }}
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 glass-gold px-4 py-2 rounded-full mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <MapPin size={14} className="text-gold-400" />
            <span className="text-gold-300 text-sm font-medium">Chennai & Devakottai, Tamil Nadu</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Building{' '}
            <span className="text-gold-gradient">Dreams</span>
            <br />
            With Precision
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            className="text-lg text-white/60 mb-10 max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
          >
            Premier architecture and construction in Tamil Nadu. From luxury villas to commercial
            landmarks — we turn your vision into timeless structures.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <a
              href="#contact"
              className="btn-gold px-8 py-4 rounded-2xl text-base font-bold relative z-10 text-center"
            >
              Start Your Project
            </a>
            <a
              href="#projects"
              className="btn-outline-gold flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-semibold"
            >
              <div className="w-8 h-8 rounded-full glass-gold flex items-center justify-center">
                <Play size={12} className="text-gold-400 ml-0.5" fill="currentColor" />
              </div>
              View Our Work
            </a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            {[
              { value: '15+', label: 'Years Experience' },
              { value: '500+', label: 'Projects Completed' },
              { value: '1200+', label: 'Happy Families' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-heading text-3xl font-bold text-gold-400">{s.value}</p>
                <p className="text-sm text-white/50 mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30 hover:text-gold-400 transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
