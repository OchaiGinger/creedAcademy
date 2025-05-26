
export type FAQ = {
  question: string;
  answer: string;
  category: string;
  keywords: string[];
  priority?: number;
};

export const comprehensiveFAQs: FAQ[] = [
  // PROGRAMS & COURSES
  {
    question: "What coding programs do you offer for kids?",
    answer: "We offer Kids Coding (ages 6-10) using Scratch and basic programming concepts, Teen Programming (ages 11-14) with Python and JavaScript, Web Development for teens (HTML, CSS, JavaScript, React), Mobile App Development (React Native, Flutter), Game Development (Unity, Python), and Data Science basics for advanced students.",
    category: "programs",
    keywords: ["programs", "courses", "kids", "children", "coding", "what", "offer", "available"],
    priority: 10
  },
  {
    question: "What is your Kids Coding program curriculum?",
    answer: "Our Kids Coding program starts with Scratch programming, teaching logical thinking, problem-solving, basic algorithms, creating games and animations, storytelling through code, and fundamentals of computer science. Students progress from drag-and-drop coding to text-based programming as they advance.",
    category: "programs",
    keywords: ["kids", "curriculum", "scratch", "syllabus", "learn", "teach", "content"],
    priority: 8
  },
  {
    question: "Do you teach Python programming?",
    answer: "Yes! We teach Python in our Teen Programming course and advanced courses. Students learn Python basics, data structures, functions, object-oriented programming, web development with Flask/Django, data analysis, and automation. Python is great for beginners and has real-world applications.",
    category: "programs",
    keywords: ["python", "programming", "language", "teach", "learn", "code"],
    priority: 7
  },
  {
    question: "What web development technologies do you teach?",
    answer: "Our Web Development program covers HTML5, CSS3, JavaScript ES6+, React.js, Node.js, Express.js, MongoDB/PostgreSQL, Git version control, responsive design, and deployment. Students build real projects including portfolios, e-commerce sites, and web applications.",
    category: "programs",
    keywords: ["web", "development", "html", "css", "javascript", "react", "frontend", "backend"],
    priority: 8
  },

  // PRICING & ENROLLMENT
  {
    question: "How much does enrollment cost?",
    answer: "Program costs vary: Kids Coding (₦45,000/3 months), Teen Programming (₦65,000/4 months), Web Development (₦85,000/6 months), Mobile App Development (₦75,000/5 months). We offer payment plans, early bird discounts (15% off), sibling discounts (20% off second child), and scholarship opportunities.",
    category: "pricing",
    keywords: ["cost", "price", "fee", "payment", "money", "tuition", "expensive", "cheap", "naira"],
    priority: 10
  },
  {
    question: "Do you offer payment plans?",
    answer: "Yes! We offer flexible payment options: full payment (5% discount), 2-installment plan (50% upfront, 50% mid-course), 3-installment plan for longer courses, and scholarship programs for qualifying families. We accept bank transfers, debit cards, and mobile money.",
    category: "pricing",
    keywords: ["payment", "plan", "installment", "flexible", "monthly", "split"],
    priority: 8
  },
  {
    question: "Are there scholarships available?",
    answer: "Yes! We offer need-based scholarships (up to 80% reduction), merit-based awards for exceptional students, community scholarships for underserved areas, and referral scholarships. Applications are reviewed quarterly. Visit our Scholarships page for application details.",
    category: "pricing",
    keywords: ["scholarship", "financial", "aid", "discount", "free", "help", "support"],
    priority: 9
  },

  // CLASS FORMAT & SCHEDULE
  {
    question: "Are classes online or in-person?",
    answer: "We offer both! In-person classes at our Kurudu campus in Abuja, live online classes with real-time interaction, hybrid options combining both, and recorded sessions for review. Class sizes are 8-12 students maximum for personalized attention.",
    category: "format",
    keywords: ["online", "in-person", "virtual", "classroom", "location", "where", "how"],
    priority: 9
  },
  {
    question: "What are your class schedules?",
    answer: "We offer flexible scheduling: Weekday evenings (5:30-7:00 PM), Saturday morning sessions (9:00 AM-12:00 PM), Sunday afternoon classes (2:00-5:00 PM), and holiday intensive camps. Each course has 2-3 sessions per week depending on the program.",
    category: "format",
    keywords: ["schedule", "time", "when", "hours", "days", "weekends", "evening"],
    priority: 8
  },
  {
    question: "How long are the courses?",
    answer: "Course durations vary: Kids Coding (3 months), Teen Programming (4 months), Web Development (6 months), Mobile App Development (5 months), Game Development (4 months). Each includes weekly sessions, projects, and a final showcase presentation.",
    category: "format",
    keywords: ["duration", "length", "long", "time", "weeks", "months"],
    priority: 7
  },

  // REQUIREMENTS & PREREQUISITES
  {
    question: "What equipment do students need?",
    answer: "Students need a laptop or desktop computer (Windows 10+, macOS 10.14+, or Ubuntu 18+), reliable internet connection (minimum 5 Mbps), webcam and microphone for online classes, and a quiet study space. We provide all software and learning materials.",
    category: "requirements",
    keywords: ["equipment", "computer", "laptop", "requirements", "need", "software"],
    priority: 9
  },
  {
    question: "Do students need prior coding experience?",
    answer: "No prior experience required! Our courses are designed for complete beginners. We start with fundamentals and progress gradually. For advanced students, we offer placement assessments to find the right starting level.",
    category: "requirements",
    keywords: ["experience", "beginner", "prerequisite", "prior", "knowledge", "new"],
    priority: 8
  },
  {
    question: "What age groups do you serve?",
    answer: "We serve ages 6-17: Little Coders (6-8 years), Kids Coding (9-12 years), Teen Programming (13-15 years), and Advanced Track (16-17 years). Each program is age-appropriate with suitable content and teaching methods.",
    category: "requirements",
    keywords: ["age", "years", "old", "children", "kids", "teens", "young"],
    priority: 8
  },

  // CERTIFICATES & OUTCOMES
  {
    question: "Do you provide certificates?",
    answer: "Yes! Students receive digital certificates upon course completion, LinkedIn-ready skill badges, portfolio showcases, letter of recommendation for outstanding students, and industry-recognized project certifications. Our certificates are valued by schools and employers.",
    category: "certificates",
    keywords: ["certificate", "certification", "diploma", "credential", "badge", "recognition"],
    priority: 7
  },
  {
    question: "What career opportunities are available after graduation?",
    answer: "Our graduates pursue various paths: further studies in computer science, internships at tech companies, freelance web development, mobile app creation, participating in coding competitions, and some start their own tech projects. We provide career guidance and industry connections.",
    category: "certificates",
    keywords: ["career", "job", "opportunities", "future", "work", "employment"],
    priority: 6
  },

  // ABOUT CREED ACADEMY
  {
    question: "Who founded Creed Academy and why?",
    answer: "Creed Academy was founded by John Omaji, a passionate educator and software developer. After seeing the digital divide in Nigeria, John created Creed Academy to make quality coding education accessible to African children, preparing them for the digital economy and global opportunities.",
    category: "about",
    keywords: ["founder", "john", "omaji", "history", "why", "started", "mission"],
    priority: 6
  },
  {
    question: "Where is Creed Academy located?",
    answer: "Our main campus is located in Kurudu Army State, Abuja, Nigeria. We also offer online classes accessible nationwide and internationally. Our facility includes modern computer labs, collaborative spaces, and project showcase areas.",
    category: "about",
    keywords: ["location", "address", "where", "kurudu", "abuja", "nigeria", "campus"],
    priority: 7
  },
  {
    question: "What makes Creed Academy different from other coding schools?",
    answer: "We focus on African context and real-world applications, maintain small class sizes (8-12 students), provide personalized mentorship, offer both English and local language support, emphasize project-based learning, and have strong community connections. Our graduates become confident problem-solvers.",
    category: "about",
    keywords: ["different", "unique", "special", "why", "choose", "better"],
    priority: 8
  },

  // CONTACT & SUPPORT
  {
    question: "How can I contact Creed Academy?",
    answer: "Contact us via email at johnomaji9@gmail.com, call +2349028139361, visit our campus in Kurudu, Abuja, use our website chat feature, or follow us on social media. Our support team responds within 24 hours during business days.",
    category: "contact",
    keywords: ["contact", "reach", "call", "email", "phone", "talk", "speak"],
    priority: 8
  },
  {
    question: "What are your operating hours?",
    answer: "We're open Monday-Friday 9 AM-6 PM, Saturday 10 AM-4 PM for classes and consultations. Our online support is available 24/7 through chat. Emergency support is available for current students via WhatsApp.",
    category: "contact",
    keywords: ["hours", "time", "open", "closed", "when", "available"],
    priority: 6
  },

  // TECHNICAL SUPPORT
  {
    question: "What if students encounter technical issues?",
    answer: "We provide comprehensive technical support: pre-course setup assistance, troubleshooting during classes, dedicated IT support team, backup devices for emergencies, alternative learning methods for connectivity issues, and 24/7 online help desk.",
    category: "support",
    keywords: ["technical", "issues", "problems", "help", "support", "computer", "software"],
    priority: 7
  },
  {
    question: "Can parents track their child's progress?",
    answer: "Yes! Parents receive weekly progress reports, access to student portfolio projects, monthly parent-teacher conferences, skill development tracking dashboard, and suggestions for home practice. We believe in transparent communication with families.",
    category: "support",
    keywords: ["parent", "progress", "track", "report", "update", "monitor"],
    priority: 7
  }
];

