import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Users, Award, Star } from "lucide-react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import EnrollmentDialog from "@/components/enrollment/EnrollmentDialog";

// Fallback course data if DB fetch fails
const fallbackCourseData = {
  "scratch-programming": {
    id: "scratch-programming",
    title: "Scratch Programming Adventures",
    category: "kids",
    level: "Beginner",
    ageRange: "7-9",
    duration: "8 Weeks",
    description: "Create fun animations, stories, and games while learning basic coding concepts through Scratch's visual programming blocks.",
    longDescription: "This engaging course introduces young learners to the fundamentals of programming through Scratch, a visual programming language designed specifically for children. Students will learn to think logically, solve problems creatively, and express themselves through interactive projects. The course covers basic programming concepts such as loops, conditionals, variables, and events in a fun and accessible way.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: "Free",
    instructor: "Ms. Sarah Johnson",
    students: 245,
    rating: 4.8,
    features: [
      "Interactive Scratch programming environment",
      "Age-appropriate coding challenges",
      "Creative project-based learning",
      "Certificate of completion",
      "Parent progress reports"
    ],
    curriculum: [
      "Week 1-2: Introduction to Scratch and basic blocks",
      "Week 3-4: Creating animations and stories",
      "Week 5-6: Building interactive games",
      "Week 7-8: Final project showcase"
    ]
  },
  "web-development": {
    id: "web-development",
    title: "Web Development Fundamentals",
    category: "teens",
    level: "Beginner",
    ageRange: "11-14",
    duration: "12 Weeks",
    description: "Create your own websites using HTML, CSS, and JavaScript. Learn responsive design principles and build a personal portfolio.",
    longDescription: "This comprehensive course takes students through the journey of becoming a web developer. Starting with the basics of HTML structure, students will learn to style websites with CSS and add interactivity with JavaScript. The course emphasizes hands-on learning through real projects and culminates in building a personal portfolio website.",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: "$59.99",
    instructor: "Mr. David Chen",
    students: 189,
    rating: 4.9,
    features: [
      "Live coding sessions",
      "Real-world project portfolio",
      "Industry-standard tools and practices",
      "One-on-one mentorship sessions",
      "Job market preparation"
    ],
    curriculum: [
      "Week 1-3: HTML fundamentals and semantic markup",
      "Week 4-6: CSS styling and responsive design",
      "Week 7-9: JavaScript programming basics",
      "Week 10-12: Final portfolio project"
    ]
  },
  "minecraft-modding": {
    id: "minecraft-modding",
    title: "Minecraft Modding",
    category: "kids",
    level: "Intermediate",
    ageRange: "8-10",
    duration: "10 Weeks",
    description: "Learn Java programming basics by creating custom modifications for Minecraft, bringing your ideas to life in the game.",
    longDescription: "This exciting course combines the fun of Minecraft with real programming concepts. Students will learn Java programming fundamentals while creating their own Minecraft modifications. Through hands-on projects, they'll understand object-oriented programming, game mechanics, and creative problem-solving.",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: "$49.99",
    instructor: "Mr. Alex Turner",
    students: 156,
    rating: 4.7,
    features: [
      "Minecraft development environment setup",
      "Java programming fundamentals",
      "Custom mod creation",
      "Game mechanics understanding",
      "Creative project showcase"
    ],
    curriculum: [
      "Week 1-2: Java basics and Minecraft setup",
      "Week 3-4: Understanding Minecraft modding framework",
      "Week 5-7: Creating custom items and blocks",
      "Week 8-10: Advanced features and final project"
    ]
  },
  "app-inventor-workshop": {
    id: "app-inventor-workshop",
    title: "App Inventor Workshop",
    category: "teens",
    level: "Intermediate",
    ageRange: "12-14",
    duration: "10 Weeks",
    description: "Design and build your own mobile applications for Android using MIT App Inventor with block-based programming.",
    longDescription: "This hands-on workshop introduces students to mobile app development using MIT App Inventor. Students will learn to design user interfaces, implement functionality, and publish their own Android applications using visual programming blocks.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: "$49.99",
    instructor: "Ms. Jennifer Lee",
    students: 134,
    rating: 4.6,
    features: [
      "MIT App Inventor platform",
      "Visual programming with blocks",
      "Mobile app design principles",
      "Google Play Store publishing",
      "Real device testing"
    ],
    curriculum: [
      "Week 1-2: App Inventor basics and first app",
      "Week 3-4: User interface design",
      "Week 5-7: Adding functionality and features",
      "Week 8-10: Advanced features and app publishing"
    ]
  },
  "game-design-with-python": {
    id: "game-design-with-python",
    title: "Game Design with Python",
    category: "teens",
    level: "Advanced",
    ageRange: "13-14",
    duration: "14 Weeks",
    description: "Learn Python programming language fundamentals while designing and coding your own interactive games.",
    longDescription: "This comprehensive course combines Python programming with game design principles. Students will learn Python fundamentals while creating engaging games, understanding concepts like object-oriented programming, game loops, and user interaction.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: "$69.99",
    instructor: "Dr. Maria Rodriguez",
    students: 198,
    rating: 4.8,
    features: [
      "Python programming fundamentals",
      "Game design principles",
      "Pygame library usage",
      "Interactive game development",
      "Portfolio game projects"
    ],
    curriculum: [
      "Week 1-3: Python basics and syntax",
      "Week 4-6: Introduction to Pygame",
      "Week 7-10: Game mechanics and physics",
      "Week 11-14: Advanced features and final game project"
    ]
  },
  "junior-data-science": {
    id: "junior-data-science",
    title: "Junior Data Science",
    category: "teens",
    level: "Advanced",
    ageRange: "13-14",
    duration: "12 Weeks",
    description: "Analyze data, create visualizations, and build basic machine learning models using Python and kid-friendly datasets.",
    longDescription: "This introductory data science course teaches students how to analyze real-world data using Python. Students will learn data manipulation, visualization techniques, and basic machine learning concepts using age-appropriate datasets and projects.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: "$79.99",
    instructor: "Dr. Kevin Park",
    students: 87,
    rating: 4.9,
    features: [
      "Python for data analysis",
      "Data visualization with charts",
      "Basic machine learning concepts",
      "Real-world datasets",
      "Data science project portfolio"
    ],
    curriculum: [
      "Week 1-3: Python and data basics",
      "Week 4-6: Data manipulation and cleaning",
      "Week 7-9: Data visualization techniques",
      "Week 10-12: Introduction to machine learning"
    ]
  }
};

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);

  // Fetch course from database
  const { data: dbCourse, isLoading, isError } = useQuery({
    queryKey: ['course', courseId],
    queryFn: async () => {
      if (!courseId) return null;
      
      const { data } = await api.get(`/courses/${courseId}`);
      return data;
    },
    enabled: !!courseId
  });

  // Transform database course to match expected format
  const transformDbCourse = (dbCourse: any) => {
    if (!dbCourse) return null;
    
    return {
      id: dbCourse.id,
      title: dbCourse.title,
      category: dbCourse.age_range && parseInt(dbCourse.age_range.split('-')[0]) < 11 ? "kids" : "teens",
      level: dbCourse.difficulty_level || "Beginner",
      ageRange: dbCourse.age_range || "All ages",
      duration: "Self-paced",
      description: dbCourse.description || "No description available",
      longDescription: dbCourse.description || "No description available",
      image: dbCourse.thumbnail_url || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      price: dbCourse.is_free ? "Free" : dbCourse.price ? `$${dbCourse.price}` : "Paid",
      instructor: "Creed Academy Instructor",
      students: 150,
      rating: 4.7,
      features: [
        "Interactive learning environment",
        "Hands-on projects",
        "Certificate of completion",
        "Progress tracking",
        "Expert instruction"
      ],
      curriculum: [
        "Introduction and fundamentals",
        "Core concepts and practice",
        "Advanced techniques",
        "Final project showcase"
      ]
    };
  };

  // Use transformed database course or fallback data
  const course = dbCourse 
    ? transformDbCourse(dbCourse) 
    : fallbackCourseData[courseId as keyof typeof fallbackCourseData];

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">Loading course details...</div>
        </div>
      </Layout>
    );
  }

  if (!course) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
            <Button onClick={() => navigate('/courses')}>Back to Courses</Button>
          </div>
        </div>
      </Layout>
    );
  }

  const handleEnroll = () => {
    setIsEnrollmentOpen(true);
  };

  return (
    <Layout>
      <EnrollmentDialog open={isEnrollmentOpen} onOpenChange={setIsEnrollmentOpen} />
      <div className="bg-gradient-to-b from-white to-academy-light">
        <div className="container mx-auto px-4 py-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/courses')}
            className="mb-6 flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to Courses
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-6">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline" className="bg-academy-primary/10 text-academy-primary">
                    {course.category === 'kids' ? 'Kids Coding' : 'Teen Tech'}
                  </Badge>
                  <Badge variant="outline">{course.level}</Badge>
                  <Badge variant="outline">Ages {course.ageRange}</Badge>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
                
                <div className="flex items-center gap-6 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    {course.students} students
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={16} className="fill-yellow-400 text-yellow-400" />
                    {course.rating}
                  </div>
                </div>

                <p className="text-lg text-gray-600 mb-8">
                  {course.longDescription}
                </p>

                {/* Course Features */}
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>What You'll Learn</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {course.features.map((feature: string, index: number) => (
                        <li key={index} className="flex items-center gap-2">
                          <Award size={16} className="text-academy-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Curriculum */}
                <Card>
                  <CardHeader>
                    <CardTitle>Course Curriculum</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {course.curriculum.map((item: string, index: number) => (
                        <li key={index} className="border-l-4 border-academy-primary pl-4">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-academy-primary mb-2">
                      {course.price}
                    </div>
                    <p className="text-gray-600">Instructor: {course.instructor}</p>
                  </div>

                  <Button 
                    className="w-full btn-primary text-lg mb-4"
                    onClick={handleEnroll}
                  >
                    Enroll Now
                  </Button>

                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span className="font-medium">{course.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Age Range:</span>
                      <span className="font-medium">{course.ageRange} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Level:</span>
                      <span className="font-medium">{course.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Students:</span>
                      <span className="font-medium">{course.students}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CourseDetail;
