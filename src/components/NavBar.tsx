import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';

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
            className="fixed top-0 w-full z-50 pointer-events-none"
        >
            <div className="max-w-[740px] mx-auto px-5 py-8 flex justify-end pointer-events-auto">
                <div className="flex items-center gap-8 text-sm font-medium tracking-wide text-text-secondary">
                    {isHome ? (
                        <button
                            onClick={scrollToWork}
                            className="bg-transparent hover:bg-transparent hover:text-text-primary transition-colors cursor-pointer p-0 font-medium"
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
                    <ThemeToggle />
                </div>
            </div>
        </motion.nav>
    );
};
