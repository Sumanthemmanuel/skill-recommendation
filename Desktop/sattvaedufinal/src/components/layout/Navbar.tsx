import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import LanguageSwitcher from '../LanguageSwitcher';

export default function Navbar() {
    const { t } = useTranslation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [hoveredPath, setHoveredPath] = useState<string | null>(null);
    const { theme, toggleTheme } = useTheme();
    const { user, isAuthenticated, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    // Dynamic nav items with translations
    const navItems = [
        { label: t('nav.assessment'), href: '/assessment-dashboard' },
        { label: 'IQ Test ✨', href: '/iq-disclaimer' },
        { label: t('nav.mission'), href: '/mission' },
        { label: t('nav.aboutUs'), href: '/about' },
        { label: t('nav.contact'), href: '/contact' }
    ];

    // Check if we're on the home page (transparent navbar)
    const isHomePage = location.pathname === '/';

    // Check if we're on the assessment page (hide navbar on mobile)
    const isAssessmentPage = location.pathname === '/assessment';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    // Ultra Premium: dynamic classes based on scroll/page
    const navBaseClasses = isHomePage && !isScrolled
        ? 'navbar-premium navbar-noise border-white/30 text-white'
        : 'navbar-premium navbar-noise text-gray-800 dark:text-white';

    // Hide navbar on mobile during assessment
    if (isAssessmentPage) {
        return (
            <nav
                className="hidden md:fixed md:block top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50 rounded-full transition-all duration-500 py-3 px-8 navbar-premium navbar-noise text-gray-800 dark:text-white"
            >
                <div className="noise-layer" />
                <div className="glass-shine-layer" />
                <div className="relative flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 logo-premium">
                        <img
                            src="/logo.png"
                            alt="Sattva Logo"
                            className="w-8 h-8 rounded-full object-cover ring-2 ring-white/30"
                        />
                        <div className="flex flex-col">
                            <span className="font-display italic text-xl font-bold text-primary leading-none">
                                Sattva
                            </span>
                            <span className="text-[10px] text-primary/70 leading-tight">
                                {t('common.tagline')}
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="flex items-center space-x-2 text-lg font-medium tracking-wide">
                        {navItems.map(item => {
                            const isActive = location.pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    to={item.href}
                                    className={`relative px-4 py-2 rounded-full transition-all duration-300 z-10 ${isActive
                                        ? 'font-bold'
                                        : 'opacity-80 hover:opacity-100'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-pill-assessment"
                                            className="absolute inset-0 nav-pill-active rounded-full -z-10"
                                            transition={{ type: "spring", duration: 0.5 }}
                                        />
                                    )}
                                    <span className="relative z-10">{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right side actions */}
                    <div className="flex items-center gap-4">
                        <LanguageSwitcher />
                        <button
                            onClick={toggleTheme}
                            className="nav-action-btn p-2 rounded-full"
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            <span className="material-icons text-xl">
                                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
                            </span>
                        </button>
                    </div>
                </div>
            </nav>
        );
    }

    return (
        <>
            <nav
                className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] md:w-[90%] max-w-7xl z-50 rounded-full transition-all duration-500 py-3 px-6 md:px-8 ${navBaseClasses}`}
            >
                <div className="noise-layer" />
                <div className="glass-shine-layer" />

                <div className="relative flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group logo-premium">
                        <img
                            src="/logo.png"
                            alt="Sattva Logo"
                            className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover shadow-sm ring-2 ring-white/30"
                        />
                        <div className="flex flex-col">
                            <span className="font-display italic text-2xl md:text-3xl font-bold tracking-wide leading-none drop-shadow-sm">
                                Sattva
                            </span>
                            <span className="text-xs font-medium tracking-wider opacity-80">
                                {t('common.tagline')}
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-2 text-lg font-medium tracking-wide">
                        {navItems.map(item => {
                            const isActive = location.pathname === item.href;
                            const isHovered = hoveredPath === item.href;

                            return (
                                <Link
                                    key={item.href}
                                    to={item.href}
                                    onMouseEnter={() => setHoveredPath(item.href)}
                                    onMouseLeave={() => setHoveredPath(null)}
                                    className={`relative px-4 py-2 rounded-full transition-all duration-300 z-10 ${isActive
                                        ? 'font-bold'
                                        : 'opacity-80 hover:opacity-100'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-pill"
                                            className="absolute inset-0 nav-pill-active rounded-full -z-10"
                                            transition={{ type: "spring", duration: 0.5 }}
                                        />
                                    )}

                                    {!isActive && isHovered && (
                                        <motion.div
                                            layoutId="hover-pill"
                                            className="absolute inset-0 bg-gray-900/8 dark:bg-white/12 rounded-full backdrop-blur-md border border-gray-400/20 dark:border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] -z-10"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                        />
                                    )}

                                    <span className="relative z-10">{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right side actions */}
                    <div className="flex items-center gap-3 md:gap-4">
                        {/* Theme toggle */}
                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            className="nav-action-btn p-2 rounded-full opacity-90 hover:opacity-100"
                        >
                            <span className="material-icons text-xl">
                                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
                            </span>
                        </button>

                        {/* Language Switcher */}
                        <LanguageSwitcher isHomePage={false} isScrolled={true} />

                        {/* User menu or Login button */}
                        {isAuthenticated && user ? (
                            <div className="relative hidden md:block">
                                <button
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="user-menu-premium flex items-center gap-2 px-3 py-1.5 rounded-full text-gray-800 dark:text-gray-100 shadow-sm"
                                >
                                    {user.picture ? (
                                        <img src={user.picture} alt={user.name} className="w-7 h-7 rounded-full" />
                                    ) : (
                                        <span className="material-icons text-lg">account_circle</span>
                                    )}
                                    <span className="text-sm font-medium max-w-24 truncate">{user.name.split(' ')[0]}</span>
                                    <span className="material-icons text-sm">{showUserMenu ? 'expand_less' : 'expand_more'}</span>
                                </button>

                                {/* Dropdown menu */}
                                <AnimatePresence>
                                    {showUserMenu && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute right-0 mt-3 w-60 bg-gradient-to-b from-white/95 to-white/85 dark:from-gray-900/95 dark:to-gray-900/85 backdrop-blur-[32px] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] border border-white/40 dark:border-gray-700/50 overflow-hidden z-50"
                                        >
                                            <div className="p-4 border-b border-gray-100 dark:border-gray-700/50">
                                                <p className="font-semibold text-gray-800 dark:text-white truncate">{user.name}</p>
                                                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                                            </div>
                                            <div className="p-2">
                                                <button
                                                    onClick={() => {
                                                        logout();
                                                        setShowUserMenu(false);
                                                        navigate('/');
                                                    }}
                                                    className="w-full flex items-center gap-3 px-4 py-3 text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors font-medium"
                                                >
                                                    <span className="material-icons text-lg">logout</span>
                                                    Sign Out
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="hidden md:inline-block px-6 py-2 rounded-full text-sm uppercase tracking-widest font-bold text-white nav-cta-premium"
                            >
                                {t('common.login')}
                            </Link>
                        )}

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden nav-action-btn p-2 rounded-full opacity-90"
                            aria-label="Toggle menu"
                        >
                            <span className="material-icons text-3xl">
                                {isMobileMenuOpen ? 'close' : 'menu'}
                            </span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop with blur */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-40 md:hidden"
                            style={{
                                background: 'rgba(0, 0, 0, 0.3)',
                                backdropFilter: 'blur(8px)',
                                WebkitBackdropFilter: 'blur(8px)'
                            }}
                            onClick={() => setIsMobileMenuOpen(false)}
                        />

                        {/* Floating Glass Menu Panel */}
                        <motion.div
                            initial={{ x: '110%', opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: '110%', opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 350, damping: 35 }}
                            className="fixed top-20 right-4 bottom-4 w-[85%] max-w-sm z-[60] md:hidden rounded-3xl overflow-hidden navbar-noise"
                            style={{
                                background: theme === 'dark'
                                    ? 'linear-gradient(145deg, rgba(30,41,59,0.95) 0%, rgba(15,23,42,0.98) 100%)'
                                    : 'linear-gradient(145deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.5) 100%)',
                                backdropFilter: 'blur(40px) saturate(200%)',
                                WebkitBackdropFilter: 'blur(40px) saturate(200%)',
                                border: theme === 'dark'
                                    ? '1px solid rgba(148,163,184,0.2)'
                                    : '1px solid rgba(255,255,255,0.5)',
                            }}
                        >
                            <div className="noise-layer" />
                            {/* Top shine effect */}
                            <div
                                className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
                                style={{
                                    background: theme === 'dark'
                                        ? 'linear-gradient(180deg, rgba(148,163,184,0.1) 0%, transparent 100%)'
                                        : 'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, transparent 100%)'
                                }}
                            />

                            {/* Content */}
                            <div className="relative h-full flex flex-col p-6">
                                {/* Header */}
                                <div className="flex justify-between items-center mb-6">
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-center gap-3 logo-premium"
                                    >
                                        <div
                                            className="w-12 h-12 rounded-2xl flex items-center justify-center overflow-hidden"
                                            style={{
                                                background: theme === 'dark'
                                                    ? 'linear-gradient(135deg, rgba(99,102,241,0.3) 0%, rgba(139,92,246,0.3) 100%)'
                                                    : 'linear-gradient(135deg, rgba(107,154,196,0.2) 0%, rgba(143,174,139,0.2) 100%)',
                                                border: theme === 'dark'
                                                    ? '1px solid rgba(148,163,184,0.3)'
                                                    : '1px solid rgba(255,255,255,0.5)',
                                            }}
                                        >
                                            <img
                                                src="/logo.png"
                                                alt="Sattva Logo"
                                                className="w-10 h-10 rounded-xl object-cover"
                                            />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className={`font-display italic text-2xl font-bold leading-none ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                                                Sattva
                                            </span>
                                            <span className={`text-xs font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                                                We Care Your Cure
                                            </span>
                                        </div>
                                    </motion.div>

                                    <motion.button
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="w-10 h-10 rounded-full flex items-center justify-center nav-action-btn"
                                    >
                                        <span className={`material-icons text-xl ${theme === 'dark' ? 'text-slate-300' : 'text-gray-600'}`}>close</span>
                                    </motion.button>
                                </div>

                                {/* Navigation Items */}
                                <div className="flex-1 flex flex-col space-y-2 mt-4">
                                    {navItems.map((item, index) => {
                                        const isActive = location.pathname === item.href;
                                        return (
                                            <motion.div
                                                key={item.href}
                                                initial={{ opacity: 0, x: 30 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.1 + index * 0.05 }}
                                            >
                                                <Link
                                                    to={item.href}
                                                    className={`relative block py-4 px-5 rounded-2xl text-lg font-semibold transition-all duration-300 group ${isActive ? 'nav-pill-active' : ''}`}
                                                    style={{
                                                        color: isActive
                                                            ? theme === 'dark' ? '#a5b4fc' : '#6B9AC4'
                                                            : theme === 'dark' ? '#cbd5e1' : '#374151'
                                                    }}
                                                >
                                                    <span className="flex items-center gap-3">
                                                        {isActive && (
                                                            <motion.span
                                                                layoutId="mobile-active-dot"
                                                                className="w-2 h-2 rounded-full bg-primary"
                                                                style={{ boxShadow: '0 0 8px rgba(107,154,196,0.6)' }}
                                                            />
                                                        )}
                                                        {item.label}
                                                    </span>
                                                </Link>
                                            </motion.div>
                                        );
                                    })}
                                </div>

                                {/* Divider */}
                                <div
                                    className="my-4 h-px"
                                    style={{
                                        background: theme === 'dark'
                                            ? 'linear-gradient(90deg, transparent 0%, rgba(148,163,184,0.2) 50%, transparent 100%)'
                                            : 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.1) 50%, transparent 100%)'
                                    }}
                                />

                                {/* Bottom section */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    {isAuthenticated && user ? (
                                        <div className="space-y-3">
                                            <div
                                                className="p-4 rounded-2xl user-menu-premium"
                                            >
                                                <div className="flex items-center gap-3">
                                                    {user.picture ? (
                                                        <img src={user.picture} alt={user.name} className={`w-12 h-12 rounded-full ring-2 ${theme === 'dark' ? 'ring-slate-500/50' : 'ring-white/50'}`} />
                                                    ) : (
                                                        <div
                                                            className="w-12 h-12 rounded-full flex items-center justify-center bg-primary/10"
                                                        >
                                                            <span className={`material-icons ${theme === 'dark' ? 'text-indigo-300' : 'text-primary'}`}>person</span>
                                                        </div>
                                                    )}
                                                    <div>
                                                        <p className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{user.name}</p>
                                                        <p className={`text-sm truncate max-w-[180px] ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>{user.email}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    logout();
                                                    setIsMobileMenuOpen(false);
                                                    navigate('/');
                                                }}
                                                className="w-full py-3 px-4 rounded-2xl text-base font-semibold text-red-500 flex items-center justify-center gap-2 transition-all duration-200"
                                                style={{
                                                    background: 'rgba(239,68,68,0.1)',
                                                    border: '1px solid rgba(239,68,68,0.2)'
                                                }}
                                            >
                                                <span className="material-icons text-lg">logout</span>
                                                Sign Out
                                            </button>
                                        </div>
                                    ) : (
                                        <Link
                                            to="/login"
                                            className="block w-full py-4 px-6 rounded-2xl text-lg font-bold text-white text-center nav-cta-premium"
                                        >
                                            {t('common.login')}
                                        </Link>
                                    )}
                                </motion.div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
