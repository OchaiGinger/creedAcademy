
import React, { useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { ChatbotMatcher } from "./ChatbotMatcher";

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
      text: "Hello! I'm your virtual assistant from Creed Academy. I'm here to help you learn about our coding programs for kids and teens in Abuja, Nigeria. What would you like to know?",
      isUser: false,
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  // Initialize the improved matcher
  const matcher = new ChatbotMatcher();

  // Listen for custom event to open chatbot
  React.useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('openChatbot', handleOpenChat);
    return () => window.removeEventListener('openChatbot', handleOpenChat);
  }, []);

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
    const currentInput = inputValue;
    setInputValue("");
    setIsTyping(true);

    // Process the message and respond with improved intelligence
    setTimeout(() => {
      const response = matcher.generateContextualResponse(currentInput);
      const botMessageId = `bot-${Date.now()}`;
      const botMessage = {
        id: botMessageId,
        text: response,
        isUser: false,
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 800); // Slightly longer delay to simulate thinking
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const quickQuestions = [
    "What programs do you offer?",
    "How much does it cost?",
    "Do you have online classes?",
    "What age groups do you serve?"
  ];

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
    // Auto-send the quick question
    setTimeout(() => handleSend(), 100);
  };

  return (
    <>
      {/* Chatbot Icon */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 p-4 rounded-full bg-primary shadow-lg hover:bg-primary/90 transition-all z-50 animate-pulse"
        aria-label="Open chat"
      >
        <MessageSquare className="h-6 w-6 text-white" />
      </button>

      {/* Chat Drawer */}
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerContent className="h-[85vh] sm:h-[70vh] rounded-t-xl">
          <div className="flex flex-col h-full max-w-md mx-auto w-full">
            <DrawerHeader className="border-b bg-academy-primary text-white">
              <div className="flex items-center justify-between">
                <div>
                  <DrawerTitle className="text-white">Creed Academy Assistant</DrawerTitle>
                  <p className="text-sm text-white/80">Ask me about our coding programs!</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20"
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
                        : "bg-gray-100 text-gray-800 border"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 border rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Questions */}
              {messages.length <= 1 && (
                <div className="space-y-2">
                  <p className="text-sm text-gray-500 text-center">Quick questions:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {quickQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickQuestion(question)}
                        className="text-left p-2 text-sm bg-academy-light hover:bg-academy-light/80 rounded-md transition-colors"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <DrawerFooter className="border-t pt-4">
              <div className="flex items-center space-x-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about our programs, pricing, schedule..."
                  className="flex-1"
                  disabled={isTyping}
                />
                <Button size="icon" onClick={handleSend} disabled={isTyping || !inputValue.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-center text-gray-500 mt-2">
                Get instant answers about our coding programs, enrollment, and more!
              </p>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default Chatbot;
