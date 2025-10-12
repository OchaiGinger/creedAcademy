import { useState, useEffect, useRef } from 'react';
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { GraduationCap, Users, BookOpen, School } from "lucide-react";
import EnrollmentDialog from "@/components/enrollment/EnrollmentDialog";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const CountUpStat = ({ end, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          const startTime = Date.now();
          const numericEnd = typeof end === 'string' ? parseInt(end.replace(/,/g, '')) : end;
          
          const animate = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentCount = Math.floor(easeOutQuart * numericEnd);
            
            setCount(currentCount);
            
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(numericEnd);
            }
          };
          
          animate();
        }
      },
      { threshold: 0.3 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) {
        observer.unobserve(countRef.current);
      }
    };
  }, [end, duration, hasAnimated]);

  return (
    <span ref={countRef}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const AboutPage = () => {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  
  const teamMembers = [
    {
      name: "John Omaji",
      role: "Founder & Lead Instructor",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "With over 10 years in tech education, John is passionate about making coding accessible to kids."
    },
    {
      name: "Ruth John",
      role: "Curriculum Director",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Ruth designs our fun learning paths that keep students engaged while building real skills."
    },
    {
      name: "Ochai Michael",
      role: "Game Design Instructor",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Ochai brings gaming concepts to life, helping students create their own interactive worlds."
    },
    // {
    //   name: "Daniel Rodriguez",
    //   role: "Web Development Coach",
    //   image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    //   description: "Daniel guides our teen students through the exciting journey of building their first websites."
    // }
  ];

  const stats = [
    { number: 3000, suffix: "+", label: "Students Taught", icon: <Users className="h-6 w-6" />, color: "from-academy-primary to-academy-secondary" },
    { number: 24, suffix: "", label: "Engaging Courses", icon: <BookOpen className="h-6 w-6" />, color: "from-academy-secondary to-academy-tertiary" },
    { number: 14, suffix: "", label: "Partner Schools", icon: <School className="h-6 w-6" />, color: "from-academy-tertiary to-academy-primary" },
    { number: 97, suffix: "%", label: "Student Satisfaction", icon: <GraduationCap className="h-6 w-6" />, color: "from-academy-primary to-academy-tertiary" }
  ];

  return (
    <Layout>
      <EnrollmentDialog open={isEnrollmentOpen} onOpenChange={setIsEnrollmentOpen} />
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-academy-light">
        <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                About <span className="gradient-text">Creed</span> Academy
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                We're on a mission to empower the next generation of innovators through fun, 
                engaging, and comprehensive coding education designed specifically for young minds.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2018, Creed Academy has helped thousands of children aged 7-14 
                discover the joy of coding and technology while building critical thinking skills.
              </p>
              <Button className="btn-primary">Our Vision</Button>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="relative"
            >
              <div className="absolute -top-10 -right-10 w-72 h-72 bg-academy-tertiary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-academy-secondary/10 rounded-full blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Kids learning to code" 
                className="rounded-xl shadow-2xl relative z-10 w-full"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-20 bg-gradient-to-b from-white via-academy-light/30 to-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-academy-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-academy-secondary/5 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                variants={item}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative group"
              >
                <div className="relative bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
                  
                  {/* Icon container with gradient */}
                  <div className={`bg-gradient-to-br ${stat.color} w-14 h-14 md:w-16 md:h-16 rounded-xl mx-auto flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110`}>
                    <div className="text-white">
                      {stat.icon}
                    </div>
                  </div>
                  
                  {/* Number with count-up animation */}
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r from-academy-primary via-academy-secondary to-academy-tertiary bg-clip-text text-transparent">
                    <CountUpStat end={stat.number} suffix={stat.suffix} duration={2500} />
                  </h3>
                  
                  {/* Label */}
                  <p className="text-gray-600 font-medium text-sm md:text-base">{stat.label}</p>
                  
                  {/* Decorative corner accent */}
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-bl-full transition-opacity duration-300`}></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-academy-light">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Story</h2>
            <div className="h-1 w-24 bg-academy-secondary mx-auto mb-8"></div>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Students in computer lab" 
                  className="rounded-xl shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 bg-academy-primary text-white p-4 rounded-lg shadow-lg">
                  <p className="font-bold">Est. 2018</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-4">From Idea to Impact</h3>
              <p className="text-gray-600 mb-4">
                Creed Academy began with a simple observation: traditional education wasn't 
                preparing kids for a future where technology skills would be essential. Our founder, 
                John Omaji, started with weekend workshops teaching just 12 students.
              </p>
              <p className="text-gray-600 mb-4">
                What began as small classes in a community center has grown into a comprehensive 
                coding academy with both in-person and online programs reaching thousands of young 
                learners across the country.
              </p>
              <p className="text-gray-600">
                Today, we're proud to be at the forefront of tech education for kids, constantly 
                innovating our curriculum to make learning engaging, relevant, and fun!
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
            <div className="h-1 w-24 bg-academy-primary mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our passionate educators combine technical expertise with a genuine love for 
              teaching children and making technology accessible to young minds.
            </p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {teamMembers.map((member, index) => (
              <motion.div 
                key={index} 
                variants={item}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="overflow-hidden h-full border-0 shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-academy-primary font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600">{member.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-academy-primary to-academy-tertiary text-white">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Tech Adventure!</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Help your child discover the joy of creating with code in our fun, supportive learning environment.
            </p>
            <Button 
              size="lg" 
              className="bg-white text-academy-primary hover:bg-gray-100"
              onClick={() => setIsEnrollmentOpen(true)}
            >
              Enroll Today
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;