import { createContext, useContext, useReducer, useCallback, useEffect, type ReactNode } from 'react';
import type { UserResponse, AssessmentProfile, Question } from '../lib/types';
import { QUESTIONS } from '../lib/questions';
import {
    generateAssessmentProfile,
    updateComfortScore,
    calculateDistressScore,
    isDistressTriggered
} from '../lib/scoring';
import { useAuth } from './AuthContext';
import {
    saveAssessmentProgress,
    saveAssessmentResults,
    clearAssessmentProgress
} from '../lib/assessmentService';

// State type
interface AssessmentState {
    currentQuestionIndex: number;
    responses: UserResponse[];
    comfortScore: number;
    isComplete: boolean;
    isPaused: boolean;
    showCrisisModal: boolean;
    showGentleCheckIn: boolean;
    profile: AssessmentProfile | null;
    startedAt: Date | null;
}

// Action types
type AssessmentAction =
    | { type: 'START_ASSESSMENT' }
    | { type: 'ANSWER_QUESTION'; questionId: string; value: number; skipped: boolean }
    | { type: 'NEXT_QUESTION' }
    | { type: 'PREV_QUESTION' }
    | { type: 'SKIP_QUESTION'; questionId: string }
    | { type: 'PAUSE_ASSESSMENT' }
    | { type: 'RESUME_ASSESSMENT' }
    | { type: 'COMPLETE_ASSESSMENT' }
    | { type: 'RESET_ASSESSMENT' }
    | { type: 'SHOW_CRISIS_MODAL' }
    | { type: 'HIDE_CRISIS_MODAL' }
    | { type: 'SHOW_GENTLE_CHECK_IN' }
    | { type: 'HIDE_GENTLE_CHECK_IN' }
    | { type: 'RESTORE_STATE'; state: Partial<AssessmentState> };

// Initial state
const initialState: AssessmentState = {
    currentQuestionIndex: 0,
    responses: [],
    comfortScore: 0.7, // Start with moderate comfort
    isComplete: false,
    isPaused: false,
    showCrisisModal: false,
    showGentleCheckIn: false,
    profile: null,
    startedAt: null
};

// Reducer
function assessmentReducer(state: AssessmentState, action: AssessmentAction): AssessmentState {
    switch (action.type) {
        case 'START_ASSESSMENT':
            return {
                ...initialState,
                startedAt: new Date()
            };

        case 'ANSWER_QUESTION': {
            const newResponse: UserResponse = {
                questionId: action.questionId,
                value: action.skipped ? null : action.value,
                skipped: action.skipped,
                timestamp: new Date()
            };

            // Find existing response index
            const existingIndex = state.responses.findIndex(
                r => r.questionId === action.questionId
            );

            let newResponses: UserResponse[];
            if (existingIndex >= 0) {
                newResponses = [...state.responses];
                newResponses[existingIndex] = newResponse;
            } else {
                newResponses = [...state.responses, newResponse];
            }

            // Update comfort score
            const question = QUESTIONS.find(q => q.id === action.questionId);
            const newComfort = question
                ? updateComfortScore(state.comfortScore, newResponse, question)
                : state.comfortScore;

            return {
                ...state,
                responses: newResponses,
                comfortScore: newComfort
            };
        }

        case 'NEXT_QUESTION':
            if (state.currentQuestionIndex < QUESTIONS.length - 1) {
                return {
                    ...state,
                    currentQuestionIndex: state.currentQuestionIndex + 1
                };
            }
            return state;

        case 'PREV_QUESTION':
            if (state.currentQuestionIndex > 0) {
                return {
                    ...state,
                    currentQuestionIndex: state.currentQuestionIndex - 1
                };
            }
            return state;

        case 'SKIP_QUESTION': {
            const skipResponse: UserResponse = {
                questionId: action.questionId,
                value: null,
                skipped: true,
                timestamp: new Date()
            };

            const existingIdx = state.responses.findIndex(
                r => r.questionId === action.questionId
            );

            let responses: UserResponse[];
            if (existingIdx >= 0) {
                responses = [...state.responses];
                responses[existingIdx] = skipResponse;
            } else {
                responses = [...state.responses, skipResponse];
            }

            return {
                ...state,
                responses,
                comfortScore: Math.max(0, state.comfortScore - 0.1)
            };
        }

        case 'PAUSE_ASSESSMENT':
            return { ...state, isPaused: true };

        case 'RESUME_ASSESSMENT':
            return { ...state, isPaused: false };

        case 'COMPLETE_ASSESSMENT': {
            const profile = generateAssessmentProfile(state.responses, state.comfortScore);
            return {
                ...state,
                isComplete: true,
                profile
            };
        }

        case 'RESET_ASSESSMENT':
            return initialState;

        case 'SHOW_CRISIS_MODAL':
            return { ...state, showCrisisModal: true };

        case 'HIDE_CRISIS_MODAL':
            return { ...state, showCrisisModal: false };

        case 'SHOW_GENTLE_CHECK_IN':
            return { ...state, showGentleCheckIn: true };

        case 'HIDE_GENTLE_CHECK_IN':
            return { ...state, showGentleCheckIn: false };

        case 'RESTORE_STATE':
            return { ...state, ...action.state };

        default:
            return state;
    }
}

// Context type
interface AssessmentContextType {
    state: AssessmentState;
    currentQuestion: Question | null;
    progress: number;
    startAssessment: () => void;
    answerQuestion: (questionId: string, value: number) => void;
    skipQuestion: (questionId: string) => void;
    nextQuestion: () => void;
    prevQuestion: () => void;
    pauseAssessment: () => void;
    resumeAssessment: () => void;
    completeAssessment: () => void;
    resetAssessment: () => void;
    showCrisisModal: () => void;
    hideCrisisModal: () => void;
    hideGentleCheckIn: () => void;
    getResponseForQuestion: (questionId: string) => UserResponse | undefined;
    isDistressed: boolean;
}

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

