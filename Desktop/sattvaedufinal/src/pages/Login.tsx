import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

/* ═══════════════════════════════════════════════════════════
   Ultra-Premium Liquid Glass Login
   Pure transparent glass, specular highlights,
   animated background with floating orbs
   ═══════════════════════════════════════════════════════════ */

// ── Inline styles for CSS that Tailwind can't express ─────
const glassCardStyle: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.04)',
    backdropFilter: 'blur(60px) saturate(300%) brightness(1.05)',
    WebkitBackdropFilter: 'blur(60px) saturate(300%) brightness(1.05)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: '2rem',
    boxShadow: `
        0 32px 80px rgba(0, 0, 0, 0.35),
        0 0 1px rgba(255, 255, 255, 0.15),
        inset 0 1px 0 rgba(255, 255, 255, 0.2),
        inset 0 -1px 0 rgba(255, 255, 255, 0.05),
        inset 1px 0 0 rgba(255, 255, 255, 0.08),
        inset -1px 0 0 rgba(255, 255, 255, 0.08)
    `,
    overflow: 'hidden',
    position: 'relative',
};

const glassInputStyle: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.06)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '0.875rem',
    boxShadow: `
        inset 0 2px 4px rgba(0, 0, 0, 0.1),
        inset 0 0 0 1px rgba(255, 255, 255, 0.04)
    `,
    color: 'white',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
};

const glassInputFocusStyle: React.CSSProperties = {
    ...glassInputStyle,
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(94, 234, 212, 0.4)',
    boxShadow: `
        0 0 20px rgba(94, 234, 212, 0.12),
        0 0 40px rgba(94, 234, 212, 0.05),
        inset 0 2px 4px rgba(0, 0, 0, 0.08),
        inset 0 0 0 1px rgba(94, 234, 212, 0.1)
    `,
};

const glassModalStyle: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.06)',
    backdropFilter: 'blur(60px) saturate(280%)',
    WebkitBackdropFilter: 'blur(60px) saturate(280%)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    borderRadius: '1.75rem',
    boxShadow: `
        0 32px 80px rgba(0, 0, 0, 0.5),
        inset 0 1px 0 rgba(255, 255, 255, 0.2),
        inset 0 -1px 0 rgba(255, 255, 255, 0.05)
    `,
    overflow: 'hidden',
    position: 'relative' as const,
};

// ── Glass Input Component ─────────────────────────────────
function GlassInput({
    id, name, type = 'text', value, onChange, placeholder, required, autoFocus, label, icon,
}: {
    id: string; name: string; type?: string; value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string; required?: boolean; autoFocus?: boolean;
    label: string; icon: string;
}) {
    const [focused, setFocused] = useState(false);
    return (
        <div>
            <label htmlFor={id} className="block text-[11px] text-white/50 uppercase tracking-[0.2em] font-semibold mb-2.5">
                {label}
            </label>
            <div className="relative group">
                <span className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-[18px] transition-colors group-focus-within:text-teal-300/60">
                    {icon}
                </span>
                <input
                    id={id} name={name} type={type} value={value}
                    onChange={onChange} placeholder={placeholder}
                    required={required} autoFocus={autoFocus}
                    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
                    style={focused ? glassInputFocusStyle : glassInputStyle}
                    className="w-full pl-11 pr-4 py-3.5 text-[15px] placeholder-white/25 outline-none"
                />
            </div>
        </div>
    );
}

// ── Floating Orb (background decoration) ──────────────────
function FloatingOrb({ color, size, x, y, delay, duration }: {
    color: string; size: string; x: string; y: string; delay: number; duration: number;
}) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
                background: color,
                width: size, height: size,
                left: x, top: y,
                filter: 'blur(80px)',
            }}
            animate={{
                x: [0, 40, -30, 20, 0],
                y: [0, -30, 20, -40, 0],
                scale: [1, 1.2, 0.9, 1.1, 1],
                opacity: [0.4, 0.6, 0.35, 0.55, 0.4],
            }}
            transition={{
                duration, delay, repeat: Infinity, ease: 'easeInOut',
            }}
        />
    );
}

