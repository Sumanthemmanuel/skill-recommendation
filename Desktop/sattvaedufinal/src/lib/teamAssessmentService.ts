// Team Assessment Firebase Service
// Stores team assessment results in Firestore

import { db, isFirebaseConfigured } from './firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs, Timestamp } from 'firebase/firestore';
import type { SectionScores, RoleAllocation } from './teamAssessmentQuestions';

export interface TeamAssessmentResult {
    username: string;
    answers: { [questionId: number]: string };
    scores: SectionScores;
    totalScore: number;
    roleAllocation: RoleAllocation;
    timeSpentSeconds: number;
    tabViolations: number;
    wasTerminated: boolean;
    webcamEnabled: boolean;
    completedAt: Timestamp | null;
    submittedAt: Date;
}

const COLLECTION_NAME = 'team_assessments';

// Save assessment result to Firestore
export async function saveTeamAssessmentResult(result: Omit<TeamAssessmentResult, 'submittedAt'>): Promise<string | null> {
    if (!isFirebaseConfigured() || !db) {
        console.warn('Firebase not configured. Cannot save team assessment result.');
        // Fallback: store in localStorage
        const localResults = JSON.parse(localStorage.getItem('team_assessment_results') || '[]');
        const localResult = { ...result, submittedAt: new Date().toISOString(), id: `local_${Date.now()}` };
        localResults.push(localResult);
        localStorage.setItem('team_assessment_results', JSON.stringify(localResults));
        return localResult.id;
    }

    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), {
            ...result,
            submittedAt: serverTimestamp(),
        });
        console.log('✅ Team assessment saved with ID:', docRef.id);
        return docRef.id;
    } catch (error) {
        console.error('❌ Error saving team assessment:', error);
        return null;
    }
}

// Check if a user has already completed the assessment
export async function hasUserCompletedAssessment(username: string): Promise<boolean> {
    if (!isFirebaseConfigured() || !db) {
        // Check localStorage fallback
        const localResults = JSON.parse(localStorage.getItem('team_assessment_results') || '[]');
        return localResults.some((r: TeamAssessmentResult & { id: string }) => r.username === username);
    }

    try {
        const q = query(collection(db, COLLECTION_NAME), where('username', '==', username));
        const querySnapshot = await getDocs(q);
        return !querySnapshot.empty;
    } catch (error) {
        console.error('Error checking user completion:', error);
        return false;
    }
}

// Get all assessment results (admin only)
export async function getAllTeamAssessmentResults(): Promise<(TeamAssessmentResult & { id: string })[]> {
    if (!isFirebaseConfigured() || !db) {
        // Return from localStorage
        return JSON.parse(localStorage.getItem('team_assessment_results') || '[]');
    }

    try {
        const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
        const results: (TeamAssessmentResult & { id: string })[] = [];
        querySnapshot.forEach((doc) => {
            results.push({ id: doc.id, ...doc.data() } as TeamAssessmentResult & { id: string });
        });
        return results;
    } catch (error) {
        console.error('Error fetching team assessments:', error);
        return [];
    }
}
