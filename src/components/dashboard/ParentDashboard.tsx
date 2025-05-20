
import { Card } from "@/components/ui/card";
import { Users, BookOpen, Calendar, TrendingUp } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

// Sample data for the chart
const subjectsData = [
  { name: 'Coding', value: 45 },
  { name: 'Math', value: 25 },
  { name: 'Science', value: 20 },
  { name: 'Arts', value: 10 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const ParentDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">Parent Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <DashboardCard 
            title="My Children" 
            value="2"
            description="Accounts managed" 
            icon={<Users className="h-6 w-6 text-blue-600" />} 
            trend="Active"
            trendUp={true}
          />
          <DashboardCard 
            title="Active Courses" 
            value="5"
            description="Currently enrolled" 
            icon={<BookOpen className="h-6 w-6 text-purple-600" />} 
            trend="+2"
            trendUp={true}
          />
          <DashboardCard 
            title="Average Progress" 
            value="64%"
            description="Course completion" 
            icon={<TrendingUp className="h-6 w-6 text-green-600" />} 
            trend="+8%"
            trendUp={true}
          />
          <DashboardCard 
            title="Upcoming Classes" 
            value="3"
            description="This week" 
            icon={<Calendar className="h-6 w-6 text-amber-600" />} 
            trend="On track"
            trendUp={true}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <h3 className="text-xl font-semibold mb-4">Subject Distribution</h3>
          <Card className="p-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subjectsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {subjectsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>
        
        <div className="md:col-span-2">
          <h3 className="text-xl font-semibold mb-4">Children's Activity</h3>
          <Card className="p-6 h-80">
            <div className="space-y-6 h-full overflow-auto">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium">Emma Johnson</h4>
                  <span className="text-sm text-blue-600">Age 10</span>
                </div>
                <div className="space-y-3">
                  <ActivityItem 
                    title="Completed 'Introduction to Scratch'" 
                    time="Yesterday"
                    type="achievement" 
                  />
                  <ActivityItem 
                    title="Scored 95% on Math Quiz" 
                    time="3 days ago"
                    type="quiz" 
                  />
                  <ActivityItem 
                    title="Started 'Web Development for Kids'" 
                    time="1 week ago"
                    type="course" 
                  />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium">Noah Johnson</h4>
                  <span className="text-sm text-blue-600">Age 13</span>
                </div>
                <div className="space-y-3">
                  <ActivityItem 
                    title="Working on Python Project" 
                    time="Today"
                    type="project" 
                  />
                  <ActivityItem 
                    title="Watched 'Data Structures Lesson 3'" 
                    time="2 days ago"
                    type="lesson" 
                  />
                  <ActivityItem 
                    title="Completed 'JavaScript Basics'" 
                    time="2 weeks ago"
                    type="achievement" 
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-4">Upcoming Classes</h3>
          <Card className="p-6">
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Live Coding Session</p>
                    <p className="text-sm text-gray-500">Emma Johnson</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-600">Tomorrow</p>
                    <p className="text-sm text-gray-500">4:00 PM</p>
                  </div>
                </div>
              </li>
              <li className="pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Python Group Project</p>
                    <p className="text-sm text-gray-500">Noah Johnson</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-600">Thursday</p>
                    <p className="text-sm text-gray-500">3:30 PM</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Math Challenge</p>
                    <p className="text-sm text-gray-500">Emma Johnson</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-600">Friday</p>
                    <p className="text-sm text-gray-500">5:00 PM</p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4">Payment History</h3>
          <Card className="p-6">
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Monthly Subscription</p>
                    <p className="text-sm text-gray-500">Premium Family Plan</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">$49.99</p>
                    <p className="text-sm text-gray-500">May 1, 2025</p>
                  </div>
                </div>
              </li>
              <li className="pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Course Purchase</p>
                    <p className="text-sm text-gray-500">Advanced Python for Teens</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">$29.99</p>
                    <p className="text-sm text-gray-500">Apr 15, 2025</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Monthly Subscription</p>
                    <p className="text-sm text-gray-500">Premium Family Plan</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">$49.99</p>
                    <p className="text-sm text-gray-500">Apr 1, 2025</p>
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

interface ActivityItemProps {
  title: string;
  time: string;
  type: 'course' | 'quiz' | 'lesson' | 'project' | 'achievement';
}

const ActivityItem = ({ title, time, type }: ActivityItemProps) => {
  const getIcon = () => {
    switch (type) {
      case 'course':
        return (
          <span className="flex-shrink-0 h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-3">
            <BookOpen className="h-4 w-4" />
          </span>
        );
      case 'quiz':
        return (
          <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
            <TrendingUp className="h-4 w-4" />
          </span>
        );
      case 'lesson':
        return (
          <span className="flex-shrink-0 h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 mr-3">
            <BookOpen className="h-4 w-4" />
          </span>
        );
      case 'project':
        return (
          <span className="flex-shrink-0 h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3">
            <Calendar className="h-4 w-4" />
          </span>
        );
      case 'achievement':
        return (
          <span className="flex-shrink-0 h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 mr-3">
            <Users className="h-4 w-4" />
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex items-start">
      {getIcon()}
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-gray-500">{time}</p>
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
    </div>
  </Card>
);

export default ParentDashboard;
