
import React, { useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";

// Enhanced FAQ data structure with categories
const faqs = [
  // Program Information
  {
    question: "What programs do you offer?",
    answer: "We offer various programs including Kids Coding, Web Development, Mobile App Development, Data Science, and Game Development.",
    category: "programs"
  },
  {
    question: "What is your Kids Coding program about?",
    answer: "Our Kids Coding program introduces children to programming concepts through fun, interactive activities and games. It's designed for ages 6-12 and focuses on developing logical thinking and problem-solving skills.",
    category: "programs"
  },
  {
    question: "What does the Web Development program cover?",
    answer: "Our Web Development program covers frontend and backend technologies including HTML, CSS, JavaScript, React, Node.js, and database management. Students build real-world projects and develop a professional portfolio.",
    category: "programs"
  },
  {
    question: "What does the Mobile App Development course include?",
    answer: "Our Mobile App Development course teaches students how to create applications for iOS and Android using React Native and Flutter. The course covers UI/UX design, API integration, and app deployment.",
    category: "programs"
  },
  
  // Pricing and Enrollment
  {
    question: "How much does enrollment cost?",
    answer: "Our program costs vary based on the course and duration. Please fill out our enrollment form for detailed pricing information tailored to your needs.",
    category: "pricing"
  },
  {
    question: "Are there any discounts available?",
    answer: "Yes, we offer early bird discounts, sibling discounts, and scholarship opportunities for qualifying students. Contact our admissions team for details.",
    category: "pricing"
  },
  {
    question: "What is the enrollment process?",
    answer: "The enrollment process involves filling out our application form, scheduling a consultation call, selecting your preferred program and schedule, and completing the payment. We'll guide you through each step.",
    category: "enrollment"
  },
  {
    question: "Can I pay in installments?",
    answer: "Yes, we offer flexible payment plans. You can pay in monthly installments depending on the program you choose.",
    category: "pricing"
  },
  
  // Class Format
  {
    question: "Do you offer online classes?",
    answer: "Yes, we offer both in-person and online class options for most of our programs.",
    category: "format"
  },
  {
    question: "What is the class size?",
    answer: "Our classes typically have between 8-12 students to ensure personalized attention and optimal learning.",
    category: "format"
  },
  {
    question: "How long are the courses?",
    answer: "Course durations vary from 6-week short courses to comprehensive 6-month programs depending on the subject and level.",
    category: "format"
  },
  {
    question: "What is the schedule for classes?",
    answer: "We offer flexible scheduling with weekday evening and weekend options. Specific schedules are available during enrollment.",
    category: "format"
  },
  
  // Requirements
  {
    question: "What age groups do you serve?",
    answer: "We have programs for students starting from age 6 through adult learners of all ages.",
    category: "requirements"
  },
  {
    question: "Do I need prior coding experience?",
    answer: "No prior experience is needed for our beginner courses. We have programs for all skill levels, from complete beginners to advanced coders.",
    category: "requirements"
  },
  {
    question: "What equipment do students need?",
    answer: "Students need a laptop or desktop computer with internet access. Specific software requirements will be provided before the course starts, and most software we use is free or provided as part of the course.",
    category: "requirements"
  },
  
  // About Creed Academy
  {
    question: "Who founded Creed Academy?",
    answer: "Creed Academy was founded by John Omaji, an experienced educator and technologist passionate about making coding education accessible to all.",
    category: "about"
  },
  {
    question: "Where is Creed Academy located?",
    answer: "Our main campus is located at 123 Education Street, Lagos, Nigeria. We also offer online courses accessible from anywhere.",
    category: "about"
  },
  {
    question: "How can I contact Creed Academy?",
    answer: "You can reach us by email at johnomaji9@gmail.com, by phone at +2349028139361, or by filling out the contact form on our website www.creedacademy.com.ng.",
    category: "contact"
  },
  
  // Certificates and Recognition
  {
    question: "Do you provide certificates?",
    answer: "Yes, students receive certificates of completion for all our programs. Our certificates are recognized in the industry and can be added to your resume or portfolio.",
    category: "certificates"
  },
  {
    question: "Are your programs accredited?",
    answer: "Our programs are designed in line with industry standards and best practices. We partner with leading tech companies to ensure our curriculum meets current market demands.",
    category: "certificates"
  }
];

type Message = {
  id: string;
  text: string;
  isUser: boolean;
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hello! I'm your virtual assistant from Creed Academy. How can I help you today?",
      isUser: false,
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessageId = `user-${Date.now()}`;
    const userMessage = {
      id: userMessageId,
      text: inputValue,
      isUser: true,
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Process the message and respond
    setTimeout(() => {
      const response = processUserMessage(inputValue);
      const botMessageId = `bot-${Date.now()}`;
      const botMessage = {
        id: botMessageId,
        text: response,
        isUser: false,
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const processUserMessage = (message: string): string => {
    // Convert to lowercase for easier matching
    const lowerCaseMessage = message.toLowerCase();
    
    // Check if message contains keywords for specific categories
    const categoryKeywords = {
      programs: ["program", "course", "class", "coding", "web", "mobile", "data", "game", "kids"],
      pricing: ["cost", "price", "fee", "payment", "discount", "installment", "scholarship", "expensive", "cheap"],
      enrollment: ["enroll", "register", "sign up", "join", "application", "apply", "start"],
      format: ["online", "in-person", "virtual", "remote", "classroom", "schedule", "duration", "length"],
      requirements: ["require", "need", "laptop", "computer", "age", "experience", "prerequisite"],
      about: ["about", "founder", "creed academy", "history", "background"],
      contact: ["contact", "reach", "call", "email", "phone", "address"],
      certificates: ["certificate", "certification", "accredit", "recognize", "qualification"]
    };
    
    // Determine most likely category based on keywords
    let likelyCategory = "";
    let maxMatches = 0;
    
    for (const [category, keywords] of Object.entries(categoryKeywords)) {
      const matches = keywords.filter(keyword => 
        lowerCaseMessage.includes(keyword)
      ).length;
      
      if (matches > maxMatches) {
        maxMatches = matches;
        likelyCategory = category;
      }
    }
    
    // Check against FAQs, prioritizing those in the likely category
    let bestMatch = null;
    let bestMatchScore = 0;
    
    for (const faq of faqs) {
      // Calculate simple match score
      const questionWords = faq.question.toLowerCase().split(/\s+/);
      const messageWords = lowerCaseMessage.split(/\s+/);
      
      let matchScore = 0;
      for (const word of messageWords) {
        if (word.length > 3 && questionWords.includes(word)) {
          matchScore += 1;
        }
      }
      
      // Boost score if in the likely category
      if (faq.category === likelyCategory) {
        matchScore *= 1.5;
      }
      
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore;
        bestMatch = faq;
      }
    }
    
    if (bestMatch && bestMatchScore > 1) {
      return bestMatch.answer;
    }
    
    // Topic-based responses if no FAQ match
    if (likelyCategory === "programs") {
      return "We offer a variety of coding programs including Kids Coding, Web Development, Mobile App Development, Data Science, and Game Development. Would you like specific information about any of these programs?";
    }
    
    if (likelyCategory === "pricing") {
      return "Our program costs vary depending on the course, duration, and your specific needs. We offer flexible payment options and discounts for early registration. Please fill out our enrollment form for detailed pricing information.";
    }
    
    if (likelyCategory === "enrollment") {
      return "You can enroll by filling out the form on our homepage. Our admissions team will contact you shortly to discuss your specific needs and guide you through the enrollment process.";
    }
    
    if (likelyCategory === "format") {
      return "We offer both in-person classes at our Lagos campus and online options to accommodate different scheduling needs. Our classes are interactive and project-based, focusing on practical skills development.";
    }
    
    if (likelyCategory === "requirements") {
      return "Requirements vary by program, but generally you'll need a computer with reliable internet access. No prior coding experience is necessary for our beginner courses.";
    }
    
    if (likelyCategory === "about") {
      return "Creed Academy was founded by John Omaji and is dedicated to empowering students through quality tech education. We focus on practical, job-ready skills that prepare our graduates for successful careers in technology.";
    }
    
    if (likelyCategory === "contact") {
      return "You can contact us via email at johnomaji9@gmail.com, by phone at +2349028139361, or by visiting our campus at 123 Education Street, Lagos. Our support team is available Monday through Friday from 9am to 5pm.";
    }
    
    if (likelyCategory === "certificates") {
      return "All students who successfully complete our programs receive a certificate of completion. Our certificates are recognized within the industry and can be added to your professional portfolio.";
    }
    
    // Default response if no category matches
    return "I don't have specific information about that yet. For more detailed assistance, please contact us directly at johnomaji9@gmail.com, call +2349028139361, or fill out our contact form. Our team will be happy to help!";
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <>
      {/* Chatbot Icon */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 p-4 rounded-full bg-primary shadow-lg hover:bg-primary/90 transition-all z-50"
        aria-label="Open chat"
      >
        <MessageSquare className="h-6 w-6 text-white" />
      </button>

      {/* Chat Drawer */}
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerContent className="h-[85vh] sm:h-[70vh] rounded-t-xl">
          <div className="flex flex-col h-full max-w-md mx-auto w-full">
            <DrawerHeader className="border-b">
              <div className="flex items-center justify-between">
                <DrawerTitle>Creed Academy Chat Support</DrawerTitle>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </DrawerHeader>
            
            <div className="flex-1 overflow-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.isUser
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
            
            <DrawerFooter className="border-t pt-4">
              <div className="flex items-center space-x-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a message..."
                  className="flex-1"
                />
                <Button size="icon" onClick={handleSend}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-center text-gray-500 mt-2">
                Ask about our programs, pricing, enrollment, or any other questions you may have.
              </p>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default Chatbot;
