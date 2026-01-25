import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export const NavBar = () => {
    const location = useLocation();
    const isHome = location.pathname === '/';

    const scrollToWork = () => {
        if (isHome) {
            const workSection = document.getElementById('work');
            if (workSection) {
                workSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="fixed top-0 w-full z-50 pointer-events-none"
        >
            <div className="max-w-[740px] mx-auto px-5 py-8 flex justify-end pointer-events-auto">
                <div className="flex gap-8 text-sm font-medium tracking-wide text-text-secondary">
                    {isHome ? (
                        <button
                            onClick={scrollToWork}
                            className="hover:text-text-primary transition-colors cursor-pointer"
                        >
                            Work
                        </button>
                    ) : (
                        <Link to="/#work" className="hover:text-text-primary transition-colors">
                            Work
                        </Link>
                    )}

                    <Link
                        to="/about"
                        className={`hover:text-text-primary transition-colors ${location.pathname === '/about' ? 'text-text-primary underline underline-offset-4' : ''}`}
                    >
                        About
                    </Link>
                </div>
            </div>
        </motion.nav>
    );
};
