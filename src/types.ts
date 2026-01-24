
export interface CaseStudy {
    id: string;
    domain: string;
    title: string;
    supporting?: string;
    link: string;

    // Detail Page Content
    client?: string;
    role?: string;
    timeline?: string;

    // Hero Media (Video or Image)
    heroMedia?: {
        type: 'video' | 'image';
        src: string; // YouTube ID or Image URL
        alt?: string;
        caption?: string; // e.g., "Video Demonstration" or "Interface Preview"
        meta?: string; // e.g., "02:14" or "4K Render"
    };

    description?: React.ReactNode;
    problem?: React.ReactNode;
    solution?: React.ReactNode;
    impact?: string[];
    images?: {
        src: string;
        alt: string;
        caption?: string;
    }[];

    // Flexible Resource Links (1-4 items)
    resourceLinks?: {
        label: string;
        url: string;
    }[];

    // Markdown Article Content (Medium-style)
    markdownContent?: string;
}
