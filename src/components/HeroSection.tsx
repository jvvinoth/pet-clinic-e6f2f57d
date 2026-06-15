import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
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

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-surface pt-24 md:pt-32 pb-16 md:pb-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content (60%) */}
          <div className="lg:col-span-3">
            <h1
              data-reveal
              className="text-5xl md:text-6xl lg:text-7xl font-semibold text-primary font-heading leading-tight tracking-tight max-w-2xl opacity-0 translate-y-8 transition-all duration-600 ease-out"
            >
              {siteContent.hero.headline}
            </h1>
            <p
              data-reveal
              className="text-lg md:text-xl text-text-muted leading-relaxed max-w-xl mt-6 opacity-0 translate-y-8 transition-all duration-600 ease-out"
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              data-reveal
              className="flex flex-col sm:flex-row gap-4 mt-8 opacity-0 translate-y-8 transition-all duration-600 ease-out"
            >
              <button
                onClick={scrollToContact}
                className="bg-accent text-white px-8 py-4 rounded-full text-lg font-medium hover:scale-102 hover:brightness-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                {siteContent.hero.primaryCta}
              </button>
              <a
                href={`tel:${siteContent.meta.phone}`}
                className="border-2 border-primary text-primary px-8 py-4 rounded-full text-lg font-medium hover:bg-primary hover:text-white transition-all duration-200 text-center"
              >
                {siteContent.hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Right Column - Image (40%) */}
          <div
            data-reveal
            className="lg:col-span-2 opacity-0 translate-x-8 transition-all duration-600 ease-out"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl group">
              <img
                src={siteContent.hero.imageUrl}
                alt={siteContent.hero.imageAlt}
                className="w-full h-full object-cover aspect-[4/5] group-hover:scale-105 transition-transform duration-400"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
