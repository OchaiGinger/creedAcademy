
import { useAuth } from "@/contexts/AuthContext";

const Dashboard = () => {
  const { profile, userRoles } = useAuth();

  const renderRoleDashboard = () => {
    if (userRoles.includes('admin')) {
      return <AdminDashboard />;
    } else if (userRoles.includes('instructor')) {
      return <InstructorDashboard />;
    } else if (userRoles.includes('parent')) {
      return <ParentDashboard />;
    } else if (userRoles.includes('student')) {
      return <StudentDashboard />;
    } else {
      return <DefaultDashboard />;
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Welcome, {profile?.first_name || 'User'}!
      </h1>
      {renderRoleDashboard()}
    </div>
  );
};

// Placeholder dashboard components
const AdminDashboard = () => (
  <div>
    <h2 className="text-xl font-semibold mb-4">Admin Dashboard</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <DashboardCard
        title="Users"
        value="132"
        description="Total registered users"
      />
      <DashboardCard
        title="Courses"
        value="24"
        description="Active courses"
      />
      <DashboardCard
        title="Revenue"
        value="$12,450"
        description="Total monthly revenue"
      />
    </div>
  </div>
);

const InstructorDashboard = () => (
  <div>
    <h2 className="text-xl font-semibold mb-4">Instructor Dashboard</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <DashboardCard
        title="My Courses"
        value="8"
        description="Courses you've created"
      />
      <DashboardCard
        title="Students"
        value="256"
        description="Students enrolled in your courses"
      />
      <DashboardCard
        title="Completion Rate"
        value="82%"
        description="Average course completion rate"
      />
    </div>
  </div>
);

const ParentDashboard = () => (
  <div>
    <h2 className="text-xl font-semibold mb-4">Parent Dashboard</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <DashboardCard
        title="My Children"
        value="2"
        description="Children accounts managed"
      />
      <DashboardCard
        title="Active Enrollments"
        value="5"
        description="Courses your children are taking"
      />
      <DashboardCard
        title="Progress"
        value="64%"
        description="Average course completion"
      />
    </div>
  </div>
);

const StudentDashboard = () => (
  <div>
    <h2 className="text-xl font-semibold mb-4">Student Dashboard</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <DashboardCard
        title="My Courses"
        value="3"
        description="Courses you're enrolled in"
      />
      <DashboardCard
        title="Completed Lessons"
        value="24/36"
        description="Your progress"
      />
      <DashboardCard
        title="Quiz Score"
        value="85%"
        description="Your average quiz score"
      />
    </div>
  </div>
);

const DefaultDashboard = () => (
  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
    <p className="text-yellow-700">
      Your account role hasn't been set up yet. Please contact an administrator.
    </p>
  </div>
);

// Dashboard card component
const DashboardCard = ({ title, value, description }: { title: string, value: string, description: string }) => (
  <div className="bg-white p-6 rounded-lg shadow-md">
    <h3 className="text-lg font-medium text-gray-500">{title}</h3>
    <p className="text-3xl font-bold mt-2">{value}</p>
    <p className="text-sm text-gray-500 mt-1">{description}</p>
  </div>
);

export default Dashboard;
