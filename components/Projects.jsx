'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, MapPin } from 'lucide-react';

const categories = ['All', 'Residential', 'Commercial', 'Interior', '3D Design'];

const projects = [
  {
    title: 'The Grand Oasis Villa',
    category: 'Residential',
    location: 'Chennai, Tamil Nadu',
    area: '4,200 sq ft',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    tag: 'Luxury Villa',
  },
  {
    title: 'Devakottai Heritage Bungalow',
    category: 'Residential',
    location: 'Devakottai, Tamil Nadu',
    area: '3,600 sq ft',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    tag: 'Heritage Style',
  },
  {
    title: 'Nexus Business Tower',
    category: 'Commercial',
    location: 'Chennai, Tamil Nadu',
    area: '18,000 sq ft',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    tag: 'Commercial',
  },
  {
    title: 'Modern Farmhouse Retreat',
    category: 'Residential',
    location: 'Karaikudi, Tamil Nadu',
    area: '2,800 sq ft',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    tag: 'Farmhouse',
  },
  {
    title: 'Prestige Interior Studio',
    category: 'Interior',
    location: 'Chennai, Tamil Nadu',
    area: '1,500 sq ft',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
    tag: 'Interior',
  },
  {
    title: 'Skyline Residence 3D Elevation',
    category: '3D Design',
    location: 'Chennai, Tamil Nadu',
    area: '3,000 sq ft',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    tag: '3D Elevation',
  },
];

export default function Projects() {
  const [active, setActive] = useState('All');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-padding bg-dark-900 relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D4AF37, transparent)' }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="gold-divider mx-auto mb-6" />
            <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">Our Portfolio</p>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-4">
              Featured <span className="text-gold-gradient">Projects</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Every project tells a story of vision, craftsmanship, and a relentless pursuit of excellence.
            </p>
          </motion.div>
        </div>

        {/* Filter tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === cat
                  ? 'bg-gold-500 text-dark-900 shadow-gold'
                  : 'glass text-white/60 hover:text-gold-400 hover:border-gold-500/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
              >
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/30 to-transparent" />

                  {/* Tag */}
                  <span className="absolute top-4 left-4 glass-gold text-gold-400 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {p.tag}
                  </span>

                  {/* Arrow icon */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <ArrowUpRight size={16} className="text-gold-400" />
                  </div>
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-heading text-lg font-bold text-white mb-1">{p.title}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-white/50 text-xs">
                      <MapPin size={11} />
                      <span>{p.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/40 text-xs">
                      <span>{p.area}</span>
                      <span>·</span>
                      <span>{p.year}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <a href="#contact" className="btn-outline-gold px-8 py-3.5 rounded-2xl text-sm font-semibold inline-block">
            Start Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
