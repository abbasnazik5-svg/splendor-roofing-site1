import { Hop as Home, Hammer, Cloud, Wrench, ShieldCheck, Star, Award, Clock, Sun } from "lucide-react";
import { ServiceDetail, ProjectItem, ReviewItem } from "./types";

export const heroDay = "https://lh3.googleusercontent.com/d/1M00wSgZ5FWPZh-fqaIzu1gKyKwqBdZRT";
export const heroNight = "https://lh3.googleusercontent.com/d/1REIDxQ7fGzEk2_GFLJUDHKXamSxhq4qz";

export const navItems = ["Services", "Projects", "Process", "Reviews", "Contact"];

export const services = [
  { icon: Home, label: "Roofing", id: "roofing" },
  { icon: Hammer, label: "Chimney", id: "chimney" },
  { icon: Cloud, label: "Gutters", id: "gutters" },
  { icon: Wrench, label: "Siding", id: "siding" },
  { icon: Sun, label: "Skylights", id: "skylights" },
  { icon: ShieldCheck, label: "Emergency", id: "emergency" },
];

export const marqueeItems = [
  "Licensed · Bonded · Insured",
  "Fair Lawn, NJ",
  "$1,000 OFF New Roofs",
  "Free Estimates",
  "5.0 ★ Google Rating",
  "Same-Day Inspections",
];

