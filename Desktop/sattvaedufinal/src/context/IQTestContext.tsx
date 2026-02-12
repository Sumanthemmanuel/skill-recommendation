import { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react';
import { IQ_QUESTIONS, type IQQuestion } from '../lib/iqQuestions';
import { calculateIQResult, type IQAnswer, type IQResult } from '../lib/iqScoring';

interface IQTestState {
    currentQuestionIndex: number;
    answers: IQAnswer[];
    isComplete: boolean;
    startedAt: Date | null;
    questionStartedAt: Date | null;
    result: IQResult | null;
}

type IQTestAction =
    | { type: 'START_TEST' }
    | { type: 'START_QUESTION' }
    | { type: 'ANSWER_QUESTION'; questionId: string; selectedOptionId: string | null; isCorrect: boolean; timeTaken: number; timedOut: boolean }
    | { type: 'NEXT_QUESTION' }
    | { type: 'COMPLETE_TEST' }
    | { type: 'RESET_TEST' };

const initialState: IQTestState = {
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
                startedAt: new Date(),
                questionStartedAt: new Date(),
            };
        case 'START_QUESTION':
            return {
                ...state,
                questionStartedAt: new Date(),
            };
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
            if (nextIndex >= IQ_QUESTIONS.length) {
                const result = calculateIQResult(state.answers);
                return { ...state, isComplete: true, result };
            }
            return {
                ...state,
                currentQuestionIndex: nextIndex,
                questionStartedAt: new Date(),
            };
        }
        case 'COMPLETE_TEST': {
            const result = calculateIQResult(state.answers);
            return { ...state, isComplete: true, result };
        }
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

    const currentQuestion = IQ_QUESTIONS[state.currentQuestionIndex] || null;
    const progress = ((state.currentQuestionIndex) / IQ_QUESTIONS.length) * 100;

    const startTest = useCallback(() => {
        dispatch({ type: 'START_TEST' });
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
        dispatch({ type: 'COMPLETE_TEST' });
    }, []);

    const resetTest = useCallback(() => {
        dispatch({ type: 'RESET_TEST' });
    }, []);

    return (
        <IQTestContext.Provider
            value={{
                state,
                currentQuestion,
                progress,
                startTest,
                answerQuestion,
                nextQuestion,
                completeTest,
                resetTest,
            }}
        >
            {children}
        </IQTestContext.Provider>
    );
}

export function useIQTest() {
    const context = useContext(IQTestContext);
    if (!context) {
        throw new Error('useIQTest must be used within an IQTestProvider');
    }
    return context;
}
