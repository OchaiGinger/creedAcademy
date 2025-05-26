
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, BookOpen, Star, TrendingUp, Gift } from "lucide-react";
import { motion } from "framer-motion";

const EarnProgram = () => {
  const opportunities = [
    {
      title: "Referral Program",
      description: "Earn ₦5,000 for every successful referral who completes a paid course",
      icon: <Users className="h-8 w-8 text-academy-primary" />,
      reward: "₦5,000 per referral"
    },
    {
      title: "Student Ambassador",
      description: "Become a campus ambassador and earn monthly stipends plus bonuses",
      icon: <Star className="h-8 w-8 text-academy-secondary" />,
      reward: "₦15,000/month"
    },
    {
      title: "Content Creation",
      description: "Create coding tutorials and earn from our revenue sharing program",
      icon: <BookOpen className="h-8 w-8 text-academy-primary" />,
      reward: "Up to ₦50,000"
    },
    {
      title: "Mentorship Program",
      description: "Mentor junior students and earn from teaching assistance",
      icon: <TrendingUp className="h-8 w-8 text-academy-secondary" />,
      reward: "₦20,000/month"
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
              <span className="gradient-text">Earn</span> While You Learn
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Turn your coding journey into a rewarding experience. Explore multiple ways to earn money 
              while building your tech skills and helping others in the community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {opportunities.map((opportunity, index) => (
              <motion.div
                key={opportunity.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="h-full border-2 hover:border-academy-primary transition-all duration-300 card-hover">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      {opportunity.icon}
                      <Badge variant="outline" className="bg-green-100 text-green-800">
                        {opportunity.reward}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{opportunity.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{opportunity.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-8 text-center"
          >
            <DollarSign className="h-16 w-16 text-academy-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Ready to Start Earning?</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join our earn program today and start monetizing your coding skills. 
              Whether you're a beginner or advanced student, there's an opportunity for you.
            </p>
            <Button className="btn-primary text-lg">
              Apply Now
            </Button>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default EarnProgram;