export const serviceDetails: ServiceDetail[] = [
  {
    id: "roofing",
    title: "Professional Roofing Services",
    tagline: "High-quality, weather-resistant roof installation and replacement across New Jersey.",
    icon: Home,
    description: "A strong and reliable roof is essential for protecting your home from the elements. Our expert team provides top-quality roof installation and replacement services, ensuring durability, efficiency, and long-lasting performance. Whether you're building a new home or replacing an old roof, we deliver outstanding results tailored to your needs.",
    features: [
      "High-quality materials including asphalt shingles, metal, slate, and tile",
      "Expert craftsmanship following industry best practices",
      "Weather resistance against rain, snow, wind, and UV rays",
      "Energy-efficient roofing solutions to reduce energy costs",
      "Free same-day inspection available"
    ],
    materials: [
      { name: "Asphalt Shingles", desc: "Most popular choice — durable, cost-effective, and available in a wide range of colors and styles to complement any home.", lifespan: "20-30 Years", cost: "$" },
      { name: "Metal Roofing", desc: "Ultra-durable and long-lasting option, ideal for modern architecture and heavy snow loading environments.", lifespan: "40-70 Years", cost: "$$$" },
      { name: "Slate & Tile", desc: "Premium natural materials offering stunning aesthetics, exceptional fire resistance, and outstanding longevity.", lifespan: "50-100 Years", cost: "$$$$" }
    ],
    faqs: [
      { q: "How long does a roof installation or replacement take?", a: "Most residential roof replacements are completed within 1 to 2 days, depending on the size and complexity of the project. We work efficiently to minimize disruption to your daily life." },
      { q: "Do you offer free inspections?", a: "Yes! We offer free in-house estimates and inspections. Contact us at 201-693-7788 or info@splendorsidingandroofing.com to schedule your complimentary visit." }
    ]
  },
  {
    id: "chimney",
    title: "Chimney Services",
    tagline: "Professional chimney installation, inspection, cleaning, and repair in New Jersey.",
    icon: Hammer,
    description: "A well-maintained chimney is critical for your home's heating efficiency and safety. Our certified professionals provide comprehensive chimney services including installation, thorough inspections, cleaning, and expert repairs. We serve Bergen, Passaic, Hudson, Essex, Morris, and surrounding counties.",
    features: [
      "New chimney installation with premium bricks, stone, and stainless steel",
      "Comprehensive chimney inspections with detailed reports",
      "Thorough creosote and soot removal to reduce fire risk",
      "Brick and mortar repair to restore structural integrity",
      "Flashing repair to prevent water intrusion"
    ],
    materials: [
      { name: "Brick & Stone Masonry", desc: "Classic, durable construction using premium bricks and stone matched to your home's existing architecture.", lifespan: "100+ Years", cost: "$$" },
      { name: "Stainless Steel Liner", desc: "UL-listed chimney liners preventing heat transfer and moisture degradation inside older masonry structures.", lifespan: "Lifetime", cost: "$$" },
      { name: "Cast Iron Dampers", desc: "Precision-sealed dampers to block cold drafts and improve heating efficiency year-round.", lifespan: "25-30 Years", cost: "$" }
    ],
    faqs: [
      { q: "How often should my chimney be inspected?", a: "We recommend annual chimney inspections to ensure safety and efficiency. Regular inspections detect creosote buildup, cracks, and blockages before they become costly hazards." },
      { q: "How much does chimney cleaning cost?", a: "Chimney cleaning starts at $40. Contact us for a free estimate specific to your chimney's size and condition." }
    ]
  },
  {
    id: "gutters",
    title: "Gutter Services",
    tagline: "Expert gutter installation, repair, cleaning, and guard solutions for New Jersey homes.",
    icon: Cloud,
    description: "Protect your home from water damage with our professional gutter services. We offer expert installation, prompt repairs, thorough cleaning, and durable guard solutions to ensure your gutters function properly year-round. Serving Bergen, Passaic, Hudson, Essex, Morris, and surrounding New Jersey counties.",
    features: [
      "Expert gutter installation to protect your home from water damage",
      "Prompt and reliable gutter repairs to restore full function",
      "Thorough cleaning to remove debris and prevent blockages",
      "Durable gutter guard solutions to minimize maintenance",
      "Gutter cleaning starting at $60"
    ],
    materials: [
      { name: "Aluminum Gutters", desc: "Rust-free aluminum available in a wide range of colors to complement your home's exterior. Lightweight yet durable.", lifespan: "20-30 Years", cost: "$" },
      { name: "Copper Gutters", desc: "Premium architectural choice that develops a stunning patina over time. Exceptional longevity and curb appeal.", lifespan: "50+ Years", cost: "$$$$" },
      { name: "Gutter Guards", desc: "Durable guard systems that filter out leaves, pine needles, and debris to keep gutters flowing freely.", lifespan: "20+ Years", cost: "$" }
    ],
    faqs: [
      { q: "How often should gutters be cleaned?", a: "We recommend cleaning gutters at least twice a year — typically in the spring and fall — to prevent clogs and water damage. Homes surrounded by trees may require more frequent cleaning." },
      { q: "How much does gutter cleaning cost?", a: "Gutter cleaning starts at $60. We offer free estimates for all gutter installation and repair projects." }
    ]
  },
  {
    id: "siding",
    title: "Siding Services",
    tagline: "Durable siding installation and repair in vinyl, wood, and fiber cement for New Jersey homes.",
    icon: Wrench,
    description: "Enhance your home's beauty, energy efficiency, and protection with our expert siding services. We install and repair a full range of siding types including vinyl, wood, and fiber cement. Our team serves Bergen, Passaic, Hudson, Essex, Morris, and Union counties throughout New Jersey.",
    features: [
      "Vinyl siding installation — durable, low-maintenance, and cost-effective",
      "Wood siding restoration with natural beauty and expert craftsmanship",
      "Fiber cement siding — long-lasting, fire-resistant, and low-maintenance",
      "Comprehensive repairs and maintenance to extend siding lifespan",
      "$1,000 off new siding — mention our website to claim"
    ],
    materials: [
      { name: "Vinyl Siding", desc: "Durable, low-maintenance, and cost-effective option available in dozens of colors and styles. Resistant to rot, insects, and fading.", lifespan: "30-40 Years", cost: "$" },
      { name: "Fiber Cement Siding", desc: "Premium fiber cement offers wood-grain texture while being fire-safe, pest-resistant, and fade-resistant for lasting curb appeal.", lifespan: "50 Years", cost: "$$$" },
      { name: "Wood Siding", desc: "Classic natural look with warm aesthetics. Treated with UV-blocking stains for lasting protection and beauty.", lifespan: "30-40 Years", cost: "$$$$" }
    ],
    faqs: [
      { q: "What types of siding do you install?", a: "We install vinyl, wood, and fiber cement siding. Our team will help you choose the best material based on your budget, aesthetic preferences, and the specific conditions of your New Jersey home." },
      { q: "Do you offer a discount on new siding?", a: "Yes! We currently offer $1,000 off new siding when you mention our website or claim the coupon online. Contact us at 201-693-7788 for details." }
    ]
  },
  {
    id: "skylights",
    title: "Skylight Services",
    tagline: "Transform your home with expert skylight installation and repair that floods your space with natural light.",
    icon: Sun,
    description: "Add natural light and modern architectural appeal to your home with our expert skylight services. We specialize in designing and installing skylights that flood your interior with natural sunlight while enhancing energy efficiency and your home's visual appeal. Whether you're brightening a room or adding a distinctive architectural element, our tailored solutions ensure a perfect fit.",
    features: [
      "Enhanced natural lighting to create a brighter, more inviting home",
      "Expert installation for seamless roof integration",
      "Energy-efficient skylights to help regulate indoor temperatures",
      "Skylight repair and glass replacement services",
      "Emergency skylight repairs for storm damage"
    ],
    materials: [
      { name: "Fixed Skylights", desc: "Non-opening skylights that provide maximum natural light and are the most cost-effective option for most residential applications.", lifespan: "20-30 Years", cost: "$" },
      { name: "Venting Skylights", desc: "Operable skylights that open for ventilation, ideal for bathrooms, kitchens, and other areas that benefit from fresh air circulation.", lifespan: "20-30 Years", cost: "$$" },
      { name: "Tubular Skylights", desc: "Compact, highly efficient light tunnels perfect for smaller spaces like hallways, closets, and bathrooms where traditional skylights aren't possible.", lifespan: "15-25 Years", cost: "$" }
    ],
    faqs: [
      { q: "Will a skylight cause leaks?", a: "When professionally installed, skylights should not cause leaks. Proper flashing and waterproofing are critical, and our team ensures every skylight is sealed to the highest standards." },
      { q: "Do you repair existing skylights?", a: "Absolutely. We service and repair all types of skylights, including resealing, replacing cracked domes, and addressing storm damage." }
    ]
  },
  {
    id: "emergency",
    title: "Emergency Roofing Services",
    tagline: "24/7 rapid response for storm damage, active leaks, and urgent roofing emergencies across New Jersey.",
    icon: ShieldCheck,
    description: "When unexpected roofing issues strike, you need a fast and reliable solution. Our emergency roofing services are available around the clock to protect your home from further damage caused by storms, leaks, fallen debris, or other urgent problems. We act quickly to assess the situation and provide immediate repairs or temporary protection until a full fix can be completed.",
    features: [
      "24/7 rapid response available around the clock",
      "Storm damage repairs — high winds, hail, and heavy rain",
      "Immediate leak and water damage control",
      "Temporary roof tarping to prevent further damage",
      "Insurance assistance and documentation support"
    ],
    materials: [
      { name: "Emergency Tarping", desc: "Heavy-duty industrial tarps deployed immediately to protect your home while permanent repairs are arranged.", lifespan: "Temporary", cost: "$" },
      { name: "Rapid Patching", desc: "Fast, durable patching materials to stop active leaks and stabilize your roof against ongoing weather.", lifespan: "Until Full Repair", cost: "$" },
      { name: "Full Replacement", desc: "Complete roof replacement following emergency stabilization when damage is too extensive for repair alone.", lifespan: "20-70 Years", cost: "$$$" }
    ],
    faqs: [
      { q: "How quickly can you respond to an active roof leak?", a: "We operate 24/7 and can typically respond to active storm emergencies the same day. Call us at 201-693-7788 for immediate assistance." },
      { q: "Do you work with homeowners insurance?", a: "Yes, we work with you and your insurance company to ensure you receive the coverage you deserve. We provide detailed documentation to support your claim." }
    ]
  }
];

