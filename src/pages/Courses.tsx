
import Layout from "@/components/layout/Layout";

const CoursesPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">Our Courses</h1>
        <p className="text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Explore our comprehensive range of coding and technology programs designed for all skill levels.
        </p>
        
        <div className="flex justify-center items-center h-64">
          <p className="text-xl text-gray-500">Course listings coming soon...</p>
        </div>
      </div>
    </Layout>
  );
};

export default CoursesPage;
