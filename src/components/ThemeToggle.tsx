import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <motion.button
            onClick={toggleTheme}
            className="hidden md:block fixed top-6 right-6 z-50 p-2 rounded-xl bg-canvas-subtle text-text-primary hover:bg-text-primary hover:text-canvas-default transition-colors duration-200 border border-border-subtle"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            {theme === 'light' ? (
                <Moon size={18} className="stroke-[1.5px]" />
            ) : (
                <Sun size={18} className="stroke-[1.5px]" />
            )}
        </motion.button>
    );
};
