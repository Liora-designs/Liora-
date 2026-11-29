// ---- Job openings: edit this list to add, close or hide jobs ----
// status: "open" (shown) | "closed" (shown, greyed) | "hidden" (not shown)
// deadline: "YYYY-MM-DD" last date to apply ("" = until filled). Jobs auto-close after it.
// Optional job-description fields (shown when a visitor clicks "View details"):
//   about: "short paragraph about the role"
//   salary: "₹4-8 LPA"          experience: "2+ years"
//   responsibilities: ["...", "..."]   requirements: ["...", "..."]   perks: ["...", "..."]
// question types: short, long, email, phone, number, url, date, select, radio, checkbox, yesno, rating, note
// (select / radio / checkbox also need opts: ["A","B"]).  req: true = required.
export const GENERAL_OPEN = true;
const base = [
  { id: "q1", label: "Phone number", type: "phone", req: true },
  { id: "q2", label: "Portfolio / LinkedIn / GitHub link", type: "url" },
  { id: "q3", label: "Cover note", type: "long", req: true, help: "Tell us why you're a good fit." },
];
export const JOBS = [
  { id: "fullstack", title: "Full-Stack Developer", dept: "Engineering", loc: "Remote", type: "Full-time", desc: "Build web apps, SaaS products and mobile apps across the stack.", deadline: "2027-01-31", status: "hidden",

    salary: "unpaid (based on experience)", experience: "2+ years",

    about: "You will build and ship web apps, SaaS products and mobile apps for LIORA's clients, working directly with the CEO and the design team.",

    responsibilities: ["Build responsive web apps with React and Node.js", "Create and integrate APIs", "Review code and keep performance high", "Work with designers to turn Figma designs into working products"],

    requirements: ["Strong JavaScript / React skills", "Experience with REST APIs and databases", "Good communication in English", "A portfolio or GitHub with real projects"],

    perks: ["Remote work", "Flexible hours", "Work on real client products", "Fast growth in a young team"],

    questions: [...base, { id: "q4", label: "Years of experience", type: "number" }, { id: "q5", label: "Main tech stack", type: "checkbox", opts: ["React", "Node.js", "Python", "Flutter", "Other"] }] },



  { id: "marketing", title: "Digital Marketing Specialist", dept: "Marketing", loc: "Hybrid", type: "Full-time", desc: "Plan and run SEO, social and paid campaigns for clients.", deadline: "2027-01-15", status: "hidden",
    salary: "₹3-6 LPA (based on experience)", experience: "1+ years",
    about: "You will plan and run SEO, social media and paid ad campaigns that bring real enquiries for our clients.",
    responsibilities: ["Plan monthly content calendars", "Run and optimise Meta and Google Ads", "Do keyword research and on-page SEO", "Share clear monthly reports with clients"],
    requirements: ["Hands-on experience with Meta Ads and Google Ads", "Good writing skills", "Comfortable with analytics tools", "Creative and data-driven thinking"],
    perks: ["Hybrid work", "Performance bonuses", "Learn full-funnel marketing"],
    questions: [...base, { id: "q4", label: "Have you managed paid ads before?", type: "yesno" }, { id: "q5", label: "Notice period", type: "select", opts: ["Immediately", "15 days", "30 days", "60 days+"] }] },


  { id: "designer", title: "UI/UX Designer", dept: "Design", loc: "Remote", type: "Contract", desc: "Craft interfaces and brand systems for digital products.", deadline: "2027-01-31", status: "hidden",
    salary: "Project-based, ₹25,000-60,000 per project", experience: "1+ years",
    about: "You will design clean, modern websites, apps and brand systems for LIORA's clients.",
    responsibilities: ["Design UI screens and prototypes in Figma", "Create brand kits and social media designs", "Build and maintain design systems", "Hand over designs to developers"],
    requirements: ["Strong Figma skills", "A portfolio of UI/UX work", "Understanding of responsive design", "Attention to detail"],
    perks: ["Remote work", "Creative freedom", "Long-term work for good performers"],
    questions: [...base, { id: "q4", label: "Rate your Figma skills", type: "rating" }] },
];
