import { db } from './firebase';
import {
    collection,
    doc,
    setDoc,
    updateDoc,
    getDoc,
    serverTimestamp,
    query,
    where,
    getDocs,
    limit,
    orderBy,
    type Timestamp
} from 'firebase/firestore';

export interface RegistrationDraft {
    id: string;
    step: number;
    institution?: {
        name: string;
        type: string;
        location?: string;
    };
    lead?: {
        name: string;
        branch: string;
        uid: string;
    };
    coordinator?: {
        name: string;
        department: string;
    };
    whySattva?: string;
    status:
    | 'draft'
    | 'pending_captain'
    | 'pending_club_lead'
    | 'pending_legal_lead'
    | 'pending_cultural_lead'
    | 'approved'
    | 'rejected';
    approvals?: {
        captain?: { status: 'approved' | 'rejected'; timestamp: Timestamp; comment?: string };
        clubLead?: { status: 'approved' | 'rejected'; timestamp: Timestamp; comment?: string };
        legalLead?: { status: 'approved' | 'rejected'; timestamp: Timestamp; comment?: string };
        culturalLead?: { status: 'approved' | 'rejected'; timestamp: Timestamp; comment?: string };
    };
    audit?: {
        userAgent: string;
        platform: string;
        lastUpdated: Timestamp;
        ip?: string;
    };
    completed: boolean;
    finalizedAt?: Timestamp;
}


/**
 * Checks for existing registrations from the same institution within the last 3 days.
 */
export async function checkExistingRegistration(institutionName: string): Promise<{ exists: boolean; expiresAt?: Date }> {
    if (!db) return { exists: false };

    const q = query(
        collection(db, 'club_registrations'),
        where('institution.name', '==', institutionName),
        where('completed', '==', true),
        orderBy('finalizedAt', 'desc'),
        limit(1)
    );

    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) return { exists: false };

    const latestDoc = querySnapshot.docs[0].data() as RegistrationDraft & { finalizedAt: Timestamp };
    const finalizedDate = latestDoc.finalizedAt.toDate();
    const threeDaysAgo = new Date();
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

    if (finalizedDate > threeDaysAgo) {
        const expiresAt = new Date(finalizedDate);
        expiresAt.setDate(expiresAt.getDate() + 3);
        return { exists: true, expiresAt };
    }

    return { exists: false };
}

/**
 * Checks if an institution already has an active registration or hub.
 */
export async function checkInstitutionExists(institutionName: string): Promise<boolean> {
    if (!db) return false;

    const q = query(
        collection(db, 'club_registrations'),
        where('institution.name', '==', institutionName),
        where('status', 'in', ['pending_approval', 'approved']),
        limit(1)
    );

    const screenshot = await getDocs(q);
    return !screenshot.empty;
}

/**
 * Creates or updates a registration draft in real-time.
 * This ensures "each and every step" is stored for legal/safety matters.
 */
export async function syncRegistrationDraft(
    draftId: string,
    step: number,
    data: Partial<RegistrationDraft>
): Promise<void> {
    if (!db) {
        console.warn('Firebase not configured, saving to session storage only.');
        const drafts = JSON.parse(sessionStorage.getItem('registration_drafts') || '{}');
        drafts[draftId] = { ...drafts[draftId], ...data, step, lastUpdated: new Date().toISOString() };
        sessionStorage.setItem('registration_drafts', JSON.stringify(drafts));
        return;
    }

    const draftRef = doc(collection(db, 'club_registrations'), draftId);

    const payload = {
        ...data,
        step,
        status: data.status || 'draft',
        audit: {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            lastUpdated: serverTimestamp()
        }
    };

    try {
        await setDoc(draftRef, payload, { merge: true });
    } catch (error) {
        console.error('Error syncing registration draft:', error);
        throw error;
    }
}

/**
 * Marks a registration as complete and locks it.
 * Uses setDoc with merge to handle cases where the document
 * may not have been created yet (race condition with draft sync).
 */
export async function finalizeRegistration(draftId: string): Promise<void> {
    if (!db) {
        console.log('Finalizing draft (Local Only):', draftId);
        return;
    }

    const draftRef = doc(collection(db, 'club_registrations'), draftId);

    // First ensure the doc exists
    const docSnap = await getDoc(draftRef);
    if (!docSnap.exists()) {
        // Create the document first if it doesn't exist
        await setDoc(draftRef, {
            id: draftId,
            completed: true,
            status: 'pending_captain',
            finalizedAt: serverTimestamp(),
            audit: {
                userAgent: navigator.userAgent,
                platform: navigator.platform,
                lastUpdated: serverTimestamp()
            }
        });
    } else {
        // Update existing document
        await updateDoc(draftRef, {
            completed: true,
            status: 'pending_captain',
            finalizedAt: serverTimestamp()
        });
    }
}

/**
 * Updates approval status for a specific lead.
 */
export async function updateApprovalStatus(
    registrationId: string,
    leadType: 'captain' | 'clubLead' | 'legalLead' | 'culturalLead',
    status: 'approved' | 'rejected',
    comment?: string
): Promise<void> {
    if (!db) return;

    const regRef = doc(collection(db, 'club_registrations'), registrationId);
    const updatePath = `approvals.${leadType}`;

    let nextStatus: RegistrationDraft['status'] = 'draft';

    if (status === 'rejected') {
        nextStatus = 'rejected';
    } else {
        // Status progression chain
        switch (leadType) {
            case 'captain':
                nextStatus = 'pending_club_lead';
                break;
            case 'clubLead':
                nextStatus = 'pending_legal_lead';
                break;
            case 'legalLead':
                nextStatus = 'pending_cultural_lead';
                break;
            case 'culturalLead':
                nextStatus = 'approved';
                break;
        }
    }

    await updateDoc(regRef, {
        [updatePath]: {
            status,
            timestamp: serverTimestamp(),
            comment: comment || ''
        },
        status: nextStatus
    });
}
