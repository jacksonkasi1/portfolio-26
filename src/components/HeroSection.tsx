import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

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

    return (
        <motion.section
            // Layout: max-w-[740px] (custom constraint)
            // Spacing: pt-32, pb-20 (preserved layout values)
            // Colors: bg-canvas-default text-text-primary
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
                        {/* icon color: text-text-primary */}
                        <Sparkles className="w-6 h-6 text-text-primary" strokeWidth={1.5} />
                    </motion.div>
                )}

                {/* Identity Block */}
                <motion.div variants={itemVariants} className="flex flex-col">
                    {/* Typography: font-serif, Text: text-text-primary */}
                    <h1 className="font-serif text-3xl text-text-primary leading-tight">
                        {identityName}
                        <span className="block italic font-serif text-text-primary">
                            {identityValueProp}
                        </span>
                    </h1>
                </motion.div>

                {/* Bio Block */}
                <motion.div variants={itemVariants} className="flex flex-col gap-6 mt-6">
                    {/* Typography: font-sans, Text: text-text-secondary */}
                    <p className="font-sans text-base text-text-secondary leading-relaxed max-w-prose">
                        {bioContext}
                    </p>
                    <p className="font-sans text-base text-text-secondary leading-relaxed max-w-prose">
                        {bioPhilosophy}
                    </p>
                </motion.div>
            </div>

            {/* ACTION FLOW (Active) */}
            <motion.div variants={itemVariants} className="mt-10">
                <div className="flex flex-row gap-4 items-center">
                    {utilityActions.map((label) => (
                        <motion.button
                            key={label}
                            // Surface: bg-canvas-subtle, Text: text-text-primary
                            // Radius: radius-pill
                            className="font-sans text-sm text-text-primary bg-canvas-subtle px-4 py-2 rounded-pill cursor-pointer relative"
                            whileHover={shouldReduceMotion ? {} : {
                                filter: "brightness(0.95)", // Semantic interaction instead of hex
                                scale: 1.0
                            }}
                            whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                        >
                            {label}
                        </motion.button>
                    ))}
                </div>
            </motion.div>
        </motion.section>
    );
};
