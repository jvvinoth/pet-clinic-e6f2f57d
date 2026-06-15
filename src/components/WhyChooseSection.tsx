import React, { useEffect, useRef } from 'react';
import { Award, Users, Heart, Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Award,
  Users,
  Heart,
};

export const WhyChooseSection: React.FC = () => {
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
      id="about"
      ref={sectionRef}
      className="bg-surface py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Credentials */}
          <div>
            <h2
              data-reveal
              className="text-4xl md:text-5xl font-semibold text-primary font-heading opacity-0 translate-y-8 transition-all duration-600 ease-out"
            >
              {siteContent.whyChooseUs.heading}
            </h2>
            <p
              data-reveal
              className="text-lg text-text-muted mt-4 leading-relaxed opacity-0 translate-y-8 transition-all duration-600 ease-out"
            >
              {siteContent.whyChooseUs.intro}
            </p>

            {/* Credential Points */}
            <div className="space-y-6 mt-8">
              {siteContent.whyChooseUs.credentials.map((credential, index) => {
                const Icon = iconMap[credential.icon as keyof typeof iconMap];
                return (
                  <div
                    key={index}
                    data-reveal
                    className="flex gap-4 opacity-0 translate-y-8 transition-all duration-600 ease-out"
                  >
                    <div className="flex-shrink-0">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-primary">
                        {credential.title}
                      </h3>
                      <p className="text-base text-text-muted mt-1 leading-relaxed">
                        {credential.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Testimonials */}
          <div className="space-y-6">
            {siteContent.whyChooseUs.testimonials.map((testimonial, index) => (
              <div
                key={index}
                data-reveal
                className="bg-background border border-border p-8 rounded-2xl opacity-0 translate-y-8 transition-all duration-600 ease-out hover:shadow-lg transition-shadow"
              >
                <Quote className="w-8 h-8 text-accent mb-4" />
                <p className="text-base text-text leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-primary">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-text-muted mt-1">
                    {testimonial.pet}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
