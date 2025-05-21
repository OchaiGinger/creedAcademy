
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { BookOpen, Settings, Users } from "lucide-react";
import { Link } from "react-router-dom";

const DefaultDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">Welcome to Your Dashboard</h2>
        <Card className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Hello, {user?.email}</h3>
              <p className="text-gray-600">
                Welcome to the CodeFusion Academy dashboard. This is your central hub for managing your learning experience.
              </p>
            </div>
            <Button className="mt-4 md:mt-0" asChild>
              <Link to="/dashboard/settings">Complete Your Profile</Link>
            </Button>
          </div>
        </Card>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-blue-100 rounded-full mb-4">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium mb-2">Browse Courses</h4>
              <p className="text-sm text-gray-500 mb-4">
                Explore our catalog of courses designed for all skill levels
              </p>
              <Button variant="outline" className="mt-auto w-full" asChild>
                <Link to="/courses">View Courses</Link>
              </Button>
            </div>
          </Card>
          
          <Card className="p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-purple-100 rounded-full mb-4">
                <Settings className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="font-medium mb-2">Account Settings</h4>
              <p className="text-sm text-gray-500 mb-4">
                Update your profile and manage your account preferences
              </p>
              <Button variant="outline" className="mt-auto w-full" asChild>
                <Link to="/dashboard/settings">Go to Settings</Link>
              </Button>
            </div>
          </Card>
          
          <Card className="p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-green-100 rounded-full mb-4">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-medium mb-2">Get Support</h4>
              <p className="text-sm text-gray-500 mb-4">
                Contact our support team for help with any questions
              </p>
              <Button variant="outline" className="mt-auto w-full" asChild>
                <Link to="/contact">Contact Support</Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Getting Started</h3>
        <Card className="p-6">
          <ol className="space-y-4 list-decimal list-inside">
            <li className="pb-4 border-b border-gray-100">
              <span className="font-medium">Complete your profile</span>
              <p className="text-gray-600 mt-1 pl-5">
                Add your personal information and preferences to get a personalized experience.
              </p>
            </li>
            <li className="pb-4 border-b border-gray-100">
              <span className="font-medium">Browse available courses</span>
              <p className="text-gray-600 mt-1 pl-5">
                Explore our catalog and find courses that match your interests and skill level.
              </p>
            </li>
            <li>
              <span className="font-medium">Enroll in your first course</span>
              <p className="text-gray-600 mt-1 pl-5">
                Start your learning journey by enrolling in a course that interests you.
              </p>
            </li>
          </ol>
        </Card>
      </div>
    </div>
  );
};

export default DefaultDashboard;
