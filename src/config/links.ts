/**
 * Centralized URL configuration
 * Update these links with actual URLs when ready
 */

export const LINKS = {
    LINKEDIN: 'https://linkedin.com/in/jacksonkasi',
    RESUME: 'https://drive.google.com/file/d/1sQyaYghEChzPl8SCLwXG2ZRF231Ozab2/view?usp=sharing',
    EMAIL: 'jacksonkasi00@gmail.com',
    GITHUB: 'https://github.com/jacksonkasi1',
} as const;

export type LinkKey = keyof typeof LINKS;
