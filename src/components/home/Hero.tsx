
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import EnrollmentDialog from "@/components/enrollment/EnrollmentDialog";

const Hero = () => {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <>
      <EnrollmentDialog open={isEnrollmentOpen} onOpenChange={setIsEnrollmentOpen} />
      <section className="bg-gradient-to-r from-academy-light to-white py-16 md:py-24 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Building Tech <span className="gradient-text">Leaders</span> of Tomorrow
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
              Learn coding and technology skills from industry experts. 
              Transform your future with our innovative curriculum designed for all ages.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="btn-primary text-lg flex items-center gap-2"
                onClick={() => setIsEnrollmentOpen(true)}
              >
                Get Started <ArrowRight size={18} />
              </Button>
              <Button 
                variant="outline" 
                className="text-lg border-2 border-academy-primary text-academy-primary hover:bg-academy-primary/5"
                onClick={() => navigate('/courses')}
              >
                Explore Courses
              </Button>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative">
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-academy-secondary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-academy-primary/10 rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Student learning to code" 
              className="w-full h-auto rounded-xl shadow-2xl relative z-10"
            />
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Hero;
