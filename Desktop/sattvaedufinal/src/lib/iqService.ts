// Firebase service for IQ Test results
import { db, isFirebaseConfigured } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import type { IQResult } from './iqScoring';

export async function saveIQTestResult(
    userId: string,
    userEmail: string,
    result: IQResult
): Promise<string | null> {
    if (!isFirebaseConfigured() || !db) {
        console.log('Firebase not configured, IQ result not saved to cloud.');
        // Save to localStorage as fallback
        try {
            const existing = JSON.parse(localStorage.getItem('iq-test-results') || '[]');
            existing.push({
                userId,
                userEmail,
                ...result,
                savedAt: new Date().toISOString(),
            });
            localStorage.setItem('iq-test-results', JSON.stringify(existing));
        } catch { /* ignore */ }
        return null;
    }

    try {
        const docRef = await addDoc(collection(db, 'iq_test_results'), {
            userId,
            userEmail,
            iqScore: result.iqScore,
            percentile: result.percentile,
            classification: result.classification,
            totalCorrect: result.totalCorrect,
            totalQuestions: result.totalQuestions,
            accuracy: result.accuracy,
            avgTimePerQuestion: result.avgTimePerQuestion,
            domainScores: result.domainScores.map(d => ({
                domain: d.domain,
                label: d.label,
                correct: d.correct,
                total: d.total,
                percentage: d.percentage,
                avgTime: d.avgTime,
            })),
            completedAt: result.completedAt,
            savedAt: serverTimestamp(),
        });
        console.log('✅ IQ test result saved:', docRef.id);
        return docRef.id;
    } catch (error) {
        console.error('Failed to save IQ test result:', error);
        return null;
    }
}