// Storage key
const STORAGE_KEY = 'sattva-assessment-progress';

export function AssessmentProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(assessmentReducer, initialState);
    const { user } = useAuth();

    // Restore state from localStorage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed && !parsed.isComplete) {
                    dispatch({
                        type: 'RESTORE_STATE',
                        state: {
                            ...parsed,
                            responses: parsed.responses.map((r: UserResponse) => ({
                                ...r,
                                timestamp: new Date(r.timestamp)
                            })),
                            startedAt: parsed.startedAt ? new Date(parsed.startedAt) : null
                        }
                    });
                }
            }
        } catch (e) {
            console.error('Failed to restore assessment state:', e);
        }
    }, []);

    // Save state to localStorage and Firestore on change
    useEffect(() => {
        if (state.startedAt && !state.isComplete) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
                // Also save to Firestore if user is logged in
                saveAssessmentProgress(user?.id || null, {
                    currentQuestionIndex: state.currentQuestionIndex,
                    responses: state.responses,
                    comfortScore: state.comfortScore,
                    startedAt: state.startedAt
                });
            } catch (e) {
                console.error('Failed to save assessment state:', e);
            }
        } else if (state.isComplete && state.profile) {
            localStorage.removeItem(STORAGE_KEY);
            // Save results to Firestore
            saveAssessmentResults(
                user?.id || null,
                state.profile,
                state.responses,
                state.startedAt
            );
            clearAssessmentProgress(user?.id || null);
        }
    }, [state, user?.id]);

    const currentQuestion = QUESTIONS[state.currentQuestionIndex] || null;
    const progress = ((state.currentQuestionIndex) / QUESTIONS.length) * 100;

    // Check if current response indicates distress
    const isDistressed = useCallback(() => {
        if (!currentQuestion) return false;
        const response = state.responses.find(r => r.questionId === currentQuestion.id);
        if (!response || response.skipped || response.value === null) return false;

        const distressScore = calculateDistressScore(response, currentQuestion);
        return isDistressTriggered(distressScore);
    }, [state.responses, currentQuestion]);

    const startAssessment = useCallback(() => {
        dispatch({ type: 'START_ASSESSMENT' });
    }, []);

    const answerQuestion = useCallback((questionId: string, value: number) => {
        const question = QUESTIONS.find(q => q.id === questionId);
        const isSkipped = value < 0;

        dispatch({
            type: 'ANSWER_QUESTION',
            questionId,
            value: isSkipped ? 0 : value,
            skipped: isSkipped
        });

        // Check for crisis question trigger
        if (question?.isCritical && value >= 2 && !isSkipped) {
            dispatch({ type: 'SHOW_CRISIS_MODAL' });
        }

        // Check for distress
        if (!isSkipped && question) {
            const response: UserResponse = {
                questionId,
                value,
                skipped: false,
                timestamp: new Date()
            };
            const distressScore = calculateDistressScore(response, question);
            if (isDistressTriggered(distressScore) && !question.isCritical) {
                dispatch({ type: 'SHOW_GENTLE_CHECK_IN' });
            }
        }
    }, []);

    const skipQuestion = useCallback((questionId: string) => {
        dispatch({ type: 'SKIP_QUESTION', questionId });
    }, []);

    const nextQuestion = useCallback(() => {
        if (state.currentQuestionIndex === QUESTIONS.length - 1) {
            dispatch({ type: 'COMPLETE_ASSESSMENT' });
        } else {
            dispatch({ type: 'NEXT_QUESTION' });
        }
    }, [state.currentQuestionIndex]);

    const prevQuestion = useCallback(() => {
        dispatch({ type: 'PREV_QUESTION' });
    }, []);

    const pauseAssessment = useCallback(() => {
        dispatch({ type: 'PAUSE_ASSESSMENT' });
    }, []);

    const resumeAssessment = useCallback(() => {
        dispatch({ type: 'RESUME_ASSESSMENT' });
    }, []);

    const completeAssessment = useCallback(() => {
        dispatch({ type: 'COMPLETE_ASSESSMENT' });
    }, []);

    const resetAssessment = useCallback(() => {
        localStorage.removeItem(STORAGE_KEY);
        dispatch({ type: 'RESET_ASSESSMENT' });
    }, []);

    const showCrisisModalFn = useCallback(() => {
        dispatch({ type: 'SHOW_CRISIS_MODAL' });
    }, []);

    const hideCrisisModal = useCallback(() => {
        dispatch({ type: 'HIDE_CRISIS_MODAL' });
    }, []);

    const hideGentleCheckIn = useCallback(() => {
        dispatch({ type: 'HIDE_GENTLE_CHECK_IN' });
    }, []);

    const getResponseForQuestion = useCallback((questionId: string) => {
        return state.responses.find(r => r.questionId === questionId);
    }, [state.responses]);

    return (
        <AssessmentContext.Provider value={{
            state,
            currentQuestion,
            progress,
            startAssessment,
            answerQuestion,
            skipQuestion,
            nextQuestion,
            prevQuestion,
            pauseAssessment,
            resumeAssessment,
            completeAssessment,
            resetAssessment,
            showCrisisModal: showCrisisModalFn,
            hideCrisisModal,
            hideGentleCheckIn,
            getResponseForQuestion,
            isDistressed: isDistressed()
        }}>
            {children}
        </AssessmentContext.Provider>
    );
}

export function useAssessment() {
    const context = useContext(AssessmentContext);
    if (context === undefined) {
        throw new Error('useAssessment must be used within an AssessmentProvider');
    }
    return context;
}
