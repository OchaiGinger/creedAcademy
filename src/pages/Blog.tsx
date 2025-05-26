
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Blog = () => {
  const blogPosts = [
    {
      title: "5 Reasons Why Kids Should Learn Coding Early",
      excerpt: "Discover the benefits of introducing programming concepts to children and how it shapes their problem-solving skills for the future.",
      author: "Sarah Johnson",
      date: "May 20, 2025",
      readTime: "5 min read",
      category: "Education",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Building Your First Web Application: A Step-by-Step Guide",
      excerpt: "Learn how to create your first web application using HTML, CSS, and JavaScript with practical examples and tips.",
      author: "David Miller",
      date: "May 18, 2025",
      readTime: "8 min read",
      category: "Tutorial",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "The Future of Tech Education in Nigeria",
      excerpt: "Exploring the growing opportunities in Nigeria's tech sector and how coding education is preparing the next generation.",
      author: "Amina Abdullahi",
      date: "May 15, 2025",
      readTime: "6 min read",
      category: "Industry",
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Python vs Scratch: Which Programming Language for Kids?",
      excerpt: "A comprehensive comparison of Python and Scratch for young learners, helping parents choose the right starting point.",
      author: "Michael Chen",
      date: "May 12, 2025",
      readTime: "7 min read",
      category: "Education",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Success Stories: Our Students Building Amazing Projects",
      excerpt: "Meet some of our talented students and discover the incredible projects they've built during their coding journey with us.",
      author: "Grace Okafor",
      date: "May 10, 2025",
      readTime: "4 min read",
      category: "Student Stories",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Game Development for Beginners: Creating Your First Game",
      excerpt: "Step into the exciting world of game development and learn how to create your first interactive game using beginner-friendly tools.",
      author: "James Wilson",
      date: "May 8, 2025",
      readTime: "10 min read",
      category: "Tutorial",
      image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const categories = ["All", "Education", "Tutorial", "Industry", "Student Stories"];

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
              Our <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest in coding education, technology trends, and inspiring student stories. 
              Learn from our experts and community.
            </p>
          </motion.div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={category === "All" ? "bg-academy-primary hover:bg-academy-primary/90" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Featured Post */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <Card className="overflow-hidden border-2 hover:border-academy-primary transition-all duration-300">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={blogPosts[0].image} 
                    alt={blogPosts[0].title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <Badge className="mb-4">{blogPosts[0].category}</Badge>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">{blogPosts[0].title}</h2>
                  <p className="text-gray-600 mb-6">{blogPosts[0].excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {blogPosts[0].author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {blogPosts[0].date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {blogPosts[0].readTime}
                    </div>
                  </div>
                  <Button className="btn-primary">
                    Read More <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (index + 1) * 0.1 }}
              >
                <Card className="h-full overflow-hidden border-2 hover:border-academy-primary transition-all duration-300 card-hover">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <Badge className="w-fit mb-2">{post.category}</Badge>
                    <CardTitle className="text-lg line-clamp-2">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      Read More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <Button variant="outline" className="text-lg px-8">
              Load More Posts
            </Button>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Blog;
