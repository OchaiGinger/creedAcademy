import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ClerkProvider } from "@clerk/clerk-react";

// Pages
import Index from "./pages/Index";
import CoursesPage from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import AboutPage from "./pages/About";
import ContactPage from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import VerifyEmail from "./pages/auth/VerifyEmail";
import ClerkSignIn from "./pages/auth/ClerkSignIn";
import ClerkSignUp from "./pages/auth/ClerkSignUp";
import Dashboard from "./pages/dashboard/Dashboard";
import CourseUpload from "./pages/dashboard/CourseUpload";
import UserProfile from "./pages/dashboard/UserProfile";
import Certificates from "./pages/dashboard/Certificates";
import RoleAssignment from "./pages/dashboard/RoleAssignment";

// New pages
import EarnProgram from "./pages/EarnProgram";
import Resources from "./pages/Resources";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import AffiliatePolicy from "./pages/AffiliatePolicy";
import FAQs from "./pages/FAQs";
import Blog from "./pages/Blog";
import Scholarships from "./pages/Scholarships";
import TechQuiz from "./pages/TechQuiz";
import SurveyPage from "./pages/Survey";
import SeedCourses from "./pages/SeedCourses";
import TestQuizSave from "./pages/TestQuizSave";
import Debug from "./pages/Debug";
import AdminDashboard from "./pages/AdminDashboard";

const queryClient = new QueryClient();

// Initialize Convex client
const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL as string);

const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

const AppContent = () => (
  <ClerkProvider publishableKey={clerkPublishableKey}>
    <ConvexProvider client={convex}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            {/* AuthProvider removed for now */}
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Index />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/courses/:courseId" element={<CourseDetail />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* New public pages */}
              <Route path="/earn-program" element={<EarnProgram />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/affiliate-policy" element={<AffiliatePolicy />} />
              <Route path="/faqs" element={<FAQs />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/scholarships" element={<Scholarships />} />
              <Route path="/tech-quiz" element={<TechQuiz />} />
              <Route path="/admin/results" element={<AdminDashboard />} />
              <Route path="/survey" element={<SurveyPage />} />
              <Route path="/seed-courses" element={<SeedCourses />} />
              <Route path="/test-quiz-save" element={<TestQuizSave />} />
              <Route path="/debug" element={<Debug />} />

              {/* Auth routes */}
              <Route path="/auth/login" element={<ClerkSignIn />} />
              <Route path="/auth/register" element={<ClerkSignUp />} />
              <Route path="/auth/verify-email" element={<VerifyEmail />} />

              {/* Protected routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/dashboard/settings" element={<UserProfile />} />
                <Route path="/dashboard/certificates" element={<Certificates />} />
                <Route path="/dashboard/role-assignment" element={<RoleAssignment />} />

                {/* Admin routes */}
                <Route element={<ProtectedRoute requiredRoles={['admin']} />}>
                  <Route path="/dashboard/courses/upload" element={<CourseUpload />} />
                </Route>

                {/* Instructor routes */}
                <Route element={<ProtectedRoute requiredRoles={['instructor']} />}>
                  {/* Add instructor routes here */}
                </Route>

                {/* Parent routes */}
                <Route element={<ProtectedRoute requiredRoles={['parent']} />}>
                  {/* Add parent routes here */}
                </Route>

                {/* Student routes */}
                <Route element={<ProtectedRoute requiredRoles={['student']} />}>
                  {/* Add student routes here */}
                </Route>
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
            {/* </AuthProvider> */}
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ConvexProvider>
  </ClerkProvider>
);

const App = () => (
  <AppContent />
);

export default App;