
import { ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter,
  SidebarHeader, 
  SidebarTrigger,
  SidebarProvider 
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { LogOut, Home, BookOpen, Users, Settings, LayoutDashboard, Upload, Award, Shield } from "lucide-react";

type DashboardLayoutProps = {
  children: ReactNode;
};

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { signOut, userRoles } = useAuth();
  
  // Determine dashboard menu items based on user role
  const getMenuItems = () => {
    const commonItems = [
      { name: "Dashboard", icon: <LayoutDashboard className="h-5 w-5" />, href: "/dashboard" },
      { name: "Settings", icon: <Settings className="h-5 w-5" />, href: "/dashboard/settings" },
    ];

    const userItems = [
      ...commonItems,
      { name: "Role Assignment", icon: <Shield className="h-5 w-5" />, href: "/dashboard/role-assignment" },
    ];

    if (userRoles.includes('admin')) {
      return [
        ...userItems,
        { name: "Users", icon: <Users className="h-5 w-5" />, href: "/dashboard/users" },
        { name: "Courses", icon: <BookOpen className="h-5 w-5" />, href: "/dashboard/courses" },
        { name: "Upload Course", icon: <Upload className="h-5 w-5" />, href: "/dashboard/courses/upload" },
        { name: "Certificates", icon: <Award className="h-5 w-5" />, href: "/dashboard/certificates" },
      ];
    } else if (userRoles.includes('instructor')) {
      return [
        ...userItems,
        { name: "My Courses", icon: <BookOpen className="h-5 w-5" />, href: "/dashboard/courses" },
        { name: "Students", icon: <Users className="h-5 w-5" />, href: "/dashboard/students" },
      ];
    } else if (userRoles.includes('parent')) {
      return [
        ...userItems,
        { name: "My Children", icon: <Users className="h-5 w-5" />, href: "/dashboard/children" },
        { name: "Courses", icon: <BookOpen className="h-5 w-5" />, href: "/dashboard/courses" },
      ];
    } else if (userRoles.includes('student')) {
      return [
        ...userItems,
        { name: "My Courses", icon: <BookOpen className="h-5 w-5" />, href: "/dashboard/courses" },
        { name: "Progress", icon: <BookOpen className="h-5 w-5" />, href: "/dashboard/progress" },
        { name: "Certificates", icon: <Award className="h-5 w-5" />, href: "/dashboard/certificates" },
      ];
    }

    return userItems;
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gray-50">
        <Sidebar className="border-r border-gray-200">
          <SidebarHeader className="h-14 flex items-center px-4">
            <div className="flex items-center gap-2">
              <div className="bg-academy-primary text-white p-1 rounded">
                <span className="font-bold text-sm">CodeFusion</span>
              </div>
              <span className="font-bold text-sm">Dashboard</span>
            </div>
          </SidebarHeader>
          
          <SidebarContent>
            <div className="space-y-1 py-2">
              {getMenuItems().map((item) => (
                <a 
                  key={item.name}
                  href={item.href}
                  className="flex items-center py-2 px-4 text-sm font-medium rounded-md hover:bg-gray-100 transition-colors"
                >
                  {item.icon}
                  <span className="ml-3">{item.name}</span>
                </a>
              ))}
            </div>
          </SidebarContent>
          
          <SidebarFooter className="p-4">
            <div className="space-y-4">
              <a 
                href="/"
                className="flex items-center py-2 px-4 text-sm font-medium rounded-md hover:bg-gray-100 transition-colors"
              >
                <Home className="h-5 w-5" />
                <span className="ml-3">Back to Home</span>
              </a>
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={signOut}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="h-14 flex items-center px-4 justify-between">
              <SidebarTrigger />
              <div className="flex items-center space-x-4">
              </div>
            </div>
          </header>
          
          <main className="flex-1 overflow-y-auto p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;
