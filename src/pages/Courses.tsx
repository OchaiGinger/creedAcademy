
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, BookOpen, Gamepad2, Database, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const courseCategories = [
  {
    id: "kids",
    name: "Kids Coding",
    description: "Fun introductory programs designed specifically for our youngest coders (ages 7-10)",
    icon: <Code className="h-6 w-6 text-academy-primary" />
  },
  {
    id: "teens",
    name: "Teen Tech",
    description: "More advanced concepts for older students ready to take on bigger challenges (ages 11-14)",
    icon: <BookOpen className="h-6 w-6 text-academy-secondary" />
  }
];

// Fallback courses data if DB fetch fails
const fallbackCourses = [
  {
    id: "scratch-programming",
    title: "Scratch Programming Adventures",
    category: "kids",
    level: "Beginner",
    ageRange: "7-9",
    duration: "8 Weeks",
    description: "Create fun animations, stories, and games while learning basic coding concepts through Scratch's visual programming blocks.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: <Code />,
    price: "Free"
  },
  {
    id: "minecraft-modding",
    title: "Minecraft Modding",
    category: "kids",
    level: "Intermediate",
    ageRange: "8-10",
    duration: "10 Weeks",
    description: "Learn Java programming basics by creating custom modifications for Minecraft, bringing your ideas to life in the game.",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: <Gamepad2 />,
    price: "$49.99"
  },
  {
    id: "web-development",
    title: "Web Development Fundamentals",
    category: "teens",
    level: "Beginner",
    ageRange: "11-14",
    duration: "12 Weeks",
    description: "Create your own websites using HTML, CSS, and JavaScript. Learn responsive design principles and build a personal portfolio.",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: <BookOpen />,
    price: "$59.99"
  },
  {
    id: "app-inventor-workshop",
    title: "App Inventor Workshop",
    category: "teens",
    level: "Intermediate",
    ageRange: "12-14",
    duration: "10 Weeks",
    description: "Design and build your own mobile applications for Android using MIT App Inventor with block-based programming.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: <Smartphone />,
    price: "$49.99"
  },
  {
    id: "game-design-with-python",
    title: "Game Design with Python",
    category: "teens",
    level: "Advanced",
    ageRange: "13-14",
    duration: "14 Weeks",
    description: "Learn Python programming language fundamentals while designing and coding your own interactive games.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: <Gamepad2 />,
    price: "$69.99"
  },
  {
    id: "junior-data-science",
    title: "Junior Data Science",
    category: "teens",
    level: "Advanced",
    ageRange: "13-14",
    duration: "12 Weeks",
    description: "Analyze data, create visualizations, and build basic machine learning models using Python and kid-friendly datasets.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: <Database />,
    price: "$79.99"
  }
];

// Helper function to map icon names to components
const getIconComponent = (title: string) => {
  const lowerTitle = title.toLowerCase();
  
  if (lowerTitle.includes("web") || lowerTitle.includes("html") || lowerTitle.includes("css")) {
    return <BookOpen />;
  } else if (lowerTitle.includes("game") || lowerTitle.includes("minecraft")) {
    return <Gamepad2 />;
  } else if (lowerTitle.includes("app") || lowerTitle.includes("mobile")) {
    return <Smartphone />;
  } else if (lowerTitle.includes("data") || lowerTitle.includes("sql")) {
    return <Database />;
  } else {
    return <Code />;
  }
};

// Helper function to generate consistent course IDs
const generateCourseId = (title: string) => {
  return title.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const CoursesPage = () => {
  const navigate = useNavigate();

  // Fetch courses from Supabase
  const { data: dbCourses, isLoading, isError } = useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    }
  });

  // Transform database courses to match our component format
  const transformedCourses = dbCourses?.map(course => ({
    id: course.id, // Use the actual database ID
    title: course.title,
    category: course.age_range && parseInt(course.age_range.split('-')[0]) < 11 ? "kids" : "teens",
    level: course.difficulty_level || "Beginner",
    ageRange: course.age_range || "All ages",
    duration: "Self-paced",
    description: course.description || "No description available",
    image: course.thumbnail_url || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: course.is_free ? "Free" : course.price ? `$${course.price}` : "Paid",
    icon: getIconComponent(course.title)
  }));

  // Use transformed courses if available, otherwise fallback courses
  const displayCourses = transformedCourses?.length ? transformedCourses : fallbackCourses;

  const handleLearnMore = (course: any) => {
    // For database courses, use the actual ID. For fallback courses, use the predefined ID
    const courseId = course.id || generateCourseId(course.title);
    navigate(`/courses/${courseId}`);
  };

  const handleEnrollNow = () => {
    navigate('/#enrollment');
  };

  return (
    <Layout>
      <div className="bg-gradient-to-b from-white to-academy-light">
        <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Fun</span> Learning Programs
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore our engaging tech courses designed specifically for young minds aged 7-14.
              All our programs blend creativity, critical thinking, and coding skills!
            </p>
          </motion.div>

          {/* Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {courseCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-white rounded-xl shadow-md overflow-hidden border-2 hover:border-academy-primary transition-all duration-300"
              >
                <div className="p-6 flex items-start gap-4">
                  <div className="p-3 bg-academy-light rounded-lg">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                    <p className="text-gray-600">{category.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Loading state */}
          {isLoading && (
            <div className="flex justify-center items-center py-12">
              <p className="text-gray-500">Loading courses...</p>
            </div>
          )}

          {/* Error state */}
          {isError && !isLoading && (
            <div className="text-center py-12">
              <p className="text-red-500 mb-4">
                Unable to load courses at this time. Showing sample courses instead.
              </p>
            </div>
          )}

          {/* Courses */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {displayCourses.map((course, index) => (
              <motion.div 
                key={course.id || index} 
                variants={item}
                className="card-hover"
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
              >
                <Card className="overflow-hidden h-full border-2 hover:border-academy-primary transition-all duration-300">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={course.image} 
                      alt={course.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant="outline" className={`
                        ${course.category === "kids" ? "bg-academy-primary/10 text-academy-primary border-academy-primary/20" : 
                        "bg-academy-secondary/10 text-academy-secondary border-academy-secondary/20"}
                      `}>
                        {course.category === "kids" ? "Kids" : "Teens"}
                      </Badge>
                    </div>
                    {course.price && (
                      <div className="absolute bottom-3 right-3">
                        <Badge variant="outline" className={`
                          ${course.price === "Free" ? "bg-green-100 text-green-800 border-green-200" : 
                          "bg-blue-100 text-blue-800 border-blue-200"}
                        `}>
                          {course.price}
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-center mb-2">
                      <Badge variant="outline" className="bg-muted">
                        Ages {course.ageRange}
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
                      className="w-full bg-academy-primary hover:bg-academy-primary/90 text-white"
                      onClick={() => handleLearnMore(course)}
                    >
                      Learn More
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Ready to start your coding adventure?
            </h2>
            <Button className="btn-primary text-lg" onClick={handleEnrollNow}>
              Enroll Now
            </Button>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default CoursesPage;
