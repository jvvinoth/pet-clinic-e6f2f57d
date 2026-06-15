import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-2xl font-semibold text-primary font-heading"
          >
            {siteContent.header.clinicName}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {siteContent.header.nav.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-base text-text hover:text-primary transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Phone - Desktop only */}
            <a
              href={`tel:${siteContent.meta.phone}`}
              className="hidden lg:flex items-center gap-2 text-sm text-text-muted hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              {siteContent.header.phoneDisplay}
            </a>

            {/* CTA Button */}
            <button
              onClick={() => scrollToSection('#contact')}
              className="bg-accent text-white px-6 py-2.5 rounded-full font-medium hover:scale-102 hover:brightness-105 transition-all duration-200"
            >
              {siteContent.header.ctaText}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden text-primary"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-primary text-white md:hidden">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <span className="text-2xl font-semibold font-heading">
                {siteContent.header.clinicName}
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col items-center justify-center flex-1 gap-8">
              {siteContent.header.nav.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-3xl font-heading hover:text-accent transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={`tel:${siteContent.meta.phone}`}
                className="text-3xl font-heading hover:text-accent transition-colors duration-200"
              >
                Call Us
              </a>
            </nav>

            {/* Footer */}
            <div className="px-6 py-8 border-t border-white/10 text-center">
              <a
                href={`tel:${siteContent.meta.phone}`}
                className="text-lg opacity-80"
              >
                {siteContent.header.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
