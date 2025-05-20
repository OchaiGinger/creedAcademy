
import { Card } from "@/components/ui/card";
import { Users, BookOpen, DollarSign, Award } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Sample data for the chart
const data = [
  { name: 'Jan', users: 4, revenue: 2400 },
  { name: 'Feb', users: 12, revenue: 5400 },
  { name: 'Mar', users: 35, revenue: 6800 },
  { name: 'Apr', users: 50, revenue: 9200 },
  { name: 'May', users: 72, revenue: 10400 },
  { name: 'Jun', users: 90, revenue: 12200 },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <DashboardCard 
            title="Total Users" 
            value="132"
            description="8 new this week" 
            icon={<Users className="h-6 w-6 text-blue-600" />} 
            trend="+12%"
            trendUp={true}
          />
          <DashboardCard 
            title="Active Courses" 
            value="24"
            description="2 launched this month" 
            icon={<BookOpen className="h-6 w-6 text-green-600" />} 
            trend="+8%"
            trendUp={true}
          />
          <DashboardCard 
            title="Revenue" 
            value="$12,450"
            description="Monthly revenue" 
            icon={<DollarSign className="h-6 w-6 text-purple-600" />} 
            trend="+23%"
            trendUp={true}
          />
          <DashboardCard 
            title="Completion Rate" 
            value="76%"
            description="Average across courses" 
            icon={<Award className="h-6 w-6 text-amber-600" />} 
            trend="+5%"
            trendUp={true}
          />
        </div>
      </div>
      
      <div>
        <h3 className="text-xl font-semibold mb-4">Growth Overview</h3>
        <Card className="p-6">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Line yAxisId="left" type="monotone" dataKey="users" stroke="#8884d8" activeDot={{ r: 8 }} name="New Users" />
                <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#82ca9d" name="Revenue ($)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
          <Card className="p-6">
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <div className="flex items-start">
                  <span className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                    <Users className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">5 new students enrolled</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
              </li>
              <li className="pb-4 border-b border-gray-100">
                <div className="flex items-start">
                  <span className="flex-shrink-0 h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">New course "Advanced AI Programming" created</p>
                    <p className="text-xs text-gray-500">Yesterday</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start">
                  <span className="flex-shrink-0 h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-3">
                    <DollarSign className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">$1,250 in new transactions</p>
                    <p className="text-xs text-gray-500">3 days ago</p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4">Top Performing Courses</h3>
          <Card className="p-6">
            <ul className="space-y-4">
              <li className="pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Introduction to Python</span>
                  <span className="text-sm font-semibold text-green-600">92% completion</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                  <div className="bg-green-600 h-1.5 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </li>
              <li className="pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Web Development Fundamentals</span>
                  <span className="text-sm font-semibold text-green-600">85% completion</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                  <div className="bg-green-600 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </li>
              <li>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Mobile App Design</span>
                  <span className="text-sm font-semibold text-green-600">78% completion</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                  <div className="bg-green-600 h-1.5 rounded-full" style={{ width: '78%' }}></div>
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

export default AdminDashboard;
