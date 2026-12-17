
// ---- Job openings: edit this list to add, close or hide jobs ----
// status: "open" | "closed" | "hidden"
// deadline: "YYYY-MM-DD" ("" = until filled)
// question types: short, long, email, phone, number, url, date,
// select, radio, checkbox, yesno, rating, note

export const GENERAL_OPEN = true;

const base = [
  { id: "q1", label: "Phone number", type: "phone", req: true },
  { id: "q2", label: "Portfolio / LinkedIn / GitHub link", type: "url" },
  {
    id: "q3",
    label: "Cover note",
    type: "long",
    req: true,
    help: "Tell us why you're a good fit."
  }
];

export const JOBS = [

  // -----------------------------------------
  // SALES & BUSINESS DEVELOPMENT INTERN
  // -----------------------------------------
  {
    id: "Sales",
    title: "Sales & Business Development Intern",
    dept: "Sales",
    loc: "Remote",
    type: "Internship",
    desc: "As a Sales & Business Development Intern, you will work alongside the Liora team to identify potential clients, explore business opportunities and help expand our client network.",
    deadline: "2027-01-31",
    status: "open",

    salary: "Unpaid",
    experience: "No experience required",

    about: "As a Sales & Business Development Intern, you will work alongside the Liora team to identify potential clients, explore business opportunities and help expand our client network. This role is suitable for someone interested in entrepreneurship, sales, marketing, communication and business strategy. You won't just be sending messages. You'll learn how to identify business needs, approach potential clients, communicate solutions and develop professional relationships.",

    responsibilities: [
      "Lead Generation: Research and identify potential clients, startups, small businesses and organisations that could benefit from Liora's services.",
      "Client Outreach: Reach out to potential clients through LinkedIn, Instagram, email and other relevant platforms.",
      "Business Development: Identify new opportunities, industries and markets where Liora can expand.",
      "Client Communication: Initiate conversations, understand client requirements and introduce Liora's services.",
      "Sales Conversion: Assist in turning interested prospects into potential clients and confirmed projects.",
      "Relationship Management: Maintain communication with leads and follow up with potential clients.",
      "Market Research: Research competitors, industry trends and potential business opportunities.",
      "Team Collaboration: Work with the development and management teams to understand services, pricing and project requirements."
    ],

    requirements: [
      "Confident communicator with good interpersonal skills.",
      "Interested in sales, business development or entrepreneurship.",
      "Proactive and comfortable approaching new people.",
      "Creative thinker who can identify business opportunities.",
      "Self-motivated and capable of working independently.",
      "Willing to learn, experiment and take responsibility.",
      "Previous sales or marketing experience is preferred but not mandatory."
    ],

    perks: [
      "Remote work",
      "Flexible hours",
      "Work on real client products",
      "Fast growth in a young team"
    ],

    questions: [
      ...base,
      { id: "q4", label: "Years of experience", type: "number" },
      { id: "q5", label: "Skills", type: "long" },
      { id: "q6", label: "Full Name", type: "long", req: true },
      { id: "q7", label: "Email Address", type: "email", req: true },
      { id: "q8", label: "Current city", type: "long", req: true },
      { id: "q9", label: "College/university (if applicable)", type: "long", req: true },
      { id: "q10", label: "Why are you interested in joining Liora?", type: "long", req: true },
      { id: "q11", label: "Are you comfortable working in an unpaid role?", type: "long", req: true },
      { id: "q12", label: "What makes you a good fit for this role?", type: "long", req: true }
    ]
  },

  // -----------------------------------------
  // DIGITAL MARKETING SPECIALIST
  // -----------------------------------------
  {
    id: "marketing",
    title: "Digital Marketing Specialist",
    dept: "Marketing",
    loc: "Hybrid",
    type: "Full-time",
    desc: "Plan and run SEO, social and paid campaigns for clients.",
    deadline: "2027-01-15",
    status: "hidden",

    salary: "₹3-6 LPA (based on experience)",
    experience: "1+ years",

    about: "You will plan and run SEO, social media and paid ad campaigns that bring real enquiries for our clients.",

    responsibilities: [
      "Plan monthly content calendars",
      "Run and optimise Meta and Google Ads",
      "Do keyword research and on-page SEO",
      "Share clear monthly reports with clients"
    ],

    requirements: [
      "Hands-on experience with Meta Ads and Google Ads",
      "Good writing skills",
      "Comfortable with analytics tools",
      "Creative and data-driven thinking"
    ],

    perks: [
      "Hybrid work",
      "Performance bonuses",
      "Learn full-funnel marketing"
    ],

    questions: [
      ...base,
      { id: "q4", label: "Have you managed paid ads before?", type: "yesno" },
      { id: "q5", label: "Notice period", type: "select", opts: ["Immediately", "15 days", "30 days", "60 days+"] }
    ]
  },

  // -----------------------------------------
  // UI/UX DESIGNER
  // -----------------------------------------
  {
    id: "designer",
    title: "UI/UX Designer",
    dept: "Design",
    loc: "Remote",
    type: "Contract",
    desc: "Craft interfaces and brand systems for digital products.",
    deadline: "2027-01-31",
    status: "hidden",

    salary: "Project-based, ₹25,000-60,000 per project",
    experience: "1+ years",

    about: "You will design clean, modern websites, apps and brand systems for LIORA's clients.",

    responsibilities: [
      "Design UI screens and prototypes in Figma",
      "Create brand kits and social media designs",
      "Build and maintain design systems",
      "Hand over designs to developers"
    ],

    requirements: [
      "Strong Figma skills",
      "A portfolio of UI/UX work",
      "Understanding of responsive design",
      "Attention to detail"
    ],

    perks: [
      "Remote work",
      "Creative freedom",
      "Long-term work for good performers"
    ],

    questions: [
      ...base,
      { id: "q4", label: "Rate your Figma skills", type: "rating" }
    ]
  },

  // -----------------------------------------
  // SOCIAL MEDIA MARKETING INTERN - NEW
  // -----------------------------------------
  {
    id: "social-media-intern",
    title: "Social Media Marketing Intern",
    dept: "Marketing",
    loc: "Remote",
    type: "Part-time Internship",
    desc: "Create engaging content, manage social media platforms and help grow Liora's online presence.",
    deadline: "",
    status: "open",

    salary: "Unpaid internship",
    experience: "No experience required",

    about: "Liora Designs is looking for creative and enthusiastic individuals to help build and grow our brand across social media. Gain hands-on experience in digital marketing, content creation and brand development while working with a growing startup.",

    responsibilities: [
      "Manage Liora's Instagram, LinkedIn and other social media platforms.",
      "Create engaging posts, reels, stories and promotional content.",
      "Research social media trends and develop creative content ideas.",
      "Plan and maintain a consistent content calendar.",
      "Write engaging captions and promotional copy.",
      "Monitor engagement, reach and follower growth.",
      "Help generate leads and promote Liora's services through social media campaigns."
    ],

    requirements: [
      "Interest in social media marketing and content creation.",
      "Good understanding of Instagram and other social media platforms.",
      "Basic knowledge of Canva or video editing tools.",
      "Creative thinking and good communication skills.",
      "Self-motivated, responsible and willing to learn.",
      "Students and freshers are encouraged to apply."
    ],

    perks: [
      "Remote work",
      "Flexible hours",
      "Hands-on experience in digital marketing and branding",
      "Opportunity to build a professional portfolio",
      "Certificate and letter of recommendation based on performance",
      "Opportunity for future roles within Liora"
    ],

    // Same core application questions as the existing Sales listing.
    questions: [
      ...base,
      { id: "q4", label: "Years of experience", type: "number" },
      { id: "q5", label: "Skills", type: "long" },
      { id: "q6", label: "Full Name", type: "long", req: true },
      { id: "q7", label: "Email Address", type: "email", req: true },
      { id: "q8", label: "Current city", type: "long", req: true },
      { id: "q9", label: "College/university (if applicable)", type: "long", req: true },
      { id: "q10", label: "Why are you interested in joining Liora?", type: "long", req: true },
      { id: "q11", label: "Are you comfortable working in an unpaid role?", type: "long", req: true },
      { id: "q12", label: "What makes you a good fit for this role?", type: "long", req: true }
    ]
  }

];
