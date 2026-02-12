// IQ Test Scoring Logic
// Inspired by NIMHANS cognitive assessment methodology

import type { IQDomain } from './iqQuestions';
import { IQ_DOMAIN_LABELS } from './iqQuestions';

export interface IQAnswer {
    questionId: string;
    selectedOptionId: string | null;
    isCorrect: boolean;
    timeTaken: number; // seconds
    timedOut: boolean;
}

export interface IQDomainScore {
    domain: IQDomain;
    label: string;
    correct: number;
    total: number;
    percentage: number;
    avgTime: number;
}

export interface IQResult {
    iqScore: number;
    percentile: number;
    classification: string;
    totalCorrect: number;
    totalQuestions: number;
    accuracy: number;
    avgTimePerQuestion: number;
    domainScores: IQDomainScore[];
    completedAt: Date;
}

const IQ_CLASSIFICATIONS = [
    { min: 145, label: 'Exceptional / Genius' },
    { min: 130, label: 'Very Superior' },
    { min: 120, label: 'Superior' },
    { min: 110, label: 'Above Average' },
    { min: 100, label: 'Average' },
    { min: 90, label: 'Low Average' },
    { min: 80, label: 'Below Average' },
    { min: 70, label: 'Borderline' },
    { min: 0, label: 'Needs Development' },
];

function getClassification(score: number): string {
    for (const c of IQ_CLASSIFICATIONS) {
        if (score >= c.min) return c.label;
    }
    return 'Needs Development';
}

function getPercentile(score: number): number {
    // Approximate percentile based on normal distribution (mean=100, SD=15)
    if (score >= 145) return 99.9;
    if (score >= 130) return 98;
    if (score >= 120) return 91;
    if (score >= 115) return 84;
    if (score >= 110) return 75;
    if (score >= 105) return 63;
    if (score >= 100) return 50;
    if (score >= 95) return 37;
    if (score >= 90) return 25;
    if (score >= 85) return 16;
    if (score >= 80) return 9;
    if (score >= 70) return 2;
    return 1;
}

export function calculateIQResult(answers: IQAnswer[]): IQResult {
    const totalQuestions = answers.length;
    const totalCorrect = answers.filter(a => a.isCorrect).length;
    const accuracy = totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0;
    const avgTime = totalQuestions > 0
        ? answers.reduce((sum, a) => sum + a.timeTaken, 0) / totalQuestions
        : 0;

    // Base IQ score calculation:
    // - Accuracy contributes 70% of the score range
    // - Speed contributes 30% of the score range
    // Score range: 70 - 145
    const scoreRange = 75; // 145 - 70
    const baseScore = 70;

    // Accuracy component (0-1)
    const accuracyComponent = accuracy / 100;

    // Speed component: faster = better, max 60s per question
    // If avg time < 15s → max speed bonus, > 50s → min bonus
    const speedComponent = Math.max(0, Math.min(1, (50 - avgTime) / 35));

    const rawScore = baseScore + (accuracyComponent * 0.7 + speedComponent * 0.3) * scoreRange;
    const iqScore = Math.round(Math.max(70, Math.min(145, rawScore)));

    // Domain-wise breakdown
    const domainMap = new Map<IQDomain, IQAnswer[]>();
    const domains: IQDomain[] = [
        'pattern_recognition',
        'logical_reasoning',
        'numerical_ability',
        'spatial_reasoning',
        'verbal_intelligence'
    ];

    // Group answers by domain using question ID prefix
    // pr = pattern_recognition, lr = logical_reasoning, na = numerical_ability,
    // sr = spatial_reasoning, vi = verbal_intelligence
    const domainPrefixes: Record<IQDomain, string> = {
        pattern_recognition: 'pr',
        logical_reasoning: 'lr',
        numerical_ability: 'na',
        spatial_reasoning: 'sr',
        verbal_intelligence: 'vi',
    };

    for (const domain of domains) {
        const prefix = domainPrefixes[domain];
        const domainAnswers = answers.filter(a =>
            a.questionId.startsWith(prefix)
        );
        domainMap.set(domain, domainAnswers);
    }

    const domainScores: IQDomainScore[] = domains.map(domain => {
        const domainAnswers = domainMap.get(domain) || [];
        const correct = domainAnswers.filter(a => a.isCorrect).length;
        const total = domainAnswers.length;
        const avgDomainTime = total > 0
            ? domainAnswers.reduce((sum, a) => sum + a.timeTaken, 0) / total
            : 0;

        return {
            domain,
            label: IQ_DOMAIN_LABELS[domain],
            correct,
            total,
            percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
            avgTime: Math.round(avgDomainTime * 10) / 10,
        };
    });

    return {
        iqScore,
        percentile: getPercentile(iqScore),
        classification: getClassification(iqScore),
        totalCorrect,
        totalQuestions,
        accuracy: Math.round(accuracy),
        avgTimePerQuestion: Math.round(avgTime * 10) / 10,
        domainScores,
        completedAt: new Date(),
    };
}
