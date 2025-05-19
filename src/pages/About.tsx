
import Layout from "@/components/layout/Layout";

const AboutPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">About Us</h1>
        <p className="text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Learn more about our mission, vision, and the team behind CodeFusion Academy.
        </p>
        
        <div className="flex justify-center items-center h-64">
          <p className="text-xl text-gray-500">About page content coming soon...</p>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
