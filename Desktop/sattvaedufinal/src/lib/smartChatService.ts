/**
 * Smart Chatbot Service
 * 
 * A rule-based chatbot with FUZZY MATCHING that provides helpful responses
 * about mental health and Sattva without requiring external API calls.
 * 
 * Handles spelling mistakes via Levenshtein distance matching.
 * Works 100% in the browser with no API dependencies.
 */

import { containsCrisisKeyword, CRISIS_RESPONSE, detectLanguage } from './chatbotConfig';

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

/**
 * Check if any word in the user message fuzzy-matches a pattern.
 * Short patterns (≤3 chars) require exact match.
 * Longer patterns allow edit distance ≤ 2.
 */
function fuzzyContains(message: string, pattern: string): boolean {
    const lowerMsg = message.toLowerCase();
    const lowerPat = pattern.toLowerCase();

    // Exact substring match first (fastest path)
    if (lowerMsg.includes(lowerPat)) return true;

    // For multi-word patterns, try substring match only
    if (lowerPat.includes(' ')) return false;

    // Single-word fuzzy match
    const words = lowerMsg.split(/\s+/);
    const threshold = lowerPat.length <= 3 ? 0 : lowerPat.length <= 5 ? 1 : 2;

    return words.some(word => levenshtein(word, lowerPat) <= threshold);
}

// ── Spelling Correction Preprocessor ───────────────────────────────────────
const SPELLING_CORRECTIONS: Record<string, string> = {
    // Common greeting misspellings
    'helo': 'hello', 'hii': 'hi', 'hiii': 'hi', 'helllo': 'hello', 'heloo': 'hello',
    'namasthe': 'namaste', 'namastey': 'namaste', 'namstey': 'namaste',
    // Mental health terms
    'anxity': 'anxiety', 'anxois': 'anxious', 'anixety': 'anxiety', 'axiety': 'anxiety',
    'anxety': 'anxiety', 'anxius': 'anxious', 'anixous': 'anxious',
    'depresed': 'depressed', 'depresion': 'depression', 'deppressed': 'depressed',
    'deppression': 'depression', 'depressd': 'depressed', 'deprassion': 'depression',
    'stres': 'stress', 'stresed': 'stressed', 'stresd': 'stressed', 'stresss': 'stress',
    'overhwelmed': 'overwhelmed', 'overwhlemed': 'overwhelmed', 'overwhelmd': 'overwhelmed',
    'suicde': 'suicide', 'sucide': 'suicide', 'suicidal': 'suicidal',
    'insomina': 'insomnia', 'insomnia': 'insomnia', 'insonmia': 'insomnia',
    'tierd': 'tired', 'fatige': 'fatigue', 'fatiqe': 'fatigue',
    'lonley': 'lonely', 'lonly': 'lonely', 'lonliness': 'loneliness',
    'councelor': 'counselor', 'counslor': 'counselor', 'counsler': 'counselor',
    'theropy': 'therapy', 'theraphy': 'therapy', 'therepy': 'therapy',
    // Sattva-related misspellings
    'satva': 'sattva', 'satvva': 'sattva', 'sattwa': 'sattva', 'satwa': 'sattva',
    'assesment': 'assessment', 'asessment': 'assessment', 'assesement': 'assessment',
    'assesent': 'assessment', 'assessmnt': 'assessment',
    // Common word misspellings
    'privcy': 'privacy', 'prvacy': 'privacy', 'priavcy': 'privacy',
    'teem': 'team', 'foundr': 'founder', 'foundre': 'founder',
    'motivtion': 'motivation', 'motavation': 'motivation', 'motivatin': 'motivation',
    'inspration': 'inspiration', 'inspiraton': 'inspiration',
    'medittion': 'meditation', 'meditatn': 'meditation', 'medtation': 'meditation',
    'midfulness': 'mindfulness', 'mindfullness': 'mindfulness',
    'breating': 'breathing', 'brething': 'breathing',
    'concentraton': 'concentration', 'concentartion': 'concentration',
    'distraced': 'distracted', 'distractd': 'distracted',
    'relatonship': 'relationship', 'freind': 'friend', 'frend': 'friend',
    'brakeup': 'breakup', 'brekup': 'breakup',
    'confidense': 'confidence', 'confidance': 'confidence',
    'angery': 'angry', 'anrgy': 'angry', 'frustred': 'frustrated',
    'frustrted': 'frustrated',
    'bulling': 'bullying', 'bulied': 'bullied', 'buling': 'bullying',
    'studing': 'studying', 'studyin': 'studying', 'examm': 'exam',
    'helpp': 'help', 'plese': 'please', 'plz': 'please', 'pls': 'please',
    'happi': 'happy', 'hppy': 'happy',
    'worreid': 'worried', 'worred': 'worried', 'woried': 'worried',
    'slep': 'sleep', 'slepe': 'sleep',
    'thnks': 'thanks', 'thnx': 'thanks', 'thx': 'thanks', 'thanku': 'thank you',
    'thankyu': 'thank you', 'thnku': 'thank you',
    // Common conversational misspellings
    'hw': 'how', 'wat': 'what', 'wht': 'what', 'abt': 'about',
    'u': 'you', 'ur': 'your', 'r': 'are', 'cn': 'can',
    'feelling': 'feeling', 'feling': 'feeling', 'felng': 'feeling',
};

