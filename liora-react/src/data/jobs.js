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
  { id: "Sales", title: "Sales & Business Development Intern", dept: "Sales", loc: "Remote", type: "Internship", desc: "As a Sales & Business Development Intern, you will work alongside the Liora team to identify potential clients, explore business opportunities and help expand our client network.", deadline: "2027-01-31", status: "open",

    salary: "unpaid", experience: "No experience required",

    about: "As a Sales & Business Development Intern, you will work alongside the Liora team to identify potential clients, explore business opportunities and help expand our client network.This role is suitable for someone interested in entrepreneurship, sales, marketing, communication and business strategy.You won't just be sending messages. You'll learn how to identify business needs, approach potential clients, communicate solutions and develop professional relationships.",


    responsibilities: ["Lead Generation: Research and identify potential clients, startups, small businesses and organisations that could benefit from Liora's services. Client Outreach: Reach out to potential clients through LinkedIn, Instagram, email and other relevant platforms. Business Development: Identify new opportunities, industries and markets where Liora can expand. Client Communication: Initiate conversations, understand client requirements and introduce Liora's services. Sales Conversion: Assist in turning interested prospects into potential clients and confirmed projects. Relationship Management: Maintain communication with leads and follow up with potential clients. Market Research: Research competitors, industry trends and potential business opportunities. Team Collaboration: Work with the development and management teams to understand services, pricing and project requirements."],

    requirements: ["We are looking for people who are:- Confident communicators with good interpersonal skills. - Interested in sales, business development or entrepreneurship. - Proactive and comfortable approaching new people. - Creative thinkers who can identify business opportunities. - Self-motivated and capable of working independently. - Willing to learn, experiment and take responsibility. Preferred (not mandatory):- Previous experience in sales, marketing or client communication. - Familiarity with LinkedIn, Instagram and other professional platforms - Understanding of websites, mobile applications or digital products. - Experience with lead generation and prospect research."],

    perks: ["Remote work", "Flexible hours", "Work on real client products", "Fast growth in a young team"],

    questions: [...base, { id: "q4", label: "Years of experience", type: "number" }, { id: "q5", label: "Skills", type: "long", }, { id: "q6", label: "Full Name", type: "long", req: true }, { id: "q7", label: "Email Address", type: "Long", req: true }, { id: "q8", label: "Current city", type: "long",req: true }, { id: "q9", label: "college/university (if applicable)", type: "long",req: true }, { id: "q10", label: "Why are you interested in joining Liora?", type: "long", req: true }, { id: "q11", label: "Are you comfortable working in an unpaid role?", type: "long", req: true }, { id: "q12", label: "What makes you a good fit for this role?", type: "long", req: true }] },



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
