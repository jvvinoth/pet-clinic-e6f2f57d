import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    petName: '',
    message: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('[data-reveal]');
            reveals.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('revealed');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would submit to a backend
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you shortly to confirm your appointment.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      petName: '',
      message: '',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-background py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <p className="text-sm uppercase tracking-wide text-accent font-medium opacity-0 translate-y-8 transition-all duration-600 ease-out">
            {siteContent.contact.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-primary font-heading mt-3 mb-4 opacity-0 translate-y-8 transition-all duration-600 ease-out">
            {siteContent.contact.heading}
          </h2>
          <p className="text-lg text-text-muted opacity-0 translate-y-8 transition-all duration-600 ease-out">
            {siteContent.contact.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div
            data-reveal
            className="lg:col-span-2 bg-surface rounded-2xl p-8 md:p-10 border border-border shadow-sm opacity-0 translate-y-8 transition-all duration-600 ease-out"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-text mb-2"
                  >
                    {siteContent.contact.formLabels.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-text mb-2"
                  >
                    {siteContent.contact.formLabels.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-text mb-2"
                  >
                    {siteContent.contact.formLabels.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="petName"
                    className="block text-sm font-medium text-text mb-2"
                  >
                    {siteContent.contact.formLabels.petName}
                  </label>
                  <input
                    type="text"
                    id="petName"
                    name="petName"
                    value={formData.petName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text mb-2"
                >
                  {siteContent.contact.formLabels.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:ring-2 focus:ring-accent focus:border-accent transition-all outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent text-white px-8 py-4 rounded-full text-lg font-medium hover:scale-102 hover:brightness-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                {siteContent.contact.formLabels.submit}
              </button>
            </form>
          </div>

          {/* Contact Info Sidebar */}
          <div
            data-reveal
            className="space-y-6 opacity-0 translate-y-8 transition-all duration-600 ease-out"
          >
            {/* Visit Us */}
            <div className="bg-surface rounded-2xl p-8 border border-border">
              <h3 className="text-xl font-semibold text-primary font-heading mb-6">
                {siteContent.contact.info.heading}
              </h3>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <div className="text-base text-text-muted whitespace-pre-line">
                    {siteContent.contact.info.address}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <a
                    href={`tel:${siteContent.meta.phone}`}
                    className="text-base text-primary hover:text-accent transition-colors"
                  >
                    {siteContent.contact.info.phone}
                  </a>
                </div>

                <div className="flex gap-3">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <a
                    href={`mailto:${siteContent.meta.email}`}
                    className="text-base text-primary hover:text-accent transition-colors"
                  >
                    {siteContent.contact.info.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-surface rounded-2xl p-8 border border-border">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-accent" />
                <h3 className="text-xl font-semibold text-primary font-heading">
                  Hours
                </h3>
              </div>
              <div className="space-y-2">
                {siteContent.contact.info.hours.map((hour, index) => (
                  <div
                    key={index}
                    className="flex justify-between text-sm"
                  >
                    <span className="text-text-muted">{hour.days}</span>
                    <span className="text-text font-medium">{hour.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-surface rounded-2xl overflow-hidden border border-border h-64">
              <iframe
                src={siteContent.contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pet Clinic Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
