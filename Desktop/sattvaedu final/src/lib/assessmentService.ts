// Assessment Service - Handles data persistence for assessment progress and results
import {
    collection,
    doc,
    setDoc,
    getDoc,
    getDocs,
    updateDoc,
    query,
    orderBy,
    serverTimestamp,
    Timestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import type { UserResponse, AssessmentProfile } from './types';

// Collection names
const ASSESSMENTS_COLLECTION = 'assessments';
const RESULTS_COLLECTION = 'results';
const FEEDBACK_COLLECTION = 'feedback';

// Types for Firestore documents
interface AssessmentProgressDoc {
    userId: string;
    currentQuestionIndex: number;
    responses: UserResponse[];
    comfortScore: number;
    startedAt: Timestamp | null;
    updatedAt: Timestamp;
    isComplete: boolean;
}

// Feedback data structure
export interface FeedbackData {
    id?: string;
    assessmentId: string;
    userId: string;
    userEmail: string;
    userName: string;
    rating: number; // 1-5 stars
    feedback: string;
    createdAt?: Timestamp | string;
}

// Extended result document with user info
export interface AssessmentResultWithUser {
    id?: string;
    userId: string;
    userEmail: string;
    userName: string;
    userCollege?: string;
    profile: AssessmentProfile;
    responses: UserResponse[];
    completedAt: Timestamp | string;
    assessmentDuration: number;
    language?: string;
}

// Local storage keys for fallback
const LOCAL_PROGRESS_KEY = 'sattva-assessment-progress';
const LOCAL_RESULTS_KEY = 'sattva-assessment-results';
const LOCAL_FEEDBACK_KEY = 'sattva-feedback';

/**
 * Save assessment progress to Firestore (or localStorage as fallback)
 */
export async function saveAssessmentProgress(
    userId: string | null,
    progress: {
        currentQuestionIndex: number;
        responses: UserResponse[];
        comfortScore: number;
        startedAt: Date | null;
    }
): Promise<void> {
    // If no user or Firebase not configured, use localStorage
    if (!userId || !isFirebaseConfigured() || !db) {
        localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(progress));
        return;
    }

    try {
        const docRef = doc(db, ASSESSMENTS_COLLECTION, userId);
        await setDoc(docRef, {
            userId,
            currentQuestionIndex: progress.currentQuestionIndex,
            responses: progress.responses,
            comfortScore: progress.comfortScore,
            startedAt: progress.startedAt ? Timestamp.fromDate(progress.startedAt) : null,
            updatedAt: serverTimestamp(),
            isComplete: false
        }, { merge: true });
    } catch (error) {
        console.error('Failed to save assessment progress to Firestore:', error);
        // Fallback to localStorage
        localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(progress));
    }
}

/**
 * Load assessment progress from Firestore (or localStorage as fallback)
 */
export async function loadAssessmentProgress(
    userId: string | null
): Promise<{
    currentQuestionIndex: number;
    responses: UserResponse[];
    comfortScore: number;
    startedAt: Date | null;
} | null> {
    // If no user or Firebase not configured, use localStorage
    if (!userId || !isFirebaseConfigured() || !db) {
        const localData = localStorage.getItem(LOCAL_PROGRESS_KEY);
        if (localData) {
            try {
                const parsed = JSON.parse(localData);
                return {
                    ...parsed,
                    startedAt: parsed.startedAt ? new Date(parsed.startedAt) : null,
                    responses: parsed.responses.map((r: UserResponse) => ({
                        ...r,
                        timestamp: new Date(r.timestamp)
                    }))
                };
            } catch {
                return null;
            }
        }
        return null;
    }

    try {
        const docRef = doc(db, ASSESSMENTS_COLLECTION, userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data() as AssessmentProgressDoc;
            if (!data.isComplete) {
                return {
                    currentQuestionIndex: data.currentQuestionIndex,
                    responses: data.responses.map(r => ({
                        ...r,
                        timestamp: r.timestamp instanceof Timestamp
                            ? r.timestamp.toDate()
                            : new Date(r.timestamp as unknown as string)
                    })),
                    comfortScore: data.comfortScore,
                    startedAt: data.startedAt ? data.startedAt.toDate() : null
                };
            }
        }
        return null;
    } catch (error) {
        console.error('Failed to load assessment progress from Firestore:', error);
        // Fallback to localStorage
        const localData = localStorage.getItem(LOCAL_PROGRESS_KEY);
        return localData ? JSON.parse(localData) : null;
    }
}

/**
 * Clear assessment progress (when completed or reset)
 */
export async function clearAssessmentProgress(userId: string | null): Promise<void> {
    localStorage.removeItem(LOCAL_PROGRESS_KEY);

    if (!userId || !isFirebaseConfigured() || !db) {
        return;
    }

    try {
        const docRef = doc(db, ASSESSMENTS_COLLECTION, userId);
        await updateDoc(docRef, {
            isComplete: true,
            updatedAt: serverTimestamp()
        });
    } catch (error) {
        console.error('Failed to clear assessment progress from Firestore:', error);
    }
}

