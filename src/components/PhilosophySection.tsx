import React from 'react';
import { m, useReducedMotion } from 'framer-motion';

export const PhilosophySection: React.FC = () => {
    const shouldReduceMotion = useReducedMotion();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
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
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1.0] as const
            }
        }
    };

    return (
        <m.section
            className="max-w-[740px] mx-auto px-5 py-8 bg-canvas-default text-text-primary"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={containerVariants}
        >
            <m.h2 variants={itemVariants} className="font-serif text-2xl text-text-primary mb-8 tracking-tight">
                Philosophy
            </m.h2>

            <div className="flex flex-col gap-3 max-w-prose">
                <m.p variants={itemVariants} className="text-base leading-relaxed text-text-secondary tracking-normal">
                    I focus on building accessible, high-performance interfaces that respect user agency.
                </m.p>
                <m.p variants={itemVariants} className="text-base leading-relaxed text-text-secondary tracking-normal">
                    I care about subtle interactions, semantic structure, and typographic rhythm.
                </m.p>
                <m.p variants={itemVariants} className="text-base leading-relaxed text-text-secondary tracking-normal">
                    I prefer working in collaborative teams where design and engineering speak the same language.
                </m.p>
            </div>
        </m.section>
    );
};
