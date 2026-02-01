import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import {
    onAuthStateChanged,
    signInWithPopup,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    updateProfile,
    sendPasswordResetEmail,
    type User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, googleProvider, db, isFirebaseConfigured } from '../lib/firebase';
import { validatePasswordStrength, sanitizeName, sanitizeEmail } from '../lib/sanitize';

interface User {
    id: string;
    email: string;
    name: string;
    picture?: string;
    provider: 'google' | 'email';
    college?: string;
}

interface StoredUser {
    id: string;
    email: string;
    name: string;
    passwordHash: string;
    college?: string;
    createdAt: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    loginWithGoogle: () => Promise<void>;
    loginWithEmail: (email: string, password: string) => Promise<void>;
    signupWithEmail: (email: string, password: string, name: string, college?: string) => Promise<void>;
    resetPassword: (email: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'sattva-auth-user';
const USERS_STORAGE_KEY = 'sattva-registered-users';
const USERS_COLLECTION = 'users';

// Simple hash function for demo (use bcrypt in production with a backend)
async function simpleHash(password: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + 'sattva-salt-2024');
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Get stored users from localStorage (fallback when Firebase not configured)
function getStoredUsers(): StoredUser[] {
    try {
        const stored = localStorage.getItem(USERS_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
}

// Save users to localStorage
function saveStoredUsers(users: StoredUser[]) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

// Convert Firebase user to our User type
function firebaseUserToUser(firebaseUser: FirebaseUser, provider: 'google' | 'email'): User {
    return {
        id: firebaseUser.uid,
        email: firebaseUser.email || '',
        name: firebaseUser.displayName || 'User',
        picture: firebaseUser.photoURL || undefined,
        provider
    };
}

// Save user to Firestore
async function saveUserToFirestore(user: User): Promise<void> {
    if (!isFirebaseConfigured() || !db) return;

    try {
        const userRef = doc(db, USERS_COLLECTION, user.id);
        await setDoc(userRef, {
            email: user.email,
            name: user.name,
            picture: user.picture || null,
            provider: user.provider,
            college: user.college || null,
            lastLoginAt: serverTimestamp()
        }, { merge: true });
    } catch (error) {
        console.error('Failed to save user to Firestore:', error);
    }
}

// Get user data from Firestore
async function getUserFromFirestore(userId: string): Promise<Partial<User> | null> {
    if (!isFirebaseConfigured() || !db) return null;

    try {
        const userRef = doc(db, USERS_COLLECTION, userId);
        const userDoc = await getDoc(userRef);
        if (userDoc.exists()) {
            return userDoc.data() as Partial<User>;
        }
        return null;
    } catch (error) {
        console.error('Failed to get user from Firestore:', error);
        return null;
    }
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Listen to Firebase auth state changes
    useEffect(() => {
        let authTimeoutId: ReturnType<typeof setTimeout>;

        // OPTIMIZATION: Reduce timeout from 3s to 1s for faster fallback
        authTimeoutId = setTimeout(() => {
            if (isLoading) {
                console.log('ℹ️ Auth loading timeout - using localStorage fallback');
                try {
                    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
                    if (stored) {
                        setUser(JSON.parse(stored));
                    }
                } catch (e) {
                    console.error('Failed to load auth from localStorage:', e);
                }
                setIsLoading(false);
            }
        }, 1000);

        if (isFirebaseConfigured() && auth) {
            const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
                clearTimeout(authTimeoutId);

                if (firebaseUser) {
                    const provider = firebaseUser.providerData[0]?.providerId === 'google.com' ? 'google' : 'email';

                    // OPTIMIZATION: Use Firebase user data immediately without blocking on Firestore
                    const userData: User = {
                        id: firebaseUser.uid,
                        email: firebaseUser.email || '',
                        name: firebaseUser.displayName || 'User',
                        picture: firebaseUser.photoURL || undefined,
                        provider,
                    };

                    // Set user immediately for instant redirect
                    setUser(userData);
                    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
                    setIsLoading(false);

                    // OPTIMIZATION: Fetch Firestore data in background and merge if available
                    getUserFromFirestore(firebaseUser.uid).then(firestoreData => {
                        if (firestoreData) {
                            const enrichedUser: User = {
                                ...userData,
                                name: firestoreData.name || userData.name,
                                college: firestoreData.college,
                            };
                            setUser(enrichedUser);
                            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(enrichedUser));
                        }
                    }).catch(() => { /* Silently fail - core user is already set */ });
                } else {
                    // Check localStorage for fallback auth
                    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
                    if (storedUser) {
                        try {
                            setUser(JSON.parse(storedUser));
                        } catch {
                            setUser(null);
                        }
                    } else {
                        setUser(null);
                    }
                    setIsLoading(false);
                }
            });

            return () => {
                clearTimeout(authTimeoutId);
                unsubscribe();
            };
        } else {
            // Firebase not configured, use localStorage immediately
            clearTimeout(authTimeoutId);
            try {
                const stored = localStorage.getItem(AUTH_STORAGE_KEY);
                if (stored) {
                    setUser(JSON.parse(stored));
                }
            } catch (e) {
                console.error('Failed to load auth state:', e);
            }
            setIsLoading(false);
        }

        return () => clearTimeout(authTimeoutId);
    }, []);

    // Save user to localStorage when it changes
    useEffect(() => {
        if (user) {
            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
        }
    }, [user]);

    const loginWithGoogle = async () => {
        if (isFirebaseConfigured() && auth && googleProvider) {
            try {
                const result = await signInWithPopup(auth, googleProvider);
                const userData = firebaseUserToUser(result.user, 'google');

                // OPTIMIZATION: Set user state IMMEDIATELY for instant redirect
                setUser(userData);
                localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));

                // OPTIMIZATION: Save to Firestore in background (no await - fire and forget)
                saveUserToFirestore(userData).catch(err => {
                    console.warn('Background Firestore save failed:', err);
                });
            } catch (error: unknown) {
                console.error('Google login failed:', error);
                const firebaseError = error as { code?: string; message?: string };
                if (firebaseError.code === 'auth/popup-closed-by-user') {
                    throw new Error('Sign-in cancelled. Please try again.');
                } else if (firebaseError.code === 'auth/popup-blocked') {
                    throw new Error('Pop-up was blocked. Please allow pop-ups for this site.');
                } else if (firebaseError.code === 'auth/unauthorized-domain') {
                    throw new Error('This domain is not authorized for Google Sign-In. Please check Firebase configuration.');
                }
                throw new Error('Google sign-in failed. Please try again.');
            }
        } else {
            throw new Error('Firebase is not configured. Please set up Firebase credentials.');
        }
    };

    const loginWithEmail = async (email: string, password: string) => {
        if (isFirebaseConfigured() && auth) {
            try {
                const result = await signInWithEmailAndPassword(auth, email, password);
                const userData = firebaseUserToUser(result.user, 'email');
                setUser(userData);
            } catch (error: unknown) {
                console.error('Email login failed:', error);
                const firebaseError = error as { code?: string };
                if (firebaseError.code === 'auth/user-not-found') {
                    throw new Error('No account found with this email. Please sign up first.');
                } else if (firebaseError.code === 'auth/wrong-password') {
                    throw new Error('Incorrect password. Please try again.');
                } else if (firebaseError.code === 'auth/invalid-email') {
                    throw new Error('Invalid email address.');
                } else if (firebaseError.code === 'auth/too-many-requests') {
                    throw new Error('Too many failed attempts. Please try again later.');
                }
                throw new Error('Login failed. Please try again.');
            }
        } else {
            // Fallback to localStorage
            const users = getStoredUsers();
            const storedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

            if (!storedUser) {
                throw new Error('No account found with this email. Please sign up first.');
            }

            const passwordHash = await simpleHash(password);
            if (storedUser.passwordHash !== passwordHash) {
                throw new Error('Incorrect password. Please try again.');
            }

            const loggedInUser: User = {
                id: storedUser.id,
                email: storedUser.email,
                name: storedUser.name,
                college: storedUser.college,
                provider: 'email'
            };

            setUser(loggedInUser);
        }
    };

    const signupWithEmail = async (email: string, password: string, name: string, college?: string) => {
        // Validate password strength first (applies to both Firebase and localStorage)
        const passwordValidation = validatePasswordStrength(password);
        if (!passwordValidation.isValid) {
            throw new Error(passwordValidation.errors.join('. '));
        }

        // Sanitize inputs
        const sanitizedName = sanitizeName(name);
        const emailValidation = sanitizeEmail(email);
        if (!emailValidation.isValid) {
            throw new Error('Please enter a valid email address.');
        }

        if (isFirebaseConfigured() && auth) {
            try {
                const result = await createUserWithEmailAndPassword(auth, emailValidation.sanitized, password);

                // Update profile with display name
                await updateProfile(result.user, { displayName: name });

                const userData: User = {
                    id: result.user.uid,
                    email: result.user.email || emailValidation.sanitized,
                    name: sanitizedName,
                    provider: 'email',
                    college
                };

                await saveUserToFirestore(userData);
                setUser(userData);
            } catch (error: unknown) {
                console.error('Email signup failed:', error);
                const firebaseError = error as { code?: string };
                if (firebaseError.code === 'auth/email-already-in-use') {
                    throw new Error('An account with this email already exists. Please login instead.');
                } else if (firebaseError.code === 'auth/weak-password') {
                    throw new Error('Password is too weak. Please use at least 6 characters.');
                } else if (firebaseError.code === 'auth/invalid-email') {
                    throw new Error('Invalid email address.');
                }
                throw new Error('Sign up failed. Please try again.');
            }
        } else {
            // Fallback to localStorage
            const users = getStoredUsers();

            if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
                throw new Error('An account with this email already exists. Please login instead.');
            }

            // Password already validated above

            const passwordHash = await simpleHash(password);
            const newUser: StoredUser = {
                id: crypto.randomUUID(),
                email: emailValidation.sanitized,
                name: sanitizedName,
                passwordHash,
                college,
                createdAt: new Date().toISOString()
            };

            users.push(newUser);
            saveStoredUsers(users);

            const loggedInUser: User = {
                id: newUser.id,
                email: newUser.email,
                name: newUser.name,
                college: newUser.college,
                provider: 'email'
            };

            setUser(loggedInUser);
        }
    };

    const logout = async () => {
        if (isFirebaseConfigured() && auth) {
            try {
                await signOut(auth);
            } catch (error) {
                console.error('Logout failed:', error);
            }
        }
        setUser(null);
        localStorage.removeItem(AUTH_STORAGE_KEY);
    };

    const resetPassword = async (email: string) => {
        if (!email || !email.trim()) {
            throw new Error('Please enter your email address.');
        }

        if (isFirebaseConfigured() && auth) {
            try {
                await sendPasswordResetEmail(auth, email.trim());
            } catch (error: unknown) {
                console.error('Password reset failed:', error);
                const firebaseError = error as { code?: string };
                if (firebaseError.code === 'auth/user-not-found') {
                    throw new Error('No account found with this email.');
                } else if (firebaseError.code === 'auth/invalid-email') {
                    throw new Error('Invalid email address.');
                } else if (firebaseError.code === 'auth/too-many-requests') {
                    throw new Error('Too many requests. Please try again later.');
                }
                throw new Error('Failed to send password reset email. Please try again.');
            }
        } else {
            throw new Error('Password reset requires Firebase. Please contact support.');
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isLoading,
                loginWithGoogle,
                loginWithEmail,
                signupWithEmail,
                resetPassword,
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
