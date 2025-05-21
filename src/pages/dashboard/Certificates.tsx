
import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AdminCertificates from "@/components/dashboard/AdminCertificates";
import StudentCertificates from "@/pages/dashboard/StudentCertificates";

const Certificates = () => {
  const { userRoles } = useAuth();
  
  const isAdmin = userRoles.includes('admin');
  
  return (
    <DashboardLayout>
      {isAdmin ? <AdminCertificates /> : <StudentCertificates />}
    </DashboardLayout>
  );
};

export default Certificates;
