import { motion } from 'framer-motion';
import { NavBar } from '../components/NavBar';
import { Footer } from '../components/Footer';

import { PageLayout } from '../components/PageLayout';

export const About = () => {
    return (
        <div className="min-h-screen bg-canvas-default text-text-primary">
            <NavBar />

            <PageLayout as="main" className="pt-32 pb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col gap-12"
                >
                    {/* HEADER */}
                    <div className="flex flex-col gap-4">
                        <h1 className="text-display-heading font-serif text-text-primary tracking-tight">
                            Built, not born.
                        </h1>
                        <p className="text-lg text-text-secondary leading-relaxed max-w-prose">
                            I didn't start with a CS degree from a top tier university. I started in a small village in Tamil Nadu, with a government-issue laptop and a burning curiosity about how the world works.
                        </p>
                    </div>

                    <div className="w-full h-px bg-border-subtle" />

                    {/* STORY CHAPTERS */}
                    <div className="flex flex-col gap-16">

                        {/* CHAPTER 1: THE SPARK */}
                        <section className="flex flex-col gap-4">
                            <h2 className="text-sm font-sans font-medium text-text-primary uppercase tracking-wider">The Spark</h2>
                            <div className="prose prose-neutral max-w-none text-text-secondary">
                                <p className="mb-4">
                                    My path wasn't linear. I studied in a Tamil-medium government school. Academically, I was an "average" student who hated rote memorization. But everything changed in 12th grade when I received a free laptop from the government.
                                </p>
                                <p>
                                    That low-end machine was my portal. I didn't strictly code at first; I explored. I tried simple hacking tricks, wondered how WhatsApp calls worked without a SIM, and fell in love with the "magic" of software. It was the first time I felt I was studying something that mattered.
                                </p>
                            </div>
                        </section>

                        {/* CHAPTER 2: THE DEFYING MOMENT */}
                        <section className="flex flex-col gap-4">
                            <h2 className="text-sm font-sans font-medium text-text-primary uppercase tracking-wider">The Turning Point</h2>
                            <div className="prose prose-neutral max-w-none text-text-secondary">
                                <p className="mb-4">
                                    After school, I missed the admission deadline for a standard college due to a holiday mix-up. If I had gone that day, I would have likely studied agriculture and become a farmer. That missed date changed my life.
                                </p>
                                <p className="mb-4">
                                    I spent a year at home. It was a dark time. Neighbors judged, and an astrologer even told my parents I wouldn't succeed in life without a standard degree.
                                </p>
                                <p>
                                    That prediction sparked a fire. I refused to accept it. I joined a bootcamp (Techieey) and learned how to <em>learn</em>. I realized that in tech, curiosity is worth more than a certificate.
                                </p>
                            </div>
                        </section>

                        {/* CHAPTER 3: THE CRUCIBLE */}
                        <section className="flex flex-col gap-4">
                            <h2 className="text-sm font-sans font-medium text-text-primary uppercase tracking-wider">Trial by Fire</h2>
                            <div className="prose prose-neutral max-w-none text-text-secondary">
                                <p className="mb-4">
                                    My first job was a shock. I was the sole developer assigned to build a massive Transportation System. It was complex, overwhelming, and I had no senior guidance. I nearly quit twice.
                                </p>
                                <p>
                                    But my CEO bet on me. He told me to release the pressure and just solve one problem at a time. I stayed. I built it. That experience taught me more about architecture, resilience, and ownership than any university course could have.
                                </p>
                            </div>
                        </section>

                        {/* CHAPTER 4: LEADERSHIP */}
                        <section className="flex flex-col gap-4">
                            <h2 className="text-sm font-sans font-medium text-text-primary uppercase tracking-wider">Leading at Scale</h2>
                            <div className="prose prose-neutral max-w-none text-text-secondary">
                                <p className="mb-4">
                                    Four years later, I'm a Lead Architect at <strong>Peacock India</strong>. I don't just write code anymore; I lead teams. I manage performance and user experience across diverse domains—HealthTech, Logistics, EdTech, and more.
                                </p>
                                <p>
                                    Working in a high-growth service company gave me a unique advantage: variety. I haven't just optimized one button for four years; I've built entire ecosystems from scratch. I know how to handle the pressure, manage the client, and ship the product.
                                </p>
                            </div>
                        </section>

                        {/* CHAPTER 5: FULL CIRCLE */}
                        <section className="flex flex-col gap-4">
                            <h2 className="text-sm font-sans font-medium text-text-primary uppercase tracking-wider">Full Circle</h2>
                            <div className="prose prose-neutral max-w-none text-text-secondary">
                                <p>
                                    The same parents who were once worried are now proud. It's not just about the job or the title. It's about autonomy. I went from a confused student in a village to a leader defining my own future. I'm not just surviving; I'm ruling my life.
                                </p>
                            </div>
                        </section>

                    </div>
                </motion.div>
            </PageLayout>

            <PageLayout>
                <Footer />
            </PageLayout>
        </div>
    );
};
