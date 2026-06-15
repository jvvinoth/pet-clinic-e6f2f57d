/**
 * Pet Clinic - Site Content
 * All copy, data, and asset URLs for the marketing site
 */

export const siteContent = {
  // Meta information
  meta: {
    title: "Pet Clinic - Compassionate Veterinary Care You Can Trust",
    description: "Expert veterinary care for your beloved pets. From wellness exams to urgent care and surgery, our experienced team provides compassionate, comprehensive medical services when your family needs it most.",
    phone: "(555) 123-4567",
    email: "hello@petclinic.example",
    address: {
      street: "123 Main Street",
      city: "Springfield",
      state: "CA",
      zip: "90210"
    }
  },

  // Header/Navigation
  header: {
    clinicName: "Pet Clinic",
    nav: [
      { label: "Services", href: "#services" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" }
    ],
    ctaText: "Book Now",
    phoneDisplay: "(555) 123-4567"
  },

  // Hero Section
  hero: {
    headline: "Your pet deserves a veterinarian who listens—and a team that cares.",
    subtext: "From routine wellness visits to urgent care, we're here to provide expert, compassionate veterinary medicine when your family needs it most.",
    primaryCta: "Book an appointment",
    secondaryCta: "Call us: (555) 123-4567",
    imageUrl: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Caring veterinarian examining a happy golden retriever"
  },

  // Services Section
  services: {
    overline: "What we offer",
    heading: "Comprehensive care for every stage of your pet's life",
    cards: [
      {
        icon: "Heart",
        title: "Wellness & Prevention",
        description: "Annual exams, vaccinations, parasite control, and dental care to keep your pet healthy year-round.",
        link: "Learn more"
      },
      {
        icon: "Clock",
        title: "Urgent Care",
        description: "Same-day appointments for sudden illness or injury. We're here when your pet needs immediate attention.",
        link: "Learn more"
      },
      {
        icon: "Activity",
        title: "Surgical Services",
        description: "Spay/neuter, soft tissue, and orthopedic procedures performed with precision and compassion.",
        link: "Learn more"
      },
      {
        icon: "FileText",
        title: "In-House Diagnostics",
        description: "Bloodwork, X-ray, and ultrasound—fast, accurate results without leaving our clinic.",
        link: "Learn more"
      },
      {
        icon: "Home",
        title: "Senior Pet Care",
        description: "Specialized support for aging pets, including chronic condition management and comfort care.",
        link: "Learn more"
      },
      {
        icon: "Sparkles",
        title: "Dental Health",
        description: "Professional cleanings and oral health assessments to prevent disease and keep smiles bright.",
        link: "Learn more"
      }
    ]
  },

  // Why Choose Us Section
  whyChooseUs: {
    heading: "Why families trust us",
    intro: "Over 15 years of compassionate veterinary care in Springfield. Our team combines medical expertise with genuine love for animals.",
    credentials: [
      {
        icon: "Award",
        title: "Board-certified veterinarians",
        detail: "Dr. Sarah Chen, DVM, and Dr. Michael Torres, DVM, with specialized training in internal medicine and surgery."
      },
      {
        icon: "Users",
        title: "Thousands of pets cared for",
        detail: "From puppies and kittens to senior companions, we've been a trusted partner in pet health since 2008."
      },
      {
        icon: "Heart",
        title: "Fear-free certified",
        detail: "Our clinic is certified in low-stress handling techniques to make every visit as comfortable as possible for your pet."
      }
    ],
    testimonials: [
      {
        quote: "Dr. Chen saved our dog's life. She took the time to explain everything and made sure we felt confident in the treatment plan. We're forever grateful.",
        author: "Maria Rodriguez",
        pet: "Owner of Max, 8-year-old Labrador"
      },
      {
        quote: "Best vet clinic we've ever been to. The staff genuinely cares about our cats and always remembers their names. It's like family.",
        author: "James Park",
        pet: "Owner of Luna & Oliver"
      },
      {
        quote: "When our puppy ate something he shouldn't have, they got us in the same day and took such good care of him. Professional, kind, and efficient.",
        author: "Emily Thompson",
        pet: "Owner of Charlie, 1-year-old Golden Retriever"
      }
    ]
  },

  // Appointment Process Section
  appointmentProcess: {
    overline: "How it works",
    heading: "Getting care is simple",
    steps: [
      {
        number: "01",
        icon: "Calendar",
        title: "Book online or call",
        description: "Schedule through our online portal 24/7, or give us a call during business hours. We offer same-day appointments for urgent needs."
      },
      {
        number: "02",
        icon: "ClipboardCheck",
        title: "Visit our clinic",
        description: "Arrive 10 minutes early for new patients. Our fear-free certified team will make your pet feel comfortable from the moment you walk in."
      },
      {
        number: "03",
        icon: "Heart",
        title: "Personalized care plan",
        description: "Your vet will create a tailored treatment or wellness plan, and our team will follow up to ensure your pet is thriving."
      }
    ]
  },

  // Urgent Care Notice
  urgentCare: {
    heading: "Need urgent care?",
    description: "We reserve same-day appointment slots for pets with sudden illness or injury. If it's after hours or a life-threatening emergency, please contact:",
    emergencyLine: "Emergency Line: (555) 987-6543",
    hours: "Available 24/7 for emergencies",
    note: "For immediate life-threatening emergencies, call our emergency line or visit the nearest 24-hour animal hospital."
  },

  // Contact Section
  contact: {
    overline: "Get in touch",
    heading: "Book your appointment today",
    description: "Ready to give your pet the care they deserve? Reach out to schedule a visit or ask our team a question.",
    formLabels: {
      name: "Your name",
      email: "Email address",
      phone: "Phone number",
      petName: "Pet's name",
      message: "How can we help?",
      submit: "Send message"
    },
    info: {
      heading: "Visit us",
      address: "123 Main Street\nSpringfield, CA 90210",
      phone: "(555) 123-4567",
      email: "hello@petclinic.example",
      hours: [
        { days: "Monday - Friday", time: "8:00 AM - 6:00 PM" },
        { days: "Saturday", time: "9:00 AM - 4:00 PM" },
        { days: "Sunday", time: "Closed" }
      ]
    },
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.4457!2d-118.24368!3d34.05223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAzJzA4LjAiTiAxMTjCsDE0JzM3LjIiVw!5e0!3m2!1sen!2sus!4v1234567890"
  },

  // Footer
  footer: {
    clinicName: "Pet Clinic",
    tagline: "Compassionate care for every pet, every time.",
    quickLinks: [
      { label: "Services", href: "#services" },
      { label: "About Us", href: "#about" },
      { label: "Contact", href: "#contact" },
      { label: "Book Appointment", href: "#contact" }
    ],
    hours: [
      { days: "Mon-Fri", time: "8:00 AM - 6:00 PM" },
      { days: "Saturday", time: "9:00 AM - 4:00 PM" },
      { days: "Sunday", time: "Closed" }
    ],
    contact: {
      phone: "(555) 123-4567",
      email: "hello@petclinic.example",
      address: "123 Main Street, Springfield, CA 90210"
    },
    badge: "Fear Free Certified Clinic",
    copyright: "© 2024 Pet Clinic. All rights reserved.",
    social: [
      { platform: "Facebook", icon: "Facebook", url: "#" },
      { platform: "Instagram", icon: "Instagram", url: "#" },
      { platform: "Twitter", icon: "Twitter", url: "#" }
    ]
  }
} as const;

export type SiteContent = typeof siteContent;
