import React, { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';

gsap.registerPlugin(ScrollTrigger);

const Layout = () => {
    const location = useLocation();

    // Robust scroll to top on route change bypassing CSS smooth scroll
    // Robust scroll to top on route change
    React.useEffect(() => {
        const scrollToTop = () => {
            // Disable smooth scrolling temporarily
            document.documentElement.style.scrollBehavior = 'auto';

            // Force zero scroll
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0;

            // Re-enable smooth scrolling after frame paints
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    document.documentElement.style.scrollBehavior = '';
                });
            });
        };

        // Execute immediately
        scrollToTop();

        // Execute again shortly after to catch any delayed render shifts (like GSAP)
        const timer = setTimeout(() => {
            scrollToTop();
            ScrollTrigger.refresh();
        }, 100);

        return () => clearTimeout(timer);
    }, [location.pathname]);

    return (
        <div className="min-h-screen flex flex-col relative w-full overflow-hidden">
            <Navbar />
            <main className="flex-grow flex flex-col w-full relative z-10">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
