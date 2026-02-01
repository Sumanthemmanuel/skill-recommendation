// Domain types for assessment
export type DomainId =
    | 'mood'
    | 'anxiety'
    | 'sleep'
    | 'intrusive_thoughts'
    | 'body_image'
    | 'digital_wellness'
    | 'attention'
    | 'crisis'
    | 'social_connection'
    | 'academic_burnout'
    | 'physical_symptoms'
    | 'substance_use'
    | 'trauma';

export type RiskLevel = 'low' | 'moderate' | 'elevated' | 'high';

export interface AnswerOption {
    id: string;
    value: number;
    label: string;
    hindiLabel?: string;
    kannadaLabel?: string;
    icon?: string;
    description?: string;
    hindiDescription?: string;
    kannadaDescription?: string;
}

export interface Question {
    id: string;
    number: number;
    domain: DomainId;
    category: string;
    categoryIcon: string;
    title: string;
    hindiTitle?: string;
    kannadaTitle?: string;
    description: string;
    hindiDescription?: string;
    kannadaDescription?: string;
    audio?: string; // Path to English audio file (MP3)
    hindiAudio?: string; // Path to Hindi audio file (MP3)
    kannadaAudio?: string; // Path to Kannada audio file (MP3)
    audioAac?: string; // Path to English audio file (AAC/M4A) - higher quality
    hindiAudioAac?: string; // Path to Hindi audio file (AAC/M4A) - higher quality
    kannadaAudioAac?: string; // Path to Kannada audio file (AAC/M4A) - higher quality
    sensitivityLevel: number; // 0-1, higher = more sensitive
    isCritical: boolean;
    options: AnswerOption[];
}

export interface UserResponse {
    questionId: string;
    value: number | null;
    skipped: boolean;
    timestamp: Date;
}

export interface DomainScore {
    domain: DomainId;
    label: string;
    raw: number;
    normalized: number; // 0-100
    weighted: number;
    riskLevel: RiskLevel;
    maxPossible: number;
    questionsAnswered: number;
    questionsSkipped: number;
}

export interface AssessmentProfile {
    overallScore: number; // 0-100 wellness score (higher = better)
    comfortScore: number; // 0-1
    domainScores: DomainScore[];
    riskAreas: DomainId[];
    strengthAreas: DomainId[];
    completionRate: number;
    totalQuestions: number;
    answeredQuestions: number;
    skippedQuestions: number;
    timestamp: Date;
}

export interface Recommendation {
    id: string;
    title: string;
    description: string;
    icon: string;
    category: 'immediate' | 'daily' | 'professional' | 'resource';
    priority: number;
    domains: DomainId[];
    link?: string;
}

export interface CrisisResource {
    name: string;
    phone: string;
    description: string;
    available: string;
}

// Theme types
export type Theme = 'light' | 'dark' | 'system';

// Navigation types
export interface NavItem {
    label: string;
    href: string;
    icon?: string;
}
