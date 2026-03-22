/**
 * Organizer Authentication Service (v2)
 *
 * Registration flow: validate appointment ref ID → collect email → OTP → save to Firestore
 * Login flow: email → OTP → session
 */

import { db } from './firebase';
import {
    collection,
    addDoc,
    query,
    where,
    getDocs,
    Timestamp,
} from 'firebase/firestore';

// ─── Team member photo imports ───────────────────────────────────────────────
import photo001 from '../assets/team-lead.jpeg';
import photo002 from '../assets/dodda.jpeg';
import photo003 from '../assets/research-lead.jpeg';
import photo004 from '../assets/leaga-lead.jpeg';
import photo005 from '../assets/outreach-lead.jpeg';


const ORGANIZER_SESSION_KEY = 'sattva-organizer-session';

// ─── Appointment Data ───────────────────────────────────────────────────────

export interface AppointmentInfo {
    refId: string;
    name: string;
    role: string;
    department: string;
    orderNumber: string;
    emoji: string;
    color: string;
    photo: string;
}

export const KNOWN_APPOINTMENTS: AppointmentInfo[] = [
    {
        refId: 'SATTVA/APPT/2024/001',
        name: 'Sumanth Emmanuel',
        role: 'Founder & Team Lead',
        department: 'Executive Leadership',
        orderNumber: 'SATTVA/APPT/2024/001',
        emoji: '🌿',
        color: 'from-emerald-500 to-teal-600',
        photo: photo001,
    },
    {
        refId: 'SATTVA/APPT/2024/002',
        name: 'Doddana Gouda Bavital',
        role: 'Co-founder & Club and Content Head',
        department: 'Content & Community',
        orderNumber: 'SATTVA/APPT/2024/002',
        emoji: '📢',
        color: 'from-sky-500 to-blue-600',
        photo: photo002,
    },
    {
        refId: 'SATTVA/APPT/2024/003',
        name: 'Sumant Nilavani',
        role: 'Co-founder & Research Head',
        department: 'Research & Development',
        orderNumber: 'SATTVA/APPT/2024/003',
        emoji: '🔬',
        color: 'from-violet-500 to-purple-600',
        photo: photo003,
    },
    {
        refId: 'SATTVA/APPT/2024/004',
        name: 'Sunilkumar S Danawade',
        role: 'Co-founder & Legal Head',
        department: 'Legal & Compliance',
        orderNumber: 'SATTVA/APPT/2024/004',
        emoji: '⚖️',
        color: 'from-amber-500 to-orange-600',
        photo: photo004,
    },
    {
        refId: 'SATTVA/APPT/2024/005',
        name: 'Rajkumar',
        role: 'Co-founder & Cultural and Outreach Head',
        department: 'Cultural Affairs & Outreach',
        orderNumber: 'SATTVA/APPT/2024/005',
        emoji: '🎭',
        color: 'from-rose-500 to-pink-600',
        photo: photo005,
    },
];

/**
 * Validate a ref ID client-side against the known list.
 */
export function lookupAppointment(refId: string): AppointmentInfo | null {
    return KNOWN_APPOINTMENTS.find(
        a => a.refId.toUpperCase() === refId.trim().toUpperCase()
    ) ?? null;
}

// ─── Firestore Account Store ────────────────────────────────────────────────

export interface OrganizerAccount {
    refId: string;
    name: string;
    email: string;
    role: string;
    department: string;
    orderNumber: string;
    emoji: string;
    color: string;
    createdAt: Timestamp;
}

/**
 * Check if an email is already registered in Firestore.
 */
export async function checkEmailRegistered(email: string): Promise<OrganizerAccount | null> {
    if (!db) return null;
    try {
        const q = query(
            collection(db, 'organizer_accounts'),
            where('email', '==', email.toLowerCase().trim())
        );
        const snap = await getDocs(q);
        if (snap.empty) return null;
        return snap.docs[0].data() as OrganizerAccount;
    } catch {
        return null;
    }
}

/**
 * Save a newly registered organizer to Firestore.
 */
export async function registerOrganizer(info: AppointmentInfo, email: string): Promise<void> {
    if (!db) {
        // Dev fallback: just log
        console.log('[DEV] Organizer registered (Firestore unavailable):', email);
        return;
    }
    const payload: Omit<OrganizerAccount, 'id'> = {
        refId: info.refId,
        name: info.name,
        email: email.toLowerCase().trim(),
        role: info.role,
        department: info.department,
        orderNumber: info.orderNumber,
        emoji: info.emoji,
        color: info.color,
        createdAt: Timestamp.now(),
    };
    await addDoc(collection(db, 'organizer_accounts'), payload);
}