/**
 * Preprocess and correct spelling in user message.
 * Replaces known misspellings with correct words.
 */
function preprocessMessage(message: string): string {
    const words = message.split(/\s+/);
    const corrected = words.map(word => {
        const lower = word.toLowerCase();
        // Check direct dictionary lookup
        if (SPELLING_CORRECTIONS[lower]) {
            return SPELLING_CORRECTIONS[lower];
        }
        // Check if any dictionary key is close enough (Levenshtein ≤ 1)
        for (const [misspelling, correction] of Object.entries(SPELLING_CORRECTIONS)) {
            if (levenshtein(lower, misspelling) <= 1 && lower.length > 3) {
                return correction;
            }
        }
        return word;
    });
    return corrected.join(' ');
}

// ── Knowledge Base ─────────────────────────────────────────────────────────
const KNOWLEDGE_BASE = {
    // ── Conversational patterns ────────────────────────────────────────────
    howAreYou: {
        patterns: ['how are you', 'how r u', 'how are u', 'hru', 'how do you do', 'whats up', "what's up", 'wassup', 'sup', 'kaise ho', 'kya haal', 'hegidira', 'hegiddira'],
        responses: {
            en: "I'm doing great, thank you for asking! 💚 I'm Sattva AI, always here and ready to support you.\n\nHow are YOU feeling today? I'm here to listen — whether you want to talk about:\n• 🧠 How you're feeling emotionally\n• 📚 Academic stress\n• 💚 Mental health tips\n• 📋 Our assessment\n\nWhat's on your mind?",
            hi: "मैं अच्छा हूं, पूछने के लिए धन्यवाद! 💚 आप कैसा महसूस कर रहे हैं आज?",
            kn: "ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ, ಕೇಳಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು! 💚 ನೀವು ಇಂದು ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ?"
        }
    },
    whatCanYouDo: {
        patterns: ['what can you do', 'what do you do', 'your features', 'how can you help', 'what are you', 'who are you', 'features', 'capabilities'],
        responses: {
            en: "Great question! Here's how I can help you: 🌟\n\n• 🧠 **Mental Health Support** — Talk about anxiety, stress, sadness, sleep issues, anger, relationships\n• 📚 **Study & Exam Tips** — Strategies for focus, exam stress, and academic pressure\n• 📋 **Assessment Info** — Learn about our free 15-question mental health check\n• 🧘 **Mindfulness** — Breathing exercises, meditation, and relaxation techniques\n• 💪 **Motivation** — Inspiring quotes and encouragement\n• 🆘 **Crisis Resources** — Immediate helpline numbers when you need them\n• ℹ️ **About Sattva** — Our mission, team, and values\n\nJust type what's on your mind — I understand even if there are spelling mistakes! 💚",
            hi: "मैं मानसिक स्वास्थ्य सहायता, परीक्षा सुझाव, ध्यान, प्रेरणा, और सत्त्व के बारे में जानकारी दे सकता हूं! 💚 बस पूछिए!",
            kn: "ನಾನು ಮಾನಸಿಕ ಆರೋಗ್ಯ ಬೆಂಬಲ, ಪರೀಕ್ಷೆ ಸಲಹೆ, ಧ್ಯಾನ, ಪ್ರೇರಣೆ, ಮತ್ತು ಸತ್ವ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡಬಲ್ಲೆ! 💚 ಕೇಳಿ!"
        }
    },
    goodbye: {
        patterns: ['bye', 'goodbye', 'good bye', 'see you', 'see ya', 'take care', 'gotta go', 'gtg', 'leaving', 'alvida', 'phir milenge', 'hogu', 'バイバイ'],
        responses: {
            en: "Take care of yourself! 💚 Remember:\n\n✨ *\"You are stronger than you think, braver than you believe, and more loved than you know.\"*\n\nI'm always here whenever you need someone to talk to. See you soon! 🌿",
            hi: "अपना ख्याल रखें! 💚 याद रखें, आप अकेले नहीं हैं। जब भी ज़रूरत हो, मैं यहाँ हूं! 🌿",
            kn: "ನಿಮ್ಮ ಆರೈಕೆ ಮಾಡಿಕೊಳ್ಳಿ! 💚 ನೀವು ಒಬ್ಬಂಟಿಯಲ್ಲ. ಯಾವಾಗ ಬೇಕಾದರೂ ನಾನು ಇಲ್ಲಿದ್ದೇನೆ! 🌿"
        }
    },
    feeling: {
        patterns: ['feeling', 'i feel', 'im feeling', "i'm feeling", 'not feeling well', 'not okay', 'not ok', 'not fine', 'feel bad', 'feel low', 'feel terrible', 'feel awful'],
        responses: {
            en: "Thank you for sharing how you're feeling. It takes courage to express your emotions. 💚\n\nCan you tell me a bit more about what you're experiencing? For example:\n• Are you feeling **anxious or worried**?\n• Are you feeling **sad or lonely**?\n• Are you feeling **stressed or overwhelmed**?\n• Are you having trouble **sleeping**?\n• Are you dealing with **relationship issues**?\n\nThe more you share, the better I can support you. And remember — whatever you're feeling is valid. 🌿",
            hi: "अपनी भावनाएं साझा करने के लिए धन्यवाद। 💚 क्या आप मुझे और बता सकते हैं? - चिंता, तनाव, उदासी, या कुछ और?",
            kn: "ನಿಮ್ಮ ಭಾವನೆಗಳನ್ನು ಹಂಚಿಕೊಂಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದ. 💚 ಇನ್ನೂ ಹೇಳಬಹುದೇ? - ಆತಂಕ, ಒತ್ತಡ, ಬೇಸರ, ಅಥವಾ ಬೇರೆ?"
        }
    },
    greetings: {
        patterns: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening', 'howdy', 'sup', 'helo', 'hii', 'hiii', 'नमस्ते', 'ಹಲೋ', 'ನಮಸ್ಕಾರ'],
        responses: {
            en: "Hello! 👋 I'm Sattva AI, your mental wellness companion. How can I help you today? You can ask me about:\n\n• Mental health support\n• Our assessment\n• About Sattva\n• Coping strategies\n\n💚 Remember, you're not alone on this journey!",
            hi: "नमस्ते! 👋 मैं सत्त्व AI हूं, आपका मानसिक स्वास्थ्य साथी। आज मैं आपकी कैसे मदद कर सकता हूं?",
            kn: "ನಮಸ್ಕಾರ! 👋 ನಾನು ಸತ್ವ AI, ನಿಮ್ಮ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸಹಚರ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?"
        }
    },
    sattva: {
        patterns: ['what is sattva', 'about sattva', 'sattva kya', 'tell me about sattva', 'sattva meaning', 'who made sattva', 'who created', 'satva', 'satvva'],
        responses: {
            en: "**Sattva** (meaning 'balance' in Sanskrit) is a student-led mental health initiative created for Indian students! 🌿\n\n**Our Mission:**\n• Break the stigma around mental health\n• Provide early identification through assessments\n• Empower students with knowledge\n• Build supportive communities\n\n**Our Tagline:** \"We Care Your Cure\"\n\nWe offer a free, confidential 15-question mental health assessment designed specifically for Indian students. Would you like to take it? 🌟",
            hi: "**सत्त्व** (संस्कृत में 'संतुलन') भारतीय छात्रों के लिए बनाई गई एक छात्र-नेतृत्व वाली मानसिक स्वास्थ्य पहल है! 🌿",
            kn: "**ಸತ್ವ** (ಸಂಸ್ಕೃತದಲ್ಲಿ 'ಸಮತೋಲನ' ಎಂದರ್ಥ) ಭಾರತೀಯ ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ರಚಿಸಲಾದ ವಿದ್ಯಾರ್ಥಿ-ನೇತೃತ್ವದ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಉಪಕ್ರಮವಾಗಿದೆ! 🌿"
        }
    },
    assessment: {
        patterns: ['assessment', 'test', 'quiz', 'how does it work', 'take assessment', 'assesment', 'asessment', 'assesement', 'मूल्यांकन', 'ಮೌಲ್ಯಮಾಪನ'],
        responses: {
            en: "**Our Mental Health Assessment** 📋\n\n• **15 questions** covering emotional wellbeing, anxiety, sleep, focus, and more\n• Takes about **10-15 minutes**\n• **100% confidential** - your data stays on your device\n• Available in **English, Hindi, and Kannada**\n• Get **personalized recommendations**\n\n⚠️ **Important:** This is for self-awareness only, not a medical diagnosis.\n\nReady to start? Click 'Start Assessment' on our homepage! 🚀",
            hi: "**हमारा मानसिक स्वास्थ्य मूल्यांकन** 📋\n\n• **15 प्रश्न** • **10-15 मिनट** • **100% गोपनीय**",
            kn: "**ನಮ್ಮ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಮೌಲ್ಯಮಾಪನ** 📋\n\n• **15 ಪ್ರಶ್ನೆಗಳು** • **10-15 ನಿಮಿಷಗಳು** • **100% ಗೌಪ್ಯ**"
        }
    },
    privacy: {
        patterns: ['privacy', 'data', 'safe', 'confidential', 'secure', 'who can see', 'privcy', 'prvacy'],
        responses: {
            en: "**Your Privacy is Our Priority** 🔒\n\n• Your responses are **encrypted** and stored locally on your device\n• We **never share** your data with anyone\n• We comply with India's **IT Act** and **Digital Personal Data Protection Act 2023**\n• No login required - completely anonymous\n\nYour wellness journey is yours alone. We're just here to help! 💚",
            hi: "**आपकी गोपनीयता हमारी प्राथमिकता है** 🔒",
            kn: "**ನಿಮ್ಮ ಗೌಪ್ಯತೆ ನಮ್ಮ ಆದ್ಯತೆ** 🔒"
        }
    },
    team: {
        patterns: ['team', 'founder', 'who made', 'creators', 'sumanth', 'members', 'teem', 'foundr'],
        responses: {
            en: "**Meet the Sattva Team** 👥\n\n🌟 **Sumanth Emmanuel** - Founder & Captain\n• Leads with vision and empathy\n\n👥 **Co-founders:**\n• Doddana Gouda Bavital - Club & Content Head\n• Sumant Nilavani - Research Head\n• Sunilkumar S Danawade - Legal Head\n• Rajkumar - Cultural & Outreach Head\n\nWe're all students who understand student struggles! 💪 Together, we're making mental health support accessible to every student in India.",
            hi: "**सत्त्व टीम से मिलें** 👥",
            kn: "**ಸತ್ವ ತಂಡವನ್ನು ಭೇಟಿ ಮಾಡಿ** 👥"
        }
    },
    anxiety: {
        patterns: ['anxiety', 'anxious', 'worried', 'worry', 'nervous', 'scared', 'fear', 'panic', 'anxity', 'anxois', 'anixety', 'axiety', 'worreid', 'चिंता', 'ಆತಂಕ'],
        responses: {
            en: "I hear you - anxiety can feel overwhelming. Here are some things that might help right now:\n\n**Quick Relief:**\n• 🌬️ **Deep breathing:** Breathe in for 4 counts, hold for 4, out for 4\n• 🧊 **Grounding:** Name 5 things you can see, 4 you can touch, 3 you can hear\n• 🚶 **Movement:** A short walk or stretching can help\n• 🎵 **Music:** Listen to something calming for 5 minutes\n\n**Remember:**\n• Anxiety is common - you're not alone\n• It's okay to not be okay\n• This feeling will pass\n\nWould you like to take our assessment to better understand your anxiety patterns? 💚\n\n✨ *\"Courage is not the absence of fear, but the triumph over it.\"*",
            hi: "चिंता बहुत भारी लग सकती है। कुछ तरीके: गहरी सांस लें, आसपास की चीजों पर ध्यान दें। आप इससे गुज़र सकते हैं। 💚",
            kn: "ಆತಂಕ ಭಾರವಾಗಿ ಅನಿಸಬಹುದು. ಆಳವಾದ ಉಸಿರಾಟ ಪ್ರಯತ್ನಿಸಿ. ನೀವು ಇದರಿಂದ ಹೊರಬರಬಹುದು. 💚"
        }
    },
    stress: {
        patterns: ['stress', 'stressed', 'pressure', 'overwhelmed', 'burnt out', 'burnout', 'stres', 'stresed', 'stresd', 'overhwelmed', 'तनाव', 'ಒತ್ತಡ'],
        responses: {
            en: "Feeling stressed is so common, especially for students. You're not alone! 💚\n\n**Stress-Busters:**\n• 📝 **Prioritize:** Focus on one thing at a time\n• ⏰ **Take breaks:** Short pauses help your brain reset\n• 🎵 **Listen to music:** Even 5 minutes can help\n• 💤 **Sleep:** Aim for 7-8 hours\n• 🗣️ **Talk:** Share with someone you trust\n• 🧘 **Stretch:** Simple neck and shoulder stretches reduce tension\n\n**Remember:** It's okay to not have everything figured out. Progress, not perfection! 🌱\n\n✨ *\"You don't have to see the whole staircase, just take the first step.\"* - MLK Jr.",
            hi: "तनाव महसूस करना आम है, खासकर छात्रों के लिए। एक समय में एक काम पर ध्यान दें। आप कर सकते हैं! 💚",
            kn: "ಒತ್ತಡ ಅನುಭವಿಸುವುದು ಸಾಮಾನ್ಯ, ವಿಶೇಷವಾಗಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ. ಒಂದು ಸಮಯದಲ್ಲಿ ಒಂದು ಕೆಲಸ ಮಾಡಿ. 💚"
        }
    },
    sad: {
        patterns: ['sad', 'depressed', 'depression', 'unhappy', 'hopeless', 'empty', 'lonely', 'alone', 'depresed', 'depresion', 'deppressed', 'lonley', 'lonly', 'दुखी', 'ಬೇಸರ'],
        responses: {
            en: "Thank you for sharing this with me. Feeling sad or low is a valid experience, and it takes courage to express it. 💚\n\n**Some gentle suggestions:**\n• 🌱 Be kind to yourself - you're doing your best\n• ☀️ Try to get some sunlight if possible\n• 🤝 Reach out to someone you trust\n• 📝 Consider journaling your thoughts\n• 🎯 Set small, achievable goals for today\n• 🎵 Listen to your favorite uplifting song\n\n**Remember:** Sadness is temporary. You matter, and support is available.\n\nIf these feelings persist, please consider talking to a counselor. Would you like crisis helpline numbers?\n\n✨ *\"Even the darkest night will end and the sun will rise.\"* - Victor Hugo",
            hi: "उदास महसूस करना एक वैध अनुभव है। आप अकेले नहीं हैं। अपने आप पर दयालु रहें। 💚",
            kn: "ದುಃಖ ಅನುಭವಿಸುವುದು ಸಹಜ. ನೀವು ಒಬ್ಬಂಟಿಯಲ್ಲ. ನಿಮ್ಮ ಬಗ್ಗೆ ದಯೆ ತೋರಿಸಿ. 💚"
        }
    },
    sleep: {
        patterns: ['sleep', 'insomnia', 'cant sleep', 'tired', 'fatigue', 'sleepy', 'slep', 'slepe', 'insomina', 'tierd', 'fatige', 'नींद', 'ನಿದ್ರೆ'],
        responses: {
            en: "Sleep troubles can really affect how we feel. Here are some tips:\n\n**For Better Sleep:**\n• 📱 Avoid screens 1 hour before bed\n• ☕ Limit caffeine after 2 PM\n• 🛏️ Keep a consistent sleep schedule\n• 🧘 Try relaxation or breathing exercises\n• 📖 Read something calming\n• 🌡️ Keep your room cool and dark\n• 🛀 A warm shower before bed helps too\n\nIf sleep issues persist for more than 2 weeks, consider consulting a doctor. 💚\n\n✨ *\"Rest when you're weary. Refresh and renew yourself, your body, your mind, your spirit.\"*",
            hi: "नींद की समस्या हमारी भावनाओं को प्रभावित कर सकती है। स्क्रीन से दूर रहें, गहरी सांस लें। 💚",
            kn: "ನಿದ್ರೆ ಸಮಸ್ಯೆಗಳು ನಮ್ಮ ಭಾವನೆಗಳ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರಬಹುದು. ಆಳವಾದ ಉಸಿರಾಟ ಪ್ರಯತ್ನಿಸಿ. 💚"
        }
    },
    help: {
        patterns: ['help', 'support', 'need help', 'helpline', 'crisis', 'emergency', 'counselor', 'counslor', 'helpp', 'मदद', 'ಸಹಾಯ'],
        responses: {
            en: "I'm here for you. 💚\n\n**Immediate Support Helplines:**\n📞 **iCall:** 9152987821\n📞 **Vandrevala Foundation:** 1860-2662-345\n📞 **NIMHANS:** 080-46110007\n🆘 **Emergency:** 112\n\nThese are free, confidential helplines staffed by trained professionals. Please reach out if you need to talk.\n\nYou're not alone, and asking for help is a sign of strength. 💪",
            hi: "**सहायता हेल्पलाइन:**\n📞 iCall: 9152987821\n📞 Vandrevala: 1860-2662-345\n🆘 Emergency: 112\n\nआप अकेले नहीं हैं। 💚",
            kn: "**ಸಹಾಯವಾಣಿ:**\n📞 iCall: 9152987821\n📞 Vandrevala: 1860-2662-345\n🆘 Emergency: 112\n\nನೀವು ಒಬ್ಬಂಟಿಯಲ್ಲ. 💚"
        }
    },
    thanks: {
        patterns: ['thank', 'thanks', 'thankyou', 'thank you', 'thnks', 'thnx', 'thx', 'धन्यवाद', 'ధన్యవాదాలు'],
        responses: {
            en: "You're welcome! 💚 Remember, taking care of your mental health is important. I'm always here if you need to chat. Take care! 🌿\n\n✨ *\"You are enough, just as you are.\"*",
            hi: "स्वागत है! अपना ख्याल रखें! 💚 आप महत्वपूर्ण हैं।",
            kn: "ಸ್ವಾಗತ! ನಿಮ್ಮ ಆರೈಕೆ ಮಾಡಿಕೊಳ್ಳಿ! 💚 ನೀವು ಮುಖ್ಯ."
        }
    },
    motivation: {
        patterns: ['motivate', 'motivation', 'inspire', 'inspiration', 'quote', 'encourage', 'motivtion', 'motavation', 'inspration', 'प्रेरणा', 'ಪ್ರೇರಣೆ', 'feeling down', 'need motivation'],
        responses: {
            en: "Here's some inspiration for you! 🌟\n\n**Motivational Quotes:**\n\n✨ *\"You are braver than you believe, stronger than you seem, and smarter than you think.\"* - A.A. Milne\n\n🌱 *\"Every day may not be good, but there is something good in every day.\"*\n\n💪 *\"The only way out is through. You've got this!\"*\n\n🌈 *\"After every storm comes a rainbow. Keep going.\"*\n\n🔥 *\"Your potential is endless. Don't let today's struggles stop tomorrow's success.\"*\n\n🦋 *\"What lies behind us and what lies before us are tiny matters compared to what lies within us.\"* - Ralph Waldo Emerson\n\n**Remember:** You are worthy. You are capable. You matter. 💚",
            hi: "यहाँ कुछ प्रेरणा है! 🌟\n\n✨ *\"आप जितना सोचते हैं उससे कहीं ज्यादा मजबूत हैं।\"*\n\n💪 *\"हर दिन एक नई शुरुआत है।\"*\n\n🌈 *\"हर तूफान के बाद इंद्रधनुष आता है।\"* 💚",
            kn: "ಇಲ್ಲಿ ಕೆಲವು ಪ್ರೇರಣೆ ಇದೆ! 🌟\n\n✨ *\"ನೀವು ಯೋಚಿಸುವುದಕ್ಕಿಂತ ಬಲಶಾಲಿ.\"*\n\n💪 *\"ಪ್ರತಿ ದಿನ ಹೊಸ ಆರಂಭ.\"*\n\n🌈 *\"ಪ್ರತಿ ಬಿರುಗಾಳಿಯ ನಂತರ ಕಾಮನಬಿಲ್ಲು ಬರುತ್ತದೆ.\"* 💚"
        }
    },
    positive: {
        patterns: ['good', 'great', 'better', 'happy', 'feeling good', 'doing well', 'positive', 'happi', 'hppy'],
        responses: {
            en: "That's wonderful to hear! 🌟 Keep nurturing those positive feelings!\n\n**Tips to maintain your wellbeing:**\n• 🙏 Practice gratitude daily\n• 🏃 Stay physically active\n• 🤝 Connect with loved ones\n• 🎯 Set meaningful goals\n• 😊 Celebrate small wins\n• 📝 Keep a gratitude journal\n\n**Remember:** Good days are seeds for even better days ahead! 💚\n\n✨ *\"Happiness is not something ready-made. It comes from your own actions.\"* - Dalai Lama",
            hi: "यह सुनकर बहुत अच्छा लगा! 🌟 सकारात्मक बने रहें! 💚",
            kn: "ಇದನ್ನು ಕೇಳಲು ತುಂಬಾ ಸಂತೋಷ! 🌟 ಸಕಾರಾತ್ಮಕವಾಗಿರಿ! 💚"
        }
    },
    // ── NEW TOPICS ──────────────────────────────────────────────────────
    exams: {
        patterns: ['exam', 'exams', 'study', 'studying', 'academic', 'marks', 'grade', 'grades', 'result', 'results', 'board', 'boards', 'semester', 'exam pressure', 'studing', 'studyin', 'examm', 'pareeksha', 'परीक्षा', 'ಪರೀಕ್ಷೆ'],
        responses: {
            en: "Exam stress is something almost every student faces — you're definitely not alone! 📚\n\n**Smart Study Tips:**\n• 📅 **Plan ahead:** Break study material into small chunks\n• ⏱️ **Pomodoro technique:** Study 25 min, break 5 min\n• 🏃 **Move your body:** Exercise boosts memory and focus\n• 💤 **Sleep well:** Your brain processes information while sleeping\n• 🍎 **Eat healthy:** Nuts, fruits, and water fuel your brain\n• 🚫 **Avoid cramming:** Spaced repetition works better\n\n**Remember:** Your worth is NOT defined by your marks. You are more than a grade! 💚\n\n✨ *\"Success is not final, failure is not fatal — it is the courage to continue that counts.\"* - Churchill",
            hi: "परीक्षा का तनाव बहुत आम है। छोटे हिस्सों में पढ़ें, अच्छी नींद लें, और याद रखें - आप सिर्फ अंकों से ज्यादा हैं! 💚",
            kn: "ಪರೀಕ್ಷೆಯ ಒತ್ತಡ ಸಾಮಾನ್ಯ. ಸಣ್ಣ ಭಾಗಗಳಲ್ಲಿ ಅಧ್ಯಯನ ಮಾಡಿ, ಚೆನ್ನಾಗಿ ನಿದ್ರಿಸಿ. ನೀವು ಅಂಕಗಳಿಗಿಂತ ಹೆಚ್ಚು! 💚"
        }
    },
    relationships: {
        patterns: ['relationship', 'relationships', 'friend', 'friends', 'friendship', 'breakup', 'break up', 'boyfriend', 'girlfriend', 'dating', 'lonely', 'fight', 'fighting', 'relatonship', 'frend', 'freind', 'brakeup', 'रिश्ता', 'ಸಂಬಂಧ'],
        responses: {
            en: "Relationships can bring so much joy but also challenges. It's normal to feel confused or hurt sometimes. 💚\n\n**Healthy Relationship Tips:**\n• 🗣️ **Communicate openly:** Express feelings honestly but kindly\n• 👂 **Listen actively:** Give others your full attention\n• 🤝 **Set boundaries:** It's okay to say no\n• 💚 **Self-love first:** A healthy relationship starts with yourself\n• 🕐 **Give time:** Healing from conflicts takes time\n\n**If you're going through a breakup:**\n• Allow yourself to grieve\n• Lean on friends and family\n• Focus on self-growth\n• This pain is temporary\n\n✨ *\"The most important relationship is the one you have with yourself.\"*",
            hi: "रिश्ते खुशियाँ देते हैं लेकिन चुनौतियाँ भी। अपने से बात करें, सीमाएँ बनाएँ, खुद से प्यार करें। 💚",
            kn: "ಸಂಬಂಧಗಳು ಸಂತೋಷ ತರುತ್ತವೆ ಆದರೆ ಸವಾಲುಗಳನ್ನೂ ತರುತ್ತವೆ. ಮೊದಲು ನಿಮ್ಮನ್ನು ಪ್ರೀತಿಸಿ. 💚"
        }
    },
    selfEsteem: {
        patterns: ['self esteem', 'confidence', 'self-esteem', 'body image', 'ugly', 'worthless', 'not good enough', 'insecure', 'confidense', 'confident', 'आत्मविश्वास', 'ಆತ್ಮವಿಶ್ವಾಸ'],
        responses: {
            en: "Your feelings about yourself matter, and I'm glad you're thinking about this. 💚\n\n**Building Self-Confidence:**\n• 🪞 **Positive affirmations:** Start each day telling yourself something you like about you\n• 📝 **Achievement list:** Write down 3 things you've accomplished (big or small)\n• 🚫 **Social media detox:** Other people's highlights ≠ your reality\n• 🎨 **Try something new:** New skills build confidence\n• 🏃 **Exercise:** Physical activity boosts self-image\n• 🤝 **Surround yourself with positive people**\n\n**Remember:** You are unique, valuable, and enough — exactly as you are.\n\n✨ *\"No one can make you feel inferior without your consent.\"* - Eleanor Roosevelt",
            hi: "आप पर्याप्त हैं, बिल्कुल वैसे जैसे आप हैं। सकारात्मक बातें कहें, छोटी उपलब्धियों का जश्न मनाएँ। 💚",
            kn: "ನೀವು ಸಾಕು, ನೀವು ಇರುವಂತೆಯೇ. ಧನಾತ್ಮಕ ಮಾತುಗಳನ್ನು ಹೇಳಿ, ಸಣ್ಣ ಸಾಧನೆಗಳನ್ನು ಆಚರಿಸಿ. 💚"
        }
    },
    anger: {
        patterns: ['anger', 'angry', 'rage', 'frustrated', 'frustration', 'irritated', 'mad', 'furious', 'angery', 'anrgy', 'frustrted', 'गुस्सा', 'ಕೋಪ'],
        responses: {
            en: "Anger is a natural emotion — it's okay to feel it. What matters is how we handle it. 🌊\n\n**Healthy Ways to Manage Anger:**\n• 🌬️ **Breathe deeply:** Slow breaths calm your nervous system\n• 🚶 **Walk away:** Give yourself a 10-minute cooldown\n• 📝 **Write it out:** Journaling helps process anger\n• 🏃 **Physical activity:** Channel the energy into exercise\n• 🧊 **Cold water:** Splash cold water on your face\n• 🗣️ **Talk it out:** Share with someone you trust (after cooling down)\n\n**Remember:** Anger isn't bad — it's a signal telling you something needs attention.\n\n✨ *\"For every minute you remain angry, you give up sixty seconds of peace of mind.\"* - Ralph Waldo Emerson",
            hi: "गुस्सा एक स्वाभाविक भावना है। गहरी सांस लें, 10 मिनट शांत हों, फिर बात करें। 💚",
            kn: "ಕೋಪ ಸಹಜ ಭಾವನೆ. ಆಳವಾದ ಉಸಿರಾಟ ತೆಗೆದುಕೊಳ್ಳಿ, 10 ನಿಮಿಷ ಶಾಂತರಾಗಿ. 💚"
        }
    },
    meditation: {
        patterns: ['meditation', 'breathing', 'mindfulness', 'meditate', 'calm', 'relax', 'relaxation', 'yoga', 'medittion', 'midfulness', 'meditatn', 'breating', 'ध्यान', 'ಧ್ಯಾನ'],
        responses: {
            en: "Mindfulness and meditation are powerful tools for mental wellness! 🧘\n\n**Simple Breathing Exercise (try now):**\n1. 🌬️ **Breathe in** slowly for 4 seconds\n2. ⏸️ **Hold** for 4 seconds\n3. 💨 **Breathe out** slowly for 6 seconds\n4. 🔁 **Repeat** 4-5 times\n\n**Daily Mindfulness Tips:**\n• 🌅 Start with just 2 minutes a day\n• 🚿 Practice mindful showering (focus on sensations)\n• 🍽️ Try mindful eating (savor each bite)\n• 🚶 Walking meditation (feel each step)\n• 📵 Digital detox for 30 min daily\n\nConsistency matters more than duration. Even 2 minutes counts! 💚\n\n✨ *\"Peace comes from within. Do not seek it without.\"* - Buddha",
            hi: "ध्यान और माइंडफुलनेस बहुत शक्तिशाली हैं। दिन में 2 मिनट से शुरू करें। 💚",
            kn: "ಧ್ಯಾನ ಮತ್ತು ಮೈಂಡ್‌ಫುಲ್‌ನೆಸ್ ತುಂಬಾ ಶಕ್ತಿಶಾಲಿ. ದಿನಕ್ಕೆ 2 ನಿಮಿಷದಿಂದ ಪ್ರಾರಂಭಿಸಿ. 💚"
        }
    },
    focus: {
        patterns: ['focus', 'concentrate', 'concentration', 'distracted', 'attention', 'cant focus', 'focuss', 'concentraton', 'distraced', 'ध्यान केंद्रित', 'ಗಮನ'],
        responses: {
            en: "Struggling with focus is very common, especially in our digital age. Here are some proven strategies:\n\n**Boost Your Focus:**\n• 📵 **Phone away:** Keep it in another room while studying\n• ⏱️ **Pomodoro:** Work 25 min → Break 5 min → Repeat\n• 🎵 **Focus music:** Lo-fi or instrumental can help\n• 💧 **Stay hydrated:** Dehydration kills concentration\n• 📝 **To-do list:** Write tasks down to clear mental clutter\n• 🏃 **Exercise:** Even 10 min of movement helps focus\n• 💤 **Sleep:** A well-rested brain focuses 10x better\n\n💚 Be patient with yourself — building focus is like building a muscle!\n\n✨ *\"Concentrate all your thoughts upon the work at hand. The sun's rays do not burn until brought to a focus.\"*",
            hi: "ध्यान केंद्रित करने में कठिनाई बहुत आम है। फोन दूर रखें, 25 मिनट पढ़ें, 5 मिनट ब्रेक लें। 💚",
            kn: "ಗಮನ ಕೇಂದ್ರೀಕರಿಸುವುದು ಕಷ್ಟ ಆಗಬಹುದು. ಫೋನ್ ದೂರ ಇಡಿ, 25 ನಿಮಿಷ ಅಧ್ಯಯನ, 5 ನಿಮಿಷ ವಿರಾಮ. 💚"
        }
    },
    bullying: {
        patterns: ['bully', 'bullying', 'bullied', 'harass', 'harassment', 'tease', 'teasing', 'cyberbully', 'cyberbullying', 'bulling', 'bulied', 'हरासमेंट', 'ಕಿರುಕುಳ'],
        responses: {
            en: "I'm really sorry you're going through this. Bullying is NEVER okay, and it's NOT your fault. 💚\n\n**What You Can Do:**\n• 🗣️ **Tell someone you trust** — a teacher, parent, or friend\n• 📝 **Document it** — keep records of incidents\n• 🚫 **Don't engage back** — bullies feed on reaction\n• 🛡️ **Block online** — report and block cyberbullies\n• 🤝 **Build your support circle** — surround yourself with positive people\n\n**Remember:**\n• You are NOT what bullies say about you\n• Speaking up is brave, not weak\n• You deserve to feel safe\n\n📞 If you need immediate help: **iCall: 9152987821**\n\n✨ *\"You are never too small to make a difference.\"*",
            hi: "बुलीइंग कभी ठीक नहीं है, और यह आपकी गलती नहीं है। किसी भरोसेमंद व्यक्ति को बताएं। 💚",
            kn: "ಕಿರುಕುಳ ಎಂದಿಗೂ ಸರಿಯಲ್ಲ, ಮತ್ತು ಇದು ನಿಮ್ಮ ತಪ್ಪಲ್ಲ. ನಂಬಿಕೆಯ ವ್ಯಕ್ತಿಗೆ ಹೇಳಿ. 💚"
        }
    }
};

