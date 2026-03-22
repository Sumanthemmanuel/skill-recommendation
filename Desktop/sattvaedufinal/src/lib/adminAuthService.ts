/**
 * Admin Authentication Service
 * 
 * Handles admin login flow with email verification and OTP (security key).
 * Only sumanthemmanuel2006@gmail.com is authorized as admin.
 */

export const ADMIN_EMAIL = 'sumanthemmanuel2006@gmail.com';
const ADMIN_SESSION_KEY = 'sattva-admin-session';

interface OTPResponse {
    success: boolean;
    hash: string;
    timestamp: number;
    message: string;
    _dev_otp?: string;
}

interface VerifyResponse {
    verified: boolean;
    sessionToken: string;
    message: string;
}

interface AdminSession {
    authenticated: boolean;
    sessionToken: string;
    loginTime: number;
}

/**
 * Check if the given email is the authorized admin email
 */
export function isAdminEmail(email: string): boolean {
    return email.toLowerCase().trim() === ADMIN_EMAIL;
}

// Dev-mode HMAC helper (mirrors the server-side implementation)
async function devHMAC(message: string, secret: string): Promise<string> {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
        'raw', encoder.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
    );
    const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
    return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('');
}

const DEV_SECRET = 'sattva-admin-secret-2026';

/**
 * Send OTP security key to admin email
 */
export async function sendAdminOTP(email: string): Promise<OTPResponse> {
    try {
        const response = await fetch('/api/send-admin-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email.toLowerCase().trim() }),
        });

        // If we get HTML back (404 from Vite), fall back to dev mode
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
            throw new Error('API not available');
        }

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to send security key');
        return data;
    } catch {
        // Dev-mode fallback: generate OTP client-side
        console.log('⚠️ API not available — using dev-mode OTP');
        const otp = String(Math.floor(100000 + Math.random() * 900000));
        const timestamp = Date.now();
        const hash = await devHMAC(`${otp}:${timestamp}`, DEV_SECRET);

        // Show OTP in console for dev testing
        console.log(`🔑 Dev Security Key: ${otp}`);
        alert(`[DEV MODE] Your security key is: ${otp}`);

        return { success: true, hash, timestamp, message: 'Security key generated (dev mode)' };
    }
}

/**
 * Verify the OTP security key
 */
export async function verifyAdminOTP(
    otp: string,
    hash: string,
    timestamp: number
): Promise<VerifyResponse> {
    try {
        const response = await fetch('/api/verify-admin-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ otp, hash, timestamp }),
        });

        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
            throw new Error('API not available');
        }

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Verification failed');

        if (data.verified && data.sessionToken) {
            const session: AdminSession = {
                authenticated: true,
                sessionToken: data.sessionToken,
                loginTime: Date.now(),
            };
            sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
        }

        return data;
    } catch (err) {
        // Dev-mode fallback: verify client-side
        const expectedHash = await devHMAC(`${otp}:${timestamp}`, DEV_SECRET);

        if (Date.now() - timestamp > 5 * 60 * 1000) {
            throw new Error('Security key has expired. Please request a new one.');
        }

        if (expectedHash !== hash) {
            throw new Error('Invalid security key. Please try again.');
        }

        const sessionToken = await devHMAC(`admin-session:${Date.now()}`, DEV_SECRET);
        const session: AdminSession = {
            authenticated: true,
            sessionToken,
            loginTime: Date.now(),
        };
        sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));

        return { verified: true, sessionToken, message: 'Admin access granted (dev mode)' };
    }
}

/**
 * Check if admin is currently authenticated via session
 */
export function isAdminAuthenticated(): boolean {
    try {
        const stored = sessionStorage.getItem(ADMIN_SESSION_KEY);
        if (!stored) return false;

        const session: AdminSession = JSON.parse(stored);

        // Session expires after 2 hours
        const TWO_HOURS = 2 * 60 * 60 * 1000;
        if (Date.now() - session.loginTime > TWO_HOURS) {
            sessionStorage.removeItem(ADMIN_SESSION_KEY);
            return false;
        }

        return session.authenticated;
    } catch {
        return false;
    }
}

/**
 * Logout admin - clear session
 */
export function adminLogout(): void {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
}
