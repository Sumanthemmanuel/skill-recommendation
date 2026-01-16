// Visitor Counter Service
// Uses Firebase Realtime Database to track and display live visitor counts
// Enhanced with multiple fingerprinting methods for accuracy

import { ref, onValue, runTransaction, get, type Unsubscribe } from 'firebase/database';
import { database, isRealtimeDatabaseConfigured } from './firebase';

const VISITOR_COUNT_KEY = 'visitorCount';
const VISITOR_FINGERPRINTS_KEY = 'visitorFingerprints';
const SESSION_KEY = 'sattva_visitor_counted';
const INITIAL_COUNT = 42; // Starting count from previous visitors

/**
 * Generate a simple browser fingerprint for visitor deduplication
 * This helps prevent counting the same visitor multiple times even if they clear localStorage
 */
const generateFingerprint = (): string => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    let canvasHash = 'no-canvas';

    if (ctx) {
        ctx.textBaseline = 'top';
        ctx.font = "14px 'Arial'";
        ctx.fillStyle = '#f60';
        ctx.fillRect(125, 1, 62, 20);
        ctx.fillStyle = '#069';
        ctx.fillText('Sattva', 2, 15);
        canvasHash = canvas.toDataURL().slice(-50);
    }

    const components = [
        navigator.userAgent,
        navigator.language,
        screen.width + 'x' + screen.height,
        screen.colorDepth,
        new Date().getTimezoneOffset(),
        navigator.hardwareConcurrency || 'unknown',
        canvasHash
    ];

    // Create a simple hash from components
    const str = components.join('|');
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash).toString(36);
};

/**
 * Check if this fingerprint has already been counted in Firebase
 */
const checkFingerprintExists = async (fingerprint: string): Promise<boolean> => {
    if (!isRealtimeDatabaseConfigured() || !database) {
        return false;
    }

    try {
        const fingerprintRef = ref(database, `${VISITOR_FINGERPRINTS_KEY}/${fingerprint}`);
        const snapshot = await get(fingerprintRef);
        return snapshot.exists();
    } catch (error) {
        console.warn('⚠️ Failed to check fingerprint:', error);
        return false;
    }
};

/**
 * Store fingerprint in Firebase to prevent duplicate counting
 */
const storeFingerprint = async (fingerprint: string): Promise<void> => {
    if (!isRealtimeDatabaseConfigured() || !database) {
        return;
    }

    try {
        const fingerprintRef = ref(database, `${VISITOR_FINGERPRINTS_KEY}/${fingerprint}`);
        await runTransaction(fingerprintRef, () => {
            return {
                timestamp: Date.now(),
                counted: true
            };
        });
    } catch (error) {
        console.warn('⚠️ Failed to store fingerprint:', error);
    }
};

/**
 * Increment visitor count if not already counted
 * Uses both localStorage AND server-side fingerprinting for maximum accuracy
 */
export const incrementVisitorCount = async (): Promise<void> => {
    // --- Session handling ---------------------------------------------------
    // Use a timestamped entry in localStorage that expires after 24 hours.
    // This prevents counting the same visitor repeatedly in a short period
    // while still allowing a new count when the user returns later.
    const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 h
    const stored = localStorage.getItem(SESSION_KEY);
    if (stored) {
        const storedTime = Number(stored);
        if (!isNaN(storedTime) && Date.now() - storedTime < SESSION_TTL_MS) {
            console.log('ℹ️ Visitor already counted within the last 24 h');
            return;
        }
    }

    // If the realtime DB is not configured, we fall back to a static count.
    if (!isRealtimeDatabaseConfigured() || !database) {
        console.log('ℹ️ Realtime Database not configured – using fallback count');
        return;
    }

    try {
        // Generate a stable fingerprint for this browser/device.
        const fingerprint = generateFingerprint();

        // Check if this fingerprint has already been stored on the server.
        const alreadyCounted = await checkFingerprintExists(fingerprint);
        if (alreadyCounted) {
            console.log('ℹ️ Visitor already counted (fingerprint exists on server)');
            // Store the timestamp so the client side also respects the 24 h TTL.
            localStorage.setItem(SESSION_KEY, Date.now().toString());
            return;
        }

        // Increment the visitor count atomically using a transaction.
        const countRef = ref(database, VISITOR_COUNT_KEY);
        await runTransaction(countRef, (currentCount: number | null) => {
            if (currentCount === null) {
                return INITIAL_COUNT;
            }
            return currentCount + 1;
        });

        // Record the fingerprint on the server to avoid future duplicates.
        await storeFingerprint(fingerprint);

        // Save the timestamp locally – next visit within 24 h will be ignored.
        localStorage.setItem(SESSION_KEY, Date.now().toString());

        console.log('✅ Visitor count incremented successfully');
    } catch (error) {
        console.warn('⚠️ Failed to increment visitor count:', error);
    }
};

/**
 * Subscribe to real-time visitor count updates
 * @param callback Function to call with the updated count
 * @returns Unsubscribe function
 */
export const subscribeToVisitorCount = (
    callback: (count: number) => void
): Unsubscribe | null => {
    // If the realtime DB is not configured we fall back to a static value.
    if (!isRealtimeDatabaseConfigured() || !database) {
        console.log('ℹ️ Realtime Database not configured – using fallback count (150)');
        callback(150);
        return null;
    }

    const countRef = ref(database, VISITOR_COUNT_KEY);

    const unsubscribe = onValue(
        countRef,
        (snapshot: { val: () => number | null }) => {
            const count = snapshot.val() ?? 0;
            callback(count);
        },
        (error: Error) => {
            console.warn('⚠️ Error listening to visitor count:', error);
            callback(150);
        }
    );

    return unsubscribe;
};

/**
 * Get current visitor count (one-time read)
 * Fixed to properly clean up listener
 */
export const getVisitorCount = async (): Promise<number> => {
    // Return a fallback of 150 when the DB is not configured – this matches the UI fallback.
    if (!isRealtimeDatabaseConfigured() || !database) {
        return 150;
    }

    try {
        const countRef = ref(database, VISITOR_COUNT_KEY);
        const snapshot = await get(countRef);
        return snapshot.val() ?? 0;
    } catch (error) {
        console.warn('⚠️ Failed to get visitor count:', error);
        return 150;
    }
};
