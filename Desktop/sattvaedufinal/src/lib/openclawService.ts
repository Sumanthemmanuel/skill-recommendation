/**
 * OpenClaw Chat Service
 * 
 * Connects to local OpenClaw gateway to power the Sattva AI chatbot.
 * Uses the MiniMax M2.1 model via OpenClaw's RPC API.
 */

import { SATTVA_SYSTEM_PROMPT, containsCrisisKeyword, CRISIS_RESPONSE, detectLanguage } from './chatbotConfig';

const OPENCLAW_GATEWAY_URL = 'http://127.0.0.1:18789';
const OPENCLAW_TOKEN = '84d5caf6228101e66bc68f498a130b255ffd6a53d1a12144';

export interface Message {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

export interface ChatResponse {
    content: string;
    isCrisis: boolean;
}

/**
 * Send a message to OpenClaw and get a response
 */
export async function sendToOpenClaw(
    messages: Message[],
    userMessage: string
): Promise<ChatResponse> {
    // Check for crisis keywords first
    if (containsCrisisKeyword(userMessage)) {
        const lang = detectLanguage(userMessage);
        return {
            content: CRISIS_RESPONSE[lang],
            isCrisis: true
        };
    }

    // Prepare messages with system prompt
    const fullMessages: Message[] = [
        { role: 'system', content: SATTVA_SYSTEM_PROMPT },
        ...messages,
        { role: 'user', content: userMessage }
    ];

    try {
        // Use OpenClaw's agent API
        const response = await fetch(`${OPENCLAW_GATEWAY_URL}/api/v1/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENCLAW_TOKEN}`
            },
            body: JSON.stringify({
                messages: fullMessages,
                model: 'minimax-portal/MiniMax-M2.1',
                max_tokens: 1024,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            // Try fallback to OpenAI-compatible endpoint
            const fallbackResponse = await fetch(`${OPENCLAW_GATEWAY_URL}/v1/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OPENCLAW_TOKEN}`
                },
                body: JSON.stringify({
                    messages: fullMessages,
                    model: 'minimax-portal/MiniMax-M2.1',
                    max_tokens: 1024,
                    temperature: 0.7
                })
            });

            if (!fallbackResponse.ok) {
                throw new Error(`OpenClaw API error: ${fallbackResponse.status}`);
            }

            const fallbackData = await fallbackResponse.json();
            return {
                content: fallbackData.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.',
                isCrisis: false
            };
        }

        const data = await response.json();
        return {
            content: data.choices?.[0]?.message?.content || data.content || 'Sorry, I could not generate a response.',
            isCrisis: false
        };

    } catch (error) {
        console.error('OpenClaw chat error:', error);

        // Fallback to a helpful message if OpenClaw is not available
        return {
            content: `I'm having trouble connecting right now. In the meantime, here's how I can help:

• **About Sattva**: We're a student-led mental health initiative for Indian students
• **Assessment**: Take our free, confidential 15-question assessment
• **Crisis Help**: Call iCall at 9152987821 or Vandrevala Foundation at 1860-2662-345

Please try again in a moment, or explore our website for more information! 🌿`,
            isCrisis: false
        };
    }
}

/**
 * Check if OpenClaw gateway is available
 */
export async function checkOpenClawAvailability(): Promise<boolean> {
    try {
        const response = await fetch(`${OPENCLAW_GATEWAY_URL}/health`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${OPENCLAW_TOKEN}`
            }
        });
        return response.ok;
    } catch {
        return false;
    }
}
