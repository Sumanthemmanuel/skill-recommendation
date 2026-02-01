import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { validateCredentials } from '../lib/teamCredentials';
import { hasUserCompletedAssessment } from '../lib/teamAssessmentService';
import { useTeamAssessment } from '../context/TeamAssessmentContext';

export default function TeamLogin() {
    const navigate = useNavigate();
    const { login, setWebcam } = useTeamAssessment();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showWebcamPrompt, setShowWebcamPrompt] = useState(false);
    const [webcamStream, setWebcamStream] = useState<MediaStream | null>(null);

    // Cleanup webcam on unmount
    useEffect(() => {
        return () => {
            if (webcamStream) {
                webcamStream.getTracks().forEach(track => track.stop());
            }
        };
    }, [webcamStream]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Validate credentials
        const member = validateCredentials(username.trim(), password);
        if (!member) {
            setError('Invalid username or password');
            setIsLoading(false);
            return;
        }

        // Check if already completed
        const hasCompleted = await hasUserCompletedAssessment(username.trim());
        if (hasCompleted) {
            setError('You have already completed this assessment.');
            setIsLoading(false);
            return;
        }

        // Show webcam prompt
        setShowWebcamPrompt(true);
        setIsLoading(false);
    };

    const handleWebcamAccept = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            setWebcamStream(stream);
            setWebcam(true);
            login(username.trim());
            navigate('/team-assessment');
        } catch (err) {
            console.error('Webcam access denied:', err);
            // Continue without webcam
            setWebcam(false);
            login(username.trim());
            navigate('/team-assessment');
        }
    };

    const handleWebcamDecline = () => {
        setWebcam(false);
        login(username.trim());
        navigate('/team-assessment');
    };

    if (showWebcamPrompt) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl"
                >
                    <div className="text-center mb-6">
                        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <span className="material-icons text-4xl text-white">videocam</span>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Webcam Proctoring</h2>
                        <p className="text-gray-300 text-sm">
                            This assessment requires webcam access for proctoring purposes.
                            Your video is monitored but not recorded.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <button
                            onClick={handleWebcamAccept}
                            className="w-full py-3 px-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg"
                        >
                            <span className="material-icons mr-2 align-middle">check_circle</span>
                            Enable Webcam & Start
                        </button>
                        <button
                            onClick={handleWebcamDecline}
                            className="w-full py-3 px-6 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all border border-white/20"
                        >
                            Continue Without Webcam
                        </button>
                    </div>

                    <p className="text-xs text-gray-400 text-center mt-4">
                        Note: Proceeding without webcam may affect your assessment validity.
                    </p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center px-4">
            {/* Animated background particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-white/10 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.1, 0.5, 0.1],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full max-w-md"
            >
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center shadow-lg">
                            <span className="material-icons text-3xl text-white">assessment</span>
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-2">Team Assessment</h1>
                        <p className="text-gray-300 text-sm">
                            Competency & Role Allocation Test
                        </p>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                placeholder="Enter your username"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-sm text-center"
                            >
                                {error}
                            </motion.div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 px-6 bg-gradient-to-r from-primary to-teal-500 text-white font-bold rounded-xl hover:from-primary/90 hover:to-teal-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="animate-spin">⏳</span>
                                    Verifying...
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="material-icons">login</span>
                                    Start Assessment
                                </span>
                            )}
                        </button>
                    </form>

                    {/* Info */}
                    <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                        <h3 className="text-sm font-semibold text-blue-300 mb-2 flex items-center gap-2">
                            <span className="material-icons text-base">info</span>
                            Assessment Info
                        </h3>
                        <ul className="text-xs text-gray-400 space-y-1">
                            <li>• 25 questions · 45 minutes · One attempt only</li>
                            <li>• Switching tabs will result in warnings</li>
                            <li>• 3 tab violations = automatic termination</li>
                            <li>• Webcam proctoring is enabled</li>
                        </ul>
                    </div>
                </div>

                <p className="text-center text-gray-500 text-xs mt-4">
                    © 2026 Sattva Edu · Internal Team Assessment
                </p>
            </motion.div>
        </div>
    );
}