// Default response when no pattern matches
const DEFAULT_RESPONSES = {
    en: "I appreciate you reaching out! 💚 Here's what I can help you with:\n\n• 🧠 **Mental health support** — anxiety, stress, sleep, focus, anger, relationships\n• 📚 **Study tips** — exam stress, concentration, academic pressure\n• 📋 **Our assessment** — how it works, privacy\n• 👥 **About Sattva** — our mission, team\n• 🧘 **Mindfulness** — meditation, breathing exercises\n• 💪 **Motivation** — inspiring quotes and encouragement\n• 🆘 **Crisis resources** — helpline numbers\n\nWhat would you like to know more about? I'm here to listen. 🌿",
    hi: "मैं मानसिक स्वास्थ्य, परीक्षा तनाव, रिश्ते, और सत्त्व के बारे में मदद कर सकता हूं। क्या जानना चाहेंगे? 💚",
    kn: "ನಾನು ಮಾನಸಿಕ ಆರೋಗ್ಯ, ಪರೀಕ್ಷೆ ಒತ್ತಡ, ಸಂಬಂಧಗಳು, ಮತ್ತು ಸತ್ವದ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಏನು ತಿಳಿಯಬೇಕು? 💚"
};

/**
 * Find the best matching response for a user message using fuzzy matching.
 * Returns the topic with the highest number of pattern hits.
 */
