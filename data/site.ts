import {
  BadgeCheck,
  Building2,
  Dumbbell,
  HandHeart,
  HeartHandshake,
  MonitorCog,
  RefreshCcw,
  ShoppingBag,
  Sparkles,
  Utensils,
  Wrench
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" }
];

export const stats = [
  "50+ Projects",
  "100% Responsive",
  "Fast Delivery",
  "SEO Ready"
];

export const services = [
  {
    title: "NGO Website Design",
    description: "Trust-building nonprofit websites with donation paths, program pages, and volunteer journeys.",
    icon: HandHeart
  },
  {
    title: "Restaurant Website Design",
    description: "Elegant menus, booking flows, location details, and mobile-first food brand experiences.",
    icon: Utensils
  },
  {
    title: "Gym Website Design",
    description: "High-energy fitness websites with class schedules, memberships, trainers, and lead capture.",
    icon: Dumbbell
  },
  {
    title: "Ecommerce Website Design",
    description: "Conversion-focused storefronts with clear product discovery, checkout, and trust signals.",
    icon: ShoppingBag
  },
  {
    title: "WordPress Development",
    description: "Custom WordPress builds that are fast, easy to manage, and tailored to your business.",
    icon: MonitorCog
  },
  {
    title: "Website Maintenance",
    description: "Reliable updates, speed checks, backups, small fixes, and continuous website care.",
    icon: Wrench
  }
];

export const portfolio = [
  {
    title: "Kids Toys Store Website",
    type: "E-commerce",
    summary: "Colorful ecommerce website for kids toys, product discovery, deals, and playful shopping.",
    image: "/images/portfolio-kids-toys-store.png",
    url: "https://kids-toy-store-pearl.vercel.app/"
  },
  {
    title: "Premium Restaurant Website",
    type: "Restaurant Website",
    summary: "Premium restaurant website with fine-dining visuals, menu sections, offers, and reservations.",
    image: "/images/portfolio-restaurant-premium.png",
    url: "https://restaurant-website-y5en.vercel.app/"
  },
  {
    title: "Dental Clinic Website",
    type: "Dental Website",
    summary: "Modern dental clinic website with appointment flow, treatment sections, and trust-focused design.",
    image: "/images/portfolio-dental-clinic.png",
    url: "https://dental-clinic-snowy-phi.vercel.app/"
  },
  {
    title: "Fitness Club Website",
    type: "Fitness Website",
    summary: "Bold fitness club website with programs, trainers, pricing, and high-energy lead generation.",
    image: "/images/portfolio-fitness-club.png",
    url: "https://titan-fitness-club-psi.vercel.app/"
  }
];

export const process = [
  { step: "01", title: "Discussion", description: "We understand your goals, audience, content, and success metrics." },
  { step: "02", title: "Design", description: "We shape the look, structure, and user journey before development begins." },
  { step: "03", title: "Development", description: "We build a responsive, fast, SEO-ready website with clean implementation." },
  { step: "04", title: "Launch", description: "We test, polish, deploy, and support the site after it goes live." }
];

export const testimonials = [
  {
    name: "Aarav Mehta",
    role: "Founder, FitCore Studio",
    quote: "AJS Web Studio translated our fitness brand into a clean, premium site that started bringing in enquiries within days."
  },
  {
    name: "Nisha Rao",
    role: "Director, HopeBridge NGO",
    quote: "The website feels professional, fast, and very easy for donors and volunteers to understand."
  },
  {
    name: "Kabir Thomas",
    role: "Owner, Ember Table",
    quote: "Our restaurant site finally looks like the experience we offer. The mobile flow is excellent."
  }
];

export const pricing = [
  {
    name: "Starter",
    price: "From $100",
    description: "For new brands that need a polished online presence.",
    features: ["Up to 5 pages", "Responsive design", "Basic SEO setup", "Contact form"]
  },
  {
    name: "Business",
    price: "From $150",
    description: "For growing businesses that need stronger conversion and structure.",
    features: ["Up to 10 pages", "CMS setup", "Speed optimization", "Lead-focused sections"],
    featured: true
  },
  {
    name: "Premium",
    price: "Custom",
    description: "For advanced websites, ecommerce, redesigns, and ongoing growth.",
    features: ["Custom design system", "Ecommerce or WordPress", "Advanced animations", "Maintenance option"]
  }
];

export const faqs = [
  {
    question: "How long does a website project take?",
    answer: "Most standard websites take 2 to 4 weeks depending on page count, content readiness, and required features."
  },
  {
    question: "Do you build WordPress websites?",
    answer: "Yes. We design and develop custom WordPress websites that are easy to update and built for performance."
  },
  {
    question: "Can you redesign my existing website?",
    answer: "Yes. We can audit your current site, improve the design, clarify the user journey, and rebuild it for speed and conversions."
  },
  {
    question: "Do you provide website maintenance?",
    answer: "Yes. Maintenance plans can include updates, fixes, backups, performance checks, and small content changes."
  }
];

export const blogPosts = [
  {
    title: "What Every NGO Website Needs to Build Trust",
    category: "NGO Websites",
    readTime: "4 min read"
  },
  {
    title: "Restaurant Website Features That Convert Visitors",
    category: "Restaurant Websites",
    readTime: "5 min read"
  },
  {
    title: "How a Fast Website Improves Business Leads",
    category: "Performance",
    readTime: "3 min read"
  }
];

export const aboutCards = [
  {
    title: "Mission",
    description: "Create professional websites focused on clarity, speed, conversion, and user experience.",
    icon: Sparkles
  },
  {
    title: "Vision",
    description: "Help purpose-led brands and businesses grow with digital experiences that feel trustworthy and premium.",
    icon: Building2
  },
  {
    title: "Why Choose Us",
    description: "Clean design, responsive development, thoughtful strategy, and a smooth process from brief to launch.",
    icon: BadgeCheck
  }
];

export const maintenanceServices = [
  "Website Redesign",
  "Landing Pages",
  "Website Maintenance",
  "Business Websites",
  "SEO Ready Builds",
  "Fast Loading Pages"
];
