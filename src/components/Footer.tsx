import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Award } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const socialIconMap = {
  Facebook,
  Instagram,
  Twitter,
};

export const Footer: React.FC = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Column 1 - Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold font-heading mb-3">
              {siteContent.footer.clinicName}
            </h3>
            <p className="text-white/70 text-base leading-relaxed max-w-md mb-6">
              {siteContent.footer.tagline}
            </p>
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/20 text-white px-4 py-2 rounded-full">
              <Award className="w-4 h-4" />
              <span className="text-sm font-medium">{siteContent.footer.badge}</span>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {siteContent.footer.social.map((social) => {
                const Icon = socialIconMap[social.icon as keyof typeof socialIconMap];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    aria-label={social.platform}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors duration-200"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-lg font-semibold font-heading mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Hours & Contact */}
          <div>
            <h4 className="text-lg font-semibold font-heading mb-4">Hours</h4>
            <ul className="space-y-2 mb-6">
              {siteContent.footer.hours.map((hour, index) => (
                <li key={index} className="text-sm">
                  <span className="text-white/70">{hour.days}:</span>
                  <br />
                  <span className="text-white">{hour.time}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <a
                href={`tel:${siteContent.meta.phone}`}
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                {siteContent.footer.contact.phone}
              </a>
              <a
                href={`mailto:${siteContent.meta.email}`}
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                {siteContent.footer.contact.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            {siteContent.footer.copyright}
          </p>
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{siteContent.footer.contact.address}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
