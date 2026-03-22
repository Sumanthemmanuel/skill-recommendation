/**
 * Smart Chatbot Service
 * 
 * Now with BACKEND AI INTEGRATION + rule-based fuzzy matching fallback.
 * Attempts to use the MiniMax LLM via the Node.js backend for high-quality,
 * context-aware responses. Falls back to local rules if offline or API fails.
 */

import { containsCrisisKeyword, CRISIS_RESPONSE, detectLanguage, type ChatMessage } from './chatbotConfig';

const API_BASE_URL = import.meta.env.VITE_API_URL || `${window.location.origin}/api`;

// ── Levenshtein distance (fuzzy matching) ──────────────────────────────────
function levenshtein(a: string, b: string): number {
    const m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            dp[i][j] = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
            );
        }
    }
    return dp[m][n];
}

function fuzzyContains(message: string, pattern: string): boolean {
    const lowerMsg = message.toLowerCase();
    const lowerPat = pattern.toLowerCase();
    if (lowerMsg.includes(lowerPat)) return true;
    if (lowerPat.includes(' ')) return false;
    const words = lowerMsg.split(/\s+/);
    const threshold = lowerPat.length <= 3 ? 0 : lowerPat.length <= 5 ? 1 : 2;
    return words.some(word => levenshtein(word, lowerPat) <= threshold);
}

const SPELLING_CORRECTIONS: Record<string, string> = {
    'helo': 'hello', 'hii': 'hi', 'hiii': 'hi', 'helllo': 'hello', 'heloo': 'hello',
    'namasthe': 'namaste', 'namastey': 'namaste', 'namstey': 'namaste',
    'anxity': 'anxiety', 'anxois': 'anxious', 'anixety': 'anxiety', 'axiety': 'anxiety',
    'depresed': 'depressed', 'depresion': 'depression', 'deppressed': 'depressed',
    'stres': 'stress', 'stresed': 'stressed', 'overhwelmed': 'overwhelmed',
    'suicde': 'suicide', 'sucide': 'suicide', 'assesment': 'assessment',
    'thnks': 'thanks', 'thnx': 'thanks', 'thx': 'thanks', 'thanku': 'thank you',
    'u': 'you', 'ur': 'your', 'r': 'are', 'cn': 'can',
};

function preprocessMessage(message: string): string {
    const words = message.split(/\s+/);
    const corrected = words.map(word => {
        const lower = word.toLowerCase();
        if (SPELLING_CORRECTIONS[lower]) return SPELLING_CORRECTIONS[lower];
        for (const [misspelling, correction] of Object.entries(SPELLING_CORRECTIONS)) {
            if (levenshtein(lower, misspelling) <= 1 && lower.length > 3) return correction;
        }
        return word;
    });
    return corrected.join(' ');
}

// Minimal local knowledge base for fallbacks
const KNOWLEDGE_BASE: Record<string, any> = {
    greetings: {
        patterns: ['hello', 'hi', 'hey', 'namaste'],
        responses: { en: "Hello! 👋 I'm Sattva AI, your mental wellness companion. How can I help you today? 💚" }
    },
    help: {
        patterns: ['help', 'support', 'helpline', 'crisis'],
        responses: { en: "I'm here for you. 💚\n\n📞 iCall: 9152987821\n📞 Vandrevala: 1860-2662-345\n🆘 Emergency: 112" }
    }
};

export interface ChatResponse {
    content: string;
    isCrisis: boolean;
}

/**
 * Get response from Backend API (Primary) or Local Rules (Fallback)
 */
export async function getSmartResponse(userMessage: string, history: ChatMessage[] = []): Promise<ChatResponse> {
    // 1. Crisis Check
    if (containsCrisisKeyword(userMessage)) {
        const lang = detectLanguage(userMessage);
        return { content: CRISIS_RESPONSE[lang], isCrisis: true };
    }

    // 2. Attempt Backend API (MiniMax LLM)
    try {
        const response = await fetch(`${API_BASE_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userMessage,
                messages: history.map(m => ({ role: m.role, content: m.content }))
            })
        });

        if (response.ok) {
            const data = await response.json();
            return { content: data.content, isCrisis: false };
        }
    } catch (e) {
        console.warn('Chat API unavailable, falling back to local rules.', e);
    }

    // 3. Fallback to Local Rules
    const correctedMessage = preprocessMessage(userMessage);
    const lang = detectLanguage(userMessage);

    // Find simple match in minimal local KB
    for (const data of Object.values(KNOWLEDGE_BASE)) {
        for (const pattern of data.patterns) {
            if (fuzzyContains(correctedMessage, pattern)) {
                return { content: data.responses[lang] || data.responses.en, isCrisis: false };
            }
        }
    }

    return {
        content: "I'm here to listen! 💚 Whether you're feeling stressed, anxious, or just want to talk about mental wellness, I'm with you. What's on your mind?",
        isCrisis: false
    };
}
