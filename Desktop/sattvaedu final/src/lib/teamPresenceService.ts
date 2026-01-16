// Team Assessment Real-Time Presence Service
// Uses Firebase Realtime Database for live tracking of assessment progress

import { database, isRealtimeDatabaseConfigured } from './firebase';
import { ref, set, onValue, remove, onDisconnect, off, type DatabaseReference } from 'firebase/database';

export interface ActiveSession {
    username: string;
    startedAt: number;
    currentQuestion: number;
    totalQuestions: number;
    timeRemaining: number;
    tabViolations: number;
    webcamEnabled: boolean;
    lastUpdate: number;
}

const PRESENCE_PATH = 'team_assessment_presence';

// Get reference to user's presence node
function getUserPresenceRef(username: string): DatabaseReference | null {
    if (!isRealtimeDatabaseConfigured() || !database) {
        return null;
    }
    return ref(database, `${PRESENCE_PATH}/${username}`);
}

// Start tracking presence when user begins assessment
export async function startPresence(
    username: string,
    totalQuestions: number,
    webcamEnabled: boolean
): Promise<void> {
    const presenceRef = getUserPresenceRef(username);
    if (!presenceRef) {
        console.warn('Realtime Database not configured. Presence tracking disabled.');
        return;
    }

    const sessionData: ActiveSession = {
        username,
        startedAt: Date.now(),
        currentQuestion: 1,
        totalQuestions,
        timeRemaining: 45 * 60, // 45 minutes
        tabViolations: 0,
        webcamEnabled,
        lastUpdate: Date.now(),
    };

    try {
        await set(presenceRef, sessionData);
        // Set up disconnect handler to remove presence when user disconnects
        onDisconnect(presenceRef).remove();
        console.log('✅ Presence tracking started for:', username);
    } catch (error) {
        console.error('Error starting presence:', error);
    }
}

// Update presence with current progress
export async function updatePresence(
    username: string,
    updates: Partial<Pick<ActiveSession, 'currentQuestion' | 'timeRemaining' | 'tabViolations'>>
): Promise<void> {
    const presenceRef = getUserPresenceRef(username);
    if (!presenceRef) return;

    try {
        // Get current state and merge updates
        const currentData = await new Promise<ActiveSession | null>((resolve) => {
            onValue(presenceRef, (snapshot) => {
                resolve(snapshot.val());
            }, { onlyOnce: true });
        });

        if (currentData) {
            await set(presenceRef, {
                ...currentData,
                ...updates,
                lastUpdate: Date.now(),
            });
        }
    } catch (error) {
        console.error('Error updating presence:', error);
    }
}

// End presence tracking when user completes/terminates
export async function endPresence(username: string): Promise<void> {
    const presenceRef = getUserPresenceRef(username);
    if (!presenceRef) return;

    try {
        await remove(presenceRef);
        console.log('✅ Presence tracking ended for:', username);
    } catch (error) {
        console.error('Error ending presence:', error);
    }
}

// Subscribe to all active sessions (for admin dashboard)
export function subscribeToActiveSessions(
    callback: (sessions: ActiveSession[]) => void,
    onError?: (error: Error) => void
): (() => void) | null {
    if (!isRealtimeDatabaseConfigured() || !database) {
        console.warn('Realtime Database not configured.');
        callback([]);
        return null;
    }

    const presenceRef = ref(database, PRESENCE_PATH);

    const handleValue = (snapshot: any) => {
        const data = snapshot.val();
        if (!data) {
            callback([]);
            return;
        }

        const sessions: ActiveSession[] = Object.values(data);
        // Filter out stale sessions (no update in last 2 minutes)
        const activeSessions = sessions.filter(
            (session) => Date.now() - session.lastUpdate < 2 * 60 * 1000
        );
        callback(activeSessions);
    };

    const handleError = (error: Error) => {
        console.error('❌ Firebase Realtime Database error:', error.message);
        if (onError) {
            onError(error);
        }
    };

    onValue(presenceRef, handleValue, handleError);

    // Return unsubscribe function
    return () => {
        off(presenceRef, 'value', handleValue);
    };
}
