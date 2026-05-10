import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, ArrowUpRight } from 'lucide-react';

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  'Residential Construction',
  'Commercial Buildings',
  '3D Elevation Design',
  'Interior Design',
  'Architecture Planning',
  'Renovation & Remodelling',
];

const socials = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-white/5">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl glass-gold flex items-center justify-center">
                <span className="font-heading font-bold text-gold-400 text-lg">N</span>
              </div>
              <div>
                <p className="font-heading font-bold text-white text-sm leading-tight">Nachiyar</p>
                <p className="text-gold-400 text-xs">Homes & Architecture</p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Building dreams with precision. 15+ years of excellence in luxury construction and architecture across Tamil Nadu.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 glass rounded-xl flex items-center justify-center text-white/40 hover:text-gold-400 hover:border-gold-500/30 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Quick Links</p>
            <ul className="space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-white/40 text-sm hover:text-gold-400 transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Services</p>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-white/40 text-sm hover:text-gold-400 transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Contact</p>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={15} className="text-gold-400 shrink-0 mt-0.5" />
                <p className="text-white/40 text-sm">Chennai & Devakottai, Tamil Nadu, India</p>
              </li>
              <li className="flex gap-3">
                <Phone size={15} className="text-gold-400 shrink-0 mt-0.5" />
                <a href="tel:+919876543210" className="text-white/40 text-sm hover:text-gold-400 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={15} className="text-gold-400 shrink-0 mt-0.5" />
                <a href="mailto:info@nachiyarhomes.com" className="text-white/40 text-sm hover:text-gold-400 transition-colors">
                  info@nachiyarhomes.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Vasanthakumar Nachiyar Homes & Architecture. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-white/25 text-xs hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/25 text-xs hover:text-gold-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