// ─── OTP API Calls ──────────────────────────────────────────────────────────

// Shared dev-mode HMAC (mirrors server)
async function devHMAC(message: string, secret: string): Promise<string> {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
        'raw', enc.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
    );
    const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
    return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('');
}
const DEV_SECRET = 'sattva-admin-secret-2026';

export interface OTPResult {
    hash: string;
    timestamp: number;
}

/**
 * Send OTP to the organizer's email via Vercel API.
 * @param isRegistration — true on first-time register, false for login
 */
export async function sendOrganizerOTP(
    email: string,
    isRegistration: boolean,
    refId?: string,
): Promise<OTPResult> {
    try {
        const res = await fetch('/api/send-organizer-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email.toLowerCase().trim(),
                isRegistration,
                refId,
            }),
        });

        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) throw new Error('API not available');

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to send OTP');

        return { hash: data.hash, timestamp: data.timestamp };
    } catch {
        // Dev-mode fallback
        const otp = String(Math.floor(100000 + Math.random() * 900000));
        const timestamp = Date.now();
        const hash = await devHMAC(`${otp}:${timestamp}`, DEV_SECRET);
        console.log(`🔑 [DEV] Organizer OTP: ${otp}`);
        alert(`[DEV MODE] Your OTP is: ${otp}`);
        return { hash, timestamp };
    }
}

/**
 * Verify an OTP via Vercel API.
 */
export async function verifyOrganizerOTP(
    otp: string,
    hash: string,
    timestamp: number,
): Promise<{ sessionToken: string }> {
    try {
        const res = await fetch('/api/verify-organizer-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ otp, hash, timestamp }),
        });

        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) throw new Error('API not available');

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Verification failed');
        return { sessionToken: data.sessionToken };
    } catch (err) {
        // Dev fallback
        const expected = await devHMAC(`${otp}:${timestamp}`, DEV_SECRET);
        if (Date.now() - timestamp > 5 * 60 * 1000) throw new Error('OTP has expired.');
        if (expected !== hash) throw new Error('Invalid OTP. Please try again.');
        const sessionToken = await devHMAC(`organizer-session:${Date.now()}`, DEV_SECRET);
        return { sessionToken };
    }
}

// ─── Session Management ─────────────────────────────────────────────────────

export interface OrganizerSession {
    email: string;
    name: string;
    role: string;
    department: string;
    orderNumber: string;
    emoji: string;
    color: string;
    sessionToken: string;
    loginTime: number;
}

export function saveOrganizerSession(
    account: Pick<OrganizerSession, 'email' | 'name' | 'role' | 'department' | 'orderNumber' | 'emoji' | 'color'>,
    sessionToken: string,
): void {
    const session: OrganizerSession = {
        ...account,
        sessionToken,
        loginTime: Date.now(),
    };
    sessionStorage.setItem(ORGANIZER_SESSION_KEY, JSON.stringify(session));
}

export function isOrganizerAuthenticated(): boolean {
    try {
        const stored = sessionStorage.getItem(ORGANIZER_SESSION_KEY);
        if (!stored) return false;
        const s: OrganizerSession = JSON.parse(stored);
        const TWO_HOURS = 2 * 60 * 60 * 1000;
        if (Date.now() - s.loginTime > TWO_HOURS) {
            sessionStorage.removeItem(ORGANIZER_SESSION_KEY);
            return false;
        }
        return true;
    } catch {
        return false;
    }
}

export function getOrganizerSession(): OrganizerSession | null {
    try {
        const stored = sessionStorage.getItem(ORGANIZER_SESSION_KEY);
        if (!stored) return null;
        const s: OrganizerSession = JSON.parse(stored);
        const TWO_HOURS = 2 * 60 * 60 * 1000;
        if (Date.now() - s.loginTime > TWO_HOURS) {
            sessionStorage.removeItem(ORGANIZER_SESSION_KEY);
            return null;
        }
        return s;
    } catch {
        return null;
    }
}

export function organizerLogout(): void {
    sessionStorage.removeItem(ORGANIZER_SESSION_KEY);
}
