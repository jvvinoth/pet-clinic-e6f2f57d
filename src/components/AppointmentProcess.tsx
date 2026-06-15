import React, { useEffect, useRef } from 'react';
import { Calendar, ClipboardCheck, Heart } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Calendar,
  ClipboardCheck,
  Heart,
};

export const AppointmentProcess: React.FC = () => {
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
      ref={sectionRef}
      className="bg-background py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto" data-reveal>
          <p className="text-sm uppercase tracking-wide text-accent font-medium opacity-0 translate-y-8 transition-all duration-600 ease-out">
            {siteContent.appointmentProcess.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-primary font-heading mt-3 opacity-0 translate-y-8 transition-all duration-600 ease-out">
            {siteContent.appointmentProcess.heading}
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-16">
          {siteContent.appointmentProcess.steps.map((step, index) => {
            const Icon = iconMap[step.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                data-reveal
                className="text-center opacity-0 translate-y-8 transition-all duration-600 ease-out"
              >
                {/* Step Number */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent font-bold text-xl font-heading mb-6">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <Icon className="w-12 h-12 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-2xl md:text-3xl font-semibold text-primary font-heading mb-3">
                  {step.title}
                </h3>
                <p className="text-base text-text-muted leading-relaxed max-w-sm mx-auto">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
