'use client';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Quote, Star } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: 'Rajesh Murugan',
    location: 'Chennai, Tamil Nadu',
    role: 'Homeowner',
    text: 'Nachiyar Homes transformed my vision into a breathtaking reality. The attention to detail, quality of materials, and on-time delivery exceeded every expectation. Our villa is truly a masterpiece.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    name: 'Priya Subramaniam',
    location: 'Devakottai, Tamil Nadu',
    role: 'Business Owner',
    text: 'The 3D elevation design service was incredible. Before a single brick was laid, I could see exactly how my office building would look. The final result matched the render perfectly.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    name: 'Karthik Venkatesan',
    location: 'Chennai, Tamil Nadu',
    role: 'IT Professional',
    text: 'We hired Nachiyar Homes for a complete home renovation. From the interior design to structural changes, everything was executed flawlessly. Their team is professional, punctual, and passionate.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
  },
  {
    name: 'Meena Annamalai',
    location: 'Karaikudi, Tamil Nadu',
    role: 'Homeowner',
    text: 'Building our family home was a dream come true with Vasanthakumar and his team. They understood our traditional preferences and blended them seamlessly with modern design. Highly recommend!',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80',
  },
  {
    name: 'Senthil Kumar',
    location: 'Chennai, Tamil Nadu',
    role: 'Real Estate Developer',
    text: "As a developer, I've worked with many contractors. Nachiyar Homes stands out for their professionalism and commitment to quality. Three commercial projects delivered — zero delays, zero compromises.",
    rating: 5,
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  },
];

export default function Testimonials() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="testimonials" className="section-padding bg-dark-800 relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #D4AF37 0px, transparent 1px, transparent 60px)',
        }}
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
            <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">Client Stories</p>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-4">
              What Our <span className="text-gold-gradient">Clients Say</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              1200+ families trust us with their most important investment. Here&apos;s what they say.
            </p>
          </motion.div>
        </div>

        {/* Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640:  { slidesPerView: 1 },
              768:  { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="gradient-border p-6 h-full flex flex-col">
                  {/* Quote icon */}
                  <Quote size={28} className="text-gold-500 opacity-60 mb-4" fill="currentColor" />

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="text-gold-400" fill="currentColor" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-white/65 text-sm leading-relaxed flex-1 mb-6">&ldquo;{t.text}&rdquo;</p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <img
                      src={t.img}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-gold-500/30"
                    />
                    <div>
                      <p className="text-white font-semibold text-sm">{t.name}</p>
                      <p className="text-white/40 text-xs">{t.role} · {t.location}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
