import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
    id: string;
    text: string;
    sender: 'bot' | 'user';
    timestamp: Date;
}

interface SattvaClubChatProps {
    onBack: () => void;
}

const SattvaClubChat: React.FC<SattvaClubChatProps> = ({ onBack }) => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Take a deep breath. I'm here to listen. How are you feeling today?",
            sender: 'bot',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [showCrisisBanner, setShowCrisisBanner] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const crisisKeywords = ['suicide', 'hurt', 'kill', 'end it', 'die'];

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            text: inputValue,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInputValue('');

        // Check for crisis keywords
        if (crisisKeywords.some(keyword => inputValue.toLowerCase().includes(keyword))) {
            setShowCrisisBanner(true);
        }

        // Simulate bot response
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: "I hear you. Tell me more about that. Remember, this is a safe space.",
                sender: 'bot',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMsg]);
        }, 2000);
    };

    return (
        <div className="flex flex-col h-full relative overflow-hidden bg-transparent font-sans sattva-club-scope">
            {/* Crisis Banner */}
            <AnimatePresence>
                {showCrisisBanner && (
                    <motion.div
                        initial={{ y: -100 }}
                        animate={{ y: 0 }}
                        exit={{ y: -100 }}
                        className="fixed top-0 left-0 w-full z-[60] glass-crisis-banner p-4 text-center"
                    >
                        <p className="text-red-700 font-bold mb-2">You don't have to go through this alone.</p>
                        <a
                            href="tel:988"
                            className="inline-block px-6 py-2 bg-white/40 border border-red-400 rounded-full text-red-600 font-bold transition-all hover:bg-white/60"
                        >
                            Tap to Call Helpline
                        </a>
                        <button
                            onClick={() => setShowCrisisBanner(false)}
                            className="absolute top-2 right-4 text-red-400"
                        >
                            <span className="material-icons">close</span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <header className="sticky top-0 z-50 glass-calm px-4 py-3 flex items-center justify-between glass-header-mask">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="p-1 rounded-full hover:bg-white/20 transition-colors">
                        <span className="material-icons text-slate-600">arrow_back</span>
                    </button>
                    <div>
                        <h2 className="text-lg font-bold text-slate-700">Aura</h2>
                        <div className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Online</span>
                        </div>
                    </div>
                </div>
                <button
                    onClick={() => window.location.href = '/'}
                    className="px-4 py-1.5 border border-red-400/50 rounded-full text-red-500 text-xs font-bold hover:bg-red-50 transition-all uppercase tracking-wider"
                >
                    Quick Exit
                </button>
            </header>

            {/* Messages */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 space-y-6 pt-6 scroll-smooth"
            >
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`max-w-[80%] p-4 shadow-sm ${msg.sender === 'user' ? 'glass-bubble-user' : 'glass-bubble-bot'
                            }`}>
                            <p className="text-[15px] leading-relaxed">{msg.text}</p>
                            <span className="text-[10px] opacity-40 mt-1 block text-right">
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    </motion.div>
                ))}

                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex justify-start"
                    >
                        <div className="glass-bubble-bot p-4">
                            <div className="flex items-center">
                                <div className="typing-orb" />
                                <div className="typing-orb" />
                                <div className="typing-orb" />
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 pb-10 bg-transparent">
                <div className="max-w-2xl mx-auto glass-input-capsule px-4 py-2 flex items-center gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Share your thoughts..."
                        className="flex-1 bg-transparent border-none outline-none text-slate-700 placeholder:text-slate-400 py-2"
                    />
                    <button
                        onClick={handleSend}
                        className="p-2 rounded-full bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 transition-all"
                    >
                        <span className="material-icons">send</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SattvaClubChat;
