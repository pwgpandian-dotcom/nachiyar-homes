'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const info = [
  {
    icon: MapPin,
    label: 'Office Locations',
    lines: ['Chennai, Tamil Nadu', 'Devakottai, Tamil Nadu'],
  },
  {
    icon: Phone,
    label: 'Call Us',
    lines: ['+91 98765 43210', '+91 91234 56789'],
  },
  {
    icon: Mail,
    label: 'Email Us',
    lines: ['info@nachiyarhomes.com', 'projects@nachiyarhomes.com'],
  },
  {
    icon: Clock,
    label: 'Working Hours',
    lines: ['Mon–Sat: 9:00 AM – 7:00 PM', 'Sunday: 10:00 AM – 4:00 PM'],
  },
];

const services = [
  'Residential Construction',
  'Commercial Buildings',
  '3D Elevation Design',
  'Interior Design',
  'Architecture Planning',
  'Renovation & Remodelling',
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-dark-900 relative overflow-hidden">
      {/* Ambient orb */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D4AF37, transparent)' }}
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
            <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-4">
              Start Your <span className="text-gold-gradient">Dream Project</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Ready to build something extraordinary? Our team is here to turn your vision into reality.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {info.map(({ icon: Icon, label, lines }) => (
              <div key={label} className="flex gap-4 glass p-5 rounded-2xl">
                <div className="w-11 h-11 rounded-xl glass-gold flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-gold-400" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-1">{label}</p>
                  {lines.map((l) => (
                    <p key={l} className="text-white text-sm font-medium">{l}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Map embed placeholder */}
            <div className="rounded-2xl overflow-hidden h-48 glass flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="text-gold-400 mx-auto mb-2" />
                <p className="text-white/40 text-sm">Chennai & Devakottai, Tamil Nadu</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {submitted ? (
              <div className="gradient-border p-10 text-center h-full flex flex-col items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <CheckCircle size={56} className="text-gold-400 mx-auto mb-6" />
                </motion.div>
                <h3 className="font-heading text-2xl font-bold text-white mb-3">Message Sent!</h3>
                <p className="text-white/50 text-sm max-w-xs">
                  Thank you for reaching out. Our team will contact you within 24 hours to discuss your project.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="gradient-border p-8 space-y-5">
                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full glass px-4 py-3 rounded-xl text-white placeholder-white/30 text-sm outline-none focus:border-gold-500 border border-white/10 transition-colors duration-200 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full glass px-4 py-3 rounded-xl text-white placeholder-white/30 text-sm outline-none focus:border-gold-500 border border-white/10 transition-colors duration-200 bg-transparent"
                    />
                  </div>
                </div>

                {/* Phone + Service */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      className="w-full glass px-4 py-3 rounded-xl text-white placeholder-white/30 text-sm outline-none focus:border-gold-500 border border-white/10 transition-colors duration-200 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">Service</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full glass px-4 py-3 rounded-xl text-white/70 text-sm outline-none border border-white/10 bg-dark-800 transition-colors duration-200 focus:border-gold-500"
                    >
                      <option value="" className="bg-dark-800">Select service</option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-dark-800">{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project — location, size, budget, timeline..."
                    className="w-full glass px-4 py-3 rounded-xl text-white placeholder-white/30 text-sm outline-none focus:border-gold-500 border border-white/10 transition-colors duration-200 bg-transparent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold w-full py-4 rounded-xl font-bold text-dark-900 flex items-center justify-center gap-3 disabled:opacity-60"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-dark-900/40 border-t-dark-900 rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
