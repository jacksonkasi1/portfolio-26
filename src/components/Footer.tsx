import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// ** import config
import { LINKS } from '../config/links';

export const Footer: React.FC = () => {
    const shouldReduceMotion = useReducedMotion();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.05,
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
        <motion.footer
            className="max-w-[740px] mx-auto px-5 pb-20 pt-8 bg-canvas-default text-text-primary"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={containerVariants}
        >
            <motion.h2 variants={itemVariants} className="font-serif text-2xl text-text-primary mb-8 tracking-tight">
                Connect
            </motion.h2>

            <div className="flex flex-col gap-4 items-start">
                <motion.a
                    variants={itemVariants}
                    href={`mailto:${LINKS.EMAIL}`}
                    className="text-sm font-sans text-text-tertiary hover:text-text-primary transition-colors duration-200 tracking-normal"
                >
                    {LINKS.EMAIL}
                </motion.a>
                <motion.a
                    variants={itemVariants}
                    href={LINKS.GITHUB}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-sans text-text-tertiary hover:text-text-primary transition-colors duration-200 tracking-normal"
                >
                    {LINKS.GITHUB.replace('https://', '')}
                </motion.a>
                <motion.a
                    variants={itemVariants}
                    href={LINKS.LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-sans text-text-tertiary hover:text-text-primary transition-colors duration-200 tracking-normal"
                >
                    {LINKS.LINKEDIN.replace('https://', '')}
                </motion.a>
            </div>
        </motion.footer>
    );
};
