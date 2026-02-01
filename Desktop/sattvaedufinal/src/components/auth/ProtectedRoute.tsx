import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useEffect, useState } from 'react';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

/**
 * ProtectedRoute component that requires authentication
 * Redirects to login page if user is not authenticated
 * Preserves the intended destination URL for redirect after login
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();
    const [showContent, setShowContent] = useState(false);

    // Add a timeout to prevent infinite loading - max 2 seconds wait
    useEffect(() => {
        if (!isLoading) {
            setShowContent(true);
            return;
        }

        const timeout = setTimeout(() => {
            setShowContent(true);
        }, 2000);

        return () => clearTimeout(timeout);
    }, [isLoading]);

    // Still loading and timeout hasn't expired
    if (isLoading && !showContent) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">Loading...</p>
                </div>
            </div>
        );
    }

    // Redirect to login if not authenticated
    if (!isAuthenticated) {
        // Save the attempted URL for redirect after login
        return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }

    // User is authenticated, render the protected content
    return <>{children}</>;
}
