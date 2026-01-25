
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { CASE_STUDIES } from '../data/case-studies';
import { X, ArrowUpRight } from '../components/icons/Icons';

// Video Player Imports
import YoutubeVideo from 'youtube-video-element/react';
import MediaThemeSutro from 'player.style/sutro/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Custom Hook to manage body scroll removed
// const useLockBodyScroll = () => { ... }

export const CaseStudyDetail: React.FC = () => {
    // useLockBodyScroll(); // Removed to allow scrolling

    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const study = CASE_STUDIES.find(s => s.id === id);
    const { scrollYProgress } = useScroll();

    // Parallax effect for the hero text - 'y' and 'useTransform' are removed as they were unused.

    if (!study) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-canvas-default text-text-primary">
                <div className="text-center">
                    <h2 className="text-2xl font-serif">Case Study Not Found</h2>
                    <Link to="/" className="text-action-interactive underline mt-4 inline-block">Return Home</Link>
                </div>
            </div>
        );
    }

    return (
        <motion.div
            className="min-h-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* PROGRESS BAR */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-text-primary z-50 origin-left"
                style={{ scaleX: scrollYProgress }}
            />

            {/* HEADER / NAV */}
            <header className="fixed top-0 left-0 right-0 p-5 pt-8 z-40 pointer-events-none max-w-[740px] mx-auto flex justify-between items-start">
                <Link to="/" className="pointer-events-auto group">
                    <div className="flex flex-col">
                        <span className="font-serif text-lg font-medium tracking-tight text-text-primary group-hover:opacity-60 transition-opacity">Jackson Kasi.</span>
                    </div>
                </Link>

                <button
                    onClick={() => navigate('/')}
                    className="pointer-events-auto group flex items-center gap-2 text-text-primary bg-canvas-subtle hover:bg-text-primary hover:text-canvas-default transition-all duration-300 px-4 py-2 rounded-full"
                    aria-label="Close Case Study"
                >
                    <span className="font-sans text-xs font-medium uppercase tracking-wider">Close</span>
                    <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300 ease-out" strokeWidth={1.5} />
                </button>
            </header>

            <main>
                {/* HERO SECTION */}
                <section className="pt-32 pb-16 px-5 max-w-[740px] mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] }}
                    >
                        <span className="block font-sans text-[13px] text-text-tertiary uppercase tracking-wider mb-6 font-medium">
                            {study.domain}
                        </span>
                        <h1 className="font-serif text-[32px] text-text-primary leading-tight tracking-tight mb-8">
                            {study.title}
                        </h1>

                        {/* Metadata Grid (Role & Timeline) */}
                        <div className="grid grid-cols-2 gap-x-12 mb-12 border-b border-border-subtle pb-8">
                            <div>
                                <span className="block font-sans text-[13px] text-text-primary uppercase tracking-wider mb-2 font-medium">Role</span>
                                <span className="block font-sans text-[16px] text-text-secondary">{study.role}</span>
                            </div>
                            {study.timeline && (
                                <div>
                                    <span className="block font-sans text-[13px] text-text-primary uppercase tracking-wider mb-2 font-medium">Timeline</span>
                                    <span className="block font-sans text-[16px] text-text-secondary">{study.timeline}</span>
                                </div>
                            )}
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 pt-8">
                        <div className="flex flex-col gap-4">
                            <h3 className="font-sans text-[13px] uppercase tracking-wider text-text-primary font-medium">Challenge</h3>
                            <p className="font-sans text-[16px] text-text-secondary leading-relaxed">
                                {study.problem}
                            </p>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h3 className="font-sans text-[13px] uppercase tracking-wider text-text-primary font-medium">Solution</h3>
                            <p className="font-sans text-[16px] text-text-secondary leading-relaxed">
                                {study.solution}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-border-subtle">
                        <h3 className="font-sans text-[13px] uppercase tracking-wider text-text-primary font-medium mb-4">Impact</h3>
                        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {study.impact?.map((item, i) => (
                                <li key={i} className="font-sans text-[16px] text-text-secondary leading-relaxed">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* MEDIA INJECTION (HERO MEDIA) */}
                {study.heroMedia && (
                    <section className="w-full max-w-[900px] mx-auto px-5 mb-16 md:mb-24">
                        <div className="relative aspect-video w-full rounded-sm overflow-hidden bg-canvas-subtle shadow-sm border border-border-subtle">
                            {study.heroMedia.type === 'video' ? (
                                <MediaThemeSutro style={{ width: "100%", height: "100%" }}>
                                    <YoutubeVideo
                                        slot="media"
                                        src={`https://www.youtube.com/watch?v=${study.heroMedia.src}`}
                                        playsInline
                                        crossOrigin="anonymous"
                                        style={{
                                            width: "100%",
                                            height: "100%"
                                        }}
                                    />
                                </MediaThemeSutro>
                            ) : (
                                <img
                                    src={study.heroMedia.src}
                                    alt={study.heroMedia.alt || study.title}
                                    className="w-full h-full object-cover"
                                />
                            )}
                        </div>
                        {(study.heroMedia.caption || study.heroMedia.meta) && (
                            <div className="mt-3 flex justify-between items-start text-[13px] text-text-tertiary font-mono tracking-wide uppercase">
                                <span>{study.heroMedia.caption}</span>
                                <span>{study.heroMedia.meta}</span>
                            </div>
                        )}
                    </section>
                )}

                {/* DEEP DIVE CONTENT */}
                <section className="max-w-[740px] mx-auto px-5 mb-24">
                    {/* Unified Intro Description with Drop Cap */}
                    {study.description && (
                        <p className="font-serif text-[22px] text-text-secondary leading-relaxed mb-10
                           first-letter:float-left first-letter:text-[68px] first-letter:font-medium first-letter:font-serif first-letter:text-text-primary first-letter:mr-3 first-letter:leading-[0.8] first-letter:mt-2">
                            {study.description}
                        </p>
                    )}

                    {study.markdownContent ? (
                        <article className="
                            prose max-w-none

                            /* Headings */
                            prose-headings:font-serif prose-headings:font-medium prose-headings:text-text-primary prose-headings:tracking-tight
                            prose-h2:text-[24px] prose-h2:mt-12 prose-h2:mb-6
                            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4

                            /* Body Text */
                            prose-p:font-sans prose-p:text-[18px] prose-p:text-text-secondary prose-p:leading-[1.75] prose-p:mb-6

                            /* Lists */
                            prose-li:font-sans prose-li:text-[18px] prose-li:text-text-secondary prose-li:marker:text-text-tertiary

                            /* Blockquotes */
                            prose-blockquote:border-l-2 prose-blockquote:border-text-primary prose-blockquote:pl-6 prose-blockquote:my-8
                            prose-blockquote:font-serif prose-blockquote:text-[22px] prose-blockquote:text-text-primary prose-blockquote:not-italic prose-blockquote:leading-snug

                            /* Links */
                            prose-a:text-text-primary prose-a:underline prose-a:decoration-border-subtle prose-a:underline-offset-4 hover:prose-a:decoration-text-primary hover:prose-a:text-text-primary hover:prose-a:transition-all

                            /* Strong */
                            prose-strong:font-medium prose-strong:text-text-primary
                        ">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {study.markdownContent}
                            </ReactMarkdown>
                        </article>
                    ) : (
                        <>
                            <div className="my-12 h-px w-full bg-border-subtle" />

                            <div className="flex flex-col gap-4">
                                <h3 className="font-serif text-2xl text-text-primary">The Process</h3>
                                <p className="font-sans text-base text-text-secondary leading-relaxed max-w-prose">
                                    We started by interviewing 15 traders to understand their mental models.
                                    The key insight was that speed wasn't about typing fast—it was about
                                    getting the interface out of the way. We removed 70% of the visual
                                    noise and focused purely on data density where it mattered.
                                </p>
                            </div>
                        </>
                    )}
                </section>

                {/* CONCLUSION */}
                <section className="text-left pb-32 pt-16 max-w-[740px] mx-auto px-5">
                    {/* Resource Links */}
                    {study.resourceLinks && study.resourceLinks.length > 0 && (
                        <div className="flex flex-wrap gap-x-8 gap-y-4 mb-24 justify-start">
                            {study.resourceLinks.map((link, i) => (
                                <a
                                    key={i}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-1.5 font-sans text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                                >
                                    <span className="border-b border-black/10 group-hover:border-black/50 transition-colors pb-0.5">{link.label}</span>
                                    <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                </a>
                            ))}
                        </div>
                    )}

                    {/* End Mark (Simple Cross-Fade) */}
                    <Link to="/" className="inline-block cursor-pointer py-8 relative h-12 w-full flex justify-center items-center">
                        <motion.div
                            className="relative flex items-center justify-center w-full"
                            initial="initial"
                            whileHover="hover"
                            animate="initial"
                        >
                            {/* State 1: Dots (Default) */}
                            <motion.div
                                className="absolute flex gap-1.5"
                                variants={{
                                    initial: { opacity: 1 },
                                    hover: { opacity: 0 }
                                }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="w-1 h-1 rounded-full bg-text-primary opacity-40" />
                                <div className="w-1 h-1 rounded-full bg-text-primary opacity-40" />
                                <div className="w-1 h-1 rounded-full bg-text-primary opacity-40" />
                            </motion.div>

                            {/* State 2: Text (Hover) */}
                            <motion.span
                                className="absolute font-serif text-sm text-text-primary whitespace-nowrap"
                                variants={{
                                    initial: { opacity: 0 },
                                    hover: { opacity: 1 }
                                }}
                                transition={{ duration: 0.2 }}
                            >
                                Back to Home
                            </motion.span>
                        </motion.div>
                    </Link>
                </section>
            </main>

        </motion.div>
    );
};
