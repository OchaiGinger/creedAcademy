
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GraduationCap, Award, Users, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const Scholarships = () => {
  const scholarships = [
    {
      title: "Merit-Based Excellence Scholarship",
      description: "Full scholarship for outstanding students with exceptional academic performance",
      coverage: "100% tuition fee coverage",
      duration: "Full course duration",
      requirements: ["Minimum 85% in previous academics", "Portfolio of coding projects", "Letter of recommendation"],
      deadline: "June 30, 2025",
      available: 5,
      type: "Merit-Based"
    },
    {
      title: "Need-Based Financial Aid",
      description: "Partial scholarship for students from low-income families who demonstrate passion for technology",
      coverage: "50-75% tuition fee coverage",
      duration: "Full course duration",
      requirements: ["Family income documentation", "Personal essay", "Academic transcripts"],
      deadline: "July 15, 2025",
      available: 15,
      type: "Need-Based"
    },
    {
      title: "Girls in Tech Scholarship",
      description: "Empowering young girls to pursue careers in technology with special scholarship program",
      coverage: "75% tuition fee coverage",
      duration: "Full course duration",
      requirements: ["Female applicant", "Age 10-14 years", "Demonstrated interest in STEM"],
      deadline: "August 1, 2025",
      available: 10,
      type: "Diversity"
    },
    {
      title: "Rural Community Scholarship",
      description: "Supporting students from rural communities to access quality tech education",
      coverage: "60% tuition fee coverage",
      duration: "Full course duration",
      requirements: ["Rural community resident", "Local government recommendation", "Academic merit"],
      deadline: "July 30, 2025",
      available: 8,
      type: "Community"
    }
  ];

  const applicationSteps = [
    {
      step: 1,
      title: "Choose Scholarship",
      description: "Review available scholarships and select the one that best fits your profile"
    },
    {
      step: 2,
      title: "Gather Documents",
      description: "Prepare all required documents including transcripts, essays, and recommendations"
    },
    {
      step: 3,
      title: "Submit Application",
      description: "Complete the online application form and upload all required documents"
    },
    {
      step: 4,
      title: "Interview Process",
      description: "Selected candidates will be invited for a virtual interview with our panel"
    },
    {
      step: 5,
      title: "Final Decision",
      description: "Scholarship recipients will be notified within 2 weeks of the interview"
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
              <span className="gradient-text">Scholarships</span> & Financial Aid
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We believe financial constraints shouldn't limit access to quality education. 
              Explore our scholarship opportunities designed to support deserving students.
            </p>
          </motion.div>

          {/* Scholarship Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <Card className="p-6">
                <GraduationCap className="h-12 w-12 text-academy-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">₦2.5M+</h3>
                <p className="text-gray-600">Total Scholarships Awarded</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <Card className="p-6">
                <Users className="h-12 w-12 text-academy-secondary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">150+</h3>
                <p className="text-gray-600">Students Supported</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <Card className="p-6">
                <Award className="h-12 w-12 text-academy-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">38</h3>
                <p className="text-gray-600">Available This Year</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <Card className="p-6">
                <Calendar className="h-12 w-12 text-academy-secondary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">85%</h3>
                <p className="text-gray-600">Success Rate</p>
              </Card>
            </motion.div>
          </div>

          {/* Available Scholarships */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Available Scholarships</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {scholarships.map((scholarship, index) => (
                <motion.div
                  key={scholarship.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <Card className="h-full border-2 hover:border-academy-primary transition-all duration-300">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="outline">{scholarship.type}</Badge>
                        <Badge variant="secondary">{scholarship.available} Available</Badge>
                      </div>
                      <CardTitle className="text-xl">{scholarship.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">{scholarship.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-medium">Coverage:</span>
                          <span className="text-academy-primary font-semibold">{scholarship.coverage}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Duration:</span>
                          <span>{scholarship.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Deadline:</span>
                          <span className="text-red-600 font-semibold">{scholarship.deadline}</span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Requirements:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {scholarship.requirements.map((req, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="text-academy-primary mr-2">•</span>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button className="w-full btn-primary">
                        Apply Now
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Application Process */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Application Process</h2>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-6">
                {applicationSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-6 p-6 bg-white rounded-lg shadow-md"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-academy-primary text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <Card className="inline-block p-8 bg-gradient-to-r from-academy-primary to-academy-secondary text-white">
              <h2 className="text-2xl font-bold mb-4">Start Your Application Today</h2>
              <p className="mb-6 max-w-md">
                Don't let financial constraints hold you back. Apply for our scholarships and take the first step towards your tech career.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-white text-academy-primary hover:bg-gray-100">
                  View Application Form
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-academy-primary">
                  Contact Us
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Scholarships;
