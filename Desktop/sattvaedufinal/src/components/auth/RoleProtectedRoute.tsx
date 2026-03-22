/**
 * RoleProtectedRoute
 * 
 * A wrapper component that checks both authentication AND role permissions.
 * - If not authenticated → redirect to /login
 * - If authenticated but status is PENDING → show pending message
 * - If authenticated but wrong role → show access denied
 * - Otherwise → render children
 */

import { type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { type Role, ROLE_META, isAdminRole } from '../../lib/rbac';

interface RoleProtectedRouteProps {
    children: ReactNode;
    allowedRoles: Role[];
    /** Optional fallback for unauthorized access. Defaults to an "Access Denied" screen. */
    fallback?: ReactNode;
}

export default function RoleProtectedRoute({
    children,
    allowedRoles,
    fallback,
}: RoleProtectedRouteProps) {
    const { user, isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    // Still loading auth state
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #0a0a0f, #1a1a2e, #0d0d1a)' }}>
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-8 h-8 border-2 border-white/20 border-t-white/80 rounded-full"
                />
            </div>
        );
    }

    // Not authenticated → redirect to login
    if (!isAuthenticated || !user) {
        return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }

    // Get user role (default to MEMBER if not set)
    const userRole = (user as { role?: Role }).role || 'MEMBER';
    const userStatus = (user as { status?: string }).status || 'ACTIVE';

    // Account is PENDING approval
    if (userStatus === 'PENDING') {
        return (
            <div className="min-h-screen flex items-center justify-center p-4"
                style={{ background: 'linear-gradient(135deg, #0a0a0f, #1a1a2e, #0d0d1a)' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full text-center p-8 rounded-2xl"
                    style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                >
                    <div className="text-5xl mb-4">⏳</div>
                    <h2 className="text-2xl font-bold text-white mb-2">Account Pending</h2>
                    <p className="text-white/60 mb-6">
                        Your account is awaiting admin approval. You'll be able to access this page once approved.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => window.history.back()}
                        className="px-6 py-3 rounded-xl text-white/80 hover:text-white transition-colors"
                        style={{
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                        }}
                    >
                        Go Back
                    </motion.button>
                </motion.div>
            </div>
        );
    }

    // Account is REJECTED or SUSPENDED
    if (userStatus === 'REJECTED' || userStatus === 'SUSPENDED') {
        return (
            <div className="min-h-screen flex items-center justify-center p-4"
                style={{ background: 'linear-gradient(135deg, #0a0a0f, #1a1a2e, #0d0d1a)' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full text-center p-8 rounded-2xl"
                    style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                >
                    <div className="text-5xl mb-4">🚫</div>
                    <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
                    <p className="text-white/60 mb-6">
                        Your account has been {userStatus === 'REJECTED' ? 'rejected' : 'suspended'}.
                        Please contact an administrator for assistance.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => window.history.back()}
                        className="px-6 py-3 rounded-xl text-white/80 hover:text-white transition-colors"
                        style={{
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                        }}
                    >
                        Go Back
                    </motion.button>
                </motion.div>
            </div>
        );
    }

    // Check role permission
    if (!allowedRoles.includes(userRole)) {
        if (fallback) return <>{fallback}</>;

        const roleMeta = ROLE_META[userRole];
        const requiredAdmin = allowedRoles.some(r => isAdminRole(r));

        return (
            <div className="min-h-screen flex items-center justify-center p-4"
                style={{ background: 'linear-gradient(135deg, #0a0a0f, #1a1a2e, #0d0d1a)' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full text-center p-8 rounded-2xl"
                    style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                >
                    <div className="text-5xl mb-4">🔒</div>
                    <h2 className="text-2xl font-bold text-white mb-2">Insufficient Permissions</h2>
                    <p className="text-white/60 mb-4">
                        {requiredAdmin
                            ? 'This area is restricted to administrators.'
                            : 'You don\'t have the required role to access this page.'}
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg mb-6"
                        style={{ background: 'rgba(255, 255, 255, 0.08)' }}>
                        <span>{roleMeta?.emoji || '👤'}</span>
                        <span className="text-white/70 text-sm">Your role: {roleMeta?.label || userRole}</span>
                    </div>
                    <br />
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => window.history.back()}
                        className="mt-4 px-6 py-3 rounded-xl text-white/80 hover:text-white transition-colors"
                        style={{
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                        }}
                    >
                        Go Back
                    </motion.button>
                </motion.div>
            </div>
        );
    }

    // Authorized — render children
    return <>{children}</>;
}
