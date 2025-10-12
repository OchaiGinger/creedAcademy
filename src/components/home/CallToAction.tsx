import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import EnrollmentDialog from "@/components/enrollment/EnrollmentDialog";

const CallToAction = () => {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);

  return (
    <>
      <EnrollmentDialog open={isEnrollmentOpen} onOpenChange={setIsEnrollmentOpen} />
      <section className="bg-gradient-to-r from-academy-primary to-academy-tertiary text-white py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Coding Journey?</h2>
            <p className="text-lg mb-8 text-white/90">
              Join thousands of students who have transformed their careers and future through our innovative tech education programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => setIsEnrollmentOpen(true)}
                className="bg-white text-academy-primary hover:bg-white/90 text-lg flex items-center gap-2"
              >
                Enroll Today <ArrowRight size={18} />
              </Button>
              <Button variant="outline" className="border-white bg-white text-academy-primary hover:bg-white/10">
                Schedule a Visit
              </Button>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">Get Started in 3 Easy Steps</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white text-academy-primary font-bold">1</div>
                  <div>
                    <h4 className="font-bold">Choose Your Program</h4>
                    <p className="text-white/80">Select from our variety of tech courses</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white text-academy-primary font-bold">2</div>
                  <div>
                    <h4 className="font-bold">Complete Registration</h4>
                    <p className="text-white/80">Fill out our simple enrollment form</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white text-academy-primary font-bold">3</div>
                  <div>
                    <h4 className="font-bold">Begin Learning</h4>
                    <p className="text-white/80">Start your journey toward tech mastery</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default CallToAction;
