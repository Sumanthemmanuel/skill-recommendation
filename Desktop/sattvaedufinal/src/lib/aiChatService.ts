/**
 * AI Chat Service
 * 
 * Provides generative AI responses using the Gemini API endpoint.
 * Falls back to smart rule-based responses if API is unavailable.
 */

import { containsCrisisKeyword, CRISIS_RESPONSE, detectLanguage } from './chatbotConfig';
import { getSmartResponse } from './smartChatService';

const API_ENDPOINT = '/api/chat';

export interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export interface ChatResponse {
    content: string;
    isCrisis: boolean;
    fallback?: boolean;
}

/**
 * Get AI response from API or fallback to smart service
 */
export async function getAIResponse(
    messages: Message[],
    userMessage: string
): Promise<ChatResponse> {
    // Check for crisis keywords first (must be immediate)
    if (containsCrisisKeyword(userMessage)) {
        const lang = detectLanguage(userMessage);
        return {
            content: CRISIS_RESPONSE[lang],
            isCrisis: true
        };
    }

    try {
        // Try the API endpoint first
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                messages: messages.map(m => ({
                    role: m.role,
                    content: m.content
                })),
                userMessage
            })
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        return {
            content: data.content,
            isCrisis: false,
            fallback: data.fallback
        };

    } catch (error) {
        console.log('API unavailable, using smart fallback:', error);

        // Fallback to smart rule-based responses
        return getSmartResponse(userMessage);
    }
}
