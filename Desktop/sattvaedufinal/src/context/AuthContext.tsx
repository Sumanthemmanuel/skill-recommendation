import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { validatePasswordStrength, sanitizeName, sanitizeEmail } from '../lib/sanitize';
import { type Role, type UserStatus, isAdminRole, getDefaultRole, USER_STATUSES } from '../lib/rbac';

interface User {
    id: string;
    email: string;
    name: string;
    picture?: string;
    provider: 'google' | 'email';
    college?: string;
    role?: Role;
    status?: UserStatus;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isAdmin: boolean;
    loginWithGoogle: () => Promise<void>;
    loginWithEmail: (email: string, password: string) => Promise<void>;
    signupWithEmail: (email: string, password: string, name: string, college?: string) => Promise<void>;
    resetPassword: (email: string) => Promise<void>;
    updateProfileData: (data: Partial<User>) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_USER_KEY = 'sattva-auth-user';
const AUTH_TOKEN_KEY = 'sattva-auth-token';
const API_BASE_URL = 'http://localhost:5001/api';

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Initial load: check for stored session
    useEffect(() => {
        const storedUser = localStorage.getItem(AUTH_USER_KEY);
        const storedToken = localStorage.getItem(AUTH_TOKEN_KEY);

        if (storedUser && storedToken) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error('Failed to parse stored user:', e);
                localStorage.removeItem(AUTH_USER_KEY);
                localStorage.removeItem(AUTH_TOKEN_KEY);
            }
        }
        setIsLoading(false);
    }, []);

    const loginWithGoogle = async () => {
        // Placeholder for future implementation
        throw new Error('Google Sign-In is temporarily unavailable. Please use email/password.');
    };

    const loginWithEmail = async (email: string, password: string) => {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Login failed');
            }

            const userData: User = {
                id: data.user._id,
                email: data.user.email,
                name: data.user.name,
                provider: 'email',
                college: data.user.college,
                role: data.user.role,
                status: data.user.status,
            };

            setUser(userData);
            localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userData));
            localStorage.setItem(AUTH_TOKEN_KEY, data.token);

        } catch (error: any) {
            console.error('Login error:', error);
            throw error;
        }
    };

    const signupWithEmail = async (email: string, password: string, name: string, college?: string) => {
        // Client-side validation
        const passwordValidation = validatePasswordStrength(password);
        if (!passwordValidation.isValid) {
            throw new Error(passwordValidation.errors.join('. '));
        }

        const sanitizedName = sanitizeName(name);
        const emailValidation = sanitizeEmail(email);
        if (!emailValidation.isValid) {
            throw new Error('Please enter a valid email address.');
        }

        try {
            const response = await fetch(`${API_BASE_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: emailValidation.sanitized,
                    password,
                    name: sanitizedName,
                    college
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Sign-up failed');
            }

            // After registration, user is PENDING, so we don't log them in immediately
            // unless the backend allows it. Our backend requires approval.
            alert('Registration successful! Please wait for admin approval before logging in.');

        } catch (error: any) {
            console.error('Signup error:', error);
            throw error;
        }
    };

    const updateProfileData = async (data: Partial<User>) => {
        // Placeholder for future backend implementation
        if (user) {
            const updatedUser = { ...user, ...data };
            setUser(updatedUser);
            localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updatedUser));
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(AUTH_USER_KEY);
        localStorage.removeItem(AUTH_TOKEN_KEY);
    };

    const resetPassword = async (email: string) => {
        // Placeholder for future implementation
        throw new Error('Password reset is temporarily unavailable. Please contact an admin.');
    };

    const isAdmin = !!(user?.role && isAdminRole(user.role));

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isLoading,
                isAdmin,
                loginWithGoogle,
                loginWithEmail,
                signupWithEmail,
                resetPassword,
                updateProfileData,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
