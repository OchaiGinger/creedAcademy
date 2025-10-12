
import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import Courses from "@/components/home/Courses";
import Testimonials from "@/components/home/Testimonials";
import CallToAction from "@/components/home/CallToAction";
import Stats from "@/components/home/Stats";
import Partners from "@/components/home/Partners";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <Stats />
      <Features />
      <Courses />
      <CallToAction />
      <Testimonials />
      <Partners />
    </Layout>
  );
};

export default Index;
