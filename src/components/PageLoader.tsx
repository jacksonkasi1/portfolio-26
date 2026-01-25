import { motion } from 'framer-motion';

export const PageLoader = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-canvas-default">
            <div className="flex flex-col items-center gap-4">
                <motion.div
                    className="flex gap-1.5"
                    initial="initial"
                    animate="animate"
                >
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-1.5 h-1.5 bg-text-primary rounded-full"
                            variants={{
                                initial: { opacity: 0.3, y: 0 },
                                animate: { opacity: 1, y: -4 }
                            }}
                            transition={{
                                duration: 0.6,
                                repeat: Infinity,
                                repeatType: "reverse",
                                delay: i * 0.15,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </motion.div>
                {/* Optional: Add a subtle text if needed, but keeping it minimal is better for "meaningful" & "small" */}
            </div>
        </div>
    );
};
