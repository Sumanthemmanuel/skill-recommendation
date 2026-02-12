import { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react';
import { generateRandomQuestions, type IQQuestion, TOTAL_IQ_QUESTIONS } from '../lib/iqQuestions';
import { calculateIQResult, type IQAnswer, type IQResult } from '../lib/iqScoring';
import { saveIQTestResult } from '../lib/iqService';
import { useAuth } from './AuthContext';

interface IQTestState {
    questions: IQQuestion[];
    currentQuestionIndex: number;
    answers: IQAnswer[];
    isComplete: boolean;
    startedAt: Date | null;
    questionStartedAt: Date | null;
    result: IQResult | null;
}

type IQTestAction =
    | { type: 'START_TEST'; questions: IQQuestion[] }
    | { type: 'START_QUESTION' }
    | { type: 'ANSWER_QUESTION'; questionId: string; selectedOptionId: string | null; isCorrect: boolean; timeTaken: number; timedOut: boolean }
    | { type: 'NEXT_QUESTION' }
    | { type: 'COMPLETE_TEST'; result: IQResult }
    | { type: 'RESET_TEST' };

const initialState: IQTestState = {
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    isComplete: false,
    startedAt: null,
    questionStartedAt: null,
    result: null,
};

function iqTestReducer(state: IQTestState, action: IQTestAction): IQTestState {
    switch (action.type) {
        case 'START_TEST':
            return {
                ...initialState,
                questions: action.questions,
                startedAt: new Date(),
                questionStartedAt: new Date(),
            };
        case 'START_QUESTION':
            return { ...state, questionStartedAt: new Date() };
        case 'ANSWER_QUESTION': {
            const newAnswers = [...state.answers, {
                questionId: action.questionId,
                selectedOptionId: action.selectedOptionId,
                isCorrect: action.isCorrect,
                timeTaken: action.timeTaken,
                timedOut: action.timedOut,
            }];
            return { ...state, answers: newAnswers };
        }
        case 'NEXT_QUESTION': {
            const nextIndex = state.currentQuestionIndex + 1;
            if (nextIndex >= state.questions.length) {
                const result = calculateIQResult(state.answers);
                return { ...state, isComplete: true, result };
            }
            return { ...state, currentQuestionIndex: nextIndex, questionStartedAt: new Date() };
        }
        case 'COMPLETE_TEST':
            return { ...state, isComplete: true, result: action.result };
        case 'RESET_TEST':
            return initialState;
        default:
            return state;
    }
}

interface IQTestContextType {
    state: IQTestState;
    currentQuestion: IQQuestion | null;
    progress: number;
    startTest: () => void;
    answerQuestion: (questionId: string, selectedOptionId: string | null, isCorrect: boolean, timeTaken: number, timedOut: boolean) => void;
    nextQuestion: () => void;
    completeTest: () => void;
    resetTest: () => void;
}

const IQTestContext = createContext<IQTestContextType | undefined>(undefined);

export function IQTestProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(iqTestReducer, initialState);
    const { user } = useAuth();

    const currentQuestion =
        state.questions.length > 0 ? state.questions[state.currentQuestionIndex] || null : null;
    const progress = state.questions.length > 0
        ? (state.currentQuestionIndex / state.questions.length) * 100
        : 0;

    const startTest = useCallback(() => {
        const questions = generateRandomQuestions();
        dispatch({ type: 'START_TEST', questions });
    }, []);

    const answerQuestion = useCallback(
        (questionId: string, selectedOptionId: string | null, isCorrect: boolean, timeTaken: number, timedOut: boolean) => {
            dispatch({ type: 'ANSWER_QUESTION', questionId, selectedOptionId, isCorrect, timeTaken, timedOut });
        },
        []
    );

    const nextQuestion = useCallback(() => {
        dispatch({ type: 'NEXT_QUESTION' });
    }, []);

    const completeTest = useCallback(() => {
        const result = calculateIQResult(state.answers);
        // Save to Firebase
        saveIQTestResult(user?.uid || 'anonymous', user?.email || 'anonymous', result)
            .catch(err => console.warn('Failed to save IQ result:', err));
        dispatch({ type: 'COMPLETE_TEST', result });
    }, [state.answers, user]);

    const resetTest = useCallback(() => {
        dispatch({ type: 'RESET_TEST' });
    }, []);

    return (
        <IQTestContext.Provider
            value={{ state, currentQuestion, progress, startTest, answerQuestion, nextQuestion, completeTest, resetTest }}
        >
            {children}
        </IQTestContext.Provider>
    );
}

export function useIQTest() {
    const context = useContext(IQTestContext);
    if (!context) throw new Error('useIQTest must be used within an IQTestProvider');
    return context;
}
