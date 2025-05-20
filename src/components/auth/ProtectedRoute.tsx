
import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

type ProtectedRouteProps = {
  requiredRoles?: ('admin' | 'instructor' | 'parent' | 'student')[];
  redirectTo?: string;
};

const ProtectedRoute = ({
  requiredRoles,
  redirectTo = '/auth/login',
}: ProtectedRouteProps) => {
  const { user, userRoles, isLoading } = useAuth();
  const location = useLocation();

  // If still loading, don't render anything yet
  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  // Check if user is authenticated
  const isAuthenticated = !!user;
  
  // Check if user has required roles (if specified)
  const hasRequiredRole = requiredRoles 
    ? requiredRoles.some(role => userRoles.includes(role))
    : true;

  // If not authenticated or doesn't have required role, redirect to login
  if (!isAuthenticated || (requiredRoles && !hasRequiredRole)) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // If authenticated and has required role, render the protected content
  return <Outlet />;
};

export default ProtectedRoute;
