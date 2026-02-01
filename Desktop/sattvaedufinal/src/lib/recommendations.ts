import type { Recommendation, AssessmentProfile } from './types';

const ALL_RECOMMENDATIONS: Recommendation[] = [
    // Immediate Actions
    {
        id: 'breathe',
        title: 'Try Box Breathing',
        description: 'A simple 4-4-4-4 breathing technique to calm your nervous system right now.',
        icon: 'air',
        category: 'immediate',
        priority: 1,
        domains: ['anxiety', 'crisis', 'physical_symptoms'],
        link: '/resources/breathing'
    },
    {
        id: 'grounding',
        title: '5-4-3-2-1 Grounding',
        description: 'Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.',
        icon: 'nature',
        category: 'immediate',
        priority: 1,
        domains: ['anxiety', 'trauma', 'crisis']
    },
    {
        id: 'reach_out',
        title: 'Talk to Someone',
        description: 'Reach out to a trusted friend, family member, or counselor today.',
        icon: 'phone_in_talk',
        category: 'immediate',
        priority: 1,
        domains: ['crisis', 'social_connection', 'mood']
    },

    // Daily Practices
    {
        id: 'sleep_hygiene',
        title: 'Improve Sleep Hygiene',
        description: 'Set a consistent bedtime, avoid screens 1 hour before sleep, keep your room cool.',
        icon: 'bedtime',
        category: 'daily',
        priority: 2,
        domains: ['sleep', 'mood', 'attention']
    },
    {
        id: 'mindful_morning',
        title: 'Mindful Morning Routine',
        description: 'Start your day with 5 minutes of mindfulness before checking your phone.',
        icon: 'wb_sunny',
        category: 'daily',
        priority: 2,
        domains: ['digital_wellness', 'anxiety', 'attention']
    },
    {
        id: 'movement',
        title: 'Daily Movement',
        description: '20 minutes of walking, yoga, or any movement you enjoy.',
        icon: 'directions_walk',
        category: 'daily',
        priority: 2,
        domains: ['mood', 'anxiety', 'physical_symptoms', 'academic_burnout']
    },
    {
        id: 'journaling',
        title: 'Reflective Journaling',
        description: 'Write 3 things you\'re grateful for and 1 challenge you\'re working on.',
        icon: 'edit_note',
        category: 'daily',
        priority: 2,
        domains: ['mood', 'intrusive_thoughts', 'trauma']
    },
    {
        id: 'study_breaks',
        title: 'Pomodoro Study Sessions',
        description: '25 minutes of focused study, then a 5-minute break. Rest matters.',
        icon: 'timer',
        category: 'daily',
        priority: 2,
        domains: ['academic_burnout', 'attention', 'physical_symptoms']
    },
    {
        id: 'social_time',
        title: 'Schedule Social Time',
        description: 'Block time for friends or family, even just 15 minutes of meaningful connection.',
        icon: 'people',
        category: 'daily',
        priority: 2,
        domains: ['social_connection', 'mood']
    },
    {
        id: 'digital_detox',
        title: 'Digital Boundaries',
        description: 'Set app limits, designate phone-free zones, or try a 1-hour daily detox.',
        icon: 'phone_disabled',
        category: 'daily',
        priority: 2,
        domains: ['digital_wellness', 'attention', 'sleep']
    },
    {
        id: 'nutrition',
        title: 'Nourishing Meals',
        description: 'Eat regular, balanced meals. Skipping meals affects mood and focus.',
        icon: 'restaurant',
        category: 'daily',
        priority: 2,
        domains: ['body_image', 'mood', 'physical_symptoms']
    },

    // Professional Resources
    {
        id: 'counselor',
        title: 'Campus Counseling',
        description: 'Your college likely offers free counseling services. Consider booking a session.',
        icon: 'psychology',
        category: 'professional',
        priority: 3,
        domains: ['mood', 'anxiety', 'trauma', 'crisis', 'body_image', 'substance_use']
    },
    {
        id: 'therapist',
        title: 'Find a Therapist',
        description: 'A mental health professional can provide personalized support and strategies.',
        icon: 'medical_services',
        category: 'professional',
        priority: 3,
        domains: ['mood', 'anxiety', 'intrusive_thoughts', 'trauma', 'crisis']
    },
    {
        id: 'peer_support',
        title: 'Peer Support Groups',
        description: 'Connect with others who understand. Group support can be powerful.',
        icon: 'groups',
        category: 'professional',
        priority: 3,
        domains: ['social_connection', 'substance_use', 'academic_burnout']
    },

    // Resources
    {
        id: 'meditation_app',
        title: 'Try a Meditation App',
        description: 'Apps like Headspace, Calm, or Insight Timer offer guided practices.',
        icon: 'self_improvement',
        category: 'resource',
        priority: 4,
        domains: ['anxiety', 'sleep', 'attention', 'mood']
    },
    {
        id: 'helpline',
        title: 'Mental Health Helplines',
        description: 'iCall: 9152987821 | Vandrevala: 1860-2662-345 | Available 24/7',
        icon: 'call',
        category: 'resource',
        priority: 1,
        domains: ['crisis', 'mood', 'anxiety']
    },
    {
        id: 'self_care_plan',
        title: 'Create a Self-Care Plan',
        description: 'Identify activities that recharge you and schedule them weekly.',
        icon: 'spa',
        category: 'resource',
        priority: 4,
        domains: ['academic_burnout', 'mood', 'physical_symptoms']
    }
];

