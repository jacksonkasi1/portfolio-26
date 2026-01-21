import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import InIcon from '../assets/icons/In';
import DbIcon from '../assets/icons/Db';

// -- Types --
interface HeroSectionProps {
    anchorVisible?: boolean;
    identityName: string;
    identityValueProp: string;
    bioContext: string;
    bioPhilosophy: string;
    utilityActions: string[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
    anchorVisible = true,
    identityName,
    identityValueProp,
    bioContext,
    bioPhilosophy,
    utilityActions = [],
}) => {
    const shouldReduceMotion = useReducedMotion();

    // -- Motion Variants --
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.1,
                delayChildren: shouldReduceMotion ? 0 : 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: shouldReduceMotion ? 0.3 : 0.6,
                ease: [0.25, 0.1, 0.25, 1.0] as const, // Editorial ease
            },
        },
    };

    const cardVariants = {
        initial: {
            opacity: 0,
            y: 15,
            scale: 0.95,
            rotate: -2
        },
        hover: {
            opacity: 1,
            y: -40,
            scale: 1,
            rotate: -3, // Maintains tilt
            transition: { type: "spring" as const, stiffness: 120, damping: 14, mass: 0.8 }
        },
        exit: {
            opacity: 0, scale: 0.95, y: 5,
            transition: { duration: 0.15 }
        }
    };

    const badgeVariants = {
        initial: {
            opacity: 0,
            y: 20,
            scale: 0.8,
            rotate: 5
        },
        hover: {
            opacity: 1,
            y: -25, // Moves independent of card
            x: 12,  // Offset to right (reduced for closer positioning)
            scale: 1,
            rotate: 12, // More dramatic tilt
            transition: { type: "spring" as const, stiffness: 140, damping: 12, delay: 0.05 }
        },
        exit: {
            opacity: 0, scale: 0.8, y: 10,
            transition: { duration: 0.15 }
        }
    };

    const badgeVariantsLeft = {
        initial: {
            opacity: 0,
            y: 20,
            scale: 0.8,
            rotate: -5
        },
        hover: {
            opacity: 1,
            y: -25,
            x: -12,  // Offset to LEFT for Resume (reduced for closer positioning)
            scale: 1,
            rotate: -12, // Mirrored tilt
            transition: { type: "spring" as const, stiffness: 140, damping: 12, delay: 0.05 }
        },
        exit: {
            opacity: 0, scale: 0.8, y: 10,
            transition: { duration: 0.15 }
        }
    };

    const buttonVariants = {
        initial: {
            backgroundColor: "var(--canvas-subtle)",
            color: "var(--text-primary)"
        },
        hover: {
            backgroundColor: "var(--text-primary)",
            color: "var(--canvas-default)",
            transition: { duration: 0.2 }
        }
    };

    return (
        <motion.section
            className="max-w-[740px] mx-auto px-5 pt-32 pb-20 bg-canvas-default text-text-primary"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* READING FLOW (Passive) */}
            <div className="flex flex-col gap-6">
                {/* Anchor Mark */}
                {anchorVisible && (
                    <motion.div variants={itemVariants} className="mb-2">
                        <Sparkles className="w-6 h-6 text-text-primary" strokeWidth={2.5} />
                    </motion.div>
                )}

                {/* Identity Block */}
                <motion.div variants={itemVariants} className="flex flex-col">
                    <h1 className="text-2xl text-text-primary leading-8 font-normal antialiased">
                        {identityName}{' '}
                        <span className="italic font-serif text-text-secondary inline font-normal">
                            {identityValueProp}
                        </span>
                    </h1>
                </motion.div>

                {/* Bio Block */}
                <motion.div variants={itemVariants} className="flex flex-col gap-6">
                    <p className="text-base">
                        {bioContext}
                    </p>
                    <p className="text-base">
                        {bioPhilosophy}
                    </p>
                </motion.div>
            </div>

            {/* ACTION FLOW (Active) */}
            <motion.div variants={itemVariants} className="mt-6 py-4">
                <div className="flex flex-row gap-4 items-center">
                    {utilityActions.map((label) => (
                        <motion.div
                            key={label}
                            className="relative"
                            initial="initial"
                            whileHover="hover"
                            animate="initial"
                        >
                            {/* FLOATING COMPOSITION */}
                            <div className="absolute left-1/2 bottom-full mb-6 w-0 h-0 flex items-center justify-center z-10 pointer-events-none">
                                {/* 1. Main Content Card (Placeholder) */}
                                <motion.div
                                    variants={cardVariants}
                                    className="absolute w-40 h-24 bg-white border border-border-subtle rounded-lg shadow-lg overflow-hidden flex flex-col p-2"
                                    style={{
                                        x: label === 'LinkedIn' ? "-55%" : "55%", // Flip position for Resume
                                        transformOrigin: "bottom center"
                                    }}
                                >
                                    <div className="w-full h-2/3 bg-canvas-subtle rounded-sm mb-2" />
                                    <div className="w-2/3 h-2 bg-canvas-subtle rounded-full" />
                                    <div className="w-1/2 h-2 bg-canvas-subtle rounded-full mt-1" />
                                </motion.div>

                                {/* 2. Floating Icon Badge */}
                                <motion.div
                                    variants={label === 'LinkedIn' ? badgeVariants : badgeVariantsLeft}
                                    className="absolute shadow-xl rounded-lg overflow-hidden"
                                    style={{ width: 44, height: 44 }}
                                >
                                    {label === 'LinkedIn' ? <InIcon width="100%" height="100%" /> : <DbIcon width="100%" height="100%" />}
                                </motion.div>
                            </div>

                            <motion.button
                                variants={buttonVariants}
                                className="text-[13px] px-4 py-2 rounded-pill relative z-20"
                                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                            >
                                {label}
                            </motion.button>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </motion.section>
    );
};
