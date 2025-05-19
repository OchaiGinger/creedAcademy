
import React, { useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";

// FAQ data structure
const faqs = [
  {
    question: "What programs do you offer?",
    answer: "We offer various programs including Kids Coding, Web Development, Mobile App Development, Data Science, and Game Development."
  },
  {
    question: "How much does enrollment cost?",
    answer: "Our program costs vary based on the course and duration. Please fill out our enrollment form for detailed pricing information tailored to your needs."
  },
  {
    question: "Do you offer online classes?",
    answer: "Yes, we offer both in-person and online class options for most of our programs."
  },
  {
    question: "What age groups do you serve?",
    answer: "We have programs for students starting from age 6 through adult learners of all ages."
  },
  {
    question: "Do I need prior coding experience?",
    answer: "No prior experience is needed for our beginner courses. We have programs for all skill levels, from complete beginners to advanced coders."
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
      text: "Hello! I'm your virtual assistant. How can I help you today?",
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
    
    // Check against FAQs
    for (const faq of faqs) {
      if (lowerCaseMessage.includes(faq.question.toLowerCase()) || 
          faq.question.toLowerCase().includes(lowerCaseMessage)) {
        return faq.answer;
      }
    }
    
    // Topic-based responses
    if (lowerCaseMessage.includes("enroll") || lowerCaseMessage.includes("register") || lowerCaseMessage.includes("sign up")) {
      return "You can enroll by filling out the form on our homepage. We'll contact you shortly with the next steps.";
    }
    
    if (lowerCaseMessage.includes("cost") || lowerCaseMessage.includes("price") || lowerCaseMessage.includes("fee")) {
      return "Our program costs vary depending on the course and duration. Please fill out our enrollment form for detailed pricing information.";
    }
    
    if (lowerCaseMessage.includes("contact") || lowerCaseMessage.includes("reach") || lowerCaseMessage.includes("talk")) {
      return "You can reach our team through the contact form on our website, or by filling out the enrollment form with your specific query.";
    }
    
    // Default response if no match
    return "I don't have specific information about that yet. Please fill out our contact form for more detailed assistance from our team.";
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
                <DrawerTitle>Chat Support</DrawerTitle>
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
                Ask about our programs, pricing, or enrollment process.
              </p>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default Chatbot;
