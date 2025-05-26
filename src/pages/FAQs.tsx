
import Layout from "@/components/layout/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const FAQs = () => {
  const faqCategories = [
    {
      title: "General Questions",
      faqs: [
        {
          question: "What age groups do you cater to?",
          answer: "We offer courses for children aged 7-14, with age-appropriate content for different skill levels. Our Kids Coding programs are for ages 7-10, while Teen Tech courses are designed for ages 11-14."
        },
        {
          question: "Do I need any prior programming experience?",
          answer: "No prior experience is required! Our courses are designed for complete beginners and progress gradually to more advanced concepts."
        },
        {
          question: "What devices do I need for the courses?",
          answer: "You'll need a computer (Windows, Mac, or Linux) with internet access. Some courses may require specific software, which we'll help you install."
        }
      ]
    },
    {
      title: "Course Information",
      faqs: [
        {
          question: "How long are the courses?",
          answer: "Course duration varies from 8-14 weeks depending on the subject. Each course includes weekly sessions and practice assignments."
        },
        {
          question: "Are courses live or recorded?",
          answer: "We offer both live interactive sessions and recorded content. Live sessions allow real-time interaction with instructors and peers."
        },
        {
          question: "What programming languages do you teach?",
          answer: "We teach Scratch, Python, JavaScript, HTML/CSS, and Java, depending on the course and age group."
        }
      ]
    },
    {
      title: "Payment & Enrollment",
      faqs: [
        {
          question: "What payment methods do you accept?",
          answer: "We accept bank transfers, debit cards, and mobile money payments. Payment plans are available for longer courses."
        },
        {
          question: "Can I get a refund if I'm not satisfied?",
          answer: "Yes, we offer a 7-day money-back guarantee if you're not satisfied with your course."
        },
        {
          question: "Are there any scholarships available?",
          answer: "Yes, we offer need-based scholarships and merit-based awards. Visit our Scholarships page for more information."
        }
      ]
    },
    {
      title: "Technical Support",
      faqs: [
        {
          question: "What if I encounter technical issues?",
          answer: "Our technical support team is available via email and chat to help with any technical problems you might encounter."
        },
        {
          question: "Can I access courses on mobile devices?",
          answer: "While you can view course content on mobile devices, we recommend using a computer for coding exercises and projects."
        }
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
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about our courses, enrollment process, 
              and learning platform. Can't find what you're looking for? Contact us!
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {faqCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-academy-primary" />
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {category.faqs.map((faq, faqIndex) => (
                        <AccordionItem key={faqIndex} value={`${categoryIndex}-${faqIndex}`}>
                          <AccordionTrigger className="text-left">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-600">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 text-center"
          >
            <Card className="inline-block p-8">
              <MessageCircle className="h-16 w-16 text-academy-primary mx-auto mb-6" />
              <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
              <p className="text-gray-600 mb-6 max-w-md">
                Our support team is here to help! Reach out to us and we'll get back to you as soon as possible.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="btn-primary">Contact Support</Button>
                <Button variant="outline">Schedule a Call</Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default FAQs;
