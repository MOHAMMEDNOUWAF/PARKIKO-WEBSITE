import heroValetPhoto640 from "../assets/photos/hero-valet-640w.webp";
import heroValetPhoto from "../assets/photos/hero-valet.webp";
import hospitalValetPhoto640 from "../assets/photos/service-hospital-640w.webp";
import hospitalValetPhoto from "../assets/photos/service-hospital.webp";
import hotelValetPhoto640 from "../assets/photos/service-hotel-640w.webp";
import hotelValetPhoto from "../assets/photos/service-hotel.webp";
import mallValetPhoto640 from "../assets/photos/service-mall-640w.webp";
import mallValetPhoto from "../assets/photos/service-mall.webp";
import contactCtaBgPhoto640 from "../assets/photos/contact-cta-bg-640w.webp";
import contactCtaBgPhoto from "../assets/photos/contact-cta-bg.webp";
import contactCtaBgPhoto1920 from "../assets/photos/contact-cta-bg-1920w.webp";

/**
 * PARKIKO - Central Site Configuration
 * Centralized configuration for brand details, contact info, statistics, services, and navigation.
 */

export const siteConfig = {
  brand: {
    name: "PARKIKO",
    appName: "Parkiko",
    packageName: "com.parkiko.parkiko",
    developerName: "Parkiko Valet Services",
    tagline: "Valet Parking Service",
    established: "2024",
  },

  legal: {
    appName: "Parkiko",
    packageName: "com.parkiko.parkiko",
    developerName: "Parkiko Valet Services",
    grievanceOfficer: "Grievance Officer – Parkiko Valet Services",
    grievanceEmail: "parkikoadmin@gmail.com",
    cityState: "Malappuram, Kerala",
    country: "India",
    jurisdiction: "Malappuram, Kerala, India",
    effectiveDate: "December 1, 2026",
    retentionDays: 90,
    grievanceResponseDays: 90,
  },

  contact: {
    phone: "+91 96455 41691",
    phoneRaw: "+919645541691",
    whatsappNumber: "917736815654",
    whatsappDefaultMessage: "Hello Parkiko Team, I would like to inquire about your valet parking services.",
    email: "parkikoadmin@gmail.com",
    supportEmail: "parkikoadmin@gmail.com",
    address: {
      line1: "5/453 School Padi, Chapanangadi PO",
      line2: "Chapanangadi, Malappuram, Kerala, India 676503",
      city: "Chapanangadi, Malappuram",
      state: "Kerala",
      country: "India",
      pincode: "676503",
      full: "5/453 School Padi, Chapanangadi PO, Chapanangadi, Malappuram, Kerala, India 676503",
    },
    operatingHours: "24/7 Operations & On-Demand Support",
  },

  // Populate only active, verified social accounts. Empty strings are hidden automatically in Footer.
  socialLinks: {
    whatsapp: "https://wa.me/917736815654?text=Hello%20Parkiko%2C%20I%20would%20like%20to%20inquire%20about%20your%20valet%20parking%20services.",
    instagram: "",
    linkedin: "",
    facebook: "",
    twitter: "",
  },

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    badge: "Premium Valet Parking Solutions",
    headline: "Park Smart. Live Stress Free.",
    headlineStart: "Park Smart.",
    headlineHighlight: "Live Stress Free.",
    description:
      "Professional valet parking services for hospitals, hotels, malls and more. A safer, faster and hassle-free parking experience.",
    image: heroValetPhoto,
    imageSrcSet: `${heroValetPhoto640} 640w, ${heroValetPhoto} 1200w`,
    imageWidth: 1200,
    imageHeight: 960,
    imageAlt: "Luxury vehicle arriving along a palm-lined drive for valet parking",
    primaryCta: {
      label: "Book Valet Service",
      href: "#contact",
    },
    secondaryCta: {
      label: "Chat on WhatsApp",
      href: "https://wa.me/917736815654?text=Hello%20Parkiko%2C%20I%20would%20like%20to%20book%20valet%20service.",
    },
    cardBadgeTitle: "Trained Valet Attendants",
    cardBadgeSubtitle: "Uniformed & courteous team",
    cardFooterStatus: "24/7 Operations • Malappuram, Kerala",
    cardFooterCtaLabel: "Explore Sectors",
    cardFooterCtaHref: "#services",
    floatingCardLabel: "Prompt Service",
    floatingCardValue: "Fast Retrieval",
    benefits: [
      {
        title: "Safe & Secure",
        desc: "Attentive vehicle handling & organized parking zones",
      },
      {
        title: "Quick & Hassle-free",
        desc: "Fast vehicle retrieval when you are ready to depart",
      },
      {
        title: "Professional Team",
        desc: "Uniformed, courteous, and trained valet staff",
      },
    ],
  },

  services: [
    {
      id: "hospital-valet",
      title: "Hospital Valet Parking",
      category: "Healthcare",
      description: "Convenient, safe and organized parking for patients and visitors.",
      features: [
        "Priority emergency arrival lane",
        "Wheelchair-friendly assistance",
        "Fast-track patient retrieval",
        "Safe drop-off right at OPD gate",
      ],
      image: hospitalValetPhoto,
      imageSrcSet: `${hospitalValetPhoto640} 640w, ${hospitalValetPhoto} 1200w`,
      imageWidth: 1200,
      imageHeight: 817,
      alt: "Hospital valet parking service with attendants assisting arriving cars",
    },
    {
      id: "hotel-valet",
      title: "Hotel Valet Parking",
      category: "Hospitality",
      description: "Premium valet service that enhances your guest experience.",
      features: [
        "White-glove greeting protocol",
        "Luxury & sports car trained attendants",
        "Organized token-based vehicle recall",
        "Seamless banquet & event hall peak flow",
      ],
      image: hotelValetPhoto,
      imageSrcSet: `${hotelValetPhoto640} 640w, ${hotelValetPhoto} 1200w`,
      imageWidth: 1200,
      imageHeight: 800,
      alt: "Luxury hotel entrance with dedicated valet parking service",
    },
    {
      id: "mall-valet",
      title: "Mall Valet Parking",
      category: "Commercial & Retail",
      description: "Hassle-free and well-managed parking for shoppers and families.",
      features: [
        "High-volume peak hour flow management",
        "Streamlined valet ticketing",
        "Designated VIP & family parking zones",
        "Convenient shopping bag assistance",
      ],
      image: mallValetPhoto,
      imageSrcSet: `${mallValetPhoto640} 640w, ${mallValetPhoto} 1200w`,
      imageWidth: 1200,
      imageHeight: 900,
      alt: "Modern shopping mall entrance with organized valet management",
    },
  ],

  howItWorks: [
    {
      step: "01",
      title: "Arrive",
      short: "Hand over your vehicle to our valet staff.",
      details: "Pull up to our dedicated Parkiko drop-off zone and receive a valet token from our attendant.",
    },
    {
      step: "02",
      title: "We Park",
      short: "Your vehicle is safely parked in an assigned slot.",
      details: "Our trained attendants carefully park your vehicle in a designated parking bay.",
    },
    {
      step: "03",
      title: "Request",
      short: "Request your vehicle when you are ready.",
      details: "Present your token or notify our valet desk a few minutes before you are ready to leave.",
    },
    {
      step: "04",
      title: "Drive Away",
      short: "We bring your vehicle back to you.",
      details: "Your car awaits you at the pickup bay, ready for a stress-free onward journey.",
    },
  ],

  whyChooseUs: [
    {
      title: "Trusted Service",
      description: "Accountable staff, organized parking procedures, and dependable vehicle care.",
      icon: "ShieldCheck",
    },
    {
      title: "Time Saving",
      description: "Skip endless lot circling. Drop off in seconds and step straight inside.",
      icon: "Clock",
    },
    {
      title: "Trained Staff",
      description: "Careful driving practices, disciplined handling, and polite guest etiquette.",
      icon: "UserCheck",
    },
    {
      title: "Better Experience",
      description: "Elevate your property's welcome with polished curb appeal and hospitality.",
      icon: "Sparkles",
    },
  ],

  // Verified operational facts only. Update here as verified milestones are confirmed.
  statistics: [
    {
      value: "24/7",
      label: "Operations",
      subtext: "Round-the-clock valet support",
    },
    {
      value: "3",
      label: "Sectors Served",
      subtext: "Hospitals, hotels & malls",
    },
    {
      value: "2024",
      label: "Established",
      subtext: "Based in Malappuram, Kerala",
    },
  ],

  trustedOrganizations: [
    {
      name: "Hospitals",
      description: "Multi-specialty hospitals, healthcare centers, and medical clinics.",
      tag: "Healthcare",
    },
    {
      name: "Hotels",
      description: "Luxury hotels, boutique resorts, and banquet event venues.",
      tag: "Hospitality",
    },
    {
      name: "Malls",
      description: "High-traffic shopping malls, retail hubs, and entertainment centers.",
      tag: "Retail",
    },
  ],

  // Add verified client testimonials as: { quote, name, role, org }
  testimonials: [],

  ctaSection: {
    headline: "Let Parkiko Handle Your Parking",
    description: "Focus on what matters. We'll take care of your vehicle.",
    whatsappCta: "Get in Touch on WhatsApp",
    callCta: "Call Us",
    backgroundImage: contactCtaBgPhoto,
    backgroundSrcSet: `${contactCtaBgPhoto640} 640w, ${contactCtaBgPhoto} 1200w, ${contactCtaBgPhoto1920} 1920w`,
    backgroundWidth: 1920,
    backgroundHeight: 1280,
    backgroundAlt: "Luxury automobile parked at a modern architectural venue",
  },
};
