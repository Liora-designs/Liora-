// Indicative starting prices in INR (GST extra). Edit freely.
export const GST_RATE = 0.18;
export const PLAN_GROUPS = [
  { id: "web", label: "Websites", unit: "one-time", plans: [
    { name: "Starter", price: 999, features: ["Up to 5 pages", "Responsive design", "Contact form & WhatsApp button", "Basic SEO setup", "1 month free support"] },
    { name: "Business", price: 4999, popular: true, features: ["Up to 10 pages", "Custom UI/UX design", "Easy content management", "Advanced SEO & speed optimization", "Blog & analytics setup", "3 months free support"] },
    { name: "E-Commerce", price: 6999, features: ["Online store, up to 100 products", "UPI, card & wallet payments", "Order & inventory management", "Shipping integration", "Advanced animations", "6 months priority support"] },
  ] },
  { id: "saas", label: "Web Apps & SaaS", unit: "one-time", plans: [
    { name: "MVP", price: 9999, features: ["Core features (up to 5 modules)", "User login & roles", "Responsive dashboard", "Cloud deployment", "1 month free support"] },
    { name: "Growth", price: 11999, popular: true, features: ["Multi-tenant SaaS platform", "Subscription billing", "Admin & analytics dashboard", "API & third-party integrations", "3 months free support"] },
    { name: "Enterprise", price: 14999, plus: true, features: ["Scalable architecture", "Custom integrations & workflows", "Security review", "Dedicated project manager", "6 months priority support"] },
  ] },
  { id: "mobile", label: "Mobile Apps", unit: "one-time", plans: [
    { name: "Starter App", price: 24999, features: ["Android or iOS", "Up to 8 screens", "API integration", "Store publishing", "1 month free support"] },
    { name: "Pro App", price: 29999, popular: true, features: ["Android + iOS from one codebase", "Up to 20 screens", "Push notifications", "Payment integration", "Admin panel", "3 months free support"] },
    { name: "Premium App", price: 34999, plus: true, features: ["Complex features (chat, maps, real-time)", "Custom backend", "Analytics dashboard", "Performance & security testing", "6 months priority support"] },
  ] },
  { id: "marketing", label: "Digital Marketing", unit: "/ month", plans: [
    { name: "Starter", price: 9999, features: ["2 social media platforms", "12 posts per month", "Basic SEO", "Monthly performance report"] },
    { name: "Growth", price: 14999, popular: true, features: ["3 platforms, posts & reels", "SEO + Google Ads management", "Lead generation funnel", "Fortnightly reports", "Ad spend billed separately"] },
    { name: "Scale", price: 24999, features: ["Full-funnel strategy", "Meta + Google Ads management", "Email & WhatsApp automation", "Dedicated account manager", "Weekly reports", "Ad spend billed separately"] },
  ] },
  { id: "design", label: "UI/UX & Branding", unit: "one-time", plans: [
    { name: "Brand Kit", price: 999, features: ["Logo with 2 concepts", "Colour palette & fonts", "Social media kit", "2 revision rounds"] },
    { name: "UI/UX Pro", price: 2999, popular: true, features: ["Up to 10 screens in Figma", "User flows", "Clickable prototype", "Basic design system", "3 revision rounds"] },
    { name: "Product Design", price: 3999, features: ["25+ screens", "Research & wireframes", "Full design system", "Developer handoff", "Unlimited minor revisions"] },
  ] },
];
// Project estimator (indicative ranges)
export const EST_TYPES = [
  { id: "website", label: "Business website", low: 4999, high: 49999 },
  { id: "ecom", label: "E-commerce store", low: 6999, high: 150000 },
  { id: "saas", label: "Web app / SaaS", low: 9999, high: 80000 },
  { id: "mobile", label: "Mobile app", low: 24999, high: 600000 },
  { id: "design", label: "UI/UX or branding", low: 999, high: 70000 },
];
export const EST_ADDONS = [
  { id: "cms", label: "Content management (edit it yourself)", price: 8000 },
  { id: "pay", label: "Online payments (UPI / cards)", price: 10000 },
  { id: "api", label: "Third-party integrations", price: 15000 },
  { id: "admin", label: "Admin dashboard", price: 25000 },
  { id: "lang", label: "Multi-language", price: 12000 },
  { id: "seo", label: "Advanced SEO setup", price: 8000 },
];
