// IQ Test Questions - Multilingual Question Bank (1000+ questions)
// Inspired by NIMHANS cognitive assessment frameworks
// Questions generated across 5 domains with en/hi/kn translations

import type { IQQuestion, IQQuestionRaw, IQDomain, IQLanguage } from './iqTypes';
import {
    generatePatternQuestions,
    generateLogicalQuestions,
    generateNumericalQuestions,
    generateSpatialQuestions,
    generateVerbalQuestions,
} from './iq/index';

// Re-export types and constants from iqTypes
export type { IQQuestion, IQOption, IQDomain, IQLanguage, IQQuestionRaw } from './iqTypes';
export {
    IQ_DOMAIN_LABELS,
    IQ_DOMAIN_ICONS,
    IQ_DOMAIN_COLORS,
    getQuestionText,
    getOptionsForQuestion,
} from './iqTypes';

// ============================================================
// FULL QUESTION BANK: 1000+ questions (200+ per domain)
// ============================================================

let _allQuestions: IQQuestionRaw[] | null = null;

function getAllQuestions(): IQQuestionRaw[] {
    if (!_allQuestions) {
        _allQuestions = [
            ...generatePatternQuestions(),
            ...generateLogicalQuestions(),
            ...generateNumericalQuestions(),
            ...generateSpatialQuestions(),
            ...generateVerbalQuestions(),
        ];
    }
    return _allQuestions;
}

// ============================================================
// RANDOMIZATION: Select 3 questions per domain (15 total)
// ============================================================

function shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

export function generateRandomQuestions(questionsPerDomain: number = 3): IQQuestion[] {
    const allQuestions = getAllQuestions();
    const domains: IQDomain[] = [
        'pattern_recognition',
        'logical_reasoning',
        'numerical_ability',
        'spatial_reasoning',
        'verbal_intelligence',
    ];

    const selected: IQQuestionRaw[] = [];

    for (const domain of domains) {
        const domainQuestions = allQuestions.filter(q => q.domain === domain);
        const shuffled = shuffleArray(domainQuestions);
        selected.push(...shuffled.slice(0, questionsPerDomain));
    }

    // Shuffle all selected questions for variety
    const finalQuestions = shuffleArray(selected);

    // Assign numbers and convert to IQQuestion
    return finalQuestions.map((q, index) => ({
        ...q,
        number: index + 1,
    }));
}

export const TOTAL_IQ_QUESTIONS = 15;

// Lazy-compute total question bank size
let _totalBank: number | null = null;
export function getTotalQuestionBank(): number {
    if (_totalBank === null) {
        _totalBank = getAllQuestions().length;
    }
    return _totalBank;
}

// Keep backward-compatible export (computed lazily)
export const TOTAL_QUESTION_BANK = 1000; // Approximate; actual count from generators
