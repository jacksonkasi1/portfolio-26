
import type { CaseStudy } from '../types';

export const CASE_STUDIES: CaseStudy[] = [
    {
        id: '1',
        title: 'Zero Downtime PostgreSQL Migration',
        domain: 'Backend / DevOps / Database',
        supporting: 'Eliminate deployment risk with zero-downtime migrations using feature flags and dual-write patterns.',
        link: '/case/zero-downtime-migration',
        client: 'Technical Deep Dive',
        role: 'Lead Backend Engineer',
        timeline: 'December 16, 2024',
        heroMedia: {
            type: 'image',
            src: '/src/assets/images/zero-downtime-migration.jpg',
            alt: 'Zero Downtime Migration Architecture',
            caption: 'Migration Architecture',
            meta: 'DevCycle + Drizzle'
        },
        description: 'Protect revenue streams during infrastructure upgrades. A zero-downtime migration strategy that eliminates maintenance windows.',
        problem: 'Moving a live database is risky. Usually, you have to shut down the app (downtime). If the migration fails, you are stuck with broken data and no easy way to go back.',
        solution: 'I built a system that writes to both databases at once. This keeps the app online (zero downtime) and lets us instantly switch back if anything breaks.',
        impact: [
            '0% Revenue Impact during migration',
            'Eliminated maintenance windows entirely',
            'Reduced engineering overhead by avoiding API rewrites',
            'Instant (<50ms) risk mitigation via feature flags'
        ],
        resourceLinks: [
            { label: 'Read Article', url: 'https://dev.to/jacksonkasi/zero-downtime-postgresql-migration-my-journey-with-devcycle-23lg' },
            { label: 'GitHub Repo', url: 'https://github.com/jacksonkasi0/geo-feature-flag-db-migration/tree/master/apps/server' }
        ],
        markdownContent: `
## The Challenge: Risk-Free Migrations

Migrating live databases is terrifying. Traditional methods involve maintenance windows (downtime) or complex replication scripts. If something breaks, rolling back is slow and painful. I wanted a way to migrate without stopping the world.

## The Solution: The Dual-Write Proxy

Instead of rewriting every API endpoint to handle the migration, I intercepted the database layer itself.

### Key Architecture
*   **ORM Proxy Pattern**: I wrapped Drizzle ORM in a Javascript Proxy. This allowed me to intercept all database calls (\`findMany\`, \`insert\`, etc.) without changing business logic.
*   **Dual-Write / Conditional-Read**: The proxy checks Feature Flags (DevCycle) to decide:
    *   **Write**: To both Old and New databases (Dual Write).
    *   **Read**: From Old OR New database based on the user's cohort (Canary Deployment).
*   **Zero Downtime**: Since the app writes to both, we can switch reads instantly. If the new DB fails, we flip the flag back, and users never notice.

### Tech Stack
*   **Drizzle ORM**: For type-safe database interactions.
*   **DevCycle**: For low-latency feature flag evaluation.
*   **PostgreSQL**: The source and target databases.
`
    },
    {
        id: '2',
        title: 'Content Magic - AI Content Generator for Figma',
        domain: 'Design Tool / AI / Plugin',
        supporting: 'A Figma plugin that paints your designs with AI-powered text and images, eliminating Lorem Ipsum forever.',
        link: '/case/content-magic',
        client: 'Community Project',
        role: 'Creator & Lead Developer',
        timeline: '2024–Present',
        heroMedia: {
            type: 'image',
            src: '/src/assets/images/content-magic.jpg',
            alt: 'Content Magic Plugin Interface',
            caption: 'Figma Plugin Interface',
            meta: 'Version 27'
        },
        description: 'Accelerate design velocity by eliminating dummy data. Context-aware AI that populates realistic content instantly.',
        problem: 'Manual content population is a non-strategic time sink. It breaks creative flow, delays reviews, and forces designers into data entry.',
        solution: 'Content Magic automates the mundane. It integrates generative AI directly into Figma, transforming placeholders into contextual production-ready assets in one click.',
        impact: [
            'Automated text & image generation for large files',
            'Smart resizing that learns user preferences',
            'Iterated through 27+ versions based on community feedback',
            'Featured in Figma Community with 5-star reviews'
        ],
        resourceLinks: [
            { label: 'Website', url: 'https://www.contentmagic.app/' },
            { label: 'Figma Community', url: 'https://www.figma.com/community/plugin/1333674966735319438/content-magic' },
            { label: 'Video Demo', url: '#' }
        ],
        markdownContent: `
## The Challenge: The "Lorem Ipsum" Trap

Every designer knows the pain of "Lorem Ipsum." It looks fine in a mockup but breaks the illusion of reality. Manually writing realistic copy or hunting for Unsplash images for 50 cards is a massive time sink.

> "I don't need generic placeholders. I need content that fits the context."

## The Solution: Content Magic

Content Magic is an AI-powered Figma plugin that understands your design context.

### Key Features
*   **Context-Aware Generation**: Select a layer, describe what you need, and let AI fill it.
*   **Bulk Operations**: Populate entire grids or lists with unique content in one click.
*   **Smart Resizing**: The plugin anticipates content length and adjusts your layout constraints automatically.
*   **Continuous Evolution**: We've shipped 27 versions in 6 months, adding features like "Random & Sequence Data" and "Large File Support" based on direct user feedback.

### Collaborators
Built in collaboration with [Aswin Jayaraj](https://www.linkedin.com/in/aswin-jayaraj-969744192/) and [VT Shreeram](https://www.linkedin.com/in/vtshreeram).
`
    },
    {
        id: '3',
        title: 'Peacock India - Engineering Excellence Standards',
        domain: 'Developer Experience / Engineering Standards',
        supporting: 'Scaling engineering quality. A comprehensive knowledge base to standardize coding practices and reduce technical debt across teams.',
        link: '/case/peacock-india',
        client: 'Internal Initiative',
        role: 'Lead Author & Architect',
        timeline: '2024',
        heroMedia: {
            type: 'image',
            src: '/src/assets/images/peacock-india.jpg',
            alt: 'Peacock India Documentation',
            caption: 'Engineering Standards Platform',
            meta: 'Documentation'
        },
        description: 'Scaling engineering quality. A comprehensive knowledge base to standardize coding practices and reduce technical debt across teams.',
        problem: 'When every developer writes code differently, it slows everything down. Onboarding takes months, and code reviews become endless debates.',
        solution: 'I built a centralized rulebook for code and security. Now, everyone follows the same standard, cutting onboarding time and shipping faster.',
        impact: [
            'Reduced onboarding time by 40%',
            'Eliminated subjective code reviews',
            'Standardized quality across 12+ products',
            'Adopted by 140+ developers'
        ],
        resourceLinks: [
            { label: 'Live Docs', url: 'https://peacockindia.mintlify.app/introduction' },
            { label: 'GitHub', url: 'https://github.com/jacksonkasi1/docs' }
        ],
        markdownContent: `
## The Challenge: The Cost of Inconsistency

As engineering teams grow, quality often drops. Junior developers reinvent the wheel, and senior developers waste hours debating code style in Pull Requests. This "invisible debt" slows down every single release.

## The Solution: A Single Source of Truth

Peacock India isn't just a README. It is a comprehensive engineering operating system.

### Key Pillars
*   **Codified Standards**: Explicit rules for Naming, Project Structure, and Error Handling. No more guessing.
*   **Security by Design**: Standardized patterns for Auth, API security, and Data protection.
*   **Onboarding Accelerator**: A structured path that takes a new hire from "Day 1" to "First Merge" in record time.

### Tech Stack
*   **Mintlify**: for beautiful, search-optimized documentation.
*   **Markdown/MDX**: for maintainable content.
`
    },
    {
        id: '4',
        title: 'TNKS Data Table - Enterprise React Component',
        domain: 'UI Component / Open Source',
        supporting: 'Stop building data tables from scratch. An enterprise-grade component that handles sorting, filtering, and export out of the box.',
        link: '/case/tnks-data-table',
        client: 'Open Source',
        role: 'Creator & Lead Maintainer',
        timeline: '2024–Present',
        heroMedia: {
            type: 'image',
            src: '/src/assets/images/tnks-tbl.png',
            alt: 'TNKS Data Table Interface',
            caption: 'Enterprise Data Table',
            meta: 'v1.0 Release'
        },
        description: 'Stop building data tables from scratch. An enterprise-grade component that handles sorting, filtering, and export out of the box.',
        problem: 'Building tables from scratch burns engineering time. Developers waste weeks reinventing sorting and export logic for every new project.',
        solution: 'I created a universal Data Table that drops straight in. It solves the complexity instantly, turning a 2-week task into a 2-minute install.',
        impact: [
            'Reduced implementation time from 2 weeks to 2 minutes',
            'Advanced Hierarchical Data Support (3 Modes)',
            'Standardized UX across all dashboards',
            'Zero-maintenance export and filtering logic'
        ],
        resourceLinks: [
            { label: 'Live Demo', url: 'https://tnks-data-table.vercel.app/' },
            { label: 'GitHub', url: 'https://github.com/jacksonkasi1/tnks-data-table' },
            { label: 'Documentation', url: 'https://tnks-docs.vercel.app/docs' },
            { label: 'Read Article', url: 'https://dev.to/jacksonkasi/i-built-an-enterprise-grade-data-table-for-nextjs-now-available-via-shadcn-registry-406h' }
        ],
        markdownContent: `
## The Challenge: Reinventing the Wheel

Data tables are the backbone of admin panels, but they are surprisingly hard to build right. Developers waste weeks implementing the same features (sorting, filtering, pagination) for every new project. It's repetitive, boring, and error-prone.

> "We need a table. Simple, right?" — Famous last words before 2 weeks of development.

## The Solution: TNKS Data Table

I built a "write once, use everywhere" data table component. It abstracts away the complex logic so developers can focus on the data, not the table implementation.

### Key Features
*   **One-Line Installation**: Add it to any project via Shadcn CLI.
*   **Advanced Subrows (Hierarchical Data)**: Native support for nested data with 3 rendering modes:
    *   **Same-Columns**: Perfect for Orders → Items (shared structure).
    *   **Custom-Columns**: Ideal for Logistics → Stops (different attributes).
    *   **Custom-Component**: Full freedom for Tickets → Comments (custom UI).
*   **Server-Side Intelligence**: Automatically handles URL state sync for deep-linking.
*   **Enterprise Ready**: Built-in support for Excel Export, Bulk Actions, and Column Visibility.

### Tech Stack
*   **TanStack Table v8**: The headless engine.
*   **Shadcn UI**: For accessible, beautiful components.
*   **Next.js**: Optimized for server-side performance.
`
    },
    {
        id: '5',
        title: '300+ Trucks - Scalable GPS Tracking',
        domain: 'IoT / High Scale / Serverless',
        supporting: 'A high-performance GPS ingestion engine handling 300+ trucks in real-time for just $20/month.',
        link: '/case/gps-tracking',
        client: 'Logistics Tech',
        role: 'Lead Architect',
        timeline: '2024',
        heroMedia: {
            type: 'image',
            src: '/src/assets/images/gps-tracking.webp',
            alt: 'Real-time GPS Tracking Dashboard',
            caption: 'Live Fleet Tracking System',
            meta: 'Cloudflare + Redis'
        },
        description: 'A high-performance GPS ingestion engine handling 300+ trucks in real-time for just $20/month.',
        problem: 'Traditional SaaS solutions cost $15–20/truck/month. For a fleet of 300+, this meant $6,000/month ($72k/year) in recurring costs.',
        solution: 'I engineered a serverless edge pipeline using Cloudflare Workers and Upstash Redis. It handles 4M+ requests/month with sub-second latency, bypassing expensive cloud overhead.',
        impact: [
            'Slashed operating costs by 99% ($6,000 → $20/month)',
            'Real-time tracking for 300+ concurrent trucks',
            '0.27s average response time at scale',
            'Scaled to 4M+ requests/month'
        ],
        resourceLinks: [
            { label: 'Read Case Study', url: 'https://www.peacockindia.in/blog/how-we-built-a-scalable-gps-tracking-system' }
        ],
        markdownContent: `
## The Challenge: The Cloud Cost Trap

Scaling a real-time GPS system is expensive. Traditional cloud providers charge heavily for high-frequency writes (300+ trucks x 1 ping/sec). We were facing a bill of **$6,000/month** just to keep the lights on.

> "We need enterprise-grade tracking, but we can't pay enterprise-grade prices."

## The Solution: Edge Computing Architecture

Instead of paying for idle servers, I built an event-driven architecture on the Edge.

### Key Innovations
*   **Edge Ingestion**: Using **Cloudflare Workers** to process GPS signals close to the device, reducing latency to <50ms.
*   **Ephemeral Storage**: Using **Upstash Redis** for "hot" location data, expiring old points automatically to save storage costs.
*   **Smart batching**: Aggregating writes to reduce database costs by 90%.

### Tech Stack
*   **Cloudflare Workers**: For serverless compute.
*   **Upstash Redis**: For low-latency state.
*   **Next.js**: For the visualization dashboard.
`
    },
    {
        id: '6',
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
        id: '7',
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
        id: '8',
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
        id: '9',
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
