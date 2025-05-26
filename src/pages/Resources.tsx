
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Video, Code, Download, ExternalLink, FileText } from "lucide-react";
import { motion } from "framer-motion";

const Resources = () => {
  const resourceCategories = [
    {
      title: "Learning Materials",
      icon: <BookOpen className="h-6 w-6" />,
      resources: [
        { name: "HTML & CSS Basics Guide", type: "PDF", level: "Beginner" },
        { name: "JavaScript Fundamentals", type: "PDF", level: "Beginner" },
        { name: "Python for Kids", type: "eBook", level: "Beginner" },
        { name: "Web Development Roadmap", type: "Guide", level: "All Levels" }
      ]
    },
    {
      title: "Video Tutorials",
      icon: <Video className="h-6 w-6" />,
      resources: [
        { name: "Scratch Programming Basics", type: "Video Series", level: "Kids" },
        { name: "Building Your First Website", type: "Tutorial", level: "Beginner" },
        { name: "Mobile App Development", type: "Course", level: "Intermediate" },
        { name: "Game Development with Python", type: "Workshop", level: "Advanced" }
      ]
    },
    {
      title: "Code Examples",
      icon: <Code className="h-6 w-6" />,
      resources: [
        { name: "Beginner Projects Repository", type: "GitHub", level: "Beginner" },
        { name: "Interactive Games Collection", type: "Code", level: "Intermediate" },
        { name: "Web App Templates", type: "Templates", level: "All Levels" },
        { name: "API Integration Examples", type: "Code", level: "Advanced" }
      ]
    },
    {
      title: "Tools & Software",
      icon: <Download className="h-6 w-6" />,
      resources: [
        { name: "VS Code Setup Guide", type: "Guide", level: "All Levels" },
        { name: "Git & GitHub Tutorial", type: "Tutorial", level: "Beginner" },
        { name: "Design Tools for Developers", type: "List", level: "All Levels" },
        { name: "Browser Dev Tools Guide", type: "Guide", level: "Intermediate" }
      ]
    }
  ];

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
              Learning <span className="gradient-text">Resources</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Access our comprehensive collection of learning materials, tutorials, and tools 
              to support your coding journey at every step.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resourceCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="h-full border-2 hover:border-academy-primary transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <div className="p-2 bg-academy-light rounded-lg text-academy-primary">
                        {category.icon}
                      </div>
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {category.resources.map((resource, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{resource.name}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {resource.type}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {resource.level}
                              </Badge>
                            </div>
                          </div>
                          <ExternalLink className="h-4 w-4 text-gray-400" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 bg-white rounded-xl shadow-lg p-8 text-center"
          >
            <FileText className="h-16 w-16 text-academy-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Need More Resources?</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Can't find what you're looking for? Reach out to our support team or 
              suggest new resources you'd like to see added to our collection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">Request Resources</button>
              <button className="btn-secondary">Contact Support</button>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Resources;
