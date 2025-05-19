
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, BookOpen, Users, Award } from "lucide-react";

const featureItems = [
  {
    icon: <Code className="h-8 w-8 text-academy-primary" />,
    title: "Practical Projects",
    description: "Apply coding concepts through hands-on projects that build real-world skills and develop critical thinking."
  },
  {
    icon: <BookOpen className="h-8 w-8 text-academy-secondary" />,
    title: "Comprehensive Curriculum",
    description: "Structured learning paths designed by industry experts to ensure mastery of essential programming skills."
  },
  {
    icon: <Users className="h-8 w-8 text-academy-tertiary" />,
    title: "Supportive Community",
    description: "Join a vibrant network of learners and mentors who collaborate and support each other throughout the journey."
  },
  {
    icon: <Award className="h-8 w-8 text-academy-primary" />,
    title: "Industry Certification",
    description: "Earn recognized certifications that validate your skills and boost your career prospects in the tech industry."
  }
];

const Features = () => {
  return (
    <section className="section-container">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose <span className="gradient-text">CodeFusion</span> Academy?</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          We combine innovative teaching methodologies with practical skills development to create tech-savvy innovators.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featureItems.map((item, index) => (
          <Card key={index} className="card-hover border-2 border-gray-50">
            <CardHeader>
              <div className="mb-4">{item.icon}</div>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600 text-base">{item.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Features;
