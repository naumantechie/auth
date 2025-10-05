import type { ReactNode } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Navigate, useLocation } from 'react-router-dom';

const AuthRedirect = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    // show loading while authenticaton
    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2">Loading...</span>
            </div>
        );
    }

    // redirect authenticated users away from auth pages
    if (isAuthenticated) {
        // check if user came from protect pages
        const from = location.state?.from?.pathname || '/dashboard';
        return <Navigate to={from} replace />;
    }

    // render auth page if not authenticated
    return <>{children}</>;
};

export default AuthRedirect;
