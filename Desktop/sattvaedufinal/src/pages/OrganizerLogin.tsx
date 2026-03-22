import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import bgImage from '../assets/Whisk_8c703a135039b3cb0034f56a3b12515bdr.jpeg';
import {
    lookupAppointment,
    checkEmailRegistered,
    registerOrganizer,
    sendOrganizerOTP,
    verifyOrganizerOTP,
    saveOrganizerSession,
    type AppointmentInfo,
} from '../lib/organizerAuthService';

// ─── Doll types ──────────────────────────────────────────────────────────────
type DollExp = 'idle' | 'focus' | 'secret' | 'success' | 'error' | 'thinking';

// ─── Mickey Mouse-inspired Sattva Mascot ─────────────────────────────────────
function SattvaDoll({ exp }: { exp: DollExp }) {
    const isSecret = exp === 'secret';
    const isSuccess = exp === 'success';
    const isError = exp === 'error';
    const isThinking = exp === 'thinking';
    // pupil offset for side-glance
    const px = isThinking ? 3 : 0;

    return (
        <svg viewBox="0 0 140 175" className="w-36 h-44"
            style={{ filter: 'drop-shadow(0px 12px 32px rgba(0,0,0,0.55))' }}>

            {/* ── Mickey ears ── */}
            <circle cx="32" cy="35" r="26" fill="#1C1C1C" />
            <circle cx="108" cy="35" r="26" fill="#1C1C1C" />
            {/* ear sheen */}
            <circle cx="25" cy="27" r="8" fill="rgba(255,255,255,0.07)" />
            <circle cx="101" cy="27" r="8" fill="rgba(255,255,255,0.07)" />

            {/* ── Body / T-shirt ── */}
            {/* Arms — idle: hanging at sides */}
            {!isSecret && (
                <motion.g key="arms-idle"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}>
                    {/* Left arm */}
                    <ellipse cx="16" cy="138" rx="11" ry="20" fill="white"
                        stroke="#DDD" strokeWidth="1" transform="rotate(-8 16 138)" />
                    {/* Left hand (small glove ball) */}
                    <circle cx="11" cy="157" r="10" fill="white" stroke="#DDD" strokeWidth="1" />
                    {/* Right arm */}
                    <ellipse cx="124" cy="138" rx="11" ry="20" fill="white"
                        stroke="#DDD" strokeWidth="1" transform="rotate(8 124 138)" />
                    {/* Right hand (small glove ball) */}
                    <circle cx="129" cy="157" r="10" fill="white" stroke="#DDD" strokeWidth="1" />
                </motion.g>
            )}
            {/* Arms — secret: raised up covering eyes */}
            {isSecret && (
                <motion.g key="arms-raised"
                    initial={{ scaleY: 0, y: 30, opacity: 0 }}
                    animate={{ scaleY: 1, y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 16 }}>
                    {/* Left arm raised */}
                    <ellipse cx="19" cy="105" rx="11" ry="32" fill="white"
                        stroke="#DDD" strokeWidth="1" transform="rotate(25 19 105)" />
                    {/* Right arm raised */}
                    <ellipse cx="121" cy="105" rx="11" ry="32" fill="white"
                        stroke="#DDD" strokeWidth="1" transform="rotate(-25 121 105)" />
                </motion.g>
            )}
            <rect x="28" y="112" width="84" height="60" rx="18" fill="white" />
            {/* collar shadow */}
            <ellipse cx="70" cy="112" rx="16" ry="6" fill="#EBEBEB" />
            {/* SATTVA wordmark */}
            <text x="70" y="130" textAnchor="middle" fontSize="8.5" fontWeight="bold"
                fill="#2D7A3A" fontFamily="Arial,sans-serif" letterSpacing="1">SATTVA</text>
            {/* Logo circle */}
            <circle cx="70" cy="150" r="14" fill="none" stroke="#6EBF71" strokeWidth="1.8" />
            {/* Lotus petals — simplified */}
            <ellipse cx="70" cy="153" rx="4" ry="9" fill="#6EBF71" opacity="0.85" />
            <ellipse cx="63" cy="154" rx="3.5" ry="7.5" fill="#4A9990" opacity="0.75"
                transform="rotate(-28 63 154)" />
            <ellipse cx="77" cy="154" rx="3.5" ry="7.5" fill="#4A9990" opacity="0.75"
                transform="rotate(28 77 154)" />
            <ellipse cx="58" cy="155" rx="3" ry="6" fill="#3B8074" opacity="0.6"
                transform="rotate(-52 58 155)" />
            <ellipse cx="82" cy="155" rx="3" ry="6" fill="#3B8074" opacity="0.6"
                transform="rotate(52 82 155)" />
            {/* stem */}
            <line x1="70" y1="155" x2="70" y2="163" stroke="#4A9990" strokeWidth="1.5"
                strokeLinecap="round" />
            {/* tagline */}
            <text x="70" y="171" textAnchor="middle" fontSize="3.8" fill="#AAA"
                fontFamily="Arial,sans-serif">WE CARE YOUR CURE</text>

            {/* ── Face ── */}
            <circle cx="70" cy="78" r="45" fill="#FFF6EC" />
            {/* face rim */}
            <circle cx="70" cy="78" r="45" fill="none" stroke="#EBD9C0" strokeWidth="1" />

            {/* ── Cheeks ── */}
            <ellipse cx="44" cy="90" rx="13" ry="8" fill="#F4A2A2" opacity="0.45" />
            <ellipse cx="96" cy="90" rx="13" ry="8" fill="#F4A2A2" opacity="0.45" />

            {/* ══ EYES ══════════════════════════════════════════════════════ */}

            {/* — Open eyes (idle / focus / thinking) — */}
            {!isSecret && !isSuccess && !isError && (
                <motion.g key="open" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ duration: 0.18 }}>
                    {/* left sclera */}
                    <ellipse cx="53" cy="75" rx="12" ry="13" fill="white" />
                    {/* left iris */}
                    <circle cx="53" cy="76" r="8.5" fill="#3D2010" />
                    {/* left pupil */}
                    <circle cx={53 + px} cy="75" r="5" fill="#0A0300" />
                    {/* left shine */}
                    <circle cx={56 + px} cy="71" r="2.5" fill="white" />
                    <circle cx={52 + px} cy="73" r="1.2" fill="rgba(255,255,255,0.5)" />
                    {/* left top lash */}
                    <path d="M 41 68 Q 53 60 65 68" fill="#1C1C1C" />

                    {/* right sclera */}
                    <ellipse cx="87" cy="75" rx="12" ry="13" fill="white" />
                    {/* right iris */}
                    <circle cx="87" cy="76" r="8.5" fill="#3D2010" />
                    {/* right pupil */}
                    <circle cx={87 + px} cy="75" r="5" fill="#0A0300" />
                    {/* right shine */}
                    <circle cx={90 + px} cy="71" r="2.5" fill="white" />
                    <circle cx={86 + px} cy="73" r="1.2" fill="rgba(255,255,255,0.5)" />
                    {/* right top lash */}
                    <path d="M 75 68 Q 87 60 99 68" fill="#1C1C1C" />
                </motion.g>
            )}

            {/* — Error eyes (worried) — */}
            {isError && (
                <motion.g key="error-eyes" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ duration: 0.18 }}>
                    <ellipse cx="53" cy="75" rx="12" ry="13" fill="white" />
                    <circle cx="53" cy="76" r="8.5" fill="#3D2010" />
                    <circle cx="53" cy="75" r="5" fill="#0A0300" />
                    <circle cx="56" cy="71" r="2.5" fill="white" />
                    {/* worried inner brows */}
                    <path d="M 41 64 Q 52 70 63 64" fill="none" stroke="#1C1C1C"
                        strokeWidth="3" strokeLinecap="round" />
                    <path d="M 41 63 Q 53 58 65 63" fill="#1C1C1C" />

                    <ellipse cx="87" cy="75" rx="12" ry="13" fill="white" />
                    <circle cx="87" cy="76" r="8.5" fill="#3D2010" />
                    <circle cx="87" cy="75" r="5" fill="#0A0300" />
                    <circle cx="90" cy="71" r="2.5" fill="white" />
                    <path d="M 77 64 Q 88 70 99 64" fill="none" stroke="#1C1C1C"
                        strokeWidth="3" strokeLinecap="round" />
                    <path d="M 75 63 Q 87 58 99 63" fill="#1C1C1C" />
                    {/* sweat drop */}
                    <ellipse cx="106" cy="60" rx="3.5" ry="5" fill="#87CEEB" opacity="0.9" />
                    <circle cx="106" cy="56" r="1.8" fill="#87CEEB" opacity="0.9" />
                </motion.g>
            )}

            {/* — Success eyes (happy UwU arcs) — */}
            {isSuccess && (
                <motion.g key="success" initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }} transition={{ duration: 0.3 }}>
                    <path d="M 41 76 Q 53 60 65 76" stroke="#1C1C1C" strokeWidth="4"
                        fill="#FFF6EC" strokeLinecap="round" />
                    <path d="M 41 71 Q 53 61 65 71" fill="#1C1C1C" />
                    <path d="M 75 76 Q 87 60 99 76" stroke="#1C1C1C" strokeWidth="4"
                        fill="#FFF6EC" strokeLinecap="round" />
                    <path d="M 75 71 Q 87 61 99 71" fill="#1C1C1C" />
                    {/* star sparkles */}
                    <text x="26" y="63" fontSize="13">✨</text>
                    <text x="103" y="63" fontSize="13">✨</text>
                </motion.g>
            )}

            {/* ══ NOSE ══════════════════════════════════════════════════════ */}
            {!isSecret && (
                <ellipse cx="70" cy="92" rx="8" ry="5.5" fill="#1C1C1C" />
            )}

            {/* ══ MOUTH ═════════════════════════════════════════════════════ */}
            {/* idle / focus / thinking — simple Mickey D-smile */}
            {!isError && !isSuccess && !isSecret && (
                <motion.path key="m-idle"
                    d="M 55 100 Q 70 116 85 100"
                    fill="#1C1C1C" stroke="#1C1C1C" strokeWidth="1"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ duration: 0.35 }}
                />
            )}
            {/* smile fill (teeth) */}
            {!isError && !isSuccess && !isSecret && (
                <path d="M 58 101 Q 70 112 82 101" fill="white" opacity="0.9" />
            )}
            {/* error — frown */}
            {isError && (
                <motion.path key="m-sad"
                    d="M 57 108 Q 70 98 83 108"
                    fill="none" stroke="#1C1C1C" strokeWidth="3" strokeLinecap="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3 }}
                />
            )}
            {/* success — big grin */}
            {isSuccess && (
                <motion.g key="m-happy" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <path d="M 50 98 Q 70 122 90 98" fill="#1C1C1C" />
                    <path d="M 54 99 Q 70 116 86 99" fill="white" opacity="0.92" />
                </motion.g>
            )}
            {/* secret — surprised O */}
            {isSecret && (
                <motion.ellipse key="m-secret"
                    cx="70" cy="100" rx="7" ry="6"
                    fill="#1C1C1C"
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 280 }}
                />
            )}

            {/* ══ WHITE GLOVES COVERING EYES (secret/OTP mode) ═══════════ */}
            {isSecret && (
                <motion.g key="gloves"
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 16 }}>

                    {/* Left glove body */}
                    <ellipse cx="52" cy="74" rx="18" ry="14" fill="white"
                        transform="rotate(-12 52 74)" />
                    <ellipse cx="52" cy="74" rx="18" ry="14" fill="none"
                        stroke="#DDD" strokeWidth="1" transform="rotate(-12 52 74)" />
                    {/* left fingers */}
                    <ellipse cx="34" cy="64" rx="5" ry="8" fill="white"
                        transform="rotate(-30 34 64)" />
                    <ellipse cx="40" cy="58" rx="5" ry="8" fill="white"
                        transform="rotate(-14 40 58)" />
                    <ellipse cx="48" cy="55" rx="5" ry="8" fill="white"
                        transform="rotate(2 48 55)" />
                    <ellipse cx="56" cy="56" rx="5" ry="8" fill="white"
                        transform="rotate(16 56 56)" />
                    {/* glove creases */}
                    <path d="M 37 70 Q 52 62 65 70" fill="none" stroke="#DDD"
                        strokeWidth="1.2" strokeLinecap="round" />
                    <path d="M 38 74 Q 52 67 64 74" fill="none" stroke="#DDD"
                        strokeWidth="0.8" strokeLinecap="round" />

                    {/* Right glove body */}
                    <ellipse cx="88" cy="74" rx="18" ry="14" fill="white"
                        transform="rotate(12 88 74)" />
                    <ellipse cx="88" cy="74" rx="18" ry="14" fill="none"
                        stroke="#DDD" strokeWidth="1" transform="rotate(12 88 74)" />
                    {/* right fingers */}
                    <ellipse cx="84" cy="55" rx="5" ry="8" fill="white"
                        transform="rotate(-16 84 55)" />
                    <ellipse cx="92" cy="55" rx="5" ry="8" fill="white"
                        transform="rotate(-2 92 55)" />
                    <ellipse cx="100" cy="58" rx="5" ry="8" fill="white"
                        transform="rotate(14 100 58)" />
                    <ellipse cx="106" cy="64" rx="5" ry="8" fill="white"
                        transform="rotate(30 106 64)" />
                    {/* glove creases */}
                    <path d="M 76 70 Q 88 62 103 70" fill="none" stroke="#DDD"
                        strokeWidth="1.2" strokeLinecap="round" />
                    <path d="M 76 74 Q 88 67 102 74" fill="none" stroke="#DDD"
                        strokeWidth="0.8" strokeLinecap="round" />

                    {/* Cheeky peek eye between gloves */}
                    <ellipse cx="70" cy="77" rx="6" ry="4.5" fill="white" />
                    <circle cx="70" cy="77.5" r="3" fill="#3D2010" />
                    <circle cx="71.5" cy="76" r="1.3" fill="white" />
                </motion.g>
            )}
        </svg>
    );
}

