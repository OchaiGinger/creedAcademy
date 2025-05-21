
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Home, BookOpen, Users, Settings } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-lg text-center">
        <div className="mb-8 relative">
          {/* Animal animation container */}
          <div className="w-40 h-40 mx-auto relative animate-float">
            {/* Cat face */}
            <div className="w-32 h-32 bg-purple-100 rounded-full absolute left-4 top-4"></div>
            
            {/* Cat ears */}
            <div className="w-0 h-0 
              border-l-[20px] border-l-transparent 
              border-b-[32px] border-b-purple-200 
              border-r-[20px] border-r-transparent 
              absolute left-6 -top-6 transform -rotate-12"></div>
            <div className="w-0 h-0 
              border-l-[20px] border-l-transparent 
              border-b-[32px] border-b-purple-200 
              border-r-[20px] border-r-transparent 
              absolute right-6 -top-6 transform rotate-12"></div>
            
            {/* Cat eyes */}
            <div className="w-5 h-8 bg-blue-500 rounded-full absolute left-12 top-14"></div>
            <div className="w-5 h-8 bg-blue-500 rounded-full absolute right-12 top-14"></div>
            
            {/* Cat pupils - with blinking animation */}
            <div className="w-2 h-4 bg-black rounded-full absolute left-[50px] top-16 animate-pulse"></div>
            <div className="w-2 h-4 bg-black rounded-full absolute right-[50px] top-16 animate-pulse"></div>
            
            {/* Cat mouth */}
            <div className="w-8 h-4 border-b-4 border-gray-700 absolute left-[52px] top-24 rounded-b-full"></div>
            
            {/* Cat whiskers */}
            <div className="w-10 h-0.5 bg-gray-400 absolute left-2 top-[90px] transform -rotate-12"></div>
            <div className="w-10 h-0.5 bg-gray-400 absolute left-2 top-[98px]"></div>
            <div className="w-10 h-0.5 bg-gray-400 absolute left-2 top-[106px] transform rotate-12"></div>
            <div className="w-10 h-0.5 bg-gray-400 absolute right-2 top-[90px] transform rotate-12"></div>
            <div className="w-10 h-0.5 bg-gray-400 absolute right-2 top-[98px]"></div>
            <div className="w-10 h-0.5 bg-gray-400 absolute right-2 top-[106px] transform -rotate-12"></div>
          </div>
        </div>
        
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <AlertTriangle className="h-14 w-14 text-red-500 mr-2" />
            <h1 className="text-6xl font-bold text-gray-800">404</h1>
          </div>
          <h2 className="text-2xl font-medium text-gray-700 mb-4">Oops! Page not found</h2>
          <p className="text-gray-600 mb-6">
            The page you are looking for doesn't exist or has been moved.
            <br />
            Our cat is also confused about where it went!
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild variant="default" size="lg" className="gap-2 w-full sm:w-auto">
            <Link to="/">
              <Home className="h-4 w-4" />
              Go Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
            <Link to="/courses">
              <BookOpen className="h-4 w-4" />
              Browse Courses
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
            <Link to="/contact">
              <Users className="h-4 w-4" />
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
