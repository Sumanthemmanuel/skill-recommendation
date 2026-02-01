import type {
    DomainId,
    RiskLevel,
    UserResponse,
    DomainScore,
    AssessmentProfile,
    Question
} from './types';
import {
    QUESTIONS,
    DOMAIN_LABELS,
    DOMAIN_WEIGHTS,
    DOMAIN_RELIABILITY,
    RISK_CUTOFFS
} from './questions';

/**
 * Calculate the risk level based on normalized score
 */
export function classifyRisk(normalizedScore: number): RiskLevel {
    if (normalizedScore <= RISK_CUTOFFS.low) return 'low';
    if (normalizedScore <= RISK_CUTOFFS.moderate) return 'moderate';
    if (normalizedScore <= RISK_CUTOFFS.elevated) return 'elevated';
    return 'high';
}

/**
 * Calculate distress level for a single response
 */
export function calculateDistressScore(
    response: UserResponse,
    question: Question
): number {
    if (response.skipped || response.value === null) return 0;

    // Critical questions have higher distress weight
    const criticalMultiplier = question.isCritical ? 1.5 : 1;
    const sensitivityMultiplier = question.sensitivityLevel;

    // Normalize value to 0-1 range (max value is 3)
    const normalizedValue = response.value / 3;

    return normalizedValue * criticalMultiplier * sensitivityMultiplier;
}

/**
 * Check if distress threshold is exceeded
 */
export function isDistressTriggered(
    distressScore: number,
    threshold: number = 0.7
): boolean {
    return distressScore > threshold;
}

/**
 * Update comfort score based on response
 */
export function updateComfortScore(
    currentScore: number,
    response: UserResponse,
    question: Question
): number {
    // If skipped, decrease comfort
    if (response.skipped) {
        return Math.max(0, currentScore - 0.1);
    }

    // If answered sensitive question, increase comfort
    if (question.sensitivityLevel > 0.7 && response.value !== null) {
        return Math.min(1, currentScore + 0.05);
    }

    // High distress responses slightly decrease comfort
    if (response.value !== null && response.value >= 2) {
        const distress = calculateDistressScore(response, question);
        if (distress > 0.5) {
            return Math.max(0, currentScore - 0.03);
        }
    }

    return currentScore;
}

/**
 * Calculate domain score for a specific domain
 */
export function calculateDomainScore(
    responses: UserResponse[],
    domain: DomainId
): DomainScore {
    // Get all questions for this domain
    const domainQuestions = QUESTIONS.filter(q => q.domain === domain);
    const domainResponses = responses.filter(r =>
        domainQuestions.some(q => q.id === r.questionId)
    );

    // Calculate raw score (sum of response values)
    let rawScore = 0;
    let answered = 0;
    let skipped = 0;

    domainResponses.forEach(r => {
        if (r.skipped || r.value === null || r.value < 0) {
            skipped++;
        } else {
            rawScore += r.value;
            answered++;
        }
    });

    // Calculate max possible (3 points per question)
    const maxPossible = domainQuestions.length * 3;

    // Normalize to 0-100 scale
    // If all questions skipped, use 50 as neutral
    const normalized = answered > 0
        ? (rawScore / (answered * 3)) * 100
        : 50;

    // Apply reliability weighting
    const reliability = DOMAIN_RELIABILITY[domain] || 0.8;
    const maxReliability = 0.92; // Max Cronbach's alpha in our data
    const reliabilityWeight = reliability / maxReliability;
    const weighted = normalized * reliabilityWeight;

    // Classify risk level
    const riskLevel = classifyRisk(weighted);

    return {
        domain,
        label: DOMAIN_LABELS[domain] || domain,
        raw: rawScore,
        normalized,
        weighted,
        riskLevel,
        maxPossible,
        questionsAnswered: answered,
        questionsSkipped: skipped
    };
}

/**
 * Generate complete assessment profile
 */
export function generateAssessmentProfile(
    responses: UserResponse[],
    comfortScore: number
): AssessmentProfile {
    // Get all unique domains
    const domains = [...new Set(QUESTIONS.map(q => q.domain))];

    // Calculate scores for each domain
    const domainScores = domains.map(domain =>
        calculateDomainScore(responses, domain)
    );

    // Calculate overall wellness score (inverted - higher is better)
    // weighted average of all domain scores, inverted
    let totalWeight = 0;
    let weightedSum = 0;

    domainScores.forEach(ds => {
        const weight = DOMAIN_WEIGHTS[ds.domain] || 0.1;
        totalWeight += weight;
        // Invert so that lower distress = higher wellness
        weightedSum += (100 - ds.weighted) * weight;
    });

    const overallScore = totalWeight > 0 ? weightedSum / totalWeight : 50;

    // Identify risk and strength areas
    const riskAreas = domainScores
        .filter(ds => ds.riskLevel === 'elevated' || ds.riskLevel === 'high')
        .map(ds => ds.domain);

    const strengthAreas = domainScores
        .filter(ds => ds.riskLevel === 'low')
        .map(ds => ds.domain);

    // Calculate completion stats
    const totalQuestions = QUESTIONS.length;
    const answeredQuestions = responses.filter(r => !r.skipped && r.value !== null && r.value >= 0).length;
    const skippedQuestions = responses.filter(r => r.skipped).length;
    const completionRate = (responses.length / totalQuestions) * 100;

    return {
        overallScore: Math.round(overallScore),
        comfortScore,
        domainScores,
        riskAreas,
        strengthAreas,
        completionRate,
        totalQuestions,
        answeredQuestions,
        skippedQuestions,
        timestamp: new Date()
    };
}

/**
 * Get wellness level description based on overall score
 */
export function getWellnessLevel(score: number): {
    level: string;
    description: string;
    color: string;
} {
    if (score >= 80) {
        return {
            level: 'Thriving',
            description: 'You\'re doing well! Keep nurturing your mental health.',
            color: 'green'
        };
    } else if (score >= 60) {
        return {
            level: 'Managing Well',
            description: 'You\'re coping reasonably well with some areas to focus on.',
            color: 'teal'
        };
    } else if (score >= 40) {
        return {
            level: 'Needs Attention',
            description: 'Some areas need care. Consider reaching out for support.',
            color: 'yellow'
        };
    } else if (score >= 20) {
        return {
            level: 'Struggling',
            description: 'You may benefit from speaking with someone. Help is available.',
            color: 'orange'
        };
    } else {
        return {
            level: 'Critical',
            description: 'Please reach out to a mental health professional or helpline.',
            color: 'red'
        };
    }
}

/**
 * Check if adaptive skip should be applied
 */
export function shouldSkipRelatedQuestions(
    response: UserResponse,
    question: Question
): boolean {
    // If user indicates no issues in a domain, related questions become optional
    if (response.value === 0 && question.sensitivityLevel < 0.7) {
        return true;
    }
    return false;
}

/**
 * Apply language modulation based on comfort score
 */
export function getModulatedLanguage(
    _question: Question,
    comfortScore: number
): { showHindi: boolean; gentler: boolean } {
    return {
        // Show Hindi when comfort is moderate to high
        showHindi: comfortScore >= 0.4,
        // Use gentler language when comfort is low
        gentler: comfortScore < 0.3
    };
}
