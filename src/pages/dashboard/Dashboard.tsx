
import { useAuth } from "@/contexts/AuthContext";
import AdminDashboard from "@/components/dashboard/AdminDashboard";
import InstructorDashboard from "@/components/dashboard/InstructorDashboard";
import ParentDashboard from "@/components/dashboard/ParentDashboard";
import StudentDashboard from "@/components/dashboard/StudentDashboard";
import DefaultDashboard from "@/components/dashboard/DefaultDashboard";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const Dashboard = () => {
  const { userRoles } = useAuth();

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
    <DashboardLayout>
      {renderRoleDashboard()}
    </DashboardLayout>
  );
};

export default Dashboard;
