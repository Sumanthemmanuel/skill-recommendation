// Load dotenv FIRST before any other imports that might need env vars
// Using process.env directly for dotenv path since import.meta.url needs to be used carefully
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load server-specific .env first, then root .env as fallback
dotenv.config({ path: join(__dirname, '.env') });
dotenv.config(); // Root .env fallback

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import fetch from 'node-fetch';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';
import registrationRoutes from './routes/registration.js';

const app = express();
const PORT = process.env.PORT || 5001;

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'https://www.smha.co.in'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// ── Database ────────────────────────────────────────────────────────────────
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI || MONGODB_URI === 'your_mongodb_uri_here') {
    console.warn('⚠️  MONGODB_URI not configured. Set it in server/.env to enable database features.');
} else {
    mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
        .then(() => console.log('✅ Connected to MongoDB'))
        .catch((err) => console.error('❌ MongoDB connection error:', err.message));
}

// ── Routes ──────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/registration', registrationRoutes);

// ── Health Check ─────────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'sattva-main-server',
        mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    });
});

// ── AI Chat (Sattva AI) ─────────────────────────────────────────────────────
const MINIMAX_API_URL = 'https://api.minimax.io/anthropic/v1/messages';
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
- ALWAYS provide: iCall: 9152987821, Vandrevala Foundation: 1860-2662-345, NIMHANS: 080-46110007, Emergency: 112

IMPORTANT RULES:
- Never diagnose mental health conditions
- Never prescribe medication
- Always clarify you're not a substitute for professional help`;

app.post('/api/chat', async (req, res) => {
    try {
        const { messages, userMessage } = req.body;
        if (!userMessage) return res.status(400).json({ error: 'Message is required' });

        const apiMessages = [
            ...(messages || []).slice(-10).map(m => ({
                role: m.role === 'assistant' ? 'assistant' : 'user',
                content: m.content
            })),
            { role: 'user', content: userMessage }
        ];

        const response = await fetch(MINIMAX_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'anthropic-version': '2023-06-01' },
            body: JSON.stringify({ model: 'MiniMax-M2.1', system: SATTVA_SYSTEM_PROMPT, messages: apiMessages, max_tokens: 1024 })
        });

        if (!response.ok) {
            return res.json({ content: "I'm here to help! I'm having a bit of trouble right now. Please try again. 💚", fallback: true });
        }

        const data = await response.json();
        const content = data.content?.[0]?.text || 'I apologize, I could not generate a response.';
        return res.json({ content });

    } catch (error) {
        return res.json({ content: "I'm having trouble connecting right now. Please try again later! 💚", fallback: true });
    }
});

// ── Start ────────────────────────────────────────────────────────────────────
// Serve frontend static files in production
const DIST_PATH = join(__dirname, '../dist');
app.use(express.static(DIST_PATH));

// SPA Routing: Redirect all non-API requests to index.html
app.get('*', (req, res) => {
    if (req.path.startsWith('/api')) return;
    res.sendFile(join(DIST_PATH, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`\n🌿 Sattva Main Server running at http://localhost:${PORT}`);
    console.log(`   Health:   GET  http://localhost:${PORT}/health`);
    console.log(`   Auth:     POST http://localhost:${PORT}/api/auth/register`);
    console.log(`   Auth:     POST http://localhost:${PORT}/api/auth/login`);
    console.log(`   Admin:    GET  http://localhost:${PORT}/api/admin/pending-users`);
    console.log(`   Register: POST http://localhost:${PORT}/api/registration/sync\n`);
});
