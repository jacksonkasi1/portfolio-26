import React from 'react';
import { motion } from 'framer-motion';

export const AboutSection: React.FC = () => {
    return (
        <motion.section
            className="max-w-[740px] mx-auto px-5 py-8 bg-canvas-default text-text-primary"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] }}
        >
            <h2 className="font-serif text-2xl text-text-primary mb-8 tracking-tight">About</h2>

            <div className="flex flex-col gap-3 max-w-prose">
                <p className="text-base leading-relaxed text-text-secondary tracking-normal">
                    I focus on building accessible, high-performance interfaces that respect user agency.
                </p>
                <p className="text-base leading-relaxed text-text-secondary tracking-normal">
                    I care about subtle interactions, semantic structure, and typographic rhythm.
                </p>
                <p className="text-base leading-relaxed text-text-secondary tracking-normal">
                    I prefer working in collaborative teams where design and engineering speak the same language.
                </p>
            </div>
        </motion.section>
    );
};
