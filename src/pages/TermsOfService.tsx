
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const TermsOfService = () => {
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
              Terms of <span className="gradient-text">Service</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Please read these terms carefully before using our services. 
              By using Creed Academy, you agree to these terms.
            </p>
          </motion.div>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8 prose prose-lg max-w-none">
              <div className="space-y-8">
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceptance of Terms</h2>
                  <p className="text-gray-600">
                    By accessing and using Creed Academy's website and services, you accept and agree to be bound by the terms and provision of this agreement.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Use License</h2>
                  <p className="text-gray-600 mb-4">
                    Permission is granted to temporarily access the materials on Creed Academy's website for personal, non-commercial transitory viewing only.
                  </p>
                  <p className="text-gray-600 mb-4">Under this license you may not:</p>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Modify or copy the materials</li>
                    <li>Use the materials for commercial purposes</li>
                    <li>Remove any copyright or proprietary notations</li>
                    <li>Transfer the materials to another person</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Enrollment and Payment</h2>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Course fees must be paid in full before access is granted</li>
                    <li>Refunds are available within 7 days of enrollment</li>
                    <li>Course materials remain property of Creed Academy</li>
                    <li>Students must complete courses within the specified timeframe</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">User Responsibilities</h2>
                  <p className="text-gray-600 mb-4">As a user of our platform, you agree to:</p>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Provide accurate and complete information</li>
                    <li>Maintain the security of your account</li>
                    <li>Respect other users and instructors</li>
                    <li>Not share course materials with unauthorized parties</li>
                    <li>Use the platform only for educational purposes</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
                  <p className="text-gray-600">
                    All course content, including videos, text, images, and code, is the intellectual property of Creed Academy and is protected by copyright laws.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
                  <p className="text-gray-600">
                    Creed Academy shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Termination</h2>
                  <p className="text-gray-600">
                    We reserve the right to terminate or suspend access to our services immediately, without prior notice, for conduct that we believe violates these Terms of Service.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
                  <p className="text-gray-600">
                    For questions about these Terms of Service, please contact us at legal@creedacademy.com or call +2349028139361.
                  </p>
                </section>

                <p className="text-sm text-gray-500 border-t pt-4">
                  Last updated: {new Date().toLocaleDateString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default TermsOfService;
