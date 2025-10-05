import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import type { ReactNode } from 'react';

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    // show loading while authentication
    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2">Loading...</span>
            </div>
        );
    }

    // redirect to login if not authenticated
    if (!isAuthenticated) {
        // save the attempted location for redirecting after login
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // render protected component if authenticated
    return <>{children}</>;
};

export default ProtectedRoute;