// Enhanced keyword matching with synonyms and context
export const categoryKeywords = {
  programs: ["program", "course", "class", "coding", "programming", "web", "mobile", "data", "game", "kids", "children", "learn", "teach", "curriculum", "python", "javascript", "scratch", "html", "css", "react"],
  pricing: ["cost", "price", "fee", "payment", "discount", "installment", "scholarship", "expensive", "cheap", "money", "naira", "pay", "afford", "financial"],
  enrollment: ["enroll", "register", "sign up", "join", "application", "apply", "start", "begin", "admission"],
  format: ["online", "in-person", "virtual", "remote", "classroom", "schedule", "duration", "length", "time", "when", "where", "hours"],
  requirements: ["require", "need", "laptop", "computer", "age", "experience", "prerequisite", "equipment", "software"],
  about: ["about", "founder", "creed academy", "history", "background", "john omaji", "mission", "different", "unique"],
  contact: ["contact", "reach", "call", "email", "phone", "address", "location", "talk", "speak"],
  certificates: ["certificate", "certification", "accredit", "recognize", "qualification", "badge", "diploma"],
  support: ["help", "support", "technical", "problem", "issue", "parent", "progress", "track"]
};

// Response templates for better consistency
export const responseTemplates = {
  greeting: "Hello! I'm your virtual assistant from Creed Academy. I'm here to help you learn about our coding programs for kids and teens. What would you like to know?",
  clarification: "I'd be happy to help you with that! Could you provide a bit more detail about what specifically you'd like to know?",
  fallback: "I don't have specific information about that topic right now. For detailed assistance, please contact us directly at johnomaji9@gmail.com, call +2349028139361, or visit our campus in Kurudu, Abuja. Our team will be happy to help!",
  contactRedirect: "For personalized assistance with enrollment, scheduling, or specific questions about your child's needs, I recommend speaking directly with our admissions team at johnomaji9@gmail.com or +2349028139361."
};
