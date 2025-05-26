
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Percent, Users, Gift, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const AffiliatePolicy = () => {
  const benefits = [
    {
      icon: <Percent className="h-8 w-8 text-academy-primary" />,
      title: "25% Commission",
      description: "Earn 25% commission on every successful referral"
    },
    {
      icon: <Users className="h-8 w-8 text-academy-secondary" />,
      title: "Lifetime Tracking",
      description: "Get credit for all future purchases from your referrals"
    },
    {
      icon: <Gift className="h-8 w-8 text-academy-primary" />,
      title: "Bonus Rewards",
      description: "Extra bonuses for reaching monthly referral milestones"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-academy-secondary" />,
      title: "Performance Insights",
      description: "Access detailed analytics to optimize your referrals"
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
              Affiliate <span className="gradient-text">Program</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Join our affiliate program and earn commissions by promoting quality coding education. 
              Help spread the love for learning while earning rewards.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full border-2 hover:border-academy-primary transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="mb-4 flex justify-center">
                      {benefit.icon}
                    </div>
                    <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card className="max-w-4xl mx-auto mb-12">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Affiliate Program Terms</CardTitle>
            </CardHeader>
            <CardContent className="p-8 prose prose-lg max-w-none">
              <div className="space-y-6">
                <section>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Commission Structure</h3>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>25% commission on all course sales</li>
                    <li>Monthly bonuses for top performers (10+ referrals)</li>
                    <li>Payments processed monthly via bank transfer</li>
                    <li>Minimum payout threshold: ₦10,000</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Affiliate Requirements</h3>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Must be 18+ years old</li>
                    <li>Valid Nigerian bank account required</li>
                    <li>Active social media or website presence recommended</li>
                    <li>Commitment to ethical promotion practices</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Prohibited Activities</h3>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Spamming or unsolicited emails</li>
                    <li>False or misleading advertising</li>
                    <li>Bidding on Creed Academy branded keywords</li>
                    <li>Self-referrals or fraudulent activities</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Support & Resources</h3>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Dedicated affiliate manager support</li>
                    <li>Marketing materials and banners provided</li>
                    <li>Regular training sessions and webinars</li>
                    <li>Real-time tracking and reporting dashboard</li>
                  </ul>
                </section>
              </div>
            </CardContent>
          </Card>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <Card className="inline-block p-8">
              <h2 className="text-2xl font-bold mb-4">Ready to Start Earning?</h2>
              <p className="text-gray-600 mb-6 max-w-md">
                Join our affiliate program today and start earning commissions while helping others learn to code.
              </p>
              <Button className="btn-primary text-lg">
                Apply for Affiliate Program
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default AffiliatePolicy;
