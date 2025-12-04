export interface QuizOption {
  text: string;
  scores: Record<string, number>;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface TechProfile {
  id: string;
  name: string;
  description: string;
  roles: string[];
  skills: string[];
  courseId: string;
}

export const techProfiles: TechProfile[] = [
  {
    id: "analytical-builder",
    name: "Analytical Builder",
    description: "You love logical thinking, troubleshooting, and hands-on problem-solving. You thrive in longer focus sessions building things that work.",
    roles: ["Frontend Developer", "Backend Developer", "Full-Stack Developer"],
    skills: ["HTML", "CSS", "JavaScript/TypeScript", "Git", "Basic algorithms", "Node.js or Python"],
    courseId: "web-development"
  },
  {
    id: "creative-designer",
    name: "Creative Designer",
    description: "You have a strong visual creativity and love storytelling. You're passionate about aesthetics and creating great user experiences.",
    roles: ["UI Designer", "UX Designer", "Product Designer"],
    skills: ["Figma", "Design fundamentals", "UX research", "Wireframing", "Prototyping"],
    courseId: "ui-ux-design"
  },
  {
    id: "data-detective",
    name: "Data Detective",
    description: "You love numbers, patterns, and careful analysis. You enjoy creating dashboards and finding insights through deep thinking.",
    roles: ["Data Analyst", "Junior Data Scientist"],
    skills: ["Spreadsheets", "SQL", "Python (pandas)", "Basic statistics", "Data visualization"],
    courseId: "data-science"
  },
  {
    id: "product-strategist",
    name: "Product Strategist",
    description: "You're a big-picture thinker who loves planning features and balancing user needs with business goals.",
    roles: ["Product Manager", "Associate PM", "Tech Project Manager"],
    skills: ["Product discovery", "User interviews", "User stories", "Agile/Scrum", "Analytics tools"],
    courseId: "product-management"
  },
  {
    id: "people-communicator",
    name: "People-Centric Communicator",
    description: "You're empathetic with strong persuasive communication skills. You love presentations, social interaction, and creating content.",
    roles: ["Digital Marketer", "Content Manager", "Growth Marketer"],
    skills: ["Social media", "Content strategy", "Email marketing", "Google Analytics", "Basic SEO"],
    courseId: "digital-marketing"
  },
  {
    id: "security-solver",
    name: "Security Problem-Solver",
    description: "You're skeptical and curious, with a knack for breaking and fixing systems. You think like an attacker to protect systems.",
    roles: ["Cybersecurity Analyst", "Junior Pentester"],
    skills: ["Networking basics", "OS basics", "Security fundamentals", "Wireshark", "Python/Bash scripting"],
    courseId: "cybersecurity"
  },
  {
    id: "system-organizer",
    name: "System Organizer",
    description: "You excel at process thinking and structure. You love organizing workflows and making things run smoothly.",
    roles: ["DevOps Engineer", "IT Support", "Systems Admin"],
    skills: ["Linux fundamentals", "Command line", "Cloud basics (AWS/Azure)", "CI/CD", "Monitoring tools"],
    courseId: "cloud-computing"
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Your friends would describe you as…",
    options: [
      { text: "Skeptical and always questioning things", scores: { "security-solver": 3, "data-detective": 1 } },
      { text: "Empathetic and a good listener", scores: { "people-communicator": 3, "product-strategist": 1 } },
      { text: "A natural storyteller", scores: { "people-communicator": 2, "creative-designer": 2 } },
      { text: "A problem-solver who loves puzzles", scores: { "analytical-builder": 3, "security-solver": 1 } },
      { text: "A leader who likes to coordinate people", scores: { "product-strategist": 3, "system-organizer": 1 } },
      { text: "Very detail-oriented and careful", scores: { "data-detective": 2, "system-organizer": 2 } }
    ]
  },
  {
    id: 2,
    question: "What's your favorite type of project?",
    options: [
      { text: "Making art / visuals / designs", scores: { "creative-designer": 3, "people-communicator": 1 } },
      { text: "Writing essays, research papers, or long posts", scores: { "people-communicator": 2, "data-detective": 2 } },
      { text: "Preparing or giving presentations or videos", scores: { "people-communicator": 3, "product-strategist": 1 } },
      { text: "Automating tasks or making things work together", scores: { "analytical-builder": 2, "system-organizer": 2 } },
      { text: "Planning and organizing events or group projects", scores: { "product-strategist": 2, "system-organizer": 2 } },
      { text: "Analyzing numbers, charts, or survey data", scores: { "data-detective": 3, "analytical-builder": 1 } }
    ]
  },
  {
    id: 3,
    question: "How do you usually make important decisions?",
    options: [
      { text: "Carefully compare options with pros and cons", scores: { "data-detective": 2, "product-strategist": 2 } },
      { text: "Ask friends or family for their opinions", scores: { "people-communicator": 3, "product-strategist": 1 } },
      { text: "Make a quick executive decision and move on", scores: { "product-strategist": 3, "analytical-builder": 1 } },
      { text: "Check what people are saying online or in reviews", scores: { "people-communicator": 2, "data-detective": 2 } },
      { text: "Go with gut instinct", scores: { "creative-designer": 2, "security-solver": 2 } },
      { text: "Choose the simplest solution that works", scores: { "system-organizer": 3, "analytical-builder": 1 } }
    ]
  },
  {
    id: 4,
    question: "What does 'success in my career' mean most to you?",
    options: [
      { text: "Earning a high income", scores: { "analytical-builder": 2, "data-detective": 2 } },
      { text: "Doing meaningful work that helps people", scores: { "people-communicator": 3, "product-strategist": 1 } },
      { text: "Having flexibility and good work–life balance", scores: { "creative-designer": 2, "people-communicator": 2 } },
      { text: "Having creative control over what I build or design", scores: { "creative-designer": 3, "analytical-builder": 1 } },
      { text: "Growing into leadership and managing teams", scores: { "product-strategist": 3, "system-organizer": 1 } },
      { text: "Becoming an expert that people trust for hard problems", scores: { "security-solver": 2, "data-detective": 2 } }
    ]
  },
  {
    id: 5,
    question: "When you picture your ideal job, you are…",
    options: [
      { text: "Building or coding things that people use", scores: { "analytical-builder": 3, "system-organizer": 1 } },
      { text: "Getting creative and designing visuals or experiences", scores: { "creative-designer": 3, "people-communicator": 1 } },
      { text: "Thinking big-picture, planning features or strategy", scores: { "product-strategist": 3, "data-detective": 1 } },
      { text: "Digging into data and finding hidden patterns", scores: { "data-detective": 3, "analytical-builder": 1 } },
      { text: "Figuring out how systems and processes can work better", scores: { "system-organizer": 3, "security-solver": 1 } },
      { text: "Leading a team or coordinating stakeholders", scores: { "product-strategist": 2, "people-communicator": 2 } }
    ]
  },
  {
    id: 6,
    question: "How do you feel about working in groups?",
    options: [
      { text: "I love working in groups and collaborating", scores: { "people-communicator": 3, "product-strategist": 2 } },
      { text: "I like groups, as long as I can take the lead", scores: { "product-strategist": 3, "system-organizer": 1 } },
      { text: "I can adapt to any situation, solo or group", scores: { "analytical-builder": 2, "creative-designer": 2 } },
      { text: "I prefer to work by myself most of the time", scores: { "data-detective": 2, "security-solver": 2 } }
    ]
  },
  {
    id: 7,
    question: "Do you consider yourself more introverted or extroverted?",
    options: [
      { text: "Extrovert all the way", scores: { "people-communicator": 3, "product-strategist": 2 } },
      { text: "Mostly extroverted", scores: { "people-communicator": 2, "creative-designer": 2 } },
      { text: "A balance between both", scores: { "analytical-builder": 2, "product-strategist": 2 } },
      { text: "Mostly introverted", scores: { "data-detective": 2, "analytical-builder": 2 } },
      { text: "Introvert all the way", scores: { "security-solver": 2, "system-organizer": 2 } }
    ]
  },
  {
    id: 8,
    question: "Which of these is your strongest skill?",
    options: [
      { text: "Explaining ideas through stories or content", scores: { "people-communicator": 3, "creative-designer": 1 } },
      { text: "Logical thinking and step-by-step reasoning", scores: { "analytical-builder": 3, "data-detective": 1 } },
      { text: "Visual creativity and aesthetics", scores: { "creative-designer": 3, "people-communicator": 1 } },
      { text: "Troubleshooting and debugging problems", scores: { "security-solver": 2, "analytical-builder": 2 } },
      { text: "Persuasive speaking or writing", scores: { "people-communicator": 2, "product-strategist": 2 } },
      { text: "Working with numbers, math, or statistics", scores: { "data-detective": 3, "system-organizer": 1 } }
    ]
  },
  {
    id: 9,
    question: "Which subjects did you enjoy most in school?",
    options: [
      { text: "Art, design, or creative writing", scores: { "creative-designer": 3, "people-communicator": 1 } },
      { text: "Mathematics or physics", scores: { "analytical-builder": 2, "data-detective": 2 } },
      { text: "Computer science or technical subjects", scores: { "analytical-builder": 3, "security-solver": 1 } },
      { text: "Business, economics, or marketing", scores: { "product-strategist": 2, "people-communicator": 2 } },
      { text: "Social sciences (psychology, sociology, etc.)", scores: { "people-communicator": 3, "product-strategist": 1 } },
      { text: "I didn't like school much, but I enjoy learning practical skills now", scores: { "system-organizer": 2, "security-solver": 2 } }
    ]
  },
  {
    id: 10,
    question: "Which type of task sounds most fun to you?",
    options: [
      { text: "Designing a beautiful app interface or social media graphic", scores: { "creative-designer": 3, "people-communicator": 1 } },
      { text: "Writing an engaging article, script, or newsletter", scores: { "people-communicator": 3, "creative-designer": 1 } },
      { text: "Building a small app or website that actually works", scores: { "analytical-builder": 3, "system-organizer": 1 } },
      { text: "Setting up dashboards and visualizing data", scores: { "data-detective": 3, "analytical-builder": 1 } },
      { text: "Planning a product launch or marketing campaign", scores: { "product-strategist": 2, "people-communicator": 2 } },
      { text: "Finding security flaws or protecting systems from attacks", scores: { "security-solver": 3, "system-organizer": 1 } }
    ]
  },
  {
    id: 11,
    question: "When something breaks, what do you naturally do first?",
    options: [
      { text: "Try different things until it works again", scores: { "analytical-builder": 2, "security-solver": 2 } },
      { text: "Look up tutorials or documentation", scores: { "data-detective": 2, "system-organizer": 2 } },
      { text: "Ask someone experienced for help", scores: { "people-communicator": 3, "product-strategist": 1 } }
    ]
  },
  {
    id: 12,
    question: "What kind of workday sounds best?",
    options: [
      { text: "Long focus sessions working on complex problems", scores: { "analytical-builder": 3, "data-detective": 1 } },
      { text: "Switching between different tasks and people", scores: { "people-communicator": 2, "product-strategist": 2 } },
      { text: "Talking to users, clients, or stakeholders often", scores: { "people-communicator": 3, "product-strategist": 1 } },
      { text: "Short creative bursts designing or brainstorming ideas", scores: { "creative-designer": 3, "product-strategist": 1 } },
      { text: "Having clear processes, tickets, and a backlog to work through", scores: { "system-organizer": 3, "analytical-builder": 1 } }
    ]
  },
  {
    id: 13,
    question: "How do you prefer to learn something new?",
    options: [
      { text: "Watching videos and following along", scores: { "creative-designer": 2, "analytical-builder": 2 } },
      { text: "Reading articles or documentation", scores: { "data-detective": 3, "system-organizer": 1 } },
      { text: "Doing hands-on projects immediately", scores: { "analytical-builder": 3, "security-solver": 1 } },
      { text: "Joining a community, cohort, or study group", scores: { "people-communicator": 3, "product-strategist": 1 } },
      { text: "Having a mentor or coach guide me", scores: { "people-communicator": 2, "product-strategist": 2 } }
    ]
  },
  {
    id: 14,
    question: "How do you feel about math and logic-heavy work?",
    options: [
      { text: "I love it and want a lot of it", scores: { "data-detective": 3, "analytical-builder": 2 } },
      { text: "I enjoy it in moderate amounts", scores: { "analytical-builder": 2, "system-organizer": 2 } },
      { text: "I can handle some, but not too much", scores: { "product-strategist": 2, "creative-designer": 2 } },
      { text: "I prefer more creative or people-focused work", scores: { "creative-designer": 2, "people-communicator": 2 } }
    ]
  },
  {
    id: 15,
    question: "How comfortable are you with technical tools (spreadsheets, coding, design tools)?",
    options: [
      { text: "Very comfortable, I use them often", scores: { "analytical-builder": 2, "data-detective": 2 } },
      { text: "Somewhat comfortable, I can learn quickly", scores: { "system-organizer": 2, "creative-designer": 2 } },
      { text: "Not very comfortable, but I'm willing to try", scores: { "people-communicator": 2, "product-strategist": 2 } },
      { text: "Not comfortable at all, I prefer non-technical tasks", scores: { "people-communicator": 3, "product-strategist": 1 } }
    ]
  },
  {
    id: 16,
    question: "What is your current level in tech?",
    options: [
      { text: "Complete beginner", scores: { "creative-designer": 2, "people-communicator": 2 } },
      { text: "I know a little but not much", scores: { "product-strategist": 2, "creative-designer": 2 } },
      { text: "I've done some basic projects", scores: { "analytical-builder": 2, "data-detective": 2 } },
      { text: "I already work in tech and want to pivot", scores: { "security-solver": 2, "system-organizer": 2 } }
    ]
  },
  {
    id: 17,
    question: "How much time can you dedicate to learning per week?",
    options: [
      { text: "Less than 3 hours", scores: { "people-communicator": 2, "creative-designer": 2 } },
      { text: "3–7 hours", scores: { "product-strategist": 2, "creative-designer": 2 } },
      { text: "8–15 hours", scores: { "analytical-builder": 2, "data-detective": 2 } },
      { text: "More than 15 hours", scores: { "analytical-builder": 2, "security-solver": 2 } }
    ]
  },
  {
    id: 18,
    question: "How quickly do you want to see results?",
    options: [
      { text: "Within 3 months", scores: { "people-communicator": 2, "creative-designer": 2 } },
      { text: "Within 6–9 months", scores: { "analytical-builder": 2, "product-strategist": 2 } },
      { text: "Within 1 year", scores: { "data-detective": 2, "security-solver": 2 } },
      { text: "I'm okay with a slower, long-term journey", scores: { "system-organizer": 2, "security-solver": 2 } }
    ]
  },
  {
    id: 19,
    question: "Which tech area sounds most interesting right now?",
    options: [
      { text: "Building websites or apps (frontend / backend / full-stack)", scores: { "analytical-builder": 4 } },
      { text: "Designing user interfaces and experiences (UI/UX)", scores: { "creative-designer": 4 } },
      { text: "Data analysis or data science", scores: { "data-detective": 4 } },
      { text: "Cybersecurity and ethical hacking", scores: { "security-solver": 4 } },
      { text: "Product management or tech project management", scores: { "product-strategist": 4 } },
      { text: "Digital marketing and growth", scores: { "people-communicator": 4 } },
      { text: "I'm not sure yet, surprise me", scores: { "analytical-builder": 1, "creative-designer": 1, "data-detective": 1, "product-strategist": 1, "people-communicator": 1, "security-solver": 1, "system-organizer": 1 } }
    ]
  },
  {
    id: 20,
    question: "How important is remote work flexibility to you?",
    options: [
      { text: "Absolutely essential", scores: { "analytical-builder": 2, "creative-designer": 2 } },
      { text: "Very important", scores: { "data-detective": 2, "product-strategist": 2 } },
      { text: "Nice to have, but not required", scores: { "system-organizer": 2, "security-solver": 2 } },
      { text: "Not important", scores: { "people-communicator": 2, "product-strategist": 2 } }
    ]
  }
];

export function calculateResult(answers: Record<number, number>): TechProfile {
  const scores: Record<string, number> = {};
  
  // Initialize all profile scores to 0
  techProfiles.forEach(profile => {
    scores[profile.id] = 0;
  });
  
  // Calculate scores based on answers
  Object.entries(answers).forEach(([questionId, optionIndex]) => {
    const question = quizQuestions.find(q => q.id === parseInt(questionId));
    if (question && question.options[optionIndex]) {
      const selectedOption = question.options[optionIndex];
      Object.entries(selectedOption.scores).forEach(([profileId, score]) => {
        scores[profileId] = (scores[profileId] || 0) + score;
      });
    }
  });
  
  // Find the profile with the highest score
  let maxScore = 0;
  let resultProfileId = "analytical-builder";
  
  Object.entries(scores).forEach(([profileId, score]) => {
    if (score > maxScore) {
      maxScore = score;
      resultProfileId = profileId;
    }
  });
  
  return techProfiles.find(p => p.id === resultProfileId) || techProfiles[0];
}