// ─── Placeholder colour constants (still used in no-op below) ────────────────
const SKIN = '#FDDBB4';
const SKIN_D = '#E8C89A';
const HAIR = '#7B4022';
const IRIS = '#4A2010';
const CHEEK = '#F4A2A2';
const GREEN = '#6EBF71';
const LIPS = '#D4816A';
// Suppress unused-variable lint (these were used in the old doll, kept for safety)
void SKIN; void SKIN_D; void HAIR; void IRIS; void CHEEK; void GREEN; void LIPS;

// ─── OTP Inputs ───────────────────────────────────────────────────────────────
type Tab = 'login' | 'register';
type RegisterStep = 'ref' | 'email' | 'otp';
type LoginStep = 'email' | 'otp';
const OTP_SECONDS = 300;

function OtpInputs({
    value, onChange, onComplete, onFocused,
}: {
    value: string[];
    onChange: (v: string[]) => void;
    onComplete: (code: string) => void;
    onFocused?: (f: boolean) => void;
}) {
    const refs = useRef<(HTMLInputElement | null)[]>([]);
    const handleChange = (i: number, char: string) => {
        if (!/^\d?$/.test(char)) return;
        const next = [...value]; next[i] = char; onChange(next);
        if (char && i < 5) refs.current[i + 1]?.focus();
        if (next.every(d => d) && next.join('').length === 6) onComplete(next.join(''));
    };
    const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !value[i] && i > 0) refs.current[i - 1]?.focus();
    };
    return (
        <div className="flex gap-2 justify-center">
            {value.map((digit, i) => (
                <input key={i} ref={el => { refs.current[i] = el; }}
                    type="text" inputMode="numeric" maxLength={1} value={digit}
                    onChange={e => handleChange(i, e.target.value)}
                    onKeyDown={e => handleKeyDown(i, e)}
                    onFocus={() => onFocused?.(true)}
                    onBlur={() => onFocused?.(false)}
                    className="w-12 h-14 text-center text-xl font-bold text-white bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all"
                />
            ))}
        </div>
    );
}

