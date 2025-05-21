
import { BookOpen, Clock, Award, TrendingUp } from "lucide-react";
import DashboardCard from "./student/DashboardCard";
import CurrentGoal from "./student/CurrentGoal";
import MyCourses from "./student/MyCourses";
import RecentAchievements from "./student/RecentAchievements";
import UpcomingDeadlines from "./student/UpcomingDeadlines";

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
          <CurrentGoal />
        </div>
        
        <div className="md:col-span-2">
          <MyCourses />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <RecentAchievements />
        </div>
        
        <div>
          <UpcomingDeadlines />
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
