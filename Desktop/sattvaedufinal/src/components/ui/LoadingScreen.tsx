import { motion } from 'framer-motion';
import loadingVideo from '@/assets/loading.mp4';

export default function LoadingScreen() {
    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            {/* Video container */}
            <motion.div
                className="relative z-10 flex flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain"
                >
                    <source src={loadingVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </motion.div>
        </motion.div>
    );
}
