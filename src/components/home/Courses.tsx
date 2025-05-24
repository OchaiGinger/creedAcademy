
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

const courses = [
  {
    id: "scratch-programming",
    title: "Kids Coding Fundamentals",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    level: "Beginner",
    category: "Kids",
    duration: "8 Weeks",
    description: "A fun introduction to coding concepts for children ages 8-12 using visual programming tools."
  },
  {
    id: "web-development",
    title: "Web Development Bootcamp",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    level: "Intermediate",
    category: "Web",
    duration: "12 Weeks",
    description: "Master HTML, CSS, JavaScript, and modern frameworks to build responsive websites and web applications."
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    level: "Advanced",
    category: "Mobile",
    duration: "10 Weeks",
    description: "Build native and cross-platform mobile applications for iOS and Android using modern frameworks."
  },
];

const Courses = () => {
  const navigate = useNavigate();

  const handleLearnMore = (courseId: string) => {
    navigate(`/courses/${courseId}`);
  };

  const handleExplorePrograms = () => {
    navigate('/courses');
  };

  const handleViewAllCourses = () => {
    navigate('/courses');
  };

  return (
    <section className="bg-academy-light py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular <span className="gradient-text">Courses</span></h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Discover our most popular programs designed to equip students with in-demand tech skills.
            </p>
          </div>
          <Button 
            variant="link" 
            className="flex items-center gap-1 text-academy-primary hover:text-academy-primary/80 mt-4 md:mt-0"
            onClick={handleViewAllCourses}
          >
            View All Courses <ArrowRight size={16} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Card key={index} className="overflow-hidden card-hover">
              <div className="h-48 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-center mb-2">
                  <Badge variant="outline" className="bg-academy-primary/10 text-academy-primary border-academy-primary/20">
                    {course.category}
                  </Badge>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>{course.level}</span>
                    <span>•</span>
                    <span>{course.duration}</span>
                  </div>
                </div>
                <CardTitle className="text-xl">{course.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{course.description}</p>
              </CardContent>
              <CardFooter>
                <Button 
                  variant="outline" 
                  className="w-full border-2 border-academy-primary text-academy-primary hover:bg-academy-primary/5"
                  onClick={() => handleLearnMore(course.id)}
                >
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button className="btn-primary text-lg" onClick={handleExplorePrograms}>
            Explore All Programs
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Courses;
