import React, { useEffect, useRef } from 'react';
import { Heart, Clock, Activity, FileText, Home, Sparkles, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Heart,
  Clock,
  Activity,
  FileText,
  Home,
  Sparkles,
};

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('[data-reveal]');
            reveals.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('revealed');
              }, index * 150);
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

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-background py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-3xl" data-reveal>
          <p className="text-sm uppercase tracking-wide text-accent font-medium opacity-0 translate-y-8 transition-all duration-600 ease-out">
            {siteContent.services.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-primary font-heading mt-3 opacity-0 translate-y-8 transition-all duration-600 ease-out">
            {siteContent.services.heading}
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {siteContent.services.cards.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                data-reveal
                className="bg-surface border border-border p-8 rounded-2xl hover:shadow-xl hover:scale-101 transition-all duration-300 opacity-0 translate-y-8 group"
              >
                <Icon className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-2xl font-semibold text-primary font-heading">
                  {service.title}
                </h3>
                <p className="text-base text-text-muted mt-3 leading-relaxed">
                  {service.description}
                </p>
                {service.link && (
                  <button className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors mt-4 group-hover:gap-3 transition-all duration-200">
                    {service.link}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
