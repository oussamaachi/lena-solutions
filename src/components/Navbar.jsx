import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import LenaSymbol from './LenaSymbol';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [expertisesOpen, setExpertisesOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
        setExpertisesOpen(false);
    }, [location.pathname]);

    const navBgClass = scrolled
        ? 'bg-white shadow-xl border border-blue-light/20'
        : 'bg-transparent border-transparent';

    const textColor = scrolled ? 'text-text' : '!text-white';
    const logoColor = scrolled ? 'text-text-primary' : '!text-white';
    const solutionsColor = 'text-blue-light';

    return (
        <header className="fixed top-4 left-0 right-0 z-[100] flex justify-center w-full px-4">
            <div className={`transition-all duration-300 rounded-full px-6 py-3 flex items-center justify-between w-full max-w-6xl ${navBgClass}`}>

                <Link to="/" className="flex items-center gap-3 group relative z-50">
                    <LenaSymbol size={32} className="group-hover:scale-105 transition-transform" />
                    <div className="flex flex-col leading-none">
                        <span className={`font-outfit font-extrabold tracking-tight text-xl transition-colors ${logoColor}`}>
                            LENA
                        </span>
                        <span className={`font-outfit font-light tracking-[0.3em] text-[10px] transition-colors ${solutionsColor}`}>
                            SOLUTIONS
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className={`hidden lg:flex items-center gap-8 text-sm font-medium`}>
                    <Link to="/" className={`link-underline transition-colors hover:text-accent ${textColor}`}>Accueil</Link>

                    <div
                        className="relative"
                        onMouseEnter={() => setExpertisesOpen(true)}
                        onMouseLeave={() => setExpertisesOpen(false)}
                    >
                        <Link to="/expertises" className={`flex items-center gap-1 link-underline whitespace-nowrap transition-colors hover:text-accent ${textColor}`}>
                            Expertises <ChevronDown size={14} className={`transition-transform ${expertisesOpen ? 'rotate-180' : ''}`} />
                        </Link>

                        {/* Dropdown */}
                        {expertisesOpen && (
                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-72">
                                <div className="bg-dark rounded-2xl p-2 shadow-xl border border-white/5 flex flex-col gap-1">
                                    {[
                                        { path: '/expertises/strategie-climat', icon: '🎯', label: 'Stratégie Climat & Transition' },
                                        { path: '/expertises/bilan-carbone', icon: '📊', label: 'Bilan Carbone & Mesure' },
                                        { path: '/expertises/rse-esg', icon: '✅', label: 'RSE, ESG & Conformité' },
                                        { path: '/expertises/performance-energetique', icon: '⚡', label: 'Performance & Décarbonation' },
                                        { path: '/expertises/financement', icon: '💰', label: 'Financement & Ingénierie' },
                                        { path: '/expertises/sensibilisation', icon: '🎓', label: 'Sensibilisation & Formation' },
                                    ].map((exp) => (
                                        <Link
                                            key={exp.path}
                                            to={exp.path}
                                            className="px-4 py-3 rounded-xl text-white hover:bg-primary hover:text-accent transition-colors flex items-center gap-3 text-xs"
                                        >
                                            <span className="text-base">{exp.icon}</span>
                                            {exp.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <Link to="/projets" className={`link-underline transition-colors hover:text-accent ${textColor}`}>Projets</Link>
                    <Link to="/blog" className={`link-underline transition-colors hover:text-accent ${textColor}`}>Blog</Link>
                    <Link to="/a-propos" className={`link-underline transition-colors hover:text-accent ${textColor}`}>À propos</Link>
                </nav>

                {/* CTA & Mobile Toggle */}
                <div className="flex items-center gap-4">
                    <Link to="/contact" className="hidden lg:flex magnetic-button bg-gradient-accent text-dark !py-2 !px-6 text-sm hover:shadow-accent/30">
                        Nous contacter
                    </Link>
                    <button
                        className={`lg:hidden p-2 transition-colors hover:text-accent ${textColor}`}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="absolute top-[120%] left-4 right-4 bg-dark text-white rounded-3xl p-6 shadow-2xl flex flex-col gap-6 lg:hidden border border-white/10">
                    <nav className="flex flex-col gap-4 text-lg">
                        <Link to="/">Accueil</Link>
                        <div className="flex flex-col gap-2">
                            <Link to="/expertises" className="flex justify-between items-center text-accent">
                                Expertises <ChevronDown size={16} />
                            </Link>
                            <div className="pl-4 flex flex-col gap-3 text-sm text-white">
                                <Link to="/expertises/strategie-climat">Stratégie Climat</Link>
                                <Link to="/expertises/bilan-carbone">Bilan Carbone</Link>
                                <Link to="/expertises/rse-esg">RSE & ESG</Link>
                                <Link to="/expertises/performance-energetique">Performance & Décarbonation</Link>
                                <Link to="/expertises/financement">Financement</Link>
                                <Link to="/expertises/sensibilisation">Sensibilisation</Link>
                            </div>
                        </div>
                        <Link to="/projets">Projets</Link>
                        <Link to="/blog">Blog</Link>
                        <Link to="/a-propos">À propos</Link>
                    </nav>
                    <Link to="/contact" className="magnetic-button bg-gradient-accent text-dark text-center w-full">
                        Nous contacter
                    </Link>
                </div>
            )}
        </header>
    );
};

export default Navbar;
