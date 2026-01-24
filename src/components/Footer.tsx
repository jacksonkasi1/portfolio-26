import React from 'react';
import { motion } from 'framer-motion';

// ** import config
import { LINKS } from '../config/links';

export const Footer: React.FC = () => {
    return (
        <motion.footer
            className="max-w-[740px] mx-auto px-5 pb-20 pt-8 bg-canvas-default text-text-primary"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "10%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div className="flex flex-col gap-4 items-start">
                <a
                    href="mailto:email@domain.com"
                    className="text-sm font-sans text-text-tertiary hover:text-text-primary transition-colors duration-200 tracking-normal"
                >
                    email@domain.com
                </a>
                <a
                    href="https://github.com/username"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-sans text-text-tertiary hover:text-text-primary transition-colors duration-200 tracking-normal"
                >
                    github.com/username
                </a>
                <a
                    href={LINKS.LINKEDIN !== '#' ? LINKS.LINKEDIN : "https://linkedin.com/in/username"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-sans text-text-tertiary hover:text-text-primary transition-colors duration-200 tracking-normal"
                >
                    linkedin.com/in/username
                </a>
                <span className="text-sm font-sans text-text-tertiary tracking-normal">
                    (optional) notes
                </span>
            </div>
        </motion.footer>
    );
};
