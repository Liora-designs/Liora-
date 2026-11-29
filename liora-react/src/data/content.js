export const ICONS = {
  code: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  globe: "M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20",
  cart: "M9 21a1 1 0 100-2 1 1 0 000 2zM20 21a1 1 0 100-2 1 1 0 000 2zM1 1h4l2.7 13.4a2 2 0 002 1.6h9.7a2 2 0 002-1.6L23 6H6",
  ui: "M2 3h20v14H2zM8 21h8M12 17v4",
  api: "M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7",
  zap: "M13 2L3 14h9l-1 8 10-12h-9z",
  cloud: "M18 10h-1.3A8 8 0 109 20h9a5 5 0 000-10z",
  cpu: "M4 4h16v16H4zM9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3",
  app: "M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2zM12 18h.01",
  up: "M23 6l-9.5 9.5-5-5L1 18M17 6h6v6",
  doc: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 13h8M8 17h8",
};
export const CATS = [["all", "All"], ["web", "Web & Apps"], ["product", "Product & Software"], ["growth", "Design & Growth"]];
export const SERVICES = [
  { id: "webapps", icon: "code", cat: "web", title: "Custom Web Applications", time: "4-10 weeks", points: ["Tailored solutions for your business", "Modern tech stack, scalable design", "Seamless integrations", "Built for performance and growth"] },
  { id: "sites", icon: "globe", cat: "web", title: "Business Websites", time: "2-3 weeks", points: ["Responsive & SEO-friendly", "Unique branding", "Fast, secure, reliable", "Easy content management"] },
  { id: "ecom", icon: "cart", cat: "web", title: "E-Commerce Solutions", time: "4-6 weeks", points: ["Custom storefronts", "Payment gateway integration", "Inventory & order management", "Mobile-ready shopping experience"] },
  { id: "mobile", icon: "app", cat: "web", title: "Mobile App Development", time: "8-14 weeks", points: ["Android and iOS apps", "Smooth, native-feel experiences"], isNew: true },
  { id: "saas", icon: "cloud", cat: "product", title: "SaaS Products", time: "8-16 weeks", points: ["Multi-tenant platforms and dashboards", "Subscriptions, billing and scale"], isNew: true },
  { id: "software", icon: "cpu", cat: "product", title: "Software Development", time: "6-16 weeks", points: ["Custom business software", "Automation and internal tools"], isNew: true },
  { id: "api", icon: "api", cat: "product", title: "API Integrations", time: "1-3 weeks", points: ["Payments, CRMs and third-party tools", "Secure, reliable connections"] },
  { id: "uiux", icon: "ui", cat: "growth", title: "UI/UX Design", time: "2-4 weeks", points: ["Modern, intuitive interfaces", "Brand-led design systems"] },
  { id: "perf", icon: "zap", cat: "growth", title: "Performance Optimization", time: "1-2 weeks", points: ["Faster load times", "Better rankings and conversions"] },
  { id: "marketing", icon: "up", cat: "growth", title: "Digital Marketing", time: "Monthly, results in 2-3 months", points: ["SEO, social media and paid ads", "Content, branding and growth strategy"], isNew: true },
];
export const PROJECTS = [["cart", "Responsive E-Commerce Platform"], ["globe", "Custom Business Website"], ["ui", "SaaS Dashboard UI/UX"], ["doc", "Portfolio & Personal Branding"], ["api", "API Integrations"], ["zap", "Performance Optimization"]];
export const REVIEWS = [
  { q: "LIORA delivered our e-commerce site on time and exceeded our expectations. The team was responsive and creative throughout the project.", by: "Amit S." },
  { q: "Our business website looks amazing and loads fast. The LIORA team made the process smooth and stress-free.", by: "Priya D." },
  { q: "The custom dashboard they built for us is intuitive and powerful. Highly recommend LIORA for web development!", by: "Rahul M." },
];
export const TEAM = [{ initial: "D", name: "Dev Bhatt", role: "CEO & Lead Developer", bio: "Expert in full-stack web development and passionate about building scalable solutions." }];
export const MISSION = "To empower businesses and individuals with cutting-edge web development and technology solutions, delivered with creativity, expertise, and care.";
export const VALUES = ["Innovation & Quality", "Personalized Solutions", "Expertise & Professionalism", "Client Success First", "Transparency & Ethics"];
export const FAQ = [
  ["What web development services do you offer?", "We build custom websites, web applications, e-commerce platforms, SaaS products, software and mobile apps, and provide UI/UX design, API integration, performance optimization and digital marketing."],
  ["How long does it take to build a website?", "Project timelines vary based on complexity, but most business websites are delivered in 2-4 weeks. Custom apps may take longer."],
  ["Can you redesign my existing website?", "Absolutely! We can modernize your current site for better performance, design, and mobile responsiveness."],
  ["Will my website be mobile-friendly and SEO optimized?", "Yes, all our websites are fully responsive and built with SEO best practices to help you rank higher on search engines."],
  ["Do you provide ongoing support and maintenance?", "We offer flexible support plans for updates, security, and feature enhancements after launch."],
  ["How do I get started with a project?", "Contact us for a free consultation. We'll discuss your goals, suggest solutions, and provide a detailed proposal."],
];
export const MARQUEE = ["WEB DEVELOPMENT", "SAAS PRODUCTS", "MOBILE APPS", "E-COMMERCE", "UI/UX DESIGN", "API INTEGRATION", "DIGITAL MARKETING", "SOFTWARE", "AUTOMATION", "PERFORMANCE"];
export const STATS = [[50, "+", "Projects delivered"], [30, "+", "Happy clients"], [10, "", "Core services"], [100, "%", "Client success first"]];
// "Find your fit" quiz on the home page
export const WIZARD = [
  { id: "customers", label: "Get more customers online", group: "marketing", plan: "Growth", service: "Digital Marketing", why: "SEO, social media and paid ads that bring you enquiries every month." },
  { id: "sell", label: "Sell my products online", group: "web", plan: "E-Commerce", service: "E-Commerce Solutions", why: "A fast online store with UPI/card payments, orders and inventory built in." },
  { id: "site", label: "Get a professional website", group: "web", plan: "Business", service: "Business Websites", why: "A custom-designed, SEO-ready website that builds trust with new customers." },
  { id: "product", label: "Launch a software product", group: "saas", plan: "MVP", service: "SaaS Products", why: "Start with a focused MVP, launch fast, then grow it with real user feedback." },
  { id: "app", label: "Build a mobile app", group: "mobile", plan: "Pro App", service: "Mobile App Development", why: "One codebase for Android and iOS, published on both app stores." },
  { id: "brand", label: "Design a brand or app UI", group: "design", plan: "UI/UX Pro", service: "UI/UX Design", why: "Clean, modern screens and a prototype you can test before building." },
];
