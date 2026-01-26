import { Link, useLocation } from 'react-router-dom';
import { m } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';

// ** import components
import { PageLayout } from './PageLayout';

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
        <m.nav
            className="fixed top-0 w-full z-50 pointer-events-none"
        >
            <PageLayout className="pointer-events-auto">
                <div className="flex justify-end py-8">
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
            </PageLayout>
        </m.nav>
    );
};
