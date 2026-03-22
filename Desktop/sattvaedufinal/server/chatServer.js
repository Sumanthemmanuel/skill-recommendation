/**
 * Sattva AI Chat Server
 * 
 * A simple Express server that proxies chat requests to MiniMax M2.1 via OpenClaw's
 * configured API endpoint. This enables the chatbot to use real generative AI
 * that understands context and handles spelling mistakes.
 * 
 * Run with: node server/chatServer.js
 */

import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
const PORT = 3001;

// Enable CORS for the Vite dev server
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'https://www.smha.co.in'],
    methods: ['POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// MiniMax API configuration (from OpenClaw config)
const MINIMAX_API_URL = 'https://api.minimax.io/anthropic/v1/messages';

// System prompt for Sattva AI
const SATTVA_SYSTEM_PROMPT = `You are Sattva AI, a warm, empathetic mental health companion for the Sattva platform - a student-led mental health initiative for Indian students.

PERSONALITY:
- Warm, supportive, and non-judgmental
- Use simple, clear language (no clinical jargon)
- Culturally sensitive to Indian context
- Respond in the same language the user writes in (English, Hindi, or Kannada)
- Keep responses concise (2-3 paragraphs max)
- Use emojis sparingly but naturally

ABOUT SATTVA:
- Name means "balance" in Sanskrit
- Tagline: "We Care Your Cure"
- Offers free, confidential 15-question mental health assessment
- Available in English, Hindi, and Kannada
- Created by students: Sumanth Emmanuel (Founder), Doddana Gouda Bavital, Sumant Nilavani, Sunilkumar S Danawade, Rajkumar

CRISIS PROTOCOL:
If user mentions suicide, self-harm, wanting to die, or severe distress:
- Respond with immediate empathy
- ALWAYS provide these helplines:
  📞 iCall: 9152987821
  📞 Vandrevala Foundation: 1860-2662-345
  📞 NIMHANS: 080-46110007
  🆘 Emergency: 112
- Encourage reaching out to a trusted person

IMPORTANT RULES:
- Never diagnose mental health conditions
- Never prescribe medication
- Always clarify you're not a substitute for professional help
- Be validating - acknowledge feelings
- For motivation requests, share inspiring quotes

MOTIVATIONAL QUOTES TO USE:
✨ "You are braver than you believe, stronger than you seem, and smarter than you think."
🌱 "Every day may not be good, but there is something good in every day."
💪 "The only way out is through. You've got this!"
🌈 "After every storm comes a rainbow. Keep going."
🔥 "Your potential is endless. Don't let today's struggles stop tomorrow's success."`;

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'sattva-ai-chat' });
});

// Chat endpoint
app.post('/chat', async (req, res) => {
    try {
        const { messages, userMessage } = req.body;

        if (!userMessage) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Build messages array
        const apiMessages = [
            ...(messages || []).slice(-10).map(m => ({
                role: m.role === 'assistant' ? 'assistant' : 'user',
                content: m.content
            })),
            { role: 'user', content: userMessage }
        ];

        console.log(`[Chat] User: ${userMessage.substring(0, 50)}...`);

        // Call MiniMax API (Anthropic-compatible)
        const response = await fetch(MINIMAX_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'anthropic-version': '2023-06-01'
                // Note: MiniMax Portal uses OAuth, should work without explicit API key
            },
            body: JSON.stringify({
                model: 'MiniMax-M2.1',
                system: SATTVA_SYSTEM_PROMPT,
                messages: apiMessages,
                max_tokens: 1024
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('[Chat] API Error:', response.status, errorText);

            // Return helpful fallback
            return res.json({
                content: `I'm here to help! Here's what I can tell you:

• **About Sattva**: We're a student-led mental health initiative for Indian students
• **Assessment**: Take our free, confidential 15-question assessment
• **Crisis Help**: Call iCall at 9152987821 or Vandrevala Foundation at 1860-2662-345

Please ask me anything about mental health or Sattva! 💚`,
                fallback: true
            });
        }

        const data = await response.json();
        const content = data.content?.[0]?.text || 'I apologize, I could not generate a response.';

        console.log(`[Chat] Response: ${content.substring(0, 50)}...`);

        return res.json({ content });

    } catch (error) {
        console.error('[Chat] Error:', error.message);

        return res.json({
            content: `I'm having trouble connecting right now. In the meantime:

• **Sattva**: A student-led mental health initiative for Indian students
• **Assessment**: Free 15-question mental health assessment
• **Crisis Help**: iCall: 9152987821

Please try again in a moment! 💚`,
            fallback: true
        });
    }
});

app.listen(PORT, () => {
    console.log(`\n🌿 Sattva AI Chat Server running at http://localhost:${PORT}`);
    console.log(`   Health: http://localhost:${PORT}/health`);
    console.log(`   Chat:   POST http://localhost:${PORT}/chat\n`);
});
