import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
    "Initializing system...",
    "Loading core modules...",
    "Establishing secure connection...",
    "System Online"
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => {
                if (prev < messages.length - 1) return prev + 1;
                clearInterval(interval);
                setTimeout(onComplete, 800);
                return prev;
            });
        }, 800);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background text-foreground"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="w-64 space-y-4">
                <div className="h-1 w-full overflow-hidden bg-white/10">
                    <motion.div
                        className="h-full bg-neon-green"
                        initial={{ width: "0%" }}
                        animate={{ width: `${((index + 1) / messages.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
                <div className="flex justify-between text-xs font-mono text-text-secondary uppercase">
                    <AnimatePresence mode='wait'>
                        <motion.span
                            key={index}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                        >
                            {messages[index]}
                        </motion.span>
                    </AnimatePresence>
                    <span>{Math.round(((index + 1) / messages.length) * 100)}%</span>
                </div>
            </div>
        </motion.div>
    );
}
