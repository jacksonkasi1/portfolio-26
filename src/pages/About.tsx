import { motion } from 'framer-motion';
import { NavBar } from '../components/NavBar';
import { Footer } from '../components/Footer';

export const About = () => {
    return (
        <div className="min-h-screen bg-canvas-default text-text-primary">
            <NavBar />

            <main className="max-w-[740px] mx-auto px-5 pt-32 pb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl font-serif mb-8 text-text-primary">About</h1>

                    <div className="prose prose-neutral max-w-none text-text-secondary">
                        <p className="text-lg leading-relaxed mb-6">
                            This is a placeholder for your story. We will fill this with your biography, experience, and background details in the next steps.
                        </p>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
};
