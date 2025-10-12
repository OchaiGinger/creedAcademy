
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send, MessageSquare } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "general"
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (value: string) => {
    setFormData(prev => ({ ...prev, inquiryType: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. We'll get back to you soon!",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      inquiryType: "general"
    });
  };

  const contactMethods = [
    {
      icon: <Phone className="h-6 w-6 text-academy-primary" />,
      title: "Call Us",
      value: "+2349028139361",
      description: "Monday-Friday, 9am-5pm"
    },
    {
      icon: <Mail className="h-6 w-6 text-academy-secondary" />,
      title: "Email Us",
      value: "johnomaji9@gmail.com",
      description: "We'll respond within 24 hours"
    },
    {
      icon: <MapPin className="h-6 w-6 text-academy-tertiary" />,
      title: "Visit Us",
      value: "Kurudu Army State, Abuja",
      description: "Book a tour of our campus"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-academy-light">
        <div className="container mx-auto px-4 md:px-8 py-16 md:py-20">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Have questions about our programs? Want to enroll your child? 
              We're here to help make coding fun and accessible for kids of all skill levels!
            </p>
          </motion.div>

          {/* Contact Methods */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
              >
                <Card className="p-6 h-full border-2 hover:border-academy-primary transition-all duration-300">
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-academy-light p-4 rounded-full mb-4">
                      {method.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                    <p className="text-lg font-medium text-academy-primary mb-1">{method.value}</p>
                    <p className="text-gray-500">{method.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Card className="p-8 border-0 shadow-lg">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">Send Us a Message</h2>
                  <div className="h-1 w-16 bg-academy-primary mb-4"></div>
                  <p className="text-gray-600">
                    Fill out the form and our team will get back to you as soon as possible!
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label htmlFor="inquiryType" className="mb-3 block">Inquiry Type</Label>
                    <RadioGroup 
                      value={formData.inquiryType}
                      onValueChange={handleRadioChange}
                      className="flex flex-wrap gap-4"
                    >
                      <div className="flex items-center space-x-2 border rounded-md p-2">
                        <RadioGroupItem value="general" id="general" />
                        <Label htmlFor="general" className="cursor-pointer">General Inquiry</Label>
                      </div>
                      <div className="flex items-center space-x-2 border rounded-md p-2">
                        <RadioGroupItem value="enrollment" id="enrollment" />
                        <Label htmlFor="enrollment" className="cursor-pointer">Enrollment Question</Label>
                      </div>
                      <div className="flex items-center space-x-2 border rounded-md p-2">
                        <RadioGroupItem value="partnership" id="partnership" />
                        <Label htmlFor="partnership" className="cursor-pointer">School Partnership</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. John Smith"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. john@example.com"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number (Optional)</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +234 123 4567"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. Enrollment Question"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Your Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Type your message here..."
                      rows={5}
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="btn-primary w-full flex items-center justify-center gap-2" 
                    size="lg"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>
            
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-8"
            >
              <div className="relative h-[300px] md:h-[400px] overflow-hidden rounded-xl shadow-lg">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.8756799999994!2d7.4573!3d9.0765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0baf7da48d0b%3A0x4a9f1c28a1c3d2e3!2sKurudu%2C%20Abuja%2C%20Federal%20Capital%20Territory%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1653044949549!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Creed Academy Location"
                  className="absolute inset-0"
                />
              </div>
              
              <Card className="p-6 bg-academy-primary text-white">
                <div className="flex gap-4 items-start">
                  <MessageSquare className="h-12 w-12 text-white/80 shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">Live Chat Support</h3>
                    <p className="mb-4">
                      Need immediate assistance? Our chat support team is available to help answer your questions.
                    </p>
                    <Button 
                      variant="outline" 
                      className="border-white text-academy-primary hover:bg-white hover:border-academy-primary"
                      onClick={() => document.querySelector('button[aria-label="Open chat"]')?.dispatchEvent(new MouseEvent('click'))}
                    >
                      Start Chatting
                    </Button>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6 bg-academy-light">
                <h3 className="text-xl font-bold mb-4">Visit Our Campus</h3>
                <div className="flex flex-col space-y-3">
                  <div>
                    <p className="font-bold">Hours of Operation:</p>
                    <p className="text-gray-600">Monday - Friday: 9AM - 5PM</p>
                    <p className="text-gray-600">Saturday: 10AM - 2PM (By appointment)</p>
                    <p className="text-gray-600">Sunday: Closed</p>
                  </div>
                  <div>
                    <p className="font-bold mt-2">School Tours:</p>
                    <p className="text-gray-600">
                      Book a tour to see our classrooms and coding labs in action!
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Banner */}
      <section className="py-16 bg-gradient-to-r from-academy-secondary to-academy-tertiary text-white">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Have More Questions?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Check out our FAQ section or use the chat feature to get instant answers from our support team!
            </p>
            <Button 
              size="lg" 
              className="bg-white text-academy-secondary hover:bg-gray-100"
              onClick={() => document.querySelector('button[aria-label="Open chat"]')?.dispatchEvent(new MouseEvent('click'))}
            >
              Chat With Us
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