export const projectsList: ProjectItem[] = [
  {
    id: "proj1",
    title: "{{PROJECT TITLE NEEDED}}",
    category: "roofing",
    location: "{{PROJECT LOCATION}}",
    duration: "{{DURATION}}",
    materials: "{{MATERIALS}}",
    warranty: "{{WARRANTY}}",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600",
    description: "{{PROJECT DESCRIPTION NEEDED}}"
  },
  {
    id: "proj2",
    title: "{{PROJECT TITLE NEEDED}}",
    category: "chimney",
    location: "{{PROJECT LOCATION}}",
    duration: "{{DURATION}}",
    materials: "{{MATERIALS}}",
    warranty: "{{WARRANTY}}",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1534001569309-0b522deacfd0?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=600",
    description: "{{PROJECT DESCRIPTION NEEDED}}"
  },
  {
    id: "proj3",
    title: "{{PROJECT TITLE NEEDED}}",
    category: "gutters",
    location: "{{PROJECT LOCATION}}",
    duration: "{{DURATION}}",
    materials: "{{MATERIALS}}",
    warranty: "{{WARRANTY}}",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    description: "{{PROJECT DESCRIPTION NEEDED}}"
  },
  {
    id: "proj4",
    title: "{{PROJECT TITLE NEEDED}}",
    category: "siding",
    location: "{{PROJECT LOCATION}}",
    duration: "{{DURATION}}",
    materials: "{{MATERIALS}}",
    warranty: "{{WARRANTY}}",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600",
    description: "{{PROJECT DESCRIPTION NEEDED}}"
  },
  {
    id: "proj5",
    title: "{{PROJECT TITLE NEEDED}}",
    category: "skylights",
    location: "{{PROJECT LOCATION}}",
    duration: "{{DURATION}}",
    materials: "{{MATERIALS}}",
    warranty: "{{WARRANTY}}",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600",
    description: "{{PROJECT DESCRIPTION NEEDED}}"
  },
  {
    id: "proj6",
    title: "{{PROJECT TITLE NEEDED}}",
    category: "emergency",
    location: "{{PROJECT LOCATION}}",
    duration: "{{DURATION}}",
    materials: "{{MATERIALS}}",
    warranty: "{{WARRANTY}}",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600",
    description: "{{PROJECT DESCRIPTION NEEDED}}"
  }
];