/**
 * Save assessment results to Firestore with user information
 */
export async function saveAssessmentResults(
    userId: string | null,
    profile: AssessmentProfile,
    responses: UserResponse[],
    startedAt: Date | null,
    userInfo?: { email: string; name: string; college?: string },
    language?: string
): Promise<string | null> {
    const resultData = {
        profile,
        responses,
        completedAt: new Date().toISOString(),
        assessmentDuration: startedAt
            ? Date.now() - startedAt.getTime()
            : 0,
        userEmail: userInfo?.email || '',
        userName: userInfo?.name || 'Anonymous',
        userCollege: userInfo?.college || '',
        language: language || 'en'
    };

    // Always save to localStorage for quick access
    localStorage.setItem(LOCAL_RESULTS_KEY, JSON.stringify(resultData));

    if (!userId || !isFirebaseConfigured() || !db) {
        console.log('ℹ️ Assessment saved locally (Firebase not configured)');
        return `local_${Date.now()}`;
    }

    try {
        const resultsCollection = collection(db, RESULTS_COLLECTION);
        const resultDocRef = doc(resultsCollection);

        await setDoc(resultDocRef, {
            userId,
            userEmail: userInfo?.email || '',
            userName: userInfo?.name || 'Anonymous',
            userCollege: userInfo?.college || '',
            profile,
            responses,
            language: language || 'en',
            completedAt: serverTimestamp(),
            assessmentDuration: resultData.assessmentDuration
        });

        console.log('✅ Assessment results saved to Firebase:', resultDocRef.id);
        return resultDocRef.id;
    } catch (error) {
        console.error('Failed to save assessment results to Firestore:', error);
        return null;
    }
}

/**
 * Get the latest assessment result for a user
 */
export async function getLatestAssessmentResult(userId: string | null): Promise<{
    profile: AssessmentProfile;
    responses: UserResponse[];
    completedAt: Date;
} | null> {
    // First check localStorage
    const localData = localStorage.getItem(LOCAL_RESULTS_KEY);
    if (localData) {
        try {
            const parsed = JSON.parse(localData);
            return {
                profile: parsed.profile,
                responses: parsed.responses,
                completedAt: new Date(parsed.completedAt)
            };
        } catch {
            // Continue to Firestore
        }
    }

    if (!userId || !isFirebaseConfigured()) {
        return null;
    }

    // Could implement Firestore query for latest result here if needed
    return null;
}

/**
 * Save feedback for an assessment
 */
export async function saveFeedback(data: Omit<FeedbackData, 'id' | 'createdAt'>): Promise<string | null> {
    if (!isFirebaseConfigured() || !db) {
        console.warn('Firebase not configured - feedback saved locally');
        const localFeedback = JSON.parse(localStorage.getItem(LOCAL_FEEDBACK_KEY) || '[]');
        const newId = `local_${Date.now()}`;
        localFeedback.push({ ...data, id: newId, createdAt: new Date().toISOString() });
        localStorage.setItem(LOCAL_FEEDBACK_KEY, JSON.stringify(localFeedback));
        return newId;
    }

    try {
        const feedbackRef = doc(collection(db, FEEDBACK_COLLECTION));
        await setDoc(feedbackRef, {
            ...data,
            createdAt: serverTimestamp()
        });
        console.log('✅ Feedback saved to Firebase:', feedbackRef.id);
        return feedbackRef.id;
    } catch (error) {
        console.error('❌ Error saving feedback:', error);
        return null;
    }
}

/**
 * Get all assessment results (admin only)
 */
export async function getAllAssessmentResults(): Promise<AssessmentResultWithUser[]> {
    if (!isFirebaseConfigured() || !db) {
        const localData = localStorage.getItem(LOCAL_RESULTS_KEY);
        if (localData) {
            try {
                const parsed = JSON.parse(localData);
                return [{ id: 'local', ...parsed }];
            } catch {
                return [];
            }
        }
        return [];
    }

    try {
        const q = query(
            collection(db, RESULTS_COLLECTION),
            orderBy('completedAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as AssessmentResultWithUser));
    } catch (error) {
        console.error('Error fetching all assessment results:', error);
        return [];
    }
}

/**
 * Get all feedback (admin only)
 */
export async function getAllFeedback(): Promise<FeedbackData[]> {
    if (!isFirebaseConfigured() || !db) {
        return JSON.parse(localStorage.getItem(LOCAL_FEEDBACK_KEY) || '[]');
    }

    try {
        const q = query(
            collection(db, FEEDBACK_COLLECTION),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as FeedbackData));
    } catch (error) {
        console.error('Error fetching all feedback:', error);
        return [];
    }
}

