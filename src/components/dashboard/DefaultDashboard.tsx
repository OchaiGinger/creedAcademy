
import { Card } from "@/components/ui/card";
import { AlertCircle, Mail, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const DefaultDashboard = () => {
  const { profile, user } = useAuth();
  
  return (
    <div className="space-y-8">
      <Card className="p-6 border-l-4 border-yellow-400">
        <div className="flex items-start">
          <AlertCircle className="h-6 w-6 text-yellow-500 mr-4 flex-shrink-0" />
          <div>
            <h2 className="text-lg font-medium text-yellow-700 mb-2">Account Role Not Assigned</h2>
            <p className="text-yellow-600 mb-4">
              Your account role hasn't been set up yet. Please contact an administrator to assign a role to your account.
              Without a role, you won't be able to access most features of the platform.
            </p>
            <div className="flex flex-wrap gap-3 mt-4">
              <Button variant="outline" className="gap-2">
                <Mail className="h-4 w-4" />
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-4">Your Profile</h3>
          <Card className="p-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="flex-shrink-0">
                <div className="h-28 w-28 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                  <User className="h-12 w-12" />
                </div>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h4 className="text-lg font-medium">
                  {profile?.first_name 
                    ? `${profile.first_name} ${profile.last_name || ''}` 
                    : 'User Profile'}
                </h4>
                <p className="text-gray-500 mb-4">
                  {user?.email || 'No email provided'}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Account created on: {new Date().toLocaleDateString()}
                </p>
                <Button className="mt-4" variant="outline">
                  Edit Profile
                </Button>
              </div>
            </div>
          </Card>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Admin</h3>
          <Card className="p-6">
            <p className="text-gray-600 mb-4">
              Need your role assigned or have questions about your account? Please contact our administration team:
            </p>
            <ul className="space-y-4">
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-gray-600 mr-3" />
                <span>admin@codefusionacademy.com</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-gray-600 mr-3" />
                <span>(555) 123-4567</span>
              </li>
            </ul>
            <div className="mt-6">
              <Button className="w-full">Request Role Assignment</Button>
            </div>
          </Card>
        </div>
      </div>
      
      <div>
        <h3 className="text-xl font-semibold mb-4">Available Roles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <RoleCard
            title="Student"
            description="Access courses, track progress, and take assessments"
            features={["Join courses", "Track progress", "Take quizzes", "Earn certificates"]}
          />
          <RoleCard
            title="Parent"
            description="Monitor your children's progress and manage their accounts"
            features={["View children's progress", "Receive reports", "Communicate with instructors"]}
          />
          <RoleCard
            title="Instructor"
            description="Create courses, manage content, and mentor students"
            features={["Create courses", "Grade assignments", "Mentor students", "Analytics access"]}
          />
          <RoleCard
            title="Admin"
            description="Full platform management and oversight privileges"
            features={["Manage users", "System configuration", "Financial reports", "Full access"]}
          />
        </div>
      </div>
    </div>
  );
};

interface RoleCardProps {
  title: string;
  description: string;
  features: string[];
}

const RoleCard = ({ title, description, features }: RoleCardProps) => (
  <Card className="p-6">
    <h4 className="text-lg font-medium mb-2">{title}</h4>
    <p className="text-sm text-gray-500 mb-4">{description}</p>
    <ul className="space-y-2">
      {features.map((feature, index) => (
        <li key={index} className="text-sm flex items-center">
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 flex-shrink-0"></span>
          {feature}
        </li>
      ))}
    </ul>
  </Card>
);

export default DefaultDashboard;