// ── Shine Sweep Effect ────────────────────────────────────
function ShineSweep() {
    return (
        <motion.div
            className="absolute inset-0 pointer-events-none z-[1]"
            style={{ borderRadius: 'inherit', overflow: 'hidden' }}
        >
            <motion.div
                className="absolute"
                style={{
                    width: '200%',
                    height: '200%',
                    top: '-50%',
                    left: '-100%',
                    background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.08) 55%, transparent 60%)',
                    transform: 'rotate(25deg)',
                }}
                animate={{ x: ['0%', '200%'] }}
                transition={{ duration: 4, delay: 0.8, repeat: Infinity, repeatDelay: 8, ease: 'easeInOut' }}
            />
        </motion.div>
    );
}

// ── Specular Edge Highlight ───────────────────────────────
function SpecularEdge() {
    return (
        <div className="absolute inset-0 pointer-events-none z-[2]" style={{ borderRadius: 'inherit' }}>
            {/* Top specular highlight */}
            <div style={{
                position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
            }} />
            {/* Left edge gradient */}
            <div style={{
                position: 'absolute', top: '10%', left: 0, bottom: '10%', width: '1px',
                background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.15), transparent)',
            }} />
            {/* Inner top reflection */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '40%',
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.06), transparent)',
                borderRadius: 'inherit',
            }} />
        </div>
    );
}

// ── Bokeh Particles ───────────────────────────────────────
function BokehParticles() {
    const particlesRef = useRef<{ x: number; y: number; size: number; delay: number; duration: number }[]>([]);
    if (particlesRef.current.length === 0) {
        particlesRef.current = Array.from({ length: 18 }, () => ({
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 4 + 1.5,
            delay: Math.random() * 6,
            duration: Math.random() * 8 + 6,
        }));
    }
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {particlesRef.current.map((p, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                        width: p.size, height: p.size,
                        left: `${p.x}%`, top: `${p.y}%`,
                        background: 'rgba(255,255,255,0.3)',
                        filter: 'blur(0.5px)',
                    }}
                    animate={{
                        y: [0, -30, 10, -20, 0],
                        x: [0, 15, -10, 5, 0],
                        opacity: [0.15, 0.4, 0.1, 0.35, 0.15],
                    }}
                    transition={{
                        duration: p.duration, delay: p.delay,
                        repeat: Infinity, ease: 'easeInOut',
                    }}
                />
            ))}
        </div>
    );
}