function Countdown({ seconds, onExpire }: { seconds: number; onExpire: () => void }) {
    const [left, setLeft] = useState(seconds);
    useEffect(() => {
        if (left <= 0) { onExpire(); return; }
        const t = setTimeout(() => setLeft(l => l - 1), 1000);
        return () => clearTimeout(t);
    }, [left, onExpire]);
    const m = String(Math.floor(left / 60)).padStart(2, '0');
    const s = String(left % 60).padStart(2, '0');
    return <span className={`font-mono text-xs ${left <= 60 ? 'text-red-300' : 'text-white/60'}`}>{m}:{s}</span>;
}

function ErrorMsg({ msg }: { msg: string }) {
    return (
        <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-3 py-2.5 bg-red-500/15 border border-red-400/25 rounded-xl text-red-300 text-[13px]">
            <span className="material-icons text-sm">error_outline</span>{msg}
        </motion.div>
    );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function OrganizerLogin() {
    const navigate = useNavigate();

    const [tab, setTab] = useState<Tab>('login');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [dollExp, setDollExp] = useState<DollExp>('idle');

    // Register state
    const [regStep, setRegStep] = useState<RegisterStep>('ref');
    const [refId, setRefId] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [appointment, setAppointment] = useState<AppointmentInfo | null>(null);
    const [regOtp, setRegOtp] = useState(['', '', '', '', '', '']);
    const [regOtpData, setRegOtpData] = useState<{ hash: string; timestamp: number } | null>(null);
    const [regOtpExpired, setRegOtpExpired] = useState(false);

    // Login state
    const [loginStep, setLoginStep] = useState<LoginStep>('email');
    const [loginEmail, setLoginEmail] = useState('');
    const [loginOtp, setLoginOtp] = useState(['', '', '', '', '', '']);
    const [loginOtpData, setLoginOtpData] = useState<{ hash: string; timestamp: number } | null>(null);
    const [loginOtpExpired, setLoginOtpExpired] = useState(false);
    const [loginAccount, setLoginAccount] = useState<Awaited<ReturnType<typeof checkEmailRegistered>>>(null);

    const [showSuccess, setShowSuccess] = useState(false);

    // sync doll to error
    useEffect(() => {
        if (error) setDollExp('error');
    }, [error]);

    const clearError = () => setError('');

    function switchTab(t: Tab) {
        setTab(t); setError('');
        setRegStep('ref'); setLoginStep('email'); setDollExp('idle');
    }

    // ── Register handlers ────────────────────────────────────────────────────
    const handleValidateRef = (e: React.FormEvent) => {
        e.preventDefault(); clearError();
        const found = lookupAppointment(refId.trim());
        if (!found) { setError('This Appointment Reference ID is not in our records.'); return; }
        setAppointment(found); setRegStep('email'); setDollExp('focus');
    };

    const handleRegisterEmail = async (e: React.FormEvent) => {
        e.preventDefault(); clearError();
        if (!regEmail.trim() || !regEmail.includes('@')) { setError('Please enter a valid email address.'); return; }
        setIsLoading(true);
        try {
            const existing = await checkEmailRegistered(regEmail.trim());
            if (existing) { setError('This email is already registered. Use the Login tab.'); return; }
            const data = await sendOrganizerOTP(regEmail.trim(), true, appointment!.refId);
            setRegOtpData(data); setRegOtpExpired(false); setRegStep('otp'); setDollExp('thinking');
        } catch (err: unknown) { setError((err as Error).message || 'Failed to send OTP.'); }
        finally { setIsLoading(false); }
    };

    const handleVerifyRegOtp = async (code?: string) => {
        const otp = code || regOtp.join('');
        if (otp.length !== 6 || !regOtpData || !appointment) return;
        clearError(); setIsLoading(true);
        try {
            const { sessionToken } = await verifyOrganizerOTP(otp, regOtpData.hash, regOtpData.timestamp);
            await registerOrganizer(appointment, regEmail.trim());
            saveOrganizerSession({ email: regEmail.trim(), name: appointment.name, role: appointment.role, department: appointment.department, orderNumber: appointment.orderNumber, emoji: appointment.emoji, color: appointment.color }, sessionToken);
            setDollExp('success'); setShowSuccess(true);
            setTimeout(() => navigate('/organizer-dashboard', { replace: true }), 1800);
        } catch (err: unknown) { setError((err as Error).message || 'Invalid OTP.'); setRegOtp(['', '', '', '', '', '']); }
        finally { setIsLoading(false); }
    };

    // ── Login handlers ───────────────────────────────────────────────────────
    const handleLoginEmail = async (e: React.FormEvent) => {
        e.preventDefault(); clearError();
        if (!loginEmail.trim() || !loginEmail.includes('@')) { setError('Please enter a valid email address.'); return; }
        setIsLoading(true);
        try {
            const account = await checkEmailRegistered(loginEmail.trim());
            if (!account) { setError('This email is not registered. Please register first.'); return; }
            setLoginAccount(account);
            const data = await sendOrganizerOTP(loginEmail.trim(), false);
            setLoginOtpData(data); setLoginOtpExpired(false); setLoginStep('otp'); setDollExp('thinking');
        } catch (err: unknown) { setError((err as Error).message || 'Failed to send OTP.'); }
        finally { setIsLoading(false); }
    };

    const handleVerifyLoginOtp = async (code?: string) => {
        const otp = code || loginOtp.join('');
        if (otp.length !== 6 || !loginOtpData || !loginAccount) return;
        clearError(); setIsLoading(true);
        try {
            const { sessionToken } = await verifyOrganizerOTP(otp, loginOtpData.hash, loginOtpData.timestamp);
            saveOrganizerSession({ email: loginAccount.email, name: loginAccount.name, role: loginAccount.role, department: loginAccount.department, orderNumber: loginAccount.orderNumber, emoji: loginAccount.emoji, color: loginAccount.color }, sessionToken);
            setDollExp('success'); setShowSuccess(true);
            setTimeout(() => navigate('/organizer-dashboard', { replace: true }), 1800);
        } catch (err: unknown) { setError((err as Error).message || 'Invalid OTP.'); setLoginOtp(['', '', '', '', '', '']); }
        finally { setIsLoading(false); }
    };

    // ── Success full-screen ──────────────────────────────────────────────────
    if (showSuccess) {
        return (
            <div className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: `url(${bgImage})` }}>
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 110 }} className="relative z-10 text-center flex flex-col items-center">
                    <SattvaDoll exp="success" />
                    <h2 className="text-4xl font-bold text-white mt-4 mb-2">Welcome aboard! 🎉</h2>
                    <p className="text-white/60">Entering your dashboard...</p>
                </motion.div>
            </div>
        );
    }

    // ── Main render ──────────────────────────────────────────────────────────
    return (
        <div className="min-h-screen bg-cover bg-center flex items-center justify-center px-4 relative" style={{ backgroundImage: `url(${bgImage})` }}>
            <div className="absolute inset-0 bg-black/40" />
            {/* Glow accents */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl" />
            </div>

            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="relative z-10 w-full max-w-[460px]">

                {/* ── Doll floating above card ── */}
                <motion.div
                    className="flex justify-center relative z-20"
                    style={{ marginBottom: '-52px' }}
                    animate={{ y: dollExp === 'success' ? -10 : [0, -7, 0] }}
                    transition={dollExp === 'success'
                        ? { type: 'spring', stiffness: 200 }
                        : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
                    }
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={dollExp}
                            initial={{ scale: 0.9, opacity: 0.7 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                        >
                            <SattvaDoll exp={dollExp} />
                        </motion.div>
                    </AnimatePresence>
                </motion.div>

                {/* ── Card ── */}
                <div className="bg-white/[0.12] backdrop-blur-2xl rounded-3xl border border-white/25 shadow-[0_8px_60px_rgba(0,0,0,0.55)]">
                    {/* Top accent */}
                    <div className="h-[3px] bg-gradient-to-r from-teal-400 via-white/50 to-teal-400 rounded-t-3xl" />

                    {/* Header */}
                    <div className="px-10 pt-16 pb-5 text-center border-b border-white/10">
                        <p className="text-white/50 text-[10px] uppercase tracking-[0.35em] font-semibold mb-1">
                            Sattva Student-Led Movement
                        </p>
                        <h1 className="text-2xl font-bold text-white">Organizer Portal</h1>
                    </div>

                    {/* Tab switcher */}
                    <div className="flex mx-8 mt-5 mb-1 gap-2">
                        {(['login', 'register'] as Tab[]).map(t => (
                            <button key={t} onClick={() => switchTab(t)}
                                className={`flex-1 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200 capitalize ${tab === t ? 'bg-white/20 text-white border border-white/30' : 'text-white/40 hover:text-white/70 hover:bg-white/[0.05]'}`}>
                                {t === 'login' ? '🔑 Login' : '📝 Register'}
                            </button>
                        ))}
                    </div>

                    {/* Forms */}
                    <div className="px-8 pb-8 pt-4">
                        <AnimatePresence mode="wait">

                            {/* ══ LOGIN ══ */}
                            {tab === 'login' && (
                                <motion.div key="login" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.2 }}>
                                    <AnimatePresence mode="wait">
                                        {loginStep === 'email' && (
                                            <motion.form key="lemail" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} onSubmit={handleLoginEmail} className="space-y-4">
                                                <p className="text-white/55 text-[13px] text-center mb-3">Enter your registered email to receive an OTP</p>
                                                <div>
                                                    <label className="block text-[11px] text-white/50 uppercase tracking-wider font-semibold mb-2">Email Address</label>
                                                    <div className="relative">
                                                        <span className="material-icons absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 text-[18px]">email</span>
                                                        <input type="email" value={loginEmail}
                                                            onChange={e => { setLoginEmail(e.target.value); clearError(); }}
                                                            onFocus={() => setDollExp('focus')}
                                                            onBlur={() => { if (!error) setDollExp('idle'); }}
                                                            placeholder="your@email.com" autoFocus
                                                            className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all text-[15px]" />
                                                    </div>
                                                </div>
                                                {error && <ErrorMsg msg={error} />}
                                                <button type="submit" disabled={isLoading || !loginEmail}
                                                    className="w-full py-3.5 bg-white/20 border border-white/30 hover:bg-white/30 text-white font-bold rounded-xl transition-all text-[14px] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                                    {isLoading ? <><span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> Checking...</> : <><span className="material-icons text-[18px]">send</span> Send OTP</>}
                                                </button>
                                            </motion.form>
                                        )}
                                        {loginStep === 'otp' && (
                                            <motion.div key="lotp" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
                                                <div className="text-center">
                                                    <p className="text-white/50 text-[12px]">Code sent to</p>
                                                    <p className="text-white font-semibold">{loginEmail}</p>
                                                </div>
                                                <OtpInputs value={loginOtp} onChange={setLoginOtp} onComplete={handleVerifyLoginOtp}
                                                    onFocused={f => { if (!error) setDollExp(f ? 'secret' : 'thinking'); }} />
                                                <div className="flex items-center justify-between text-[12px]">
                                                    <button onClick={() => { setLoginStep('email'); clearError(); setLoginOtp(['', '', '', '', '', '']); setDollExp('idle'); }}
                                                        className="flex items-center gap-1 text-white/40 hover:text-white/70 transition-colors">
                                                        <span className="material-icons text-[14px]">arrow_back</span> Back
                                                    </button>
                                                    {!loginOtpExpired
                                                        ? <Countdown seconds={OTP_SECONDS} onExpire={() => setLoginOtpExpired(true)} />
                                                        : <button onClick={async () => { clearError(); setLoginOtp(['', '', '', '', '', '']); setLoginOtpExpired(false); const d = await sendOrganizerOTP(loginEmail, false); setLoginOtpData(d); }} className="text-teal-300 hover:text-white transition-colors text-xs">Resend OTP</button>}
                                                </div>
                                                {error && <ErrorMsg msg={error} />}
                                                <button onClick={() => handleVerifyLoginOtp()} disabled={isLoading || loginOtp.join('').length !== 6}
                                                    className="w-full py-3.5 bg-white/20 border border-white/30 hover:bg-white/30 text-white font-bold rounded-xl transition-all text-[14px] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                                    {isLoading ? <><span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> Verifying...</> : <><span className="material-icons text-[18px]">verified_user</span> Verify & Login</>}
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            )}

                            {/* ══ REGISTER ══ */}
                            {tab === 'register' && (
                                <motion.div key="register" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }}>
                                    {/* Progress */}
                                    <div className="flex items-center justify-center gap-2 mb-5">
                                        {(['ref', 'email', 'otp'] as RegisterStep[]).map((s, i) => {
                                            const steps: RegisterStep[] = ['ref', 'email', 'otp'];
                                            const past = steps.indexOf(regStep) > i;
                                            const active = regStep === s;
                                            return (
                                                <div key={s} className="flex items-center gap-2">
                                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold border transition-all ${active ? 'bg-white text-gray-900 border-white' : past ? 'bg-teal-400/30 border-teal-400/50 text-teal-300' : 'bg-white/10 border-white/20 text-white/40'}`}>
                                                        {past ? <span className="material-icons text-[12px]">check</span> : i + 1}
                                                    </div>
                                                    {i < 2 && <div className="w-8 h-px bg-white/20" />}
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <AnimatePresence mode="wait">
                                        {regStep === 'ref' && (
                                            <motion.form key="rref" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} onSubmit={handleValidateRef} className="space-y-4">
                                                <p className="text-white/55 text-[13px] text-center mb-3">Enter the Appointment Ref ID from your official letter</p>
                                                <div>
                                                    <label className="block text-[11px] text-white/50 uppercase tracking-wider font-semibold mb-2">Appointment Ref ID</label>
                                                    <div className="relative">
                                                        <span className="material-icons absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 text-[18px]">badge</span>
                                                        <input type="text" value={refId} onChange={e => { setRefId(e.target.value.toUpperCase()); clearError(); }}
                                                            onFocus={() => setDollExp('focus')} onBlur={() => { if (!error) setDollExp('idle'); }}
                                                            placeholder="SATTVA/APPT/2024/00X" autoFocus
                                                            className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all text-[14px] font-mono" />
                                                    </div>
                                                </div>
                                                {error && <ErrorMsg msg={error} />}
                                                <button type="submit" disabled={!refId.trim()}
                                                    className="w-full py-3.5 bg-white/20 border border-white/30 hover:bg-white/30 text-white font-bold rounded-xl transition-all text-[14px] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                                    <span className="material-icons text-[18px]">verified</span> Validate ID
                                                </button>
                                            </motion.form>
                                        )}
                                        {regStep === 'email' && appointment && (
                                            <motion.form key="remail" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} onSubmit={handleRegisterEmail} className="space-y-4">
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.85 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white/10 border border-white/20 text-center"
                                                >
                                                    {/* Photo avatar */}
                                                    <div className="relative">
                                                        <img
                                                            src={appointment.photo}
                                                            alt={appointment.name}
                                                            className="w-20 h-20 rounded-full object-cover border-2 border-white/30 shadow-lg"
                                                        />
                                                        <div className={`absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-br ${appointment.color} flex items-center justify-center text-xs shadow-md`}>
                                                            {appointment.emoji}
                                                        </div>
                                                        {/* verified tick */}
                                                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-teal-400 rounded-full flex items-center justify-center shadow">
                                                            <span className="material-icons text-white text-[11px]">check</span>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <p className="text-white font-bold text-[15px]">{appointment.name}</p>
                                                        <p className="text-white/60 text-[11px] leading-tight mt-0.5">{appointment.role}</p>
                                                        <p className="text-teal-300/80 text-[10px] mt-1 font-mono">{appointment.refId}</p>
                                                    </div>
                                                </motion.div>
                                                <div>
                                                    <label className="block text-[11px] text-white/50 uppercase tracking-wider font-semibold mb-2">Your Email</label>
                                                    <div className="relative">
                                                        <span className="material-icons absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 text-[18px]">email</span>
                                                        <input type="email" value={regEmail} onChange={e => { setRegEmail(e.target.value); clearError(); }}
                                                            onFocus={() => setDollExp('focus')} onBlur={() => { if (!error) setDollExp('idle'); }}
                                                            placeholder="your@email.com" autoFocus
                                                            className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all text-[15px]" />
                                                    </div>
                                                </div>
                                                {error && <ErrorMsg msg={error} />}
                                                <div className="flex gap-2">
                                                    <button type="button" onClick={() => { setRegStep('ref'); clearError(); setAppointment(null); setDollExp('idle'); }}
                                                        className="py-3 px-4 bg-white/10 border border-white/20 text-white/70 rounded-xl hover:bg-white/20 transition-all">
                                                        <span className="material-icons text-[16px]">arrow_back</span>
                                                    </button>
                                                    <button type="submit" disabled={isLoading || !regEmail}
                                                        className="flex-1 py-3 bg-white/20 border border-white/30 hover:bg-white/30 text-white font-bold rounded-xl transition-all text-[14px] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                                        {isLoading ? <><span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> Sending...</> : <><span className="material-icons text-[18px]">send</span> Send OTP</>}
                                                    </button>
                                                </div>
                                            </motion.form>
                                        )}
                                        {regStep === 'otp' && (
                                            <motion.div key="rotp" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
                                                <div className="text-center">
                                                    <p className="text-white/50 text-[12px]">Verification code sent to</p>
                                                    <p className="text-white font-semibold">{regEmail}</p>
                                                </div>
                                                <OtpInputs value={regOtp} onChange={setRegOtp} onComplete={handleVerifyRegOtp}
                                                    onFocused={f => { if (!error) setDollExp(f ? 'secret' : 'thinking'); }} />
                                                <div className="flex items-center justify-between text-[12px]">
                                                    <button onClick={() => { setRegStep('email'); clearError(); setRegOtp(['', '', '', '', '', '']); setDollExp('focus'); }}
                                                        className="flex items-center gap-1 text-white/40 hover:text-white/70 transition-colors">
                                                        <span className="material-icons text-[14px]">arrow_back</span> Back
                                                    </button>
                                                    {!regOtpExpired
                                                        ? <Countdown seconds={OTP_SECONDS} onExpire={() => setRegOtpExpired(true)} />
                                                        : <button onClick={async () => { clearError(); setRegOtp(['', '', '', '', '', '']); setRegOtpExpired(false); const d = await sendOrganizerOTP(regEmail, true, appointment?.refId); setRegOtpData(d); }} className="text-teal-300 hover:text-white transition-colors text-xs">Resend OTP</button>}
                                                </div>
                                                {error && <ErrorMsg msg={error} />}
                                                <button onClick={() => handleVerifyRegOtp()} disabled={isLoading || regOtp.join('').length !== 6}
                                                    className="w-full py-3.5 bg-white/20 border border-white/30 hover:bg-white/30 text-white font-bold rounded-xl transition-all text-[14px] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                                    {isLoading ? <><span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> Creating Account...</> : <><span className="material-icons text-[18px]">how_to_reg</span> Verify & Create Account</>}
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Footer links */}
                        <div className="mt-6 pt-5 border-t border-white/[0.12] flex items-center justify-between">
                            <Link to="/" className="flex items-center gap-1.5 text-white/35 hover:text-white/70 text-[12px] transition-colors">
                                <span className="material-icons text-[14px]">home</span> Home
                            </Link>
                            <Link to="/team-admin" className="flex items-center gap-1.5 text-white/35 hover:text-white/70 text-[12px] transition-colors">
                                <span className="material-icons text-[14px]">admin_panel_settings</span> Admin Portal
                            </Link>
                        </div>
                    </div>
                </div>
                <p className="text-center text-white/25 text-[11px] mt-5">© 2026 Sattva Student-Led Movement</p>
            </motion.div>
        </div>
    );
}
