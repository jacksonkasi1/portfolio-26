/**
 * Centralized URL configuration
 * Update these links with actual URLs when ready
 */

export const LINKS = {
    LINKEDIN: 'https://linkedin.com/in/username',
    RESUME: '#',
    EMAIL: 'email@domain.com',
    GITHUB: 'https://github.com/username',
} as const;

export type LinkKey = keyof typeof LINKS;
