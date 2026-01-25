
import type { CaseStudy } from '../types';

export const CASE_STUDIES: CaseStudy[] = [
    {
        id: '1',
        title: 'Tiger SQL - PostgreSQL Schema Visualizer & Designer',
        domain: 'Database Tool / AI / Open Source',
        supporting: 'An AI-powered online tool to visualize and design PostgreSQL schemas with visual designer and MCP integration.',
        link: '/case/tiger-sql',
        client: 'Open Source',
        role: 'Creator & Lead Developer',
        timeline: '2025–Present',
        heroMedia: {
            type: 'video',
            src: 'o2BqJwsG4T8',
            caption: 'Tiger SQL Demo',
            meta: 'Video'
        },
        description: 'Architect, validate, and ship PostgreSQL schemas with confidence. Context-aware AI meets node-based visual design.',
        problem: 'Writing complex schemas in raw SQL is a cognitive bottleneck. It creates invisible technical debt and slows down feature delivery.',
        solution: 'Tiger SQL replaces mental overhead with visual clarity. It unites a drag-and-drop designer with AI assistance to ship production schemas efficiently.',
        impact: [
            'Visual Schema Designer for intuitive modeling',
            'AI-Powered Assistant enhanced with MCP',
            'Seamless PostgreSQL Integration',
            'Open Source with active community contributions'
        ],
        resourceLinks: [
            { label: 'Live App', url: 'https://tiger-sql.vercel.app/' },
            { label: 'GitHub Repo', url: 'https://github.com/jacksonkasi1/tiger-sql' },
            { label: 'Demo Video', url: 'https://www.youtube.com/watch?v=o2BqJwsG4T8' }
        ],
        markdownContent: `
## The Challenge: Visualizing Complexity

Database schemas can quickly become complex webs of tables and relationships. Managing this in raw SQL or basic table views is cognitively demanding. I wanted to create a tool that makes schema design visual, intuitive, and intelligent.

## The Solution: Tiger SQL

Tiger SQL combines a powerful visual node-based editor with an AI assistant that understands the context of your database.

### Key Features
*   **Visual Schema Designer**: Drag-and-drop interface to design your tables and relationships.
*   **AI-Powered Assistant**: Chat with your database to generate migration scripts, explain schema structures, and suggest optimizations.
*   **PostgreSQL Connection**: Connect to any PostgreSQL database (including Supabase) via connection string to instantly capture and visualize production schemas.
*   **Secure & Private**: Local-first architecture ensuring your database credentials stay secure.
*   **Built-in pg-aiguide**: Pre-integrated with **Timescale's** AI knowledge base for instant PostgreSQL best practices and documentation.

### Tech Stack

Built with React, React Flow for the visual interface, AI SDK, and integrated with modern AI APIs. Open source and community-driven.
`
    },
    {
        id: '2',
        title: 'Redesigning the reconciliation workflow for high-volume traders',
        domain: 'Fintech / Enterprise',
        supporting: 'Automating manual matching processes to reduce errors and settlement time by 40%.',
        link: '/case/fintech-reconciliation',
        client: 'Global Fintech Inc.',
        role: 'Lead Product Designer',
        timeline: 'July–December 2025',
        heroMedia: {
            type: 'video',
            src: 'uxsOYVWclA0',
            caption: 'Video Demonstration',
            meta: '02:14'
        },
        description: 'Reconciliation is the backbone of financial trading, ensuring that internal records match external bank statements. For high-volume traders, this process was manual, error-prone, and painfully slow. We redesigned the entire workflow to introduce automation, exception-based handling, and real-time visibility.',
        problem: 'Traders were spending 4 hours a day manually matching thousands of rows in Excel. The "stare and compare" method led to fatigue and a 12% error rate, resulting in delayed settlements and financial risk.',
        solution: 'We built an intelligent matching engine that automatically reconciles 95% of transactions. The UI shifts from a spreadsheet view to an exception-management dashboard, where users only interact with discrepancies that require human judgment.',
        impact: [
            'Reduced settlement time by 40%',
            'Decreased error rate from 12% to 0.5%',
            'Saved ~20 hours per week per trader'
        ],
        markdownContent: `
## The Challenge: Speed vs. Accuracy

In high-volume trading, every second counts. But speed often comes at the cost of accuracy. Our traders were stuck in a "stare and compare" loop, manually verifying thousands of rows in Excel. This wasn't just boring—it was dangerous. A single mismatch could cost millions.

> "I don't need a prettier spreadsheet. I need a spreadsheet that tells me where I'm wrong." — Head Trader

## The Solution: Intelligent Exception Handling

We designed a system that flips the workflow. Instead of verifying what's right (95% of trades), users now only focus on what's wrong (the 5% exceptions).

### Key Features
*   **Auto-Reconciliation Engine**: Matches 95% of trades automatically based on fuzzy logic rules.
*   **Exception Dashboard**: A prioritized queue of mismatched trades, sorted by financial risk.
*   **One-Click Resolution**: Common errors (like currency variance) can be approved in a single keystroke.
`
    },
    {
        id: '3',
        title: 'Unified patient data view for emergency response teams',
        domain: 'Healthcare / B2B',
        supporting: 'Aggregating fragmented medical records into a scannable, real-time interface for critical care contexts.',
        link: '/case/healthcare-dashboard',
        client: 'HealthTech Solutions',
        role: 'Senior UX Designer',
        timeline: 'March–June 2025',
        description: 'Emergency responders often have to navigate multiple fragmented systems to piece together a patient\'s history. This cognitive load causes delays when seconds matter. We created a unified interface that aggregates critical data into a single, scannable view.',
        problem: 'Doctors were logging into 4 different systems to check allergies, medications, and history. This fragmentation added ~3 minutes to critical decision-making time.',
        solution: 'We created a unified "Patient 360" dashboard that pulls data from EMRs, wearables, and insurance records. The interface prioritizes critical alerts (allergies, blood type, current meds) and uses progressive disclosure for deeper history.',
        impact: [
            'Reduced time-to-decision by 45%',
            'System adoption increased by 200%',
            'Rated 4.8/5 by ER staff'
        ],
        resourceLinks: [
            { label: 'Interactive Demo', url: '#' },
            { label: 'Design System', url: '#' }
        ]
    },
    {
        id: '4',
        title: 'CLI-first cloud infrastructure provisioning for DevOps',
        domain: 'DevTools / CLI',
        client: 'OpenSource Foundation',
        role: 'Product Designer',
        timeline: 'January–April 2025',
        supporting: 'Reducing context switching for DevOps engineers by bringing GUI capabilities directly into the terminal.',
        link: '/case/devtools-cli',
        heroMedia: {
            type: 'image',
            src: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=2976&auto=format&fit=crop',
            alt: 'CLI Interface Mockup',
            caption: 'Terminal UI Preview',
            meta: 'v2.0 Release'
        },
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
