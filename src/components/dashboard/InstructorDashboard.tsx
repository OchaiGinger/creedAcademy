
import { Card } from "@/components/ui/card";
import { Users, BookOpen, Play, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Sample data for the chart
const completionData = [
  { name: 'Intro to Python', students: 48, completed: 39 },
  { name: 'Web Dev Basics', students: 32, completed: 27 },
  { name: 'Data Science', students: 24, completed: 16 },
  { name: 'Mobile App Dev', students: 18, completed: 12 },
];

const InstructorDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">Instructor Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <DashboardCard 
            title="My Courses" 
            value="8"
            description="2 in development" 
            icon={<BookOpen className="h-6 w-6 text-purple-600" />} 
            trend="+1"
            trendUp={true}
          />
          <DashboardCard 
            title="Students" 
            value="256"
            description="Across all courses" 
            icon={<Users className="h-6 w-6 text-blue-600" />} 
            trend="+24"
            trendUp={true}
          />
          <DashboardCard 
            title="Completion Rate" 
            value="82%"
            description="Average across courses" 
            icon={<CheckCircle className="h-6 w-6 text-green-600" />} 
            trend="+4%"
            trendUp={true}
          />
          <DashboardCard 
            title="Watch Time" 
            value="1,350 hrs"
            description="Total student engagement" 
            icon={<Play className="h-6 w-6 text-red-600" />} 
            trend="+120 hrs"
            trendUp={true}
          />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Course Completion Stats</h3>
        <Card className="p-6">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={completionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#8884d8" name="Total Students" />
                <Bar dataKey="completed" fill="#82ca9d" name="Completed Course" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-4">Recent Student Activity</h3>
          <Card className="p-6">
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <div className="flex items-start">
                  <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                    <Users className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">Sarah Chen completed Python Module 3</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
              </li>
              <li className="pb-4 border-b border-gray-100">
                <div className="flex items-start">
                  <span className="flex-shrink-0 h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3">
                    <CheckCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">James Wilson scored 95% on Database Quiz</p>
                    <p className="text-xs text-gray-500">Yesterday</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start">
                  <span className="flex-shrink-0 h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-3">
                    <Users className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">5 new students enrolled in Web Dev Basics</p>
                    <p className="text-xs text-gray-500">3 days ago</p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4">Student Feedback</h3>
          <Card className="p-6">
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium">"Excellent course content and teaching style!"</p>
                    <p className="text-xs text-gray-500">Web Dev Basics - Alex Johnson</p>
                  </div>
                </div>
              </li>
              <li className="pb-4 border-b border-gray-100">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex">
                      {[1, 2, 3, 4].map((star) => (
                        <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <svg className="h-5 w-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium">"Great material, could use more examples."</p>
                    <p className="text-xs text-gray-500">Intro to Python - Maya Patel</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium">"Transformed my understanding of databases!"</p>
                    <p className="text-xs text-gray-500">Data Science - Thomas Lee</p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Dashboard card component
interface DashboardCardProps {
  title: string;
  value: string;
  description: string;
  icon: JSX.Element;
  trend: string;
  trendUp: boolean;
}

const DashboardCard = ({ title, value, description, icon, trend, trendUp }: DashboardCardProps) => (
  <Card className="p-6">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold mt-2">{value}</p>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
      </div>
      <div className="rounded-full bg-gray-50 p-2">{icon}</div>
    </div>
    <div className={`flex items-center mt-4 text-sm ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
      <span>{trend}</span>
      <span className="ml-1.5">since last month</span>
    </div>
  </Card>
);

export default InstructorDashboard;
