
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, LogIn } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleAuthAction = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/auth/login');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-academy-primary text-white p-2 rounded-lg">
              <span className="font-bold text-xl">CodeFusion</span>
            </div>
            <span className="font-heading font-bold text-academy-dark text-xl hidden sm:inline-block">Academy</span>
          </Link>

          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="font-medium hover:text-academy-primary transition-colors">Home</Link>
            <Link to="/courses" className="font-medium hover:text-academy-primary transition-colors">Courses</Link>
            <Link to="/about" className="font-medium hover:text-academy-primary transition-colors">About</Link>
            <Link to="/contact" className="font-medium hover:text-academy-primary transition-colors">Contact</Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Button 
              onClick={handleAuthAction} 
              variant={user ? "outline" : "default"}
              className={`flex items-center gap-2 ${user ? "border-academy-primary text-academy-primary" : ""}`}
            >
              <LogIn className="h-4 w-4" />
              {user ? 'My Dashboard' : 'Login / Register'}
            </Button>
            {user && (
              <Button 
                variant="ghost" 
                onClick={signOut}
                className="text-gray-600 hover:text-red-600"
              >
                Sign Out
              </Button>
            )}
            {!user && (
              <Button className="btn-primary">Enroll Now</Button>
            )}
          </div>

          <button className="md:hidden" onClick={toggleMenu}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <Link to="/" className="font-medium py-2 hover:text-academy-primary transition-colors" onClick={toggleMenu}>Home</Link>
            <Link to="/courses" className="font-medium py-2 hover:text-academy-primary transition-colors" onClick={toggleMenu}>Courses</Link>
            <Link to="/about" className="font-medium py-2 hover:text-academy-primary transition-colors" onClick={toggleMenu}>About</Link>
            <Link to="/contact" className="font-medium py-2 hover:text-academy-primary transition-colors" onClick={toggleMenu}>Contact</Link>
            <Button
              onClick={() => {
                handleAuthAction();
                toggleMenu();
              }}
              className="flex items-center gap-2 w-full justify-center"
            >
              <LogIn className="h-4 w-4" />
              {user ? 'My Dashboard' : 'Login / Register'}
            </Button>
            {user ? (
              <Button 
                variant="outline" 
                onClick={() => {
                  signOut();
                  toggleMenu();
                }}
                className="text-red-600 border-red-600 hover:bg-red-50 w-full"
              >
                Sign Out
              </Button>
            ) : (
              <Button className="btn-primary mt-2 w-full">Enroll Now</Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
