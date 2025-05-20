
import { Card } from "@/components/ui/card";
import { BookOpen, Clock, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

// Sample data for the radial chart
const progressData = [{ name: 'Progress', value: 85, fill: '#8884d8' }];

const StudentDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">Student Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <DashboardCard 
            title="My Courses" 
            value="3"
            description="Currently enrolled" 
            icon={<BookOpen className="h-6 w-6 text-blue-600" />} 
            trend="Active"
            trendUp={true}
          />
          <DashboardCard 
            title="Completed Lessons" 
            value="24/36"
            description="Your progress" 
            icon={<TrendingUp className="h-6 w-6 text-green-600" />} 
            trend="+3 this week"
            trendUp={true}
          />
          <DashboardCard 
            title="Quiz Score" 
            value="85%"
            description="Average score" 
            icon={<Award className="h-6 w-6 text-amber-600" />} 
            trend="+5% improvement"
            trendUp={true}
          />
          <DashboardCard 
            title="Study Time" 
            value="12.5 hrs"
            description="This week" 
            icon={<Clock className="h-6 w-6 text-purple-600" />} 
            trend="+2.5 hrs"
            trendUp={true}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <h3 className="text-xl font-semibold mb-4">Current Goal</h3>
          <Card className="p-6 h-80 flex flex-col">
            <div className="text-center mb-4">
              <h4 className="font-medium text-lg mb-2">Web Development Path</h4>
              <p className="text-sm text-gray-500">85% Complete</p>
            </div>
            
            <div className="flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <RadialBarChart 
                  cx="50%" 
                  cy="50%" 
                  innerRadius="60%" 
                  outerRadius="80%" 
                  barSize={10} 
                  data={progressData} 
                  startAngle={90} 
                  endAngle={-270}
                >
                  <PolarAngleAxis
                    type="number"
                    domain={[0, 100]}
                    angleAxisId={0}
                    tick={false}
                  />
                  <RadialBar
                    background
                    clockWise
                    dataKey="value"
                    cornerRadius={10}
                    fill="#8884d8"
                  />
                  <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="progress-label"
                    fontSize="24"
                    fontWeight="bold"
                  >
                    85%
                  </text>
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-4">
              <Button className="w-full">Continue Learning</Button>
            </div>
          </Card>
        </div>
        
        <div className="md:col-span-2">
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
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-4">Recent Achievements</h3>
          <Card className="p-6">
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <div className="flex items-center">
                  <span className="flex-shrink-0 h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 mr-3">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium">HTML Master</p>
                    <p className="text-sm text-gray-500">Completed all HTML exercises with 95% accuracy</p>
                    <p className="text-xs text-blue-600 mt-1">3 days ago</p>
                  </div>
                </div>
              </li>
              <li className="pb-4 border-b border-gray-100">
                <div className="flex items-center">
                  <span className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium">CSS Wizard</p>
                    <p className="text-sm text-gray-500">Built 5 responsive layouts using CSS</p>
                    <p className="text-xs text-blue-600 mt-1">1 week ago</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <span className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium">First Website</p>
                    <p className="text-sm text-gray-500">Successfully deployed your first website</p>
                    <p className="text-xs text-blue-600 mt-1">2 weeks ago</p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4">Upcoming Deadlines</h3>
          <Card className="p-6">
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">JavaScript Quiz</p>
                    <p className="text-sm text-gray-500">Web Development Fundamentals</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-red-600">Due Tomorrow</p>
                    <p className="text-sm text-gray-500">11:59 PM</p>
                  </div>
                </div>
              </li>
              <li className="pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Portfolio Project</p>
                    <p className="text-sm text-gray-500">JavaScript for Beginners</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-amber-600">Due in 3 days</p>
                    <p className="text-sm text-gray-500">5:00 PM</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Final Assessment</p>
                    <p className="text-sm text-gray-500">Web Development Fundamentals</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-600">Due in 2 weeks</p>
                    <p className="text-sm text-gray-500">11:59 PM</p>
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

interface CourseItemProps {
  title: string;
  progress: number;
  lastAccessed: string;
  image: string;
}

const CourseItem = ({ title, progress, lastAccessed, image }: CourseItemProps) => (
  <div className="py-4 first:pt-0 last:pb-0">
    <div className="flex items-center">
      <div className="flex-shrink-0 w-14 h-14 rounded overflow-hidden mr-4">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <h4 className="font-medium mb-1">{title}</h4>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:w-2/3 mt-1 mb-2 sm:mb-0">
            <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 rounded-full" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className="flex items-center justify-between sm:justify-end w-full sm:w-1/3">
            <span className="text-sm text-blue-600 font-medium mr-4 sm:mr-0">{progress}%</span>
            <span className="text-sm text-gray-500">Last: {lastAccessed}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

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
    </div>
  </Card>
);

export default StudentDashboard;
