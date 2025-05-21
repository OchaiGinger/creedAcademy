
import { Card } from "@/components/ui/card";
import CourseItem from "./CourseItem";

export const MyCourses = () => {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">My Courses</h3>
      <Card className="p-6 h-80">
        <div className="divide-y divide-gray-100">
          <CourseItem
            title="Web Development Fundamentals"
            progress={85}
            lastAccessed="Today"
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100&q=80"
          />
          <CourseItem
            title="JavaScript for Beginners"
            progress={42}
            lastAccessed="Yesterday"
            image="https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100&q=80"
          />
          <CourseItem
            title="Python Programming"
            progress={16}
            lastAccessed="3 days ago"
            image="https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=100&q=80"
          />
        </div>
      </Card>
    </div>
  );
};

export default MyCourses;