// ═══════════════════════════════════════════════════════════
// MAIN LOGIN COMPONENT
// ═══════════════════════════════════════════════════════════
export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { isAuthenticated, loginWithGoogle, loginWithEmail, signupWithEmail, resetPassword } = useAuth();
    const [isLogin, setIsLogin] = useState(true);
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [resetEmail, setResetEmail] = useState('');
    const [isResetting, setIsResetting] = useState(false);
    const [formData, setFormData] = useState({
        email: '', password: '', name: '', college: '',
    });

    const from = (location.state as { from?: string })?.from || '/profile';

    useEffect(() => {
        if (isAuthenticated) navigate(from, { replace: true });
    }, [isAuthenticated, navigate, from]);

    // ── Handlers (unchanged logic) ───────────────────────
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null); setSuccessMessage(null); setIsLoggingIn(true);
        try {
            if (isLogin) {
                await loginWithEmail(formData.email, formData.password);
            } else {
                if (!formData.name.trim()) throw new Error('Please enter your name.');
                await signupWithEmail(formData.email, formData.password, formData.name, formData.college || undefined);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Authentication failed. Please try again.');
            setIsLoggingIn(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleGoogleSignIn = async () => {
        setIsLoggingIn(true); setError(null); setSuccessMessage(null);
        try { await loginWithGoogle(); }
        catch (err) { setError(err instanceof Error ? err.message : 'Google sign-in failed.'); setIsLoggingIn(false); }
    };

    const handleForgotPassword = async (e: React.FormEvent) => {
        e.preventDefault(); setError(null); setSuccessMessage(null); setIsResetting(true);
        try {
            await resetPassword(resetEmail);
            setSuccessMessage('Password reset email sent! Check your inbox.');
            setShowForgotPassword(false); setResetEmail('');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to send reset email.');
        } finally { setIsResetting(false); }
    };

    // ── Loading redirect ─────────────────────────────────
    if (isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: '#090E1A' }}>
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-400 mx-auto mb-4" />
                    <p className="text-white/50">Redirecting...</p>
                </div>
            </div>
        );
    }

    // ══════════════════════════════════════════════════════
    // RENDER
    // ══════════════════════════════════════════════════════
    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden"
            style={{ background: 'linear-gradient(145deg, #070B14 0%, #0C1121 30%, #0E0F1A 60%, #090D18 100%)' }}>

            {/* ── Animated Background Orbs ── */}
            <FloatingOrb color="rgba(20, 184, 166, 0.15)" size="500px" x="-5%" y="10%" delay={0} duration={18} />
            <FloatingOrb color="rgba(124, 58, 237, 0.12)" size="450px" x="65%" y="-10%" delay={2} duration={22} />
            <FloatingOrb color="rgba(244, 63, 94, 0.08)" size="350px" x="30%" y="60%" delay={4} duration={20} />
            <FloatingOrb color="rgba(59, 130, 246, 0.08)" size="300px" x="80%" y="70%" delay={6} duration={16} />
            <FloatingOrb color="rgba(20, 184, 166, 0.06)" size="250px" x="10%" y="75%" delay={3} duration={24} />

            {/* ── Bokeh Particles ── */}
            <BokehParticles />

            {/* ── Subtle Grid Pattern ── */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: '80px 80px',
                }} />

            {/* ── Main Card ── */}
            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full max-w-md"
            >
                {/* ── Logo Section ── */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="flex flex-col items-center mb-8"
                >
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-full"
                                style={{
                                    background: 'radial-gradient(circle, rgba(20,184,166,0.3) 0%, transparent 70%)',
                                    filter: 'blur(12px)',
                                    transform: 'scale(1.8)',
                                }} />
                            <img
                                src="/logo.png" alt="Sattva Logo"
                                className="w-14 h-14 rounded-full shadow-lg relative z-10"
                                style={{
                                    boxShadow: '0 0 30px rgba(20,184,166,0.25), 0 4px 20px rgba(0,0,0,0.3)',
                                }}
                            />
                        </div>
                        <div className="text-center">
                            <span className="font-display italic text-3xl font-bold text-white block"
                                style={{ textShadow: '0 0 40px rgba(255,255,255,0.1)' }}>
                                Sattva
                            </span>
                            <span className="text-[11px] text-teal-300/60 tracking-[0.2em] uppercase font-medium">
                                We care your Cure
                            </span>
                        </div>
                    </Link>
                </motion.div>

                {/* ── Glass Card ── */}
                <div style={glassCardStyle}>
                    <ShineSweep />
                    <SpecularEdge />

                    {/* Top accent line */}
                    <div style={{
                        height: '1.5px',
                        background: 'linear-gradient(90deg, transparent, rgba(20,184,166,0.5), rgba(124,58,237,0.3), transparent)',
                    }} />

                    {/* Content area */}
                    <div className="relative z-10 p-7 sm:p-9">

                        {/* ── Tab Switcher ── */}
                        <div className="relative flex rounded-2xl p-1 mb-7"
                            style={{
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(255,255,255,0.06)',
                            }}>
                            {/* Animated pill */}
                            <motion.div
                                className="absolute top-1 bottom-1 rounded-[14px]"
                                style={{
                                    width: 'calc(50% - 4px)',
                                    background: 'rgba(255,255,255,0.1)',
                                    border: '1px solid rgba(255,255,255,0.15)',
                                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1), 0 2px 8px rgba(0,0,0,0.15)',
                                }}
                                animate={{ x: isLogin ? 4 : 'calc(100% + 4px)' }}
                                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            />
                            <button
                                onClick={() => setIsLogin(true)}
                                className={`relative z-10 flex-1 py-3 rounded-[14px] font-semibold text-[13px] transition-colors duration-200 ${isLogin ? 'text-white' : 'text-white/35 hover:text-white/55'}`}
                            >
                                Login
                            </button>
                            <button
                                onClick={() => setIsLogin(false)}
                                className={`relative z-10 flex-1 py-3 rounded-[14px] font-semibold text-[13px] transition-colors duration-200 ${!isLogin ? 'text-white' : 'text-white/35 hover:text-white/55'}`}
                            >
                                Sign Up
                            </button>
                        </div>

                        {/* ── Error Message ── */}
                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8, height: 0 }}
                                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                                    exit={{ opacity: 0, y: -8, height: 0 }}
                                    className="mb-4 overflow-hidden"
                                >
                                    <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-[13px]"
                                        style={{
                                            background: 'rgba(239, 68, 68, 0.1)',
                                            border: '1px solid rgba(239, 68, 68, 0.2)',
                                            color: 'rgba(252, 165, 165, 1)',
                                        }}>
                                        <span className="material-icons text-sm">error_outline</span>
                                        {error}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* ── Success Message ── */}
                        <AnimatePresence>
                            {successMessage && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8, height: 0 }}
                                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                                    exit={{ opacity: 0, y: -8, height: 0 }}
                                    className="mb-4 overflow-hidden"
                                >
                                    <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-[13px]"
                                        style={{
                                            background: 'rgba(20, 184, 166, 0.1)',
                                            border: '1px solid rgba(20, 184, 166, 0.2)',
                                            color: 'rgba(94, 234, 212, 1)',
                                        }}>
                                        <span className="material-icons text-sm">check_circle</span>
                                        {successMessage}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* ── Google Sign-In ── */}
                        <div className="mb-6">
                            <p className="text-center text-[12px] text-white/35 mb-4">
                                Quick sign in with your Google account
                            </p>
                            <button
                                onClick={handleGoogleSignIn}
                                disabled={isLoggingIn}
                                className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed group"
                                style={{
                                    background: 'rgba(255,255,255,0.06)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.12)';
                                    e.currentTarget.style.transform = 'translateY(-1px)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                                    e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.08)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                <span className="font-semibold text-white/70 text-[14px] group-hover:text-white/90 transition-colors">
                                    {isLogin ? 'Sign in with Google' : 'Sign up with Google'}
                                </span>
                            </button>
                        </div>

                        {/* ── Divider ── */}
                        <div className="flex items-center my-6">
                            <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} />
                            <span className="px-4 text-[11px] text-white/25 uppercase tracking-[0.15em] font-medium">or use email</span>
                            <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} />
                        </div>

                        {/* ── Form ── */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <AnimatePresence mode="wait">
                                {!isLogin && (
                                    <motion.div
                                        key="signup-fields"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="space-y-5 overflow-hidden"
                                    >
                                        <GlassInput id="name" name="name" value={formData.name}
                                            onChange={handleChange} placeholder="Your name"
                                            label="Full Name" icon="person" />
                                        <GlassInput id="college" name="college" value={formData.college}
                                            onChange={handleChange} placeholder="Your college or university"
                                            label="College / University" icon="school" />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <GlassInput id="email" name="email" type="email" value={formData.email}
                                onChange={handleChange} placeholder="you@example.com" required
                                label="Email Address" icon="email" />

                            <GlassInput id="password" name="password" type="password" value={formData.password}
                                onChange={handleChange} placeholder="••••••••" required
                                label="Password" icon="lock" />

                            {isLogin && (
                                <div className="flex items-center justify-between text-[12px]">
                                    <label className="flex items-center gap-2 text-white/30 hover:text-white/50 transition-colors cursor-pointer">
                                        <input type="checkbox"
                                            className="w-3.5 h-3.5 rounded border-white/20 bg-white/5 accent-teal-400"
                                            style={{ accentColor: '#14b8a6' }} />
                                        Remember me
                                    </label>
                                    <button type="button" onClick={() => setShowForgotPassword(true)}
                                        className="text-teal-300/50 hover:text-teal-300/80 transition-colors">
                                        Forgot password?
                                    </button>
                                </div>
                            )}

                            {/* ── Submit Button ── */}
                            <button
                                type="submit" disabled={isLoggingIn}
                                className="w-full py-4 px-6 rounded-2xl font-bold text-[15px] flex items-center justify-center gap-2.5 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed group relative overflow-hidden"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(20,184,166,0.3), rgba(124,58,237,0.2))',
                                    border: '1px solid rgba(20,184,166,0.25)',
                                    color: 'white',
                                    boxShadow: '0 4px 20px rgba(20,184,166,0.15), inset 0 1px 0 rgba(255,255,255,0.15)',
                                }}
                                onMouseEnter={e => {
                                    if (!isLoggingIn) {
                                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(20,184,166,0.45), rgba(124,58,237,0.3))';
                                        e.currentTarget.style.boxShadow = '0 8px 30px rgba(20,184,166,0.25), inset 0 1px 0 rgba(255,255,255,0.2)';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                    }
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(20,184,166,0.3), rgba(124,58,237,0.2))';
                                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(20,184,166,0.15), inset 0 1px 0 rgba(255,255,255,0.15)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                {/* Shimmer effect on button */}
                                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                                    <motion.div
                                        className="absolute"
                                        style={{
                                            width: '100%', height: '200%', top: '-50%', left: '-100%',
                                            background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)',
                                            transform: 'rotate(25deg)',
                                        }}
                                        animate={{ x: ['0%', '300%'] }}
                                        transition={{ duration: 3, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut' }}
                                    />
                                </div>
                                {isLoggingIn ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                        {isLogin ? 'Signing In...' : 'Creating Account...'}
                                    </>
                                ) : (
                                    <>
                                        {isLogin ? 'Sign In' : 'Create Account'}
                                        <span className="material-icons text-[18px] group-hover:translate-x-0.5 transition-transform">
                                            arrow_forward
                                        </span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Bottom accent line */}
                    <div style={{
                        height: '1px',
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)',
                    }} />
                </div>

                {/* ── Footer ── */}
                <p className="text-center text-[11px] text-white/20 mt-6 px-4">
                    By continuing, you agree to our{' '}
                    <a href="/terms" className="text-teal-400/40 hover:text-teal-300/60 transition-colors">Terms of Service</a>
                    {' '}and{' '}
                    <a href="/privacy" className="text-teal-400/40 hover:text-teal-300/60 transition-colors">Privacy Policy</a>
                </p>
            </motion.div>

            {/* ══ Forgot Password Modal ══ */}
            <AnimatePresence>
                {showForgotPassword && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 flex items-center justify-center z-50 p-4"
                        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
                        onClick={() => setShowForgotPassword(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            style={glassModalStyle}
                            className="w-full max-w-md p-8"
                            onClick={e => e.stopPropagation()}
                        >
                            <SpecularEdge />
                            <ShineSweep />

                            {/* Top accent */}
                            <div className="absolute top-0 left-0 right-0 h-[1.5px]"
                                style={{ background: 'linear-gradient(90deg, transparent, rgba(20,184,166,0.4), transparent)' }} />

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                        style={{
                                            background: 'rgba(20,184,166,0.15)',
                                            border: '1px solid rgba(20,184,166,0.2)',
                                        }}>
                                        <span className="material-icons text-teal-300 text-[20px]">lock_reset</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white">Reset Password</h3>
                                </div>
                                <p className="text-white/35 text-[13px] mb-6 ml-[52px]">
                                    Enter your email — we'll send a reset link.
                                </p>

                                <form onSubmit={handleForgotPassword} className="space-y-5">
                                    <GlassInput id="reset-email" name="reset-email" type="email"
                                        value={resetEmail} onChange={e => setResetEmail(e.target.value)}
                                        placeholder="Enter your email" required
                                        label="Email Address" icon="email" />

                                    <div className="flex gap-3">
                                        <button type="button"
                                            onClick={() => { setShowForgotPassword(false); setResetEmail(''); }}
                                            className="flex-1 py-3.5 px-4 rounded-xl font-semibold text-[13px] text-white/50 transition-all hover:text-white/70"
                                            style={{
                                                background: 'rgba(255,255,255,0.05)',
                                                border: '1px solid rgba(255,255,255,0.08)',
                                            }}>
                                            Cancel
                                        </button>
                                        <button type="submit" disabled={isResetting}
                                            className="flex-1 py-3.5 px-4 rounded-xl font-semibold text-[13px] text-white transition-all disabled:opacity-40"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(20,184,166,0.3), rgba(20,184,166,0.15))',
                                                border: '1px solid rgba(20,184,166,0.25)',
                                                boxShadow: '0 4px 12px rgba(20,184,166,0.1)',
                                            }}>
                                            {isResetting ? 'Sending...' : 'Send Reset Link'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
