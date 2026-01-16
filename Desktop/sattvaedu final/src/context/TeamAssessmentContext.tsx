import { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react';
import { TEAM_QUESTIONS, calculateRoleAllocation, type SectionScores, type RoleAllocation } from '../lib/teamAssessmentQuestions';
import { saveTeamAssessmentResult } from '../lib/teamAssessmentService';

// State types
interface TeamAssessmentState {
    isAuthenticated: boolean;
    username: string;
    currentQuestionIndex: number;
    answers: { [questionId: number]: string };
    startTime: number | null;
    timeRemaining: number; // in seconds
    tabViolations: number;
    isTerminated: boolean;
    isComplete: boolean;
    webcamEnabled: boolean;
    scores: SectionScores | null;
    roleAllocation: RoleAllocation | null;
}

// Action types
type TeamAssessmentAction =
    | { type: 'LOGIN'; username: string }
    | { type: 'LOGOUT' }
    | { type: 'START_ASSESSMENT' }
    | { type: 'ANSWER_QUESTION'; questionId: number; answer: string }
    | { type: 'NEXT_QUESTION' }
    | { type: 'PREV_QUESTION' }
    | { type: 'UPDATE_TIME'; timeRemaining: number }
    | { type: 'TAB_VIOLATION' }
    | { type: 'TERMINATE' }
    | { type: 'SET_WEBCAM'; enabled: boolean }
    | { type: 'COMPLETE_ASSESSMENT'; scores: SectionScores; roleAllocation: RoleAllocation };

const initialState: TeamAssessmentState = {
    isAuthenticated: false,
    username: '',
    currentQuestionIndex: 0,
    answers: {},
    startTime: null,
    timeRemaining: 45 * 60, // 45 minutes in seconds
    tabViolations: 0,
    isTerminated: false,
    isComplete: false,
    webcamEnabled: false,
    scores: null,
    roleAllocation: null,
};

function reducer(state: TeamAssessmentState, action: TeamAssessmentAction): TeamAssessmentState {
    switch (action.type) {
        case 'LOGIN':
            return { ...state, isAuthenticated: true, username: action.username };
        case 'LOGOUT':
            return { ...initialState };
        case 'START_ASSESSMENT':
            return { ...state, startTime: Date.now() };
        case 'ANSWER_QUESTION':
            return {
                ...state,
                answers: { ...state.answers, [action.questionId]: action.answer },
            };
        case 'NEXT_QUESTION':
            return {
                ...state,
                currentQuestionIndex: Math.min(state.currentQuestionIndex + 1, TEAM_QUESTIONS.length - 1),
            };
        case 'PREV_QUESTION':
            return {
                ...state,
                currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
            };
        case 'UPDATE_TIME':
            return { ...state, timeRemaining: action.timeRemaining };
        case 'TAB_VIOLATION':
            const newViolations = state.tabViolations + 1;
            return {
                ...state,
                tabViolations: newViolations,
                isTerminated: newViolations >= 3,
            };
        case 'TERMINATE':
            return { ...state, isTerminated: true };
        case 'SET_WEBCAM':
            return { ...state, webcamEnabled: action.enabled };
        case 'COMPLETE_ASSESSMENT':
            return {
                ...state,
                isComplete: true,
                scores: action.scores,
                roleAllocation: action.roleAllocation
            };
        default:
            return state;
    }
}

// Context
interface TeamAssessmentContextType {
    state: TeamAssessmentState;
    login: (username: string) => void;
    logout: () => void;
    startAssessment: () => void;
    answerQuestion: (questionId: number, answer: string) => void;
    nextQuestion: () => void;
    prevQuestion: () => void;
    updateTime: (timeRemaining: number) => void;
    recordTabViolation: () => void;
    terminate: () => void;
    setWebcam: (enabled: boolean) => void;
    submitAssessment: () => Promise<void>;
    currentQuestion: typeof TEAM_QUESTIONS[0] | null;
    progress: number;
}

const TeamAssessmentContext = createContext<TeamAssessmentContextType | null>(null);

export function TeamAssessmentProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    const login = useCallback((username: string) => {
        dispatch({ type: 'LOGIN', username });
    }, []);

    const logout = useCallback(() => {
        dispatch({ type: 'LOGOUT' });
    }, []);

    const startAssessment = useCallback(() => {
        dispatch({ type: 'START_ASSESSMENT' });
    }, []);

    const answerQuestion = useCallback((questionId: number, answer: string) => {
        dispatch({ type: 'ANSWER_QUESTION', questionId, answer });
    }, []);

    const nextQuestion = useCallback(() => {
        dispatch({ type: 'NEXT_QUESTION' });
    }, []);

    const prevQuestion = useCallback(() => {
        dispatch({ type: 'PREV_QUESTION' });
    }, []);

    const updateTime = useCallback((timeRemaining: number) => {
        dispatch({ type: 'UPDATE_TIME', timeRemaining });
    }, []);

    const recordTabViolation = useCallback(() => {
        dispatch({ type: 'TAB_VIOLATION' });
    }, []);

    const terminate = useCallback(() => {
        dispatch({ type: 'TERMINATE' });
    }, []);

    const setWebcam = useCallback((enabled: boolean) => {
        dispatch({ type: 'SET_WEBCAM', enabled });
    }, []);

    const submitAssessment = useCallback(async () => {
        // Calculate scores
        const scores: SectionScores = { A: 0, B: 0, C: 0, D: 0 };

        TEAM_QUESTIONS.forEach((question) => {
            const userAnswer = state.answers[question.id];
            if (userAnswer === question.correctAnswer) {
                scores[question.section] += 1;
            }
        });

        const roleAllocation = calculateRoleAllocation(scores);
        const totalScore = scores.A + scores.B + scores.C + scores.D;
        const timeSpentSeconds = state.startTime ? Math.floor((Date.now() - state.startTime) / 1000) : 0;

        // Dispatch completion FIRST for instant navigation
        dispatch({ type: 'COMPLETE_ASSESSMENT', scores, roleAllocation });

        // Save to Firebase in background (don't await)
        saveTeamAssessmentResult({
            username: state.username,
            answers: state.answers,
            scores,
            totalScore,
            roleAllocation,
            timeSpentSeconds,
            tabViolations: state.tabViolations,
            wasTerminated: state.isTerminated,
            webcamEnabled: state.webcamEnabled,
            completedAt: null,
        }).catch(err => console.error('Background save failed:', err));
    }, [state.answers, state.username, state.startTime, state.tabViolations, state.isTerminated, state.webcamEnabled]);

    const currentQuestion = TEAM_QUESTIONS[state.currentQuestionIndex] || null;
    const progress = ((state.currentQuestionIndex + 1) / TEAM_QUESTIONS.length) * 100;

    return (
        <TeamAssessmentContext.Provider
            value={{
                state,
                login,
                logout,
                startAssessment,
                answerQuestion,
                nextQuestion,
                prevQuestion,
                updateTime,
                recordTabViolation,
                terminate,
                setWebcam,
                submitAssessment,
                currentQuestion,
                progress,
            }}
        >
            {children}
        </TeamAssessmentContext.Provider>
    );
}

export function useTeamAssessment() {
    const context = useContext(TeamAssessmentContext);
    if (!context) {
        throw new Error('useTeamAssessment must be used within a TeamAssessmentProvider');
    }
    return context;
}
