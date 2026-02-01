import { type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import HelpButton from '../ui/HelpButton';

interface LayoutProps {
    children: ReactNode;
    hideFooter?: boolean;
}

export default function Layout({ children, hideFooter = false }: LayoutProps) {
    const location = useLocation();

    // Don't show footer on assessment page
    const showFooter = !hideFooter && !location.pathname.startsWith('/assessment');

    return (
        <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
            <Navbar />

            <main className="flex-grow">
                {children}
            </main>

            {showFooter && <Footer />}

            <HelpButton />
        </div>
    );
}
