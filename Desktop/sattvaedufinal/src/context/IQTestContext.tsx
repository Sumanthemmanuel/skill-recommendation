import {
    createContext,
    useContext,
    useReducer,
    useCallback,
    useMemo,
    type ReactNode,
} from 'react';
import { generateNextIQQuestion } from '../lib/iq/infiniteIQGenerator';
import type { IQQuestion } from '../lib/iqTypes';
import { calculateIQResult, type IQAnswer, type IQResult } from '../lib/iqScoring';
import { saveIQTestResult } from '../lib/iqService';
import { useAuth } from './AuthContext';

// ----------------------------------------------------------------------
// Types
// ----------------------------------------------------------------------
interface IQTestState {
    questions: IQQuestion[];
    currentQuestionIndex: number;
    answers: IQAnswer[];
    isComplete: boolean;
    startedAt: Date | null;
    questionStartTime: Date | null;
    result: IQResult | null;
    isReviewing: boolean;
    reviewIndex: number;
    streak: number;
    bestStreak: number;
}

type IQTestAction =
    | { type: 'START_TEST'; question: IQQuestion }
    | { type: 'START_QUESTION' }
    | {
        type: 'ANSWER_QUESTION';
        questionId: string;
        selectedOptionIndex: number | null;
        isCorrect: boolean;
        timeTaken: number;
        timedOut: boolean;
    }
    | { type: 'NEXT_QUESTION'; question: IQQuestion }
    | { type: 'COMPLETE_TEST'; result: IQResult }
    | { type: 'RESET_TEST' }
    | { type: 'START_REVIEW' }
    | { type: 'REVIEW_QUESTION'; index: number }
    | { type: 'EXIT_REVIEW' };

// ----------------------------------------------------------------------
// Reducer
// ----------------------------------------------------------------------
const initialState: IQTestState = {
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    isComplete: false,
    startedAt: null,
    questionStartTime: null,
    result: null,
    isReviewing: false,
    reviewIndex: 0,
    streak: 0,
    bestStreak: 0,
};

function iqTestReducer(state: IQTestState, action: IQTestAction): IQTestState {
    switch (action.type) {
        case 'START_TEST':
            return {
                ...initialState,
                questions: [action.question],
                startedAt: new Date(),
                questionStartTime: new Date(),
            };

        case 'START_QUESTION':
            return { ...state, questionStartTime: new Date() };

        case 'ANSWER_QUESTION': {
            if (state.answers.some((a) => a.questionId === action.questionId)) {
                return state;
            }
            const newAnswer: IQAnswer = {
                questionId: action.questionId,
                selectedOptionId: action.selectedOptionIndex?.toString() ?? null,
                isCorrect: action.isCorrect,
                timeTaken: action.timeTaken,
                timedOut: action.timedOut,
            };
            const newStreak = action.isCorrect ? state.streak + 1 : 0;
            return {
                ...state,
                answers: [...state.answers, newAnswer],
                streak: newStreak,
                bestStreak: Math.max(state.bestStreak, newStreak),
            };
        }

        case 'NEXT_QUESTION': {
            return {
                ...state,
                questions: [...state.questions, action.question],
                currentQuestionIndex: state.currentQuestionIndex + 1,
                questionStartTime: new Date(),
            };
        }

        case 'COMPLETE_TEST':
            return { ...state, isComplete: true, result: action.result, questionStartTime: null };

        case 'RESET_TEST':
            return initialState;

        case 'START_REVIEW':
            return { ...state, isReviewing: true, reviewIndex: 0 };

        case 'REVIEW_QUESTION':
            return { ...state, reviewIndex: action.index };

        case 'EXIT_REVIEW':
            return { ...state, isReviewing: false };

        default:
            return state;
    }
}

// ----------------------------------------------------------------------
// Context
// ----------------------------------------------------------------------
export interface IQTestContextValue {
    state: IQTestState;
    currentQuestion: IQQuestion | null;
    startTest: () => void;
    answerQuestion: (
        questionId: string,
        selectedOptionIndex: number | null,
        isCorrect: boolean,
        timeTaken: number,
        timedOut: boolean
    ) => void;
    nextQuestion: () => void;
    completeTest: () => Promise<void>;
    resetTest: () => void;
    startReview: () => void;
    reviewQuestion: (index: number) => void;
    exitReview: () => void;
}

const IQTestContext = createContext<IQTestContextValue | undefined>(undefined);

// ----------------------------------------------------------------------
// Provider
// ----------------------------------------------------------------------
export function IQTestProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(iqTestReducer, initialState);
    const { user } = useAuth();

    const currentQuestion = useMemo(
        () => state.questions[state.currentQuestionIndex] ?? null,
        [state.questions, state.currentQuestionIndex]
    );

    const startTest = useCallback(() => {
        const question = generateNextIQQuestion(1);
        dispatch({ type: 'START_TEST', question });
    }, []);

    const answerQuestion = useCallback(
        (questionId: string, selectedOptionIndex: number | null, isCorrect: boolean, timeTaken: number, timedOut: boolean) => {
            dispatch({ type: 'ANSWER_QUESTION', questionId, selectedOptionIndex, isCorrect, timeTaken, timedOut });
        },
        []
    );

    const nextQuestion = useCallback(() => {
        const nextNum = state.questions.length + 1;
        const question = generateNextIQQuestion(nextNum);
        dispatch({ type: 'NEXT_QUESTION', question });
    }, [state.questions.length]);

    const completeTest = useCallback(async () => {
        if (state.answers.length === 0) return;
        const result = calculateIQResult(state.answers);
        try {
            await saveIQTestResult(user?.uid || 'anonymous', user?.email || 'anonymous', result);
        } catch (error) {
            console.error('Failed to save IQ test result:', error);
        }
        dispatch({ type: 'COMPLETE_TEST', result });
    }, [state.answers, user]);

    const resetTest = useCallback(() => { dispatch({ type: 'RESET_TEST' }); }, []);
    const startReview = useCallback(() => { dispatch({ type: 'START_REVIEW' }); }, []);
    const reviewQuestion = useCallback((index: number) => { dispatch({ type: 'REVIEW_QUESTION', index }); }, []);
    const exitReview = useCallback(() => { dispatch({ type: 'EXIT_REVIEW' }); }, []);

    const value: IQTestContextValue = {
        state, currentQuestion, startTest, answerQuestion, nextQuestion,
        completeTest, resetTest, startReview, reviewQuestion, exitReview,
    };

    return <IQTestContext.Provider value={value}>{children}</IQTestContext.Provider>;
}

// ----------------------------------------------------------------------
// Hook
// ----------------------------------------------------------------------
export function useIQTest(): IQTestContextValue {
    const context = useContext(IQTestContext);
    if (!context) throw new Error('useIQTest must be used within an IQTestProvider');
    return context;
}
