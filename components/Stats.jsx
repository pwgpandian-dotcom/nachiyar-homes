'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { Trophy, Users, Building2, Clock } from 'lucide-react';

const stats = [
  { icon: Trophy, value: 500, suffix: '+', label: 'Projects Completed', sub: 'Residential & Commercial' },
  { icon: Users, value: 1200, suffix: '+', label: 'Happy Families', sub: 'Across Tamil Nadu' },
  { icon: Clock, value: 15, suffix: '+', label: 'Years Experience', sub: 'In Architecture & Construction' },
  { icon: Building2, value: 50, suffix: '+', label: 'Expert Team', sub: 'Architects, Engineers & Designers' },
];

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Gold accent bar at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-700 to-dark-800" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, #D4AF37 0%, transparent 50%), radial-gradient(circle at 80% 50%, #D4AF37 0%, transparent 50%)',
        }}
      />

      <div ref={ref} className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                className="text-center group"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                {/* Icon */}
                <div className="w-14 h-14 mx-auto rounded-2xl glass-gold flex items-center justify-center mb-5 group-hover:shadow-gold transition-shadow duration-300">
                  <Icon size={24} className="text-gold-400" />
                </div>

                {/* Counter */}
                <p className="font-heading text-5xl font-bold text-gold-400 leading-none mb-2">
                  {inView ? (
                    <CountUp end={s.value} duration={2.5} delay={i * 0.1} suffix={s.suffix} />
                  ) : (
                    `0${s.suffix}`
                  )}
                </p>

                <p className="text-white font-semibold text-lg mb-1">{s.label}</p>
                <p className="text-white/40 text-xs">{s.sub}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Gold accent bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
    </section>
  );
}