/**
 * Get personalized recommendations based on assessment profile
 */
export function getRecommendations(profile: AssessmentProfile): Recommendation[] {
    const recommendations: Recommendation[] = [];
    const addedIds = new Set<string>();

    // Priority 1: Crisis-related recommendations
    if (profile.riskAreas.includes('crisis')) {
        const crisisRecs = ALL_RECOMMENDATIONS.filter(
            r => r.domains.includes('crisis') && r.priority === 1
        );
        crisisRecs.forEach(r => {
            if (!addedIds.has(r.id)) {
                recommendations.push(r);
                addedIds.add(r.id);
            }
        });
    }

    // Priority 2: Recommendations for elevated/high risk areas
    profile.riskAreas.forEach(domain => {
        const domainRecs = ALL_RECOMMENDATIONS.filter(
            r => r.domains.includes(domain) && !addedIds.has(r.id)
        );
        domainRecs.forEach(r => {
            if (!addedIds.has(r.id) && recommendations.length < 8) {
                recommendations.push(r);
                addedIds.add(r.id);
            }
        });
    });

    // Priority 3: General recommendations if we have few
    if (recommendations.length < 4) {
        const generalRecs = ALL_RECOMMENDATIONS
            .filter(r => r.category === 'daily' && !addedIds.has(r.id))
            .slice(0, 4 - recommendations.length);
        generalRecs.forEach(r => {
            recommendations.push(r);
            addedIds.add(r.id);
        });
    }

    // Sort by priority and category
    return recommendations.sort((a, b) => {
        if (a.priority !== b.priority) return a.priority - b.priority;
        const categoryOrder = ['immediate', 'daily', 'professional', 'resource'];
        return categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
    });
}

/**
 * Get category-specific recommendations
 */
export function getRecommendationsByCategory(
    profile: AssessmentProfile,
    category: 'immediate' | 'daily' | 'professional' | 'resource'
): Recommendation[] {
    const allRecs = getRecommendations(profile);
    return allRecs.filter(r => r.category === category);
}

/**
 * Get a motivational message based on profile
 */
export function getMotivationalMessage(profile: AssessmentProfile): {
    title: string;
    message: string;
    hindiMessage: string;
} {
    if (profile.overallScore >= 80) {
        return {
            title: 'You\'re Thriving! 🌟',
            message: 'Your mental wellness is strong. Keep nurturing these positive habits.',
            hindiMessage: 'आपकी मानसिक सेहत मजबूत है। इन अच्छी आदतों को बनाए रखें।'
        };
    } else if (profile.overallScore >= 60) {
        return {
            title: 'You\'re On the Right Path 🌿',
            message: 'You\'re managing well. Small adjustments can make a big difference.',
            hindiMessage: 'आप अच्छी तरह से संभाल रहे हैं। छोटे बदलाव बड़ा फर्क ला सकते हैं।'
        };
    } else if (profile.overallScore >= 40) {
        return {
            title: 'Your Well-being Matters 💚',
            message: 'It\'s okay to need support. Taking this step shows courage.',
            hindiMessage: 'सहायता की जरूरत होना ठीक है। यह कदम उठाना साहस दिखाता है।'
        };
    } else {
        return {
            title: 'We\'re Here For You 🤗',
            message: 'You\'re not alone. Reaching out for help is a sign of strength.',
            hindiMessage: 'आप अकेले नहीं हैं। मदद मांगना ताकत की निशानी है।'
        };
    }
}
