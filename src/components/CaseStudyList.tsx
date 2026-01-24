import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface CaseStudy {
    id: string;
    domain: string;
    title: string;
    supporting?: string;
    link: string;
}

interface CaseStudyListProps {
    cases: CaseStudy[];
}

export const CaseStudyList: React.FC<CaseStudyListProps> = ({ cases }) => {
    const shouldReduceMotion = useReducedMotion();



    const itemVariants = {
        hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1.0] as const,
            },
        },
    };

    const arrowVariants = {
        initial: {
            opacity: 0,
            width: 0,
            x: -4
        },
        hover: {
            opacity: 1,
            width: "auto",
            x: 0,
            transition: {
                type: "spring" as const,
                stiffness: 400,
                damping: 25,
                mass: 0.5
            }
        }
    };

    return (
        <section className="max-w-[740px] mx-auto px-5 py-8 bg-canvas-default">
            <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "0px 0px -5% 0px" }}
                variants={itemVariants}
                className="font-serif text-2xl text-text-primary mb-8 tracking-tight"
            >
                Case Studies
            </motion.h2>

            <div className="flex flex-col gap-16">
                {cases.map((study) => (
                    <Link
                        key={study.id}
                        to={`/case-study/${study.id}`}
                        className="block group cursor-pointer text-text-primary no-underline"
                    >
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
                            variants={itemVariants}
                            className="flex flex-col gap-2"
                        >
                            {/* 1. DOMAIN / CONTEXT */}
                            <span className="text-xs font-sans text-text-tertiary uppercase tracking-wider font-medium">
                                {study.domain}
                            </span>

                            {/* 2. TITLE */}
                            <h3 className="font-serif text-xl text-text-primary leading-tight group-hover:text-action-interactive transition-colors duration-200 tracking-tight">
                                {study.title}
                            </h3>

                            {/* 3. SUPPORTING SENTENCE */}
                            {study.supporting && (
                                <p className="text-sm font-sans text-text-secondary max-w-prose leading-relaxed tracking-normal">
                                    {study.supporting}
                                </p>
                            )}

                            {/* 4. ACTION */}
                            <div className="mt-4">
                                <motion.span
                                    className="text-[13px] px-4 py-2 rounded-full inline-flex items-center gap-1.5 bg-canvas-subtle text-text-primary hover:bg-text-primary hover:text-canvas-default transition-colors duration-200 overflow-hidden"
                                    initial="initial"
                                    whileHover="hover"
                                >
                                    View case
                                    <motion.span variants={arrowVariants}>
                                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                                    </motion.span>
                                </motion.span>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </section>
    );
};