export const reviewsList: ReviewItem[] = [
  {
    id: "rev1",
    name: "Mary Ann",
    location: "New Jersey",
    rating: 5,
    date: "2026",
    text: "I had an amazing experience with Splendor Roofing! From start to finish, they were professional, efficient, and reliable. Their team arrived on time, explained every step of the process, and completed the job ahead of schedule. The quality of their work is outstanding — our new roof looks fantastic and has already stood up to a few storms without issue.",
    service: "Roof Installation",
    avatar: ""
  },
  {
    id: "rev2",
    name: "Frederick",
    location: "New Jersey",
    rating: 5,
    date: "2026",
    text: "Splendor Roofing exceeded my expectations! The crew was friendly, knowledgeable, and incredibly respectful of my property. They cleaned up thoroughly after the job, leaving no mess behind. What impressed me the most was their attention to detail and transparency — no hidden costs or last-minute surprises. The pricing was fair, and the quality of work was worth every penny.",
    service: "Roofing",
    avatar: ""
  },
  {
    id: "rev3",
    name: "Karla May",
    location: "New Jersey",
    rating: 5,
    date: "2026",
    text: "I needed a roof replacement but was worried about costs. Splendor Roofing provided a detailed, affordable estimate and stuck to it. They worked efficiently without cutting corners, and the materials they used were high-quality and durable. The final result is stunning! My home looks brand new, and I no longer worry about leaks.",
    service: "Roof Replacement",
    avatar: ""
  },
  {
    id: "rev4",
    name: "Earl Thuet",
    location: "New Jersey",
    rating: 5,
    date: "2026",
    text: "Oliver and his crew did an excellent job replacing our roof. They worked quickly and safely and cleaned up so well that I would not even know the incredible amount of work they completed. I would highly recommend Splendor Roofing. Great work guys, worth every penny!",
    service: "Roof Replacement",
    avatar: ""
  },
  {
    id: "rev5",
    name: "Josey",
    location: "New Jersey",
    rating: 5,
    date: "2026",
    text: "I can't say enough great things about Splendor Roofing and Gutters. From the very first call, their communication was excellent and professional. They showed up on time, walked me through the entire process, and gave an honest, detailed estimate.",
    service: "Roof Replacement",
    avatar: ""
  },
  {
    id: "rev6",
    name: "Paolo Kaci",
    location: "New Jersey",
    rating: 5,
    date: "2026",
    text: "Oliver did an outstanding job from start to finish! The team was professional, punctual, and very detail-oriented. They clearly explained the process, kept me updated throughout the project, and delivered exactly what was promised. The quality of their workmanship is excellent, and they left everything clean and organized once the job was done. I highly recommend anyone looking for reliable, honest, and skilled roofing professionals.",
    service: "Skylight Repair, Roof Repair, Roof Installation",
    avatar: ""
  }
];

export const processSteps = [
  {
    number: "01",
    title: "Share Your Vision",
    subtitle: "Free Inspection & Estimate",
    desc: "Contact us for a free on-site inspection. Our experts thoroughly assess your roof, chimney, gutters, or siding and provide a detailed, transparent estimate with no hidden fees.",
    tag: "Consultation"
  },
  {
    number: "02",
    title: "We Design It",
    subtitle: "Custom Material Selection",
    desc: "Choose from our range of premium materials — asphalt shingles, metal roofing, fiber cement siding, and more. We compile a complete itemized proposal tailored to your home and budget.",
    tag: "Proposal"
  },
  {
    number: "03",
    title: "Ready to Launch",
    subtitle: "Professional Installation",
    desc: "Our certified crews execute your project with expert craftsmanship, minimal disruption, and thorough cleanup. We stand behind our work with comprehensive warranties for your peace of mind.",
    tag: "Installation"
  }
];
