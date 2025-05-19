
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "David Okonkwo",
    role: "Web Development Graduate",
    image: "https://i.pravatar.cc/150?img=1",
    quote: "CodeFusion Academy transformed my career. I went from knowing nothing about coding to landing a job as a junior developer in just 6 months!"
  },
  {
    name: "Amina Ibrahim",
    role: "Parent of Kids Coding Student",
    image: "https://i.pravatar.cc/150?img=5",
    quote: "My daughter loves the kids coding classes! The instructors make learning fun and engaging. She's already building her own small games!"
  },
  {
    name: "Chijioke Eze",
    role: "Mobile App Development Graduate",
    image: "https://i.pravatar.cc/150?img=8",
    quote: "The hands-on approach at CodeFusion Academy helped me develop real-world skills. I've now launched my own app with over 10,000 downloads."
  },
  {
    name: "Ngozi Adeyemi",
    role: "Data Science Student",
    image: "https://i.pravatar.cc/150?img=9",
    quote: "The data science course is comprehensive and up-to-date with industry trends. The mentorship program has been invaluable for my growth."
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const visibleTestimonials = () => {
    // Show 1 testimonial on small screens, 2 on medium, and 3 on large
    const startIdx = currentIndex;
    const count = testimonials.length;
    
    return {
      mobile: [testimonials[startIdx % count]],
      tablet: [
        testimonials[startIdx % count],
        testimonials[(startIdx + 1) % count],
      ],
      desktop: [
        testimonials[startIdx % count],
        testimonials[(startIdx + 1) % count],
        testimonials[(startIdx + 2) % count],
      ],
    };
  };

  const visible = visibleTestimonials();

  return (
    <section className="section-container">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our <span className="gradient-text">Students</span> Say</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Hear from our students and parents about their experiences at CodeFusion Academy.
        </p>
      </div>

      <div className="hidden md:hidden lg:grid lg:grid-cols-3 gap-8">
        {visible.desktop.map((testimonial, index) => (
          <Card key={index} className="card-hover">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-academy-primary to-academy-tertiary rounded-full blur opacity-30"></div>
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-20 h-20 object-cover rounded-full relative z-10"
                  />
                </div>
                <blockquote className="mb-4">
                  <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                </blockquote>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="hidden md:grid md:grid-cols-2 lg:hidden gap-8">
        {visible.tablet.map((testimonial, index) => (
          <Card key={index} className="card-hover">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-academy-primary to-academy-tertiary rounded-full blur opacity-30"></div>
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-20 h-20 object-cover rounded-full relative z-10"
                  />
                </div>
                <blockquote className="mb-4">
                  <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                </blockquote>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="md:hidden">
        {visible.mobile.map((testimonial, index) => (
          <Card key={index} className="card-hover">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-academy-primary to-academy-tertiary rounded-full blur opacity-30"></div>
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-20 h-20 object-cover rounded-full relative z-10"
                  />
                </div>
                <blockquote className="mb-4">
                  <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                </blockquote>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-center mt-8 gap-4">
        <Button 
          variant="outline" 
          size="icon" 
          onClick={prevTestimonial}
          className="rounded-full"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={nextTestimonial}
          className="rounded-full"
        >
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </section>
  );
};

export default Testimonials;
