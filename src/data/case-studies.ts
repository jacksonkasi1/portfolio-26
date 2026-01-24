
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
    videoId?: string; // YouTube Video ID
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
}

export const CASE_STUDIES: CaseStudy[] = [
    {
        id: '1',
        domain: 'Fintech / Enterprise',
        title: 'Redesigning the reconciliation workflow for high-volume traders',
        supporting: 'Automating manual matching processes to reduce errors and settlement time by 40%.',
        link: '/case/fintech-reconciliation',
        client: 'Global Fintech Inc.',
        role: 'Lead Product Designer',
        timeline: '8 months',
        videoId: 'uxsOYVWclA0',
        description: 'Reconciliation is the backbone of financial trading, ensuring that internal records match external bank statements. For high-volume traders, this process was manual, error-prone, and painfully slow. We redesigned the entire workflow to introduce automation, exception-based handling, and real-time visibility.',
        problem: 'Traders were spending 4 hours a day manually matching thousands of rows in Excel. The "stare and compare" method led to fatigue and a 12% error rate, resulting in delayed settlements and financial risk.',
        solution: 'We built an intelligent matching engine that automatically reconciles 95% of transactions. The UI shifts from a spreadsheet view to an exception-management dashboard, where users only interact with discrepancies that require human judgment.',
        impact: [
            'Reduced settlement time by 40%',
            'Decreased error rate from 12% to 0.5%',
            'Saved ~20 hours per week per trader'
        ],
        resourceLinks: [
            { label: 'View Source Code', url: 'https://github.com/jacksonkasi1' },
            { label: 'Live Prototype', url: 'https://example.com' }
        ]
    },
    {
        id: '2',
        domain: 'Healthcare / B2B',
        title: 'Unified patient data view for emergency response teams',
        supporting: 'Aggregating fragmented medical records into a scannable, real-time interface for critical care contexts.',
        link: '/case/healthcare-dashboard',
        client: 'HealthTech Solutions',
        role: 'Senior Product Designer',
        timeline: '6 months',
        description: 'Emergency response teams often struggle with fragmented patient data across multiple legacy systems. When seconds count, searching for allergies or medication history can be life-threatening.',
        problem: 'Paramedics and ER doctors had to login to 3 different systems to get a complete patient picture. Information was dense, non-responsive, and difficult to scan under pressure.',
        solution: 'We created a unified "Patient 360" dashboard that pulls data from EMRs, wearables, and insurance records. The interface prioritizes critical alerts (allergies, blood type, current meds) and uses progressive disclosure for deeper history.',
        impact: [
            'Reduced data retrieval time from 3 mins to 15 seconds',
            'Adopted by 5 major hospital networks',
            'Won "Best UX in Healthcare" 2024'
        ],
        resourceLinks: [
            { label: 'Interactive Demo', url: '#' },
            { label: 'Case Study PDF', url: '#' },
            { label: 'Design System', url: '#' }
        ]
    },
    {
        id: '3',
        domain: 'Developer Tools',
        title: 'CLI-first cloud infrastructure provisioning',
        supporting: 'Reducing context switching for DevOps engineers by bringing GUI capabilities directly into the terminal.',
        link: '/case/devtools-cli',
        client: 'OpenSource Foundation',
        role: 'Product Designer',
        timeline: '4 months',
        description: 'DevOps engineers love the terminal, but complex infrastructure provisioning often forced them into a web GUI. We wanted to bring the power of visual configuration to the CLI.',
        problem: 'Context switching between the terminal and web console broke flow. The web UI was powerful but slow; the CLI was fast but lacked discoverability.',
        solution: 'We designed a TUI (Terminal User Interface) that offers visual cues, interactive selection, and real-time validation directly in the shell. It bridges the gap between CLI speed and GUI usability.',
        impact: [
            'Increased CLI adoption by 60%',
            'Reduced configuration errors by 30%',
            'Positive feedback from 90% of beta users'
        ],
        resourceLinks: [
            { label: 'NPM Package', url: '#' }
        ]
    }
];