function findBestMatch(message: string): { topic: string; responses: Record<string, string> } | null {
    let bestTopic: string | null = null;
    let bestResponses: Record<string, string> | null = null;
    let bestScore = 0;

    for (const [topic, data] of Object.entries(KNOWLEDGE_BASE)) {
        let score = 0;
        for (const pattern of data.patterns) {
            if (fuzzyContains(message, pattern)) {
                // Longer pattern matches are worth more
                score += pattern.length;
            }
        }
        if (score > bestScore) {
            bestScore = score;
            bestTopic = topic;
            bestResponses = data.responses;
        }
    }

    if (bestTopic && bestResponses && bestScore > 0) {
        return { topic: bestTopic, responses: bestResponses };
    }

    return null;
}

export interface ChatResponse {
    content: string;
    isCrisis: boolean;
}

/**
 * Get a response from the smart chatbot (with fuzzy matching)
 */
export async function getSmartResponse(userMessage: string): Promise<ChatResponse> {
    // Step 1: Check for crisis keywords first (before any preprocessing)
    if (containsCrisisKeyword(userMessage)) {
        const lang = detectLanguage(userMessage);
        return {
            content: CRISIS_RESPONSE[lang],
            isCrisis: true
        };
    }

    // Step 2: Preprocess and correct spelling
    const correctedMessage = preprocessMessage(userMessage);
    console.log(`[SmartChat] Original: "${userMessage}" → Corrected: "${correctedMessage}"`);

    // Also check crisis keywords on corrected message
    if (containsCrisisKeyword(correctedMessage)) {
        const lang = detectLanguage(userMessage);
        return {
            content: CRISIS_RESPONSE[lang],
            isCrisis: true
        };
    }

    // Step 3: Detect language
    const lang = detectLanguage(userMessage);

    // Step 4: Find matching topic using BOTH original and corrected messages
    const matchOriginal = findBestMatch(userMessage);
    const matchCorrected = findBestMatch(correctedMessage);

    // Use whichever match has a better score (corrected usually wins)
    const match = matchCorrected || matchOriginal;

    if (match) {
        return {
            content: match.responses[lang] || match.responses.en,
            isCrisis: false
        };
    }

    // Return default response
    return {
        content: DEFAULT_RESPONSES[lang] || DEFAULT_RESPONSES.en,
        isCrisis: false
    };
}
