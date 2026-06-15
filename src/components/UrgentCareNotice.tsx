import React, { useEffect, useRef } from 'react';
import { AlertCircle, Phone, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const UrgentCareNotice: React.FC = () => {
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

  return (
    <section
      ref={sectionRef}
      className="bg-surface py-16 md:py-24"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div
          data-reveal
          className="bg-accent/5 border-2 border-accent rounded-2xl p-8 md:p-12 opacity-0 translate-y-8 transition-all duration-600 ease-out"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0">
              <AlertCircle className="w-10 h-10 text-accent" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-semibold text-primary font-heading mb-4">
                {siteContent.urgentCare.heading}
              </h2>
              <p className="text-lg text-text-muted leading-relaxed">
                {siteContent.urgentCare.description}
              </p>
            </div>
          </div>

          {/* Emergency Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="flex items-center gap-3 bg-white rounded-xl p-6 border border-border">
              <Phone className="w-8 h-8 text-accent flex-shrink-0" />
              <div>
                <p className="text-sm text-text-muted mb-1">Call Now</p>
                <a
                  href="tel:5559876543"
                  className="text-xl font-semibold text-primary hover:text-accent transition-colors"
                >
                  (555) 987-6543
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white rounded-xl p-6 border border-border">
              <Clock className="w-8 h-8 text-accent flex-shrink-0" />
              <div>
                <p className="text-sm text-text-muted mb-1">Availability</p>
                <p className="text-xl font-semibold text-primary">
                  24/7 Emergencies
                </p>
              </div>
            </div>
          </div>

          {/* Note */}
          <div className="mt-6 p-4 bg-white rounded-xl border border-border">
            <p className="text-sm text-text-muted leading-relaxed">
              <strong className="text-text">Important:</strong> {siteContent.urgentCare.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
