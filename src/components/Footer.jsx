import React from 'react';
import { Link } from 'react-router-dom';
import LenaSymbol from './LenaSymbol';

const Footer = () => {
    return (
        <footer className="bg-dark text-white rounded-t-[3rem] mt-24 relative overflow-hidden pt-1">
            {/* Official banner gradient border top */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-official" />

            {/* Watermark Logo */}
            <div className="absolute -bottom-24 -right-24 opacity-5 pointer-events-none transition-transform duration-[20s] ease-linear rotate-12">
                <LenaSymbol size={400} />
            </div>

            <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                    {/* Col 1: Brand & Contact */}
                    <div className="flex flex-col gap-6">
                        <Link to="/" className="flex items-center gap-3 group w-fit">
                            <LenaSymbol size={40} className="group-hover:scale-105 transition-transform" />
                            <div className="flex flex-col leading-none">
                                <span className="font-outfit font-extrabold tracking-tight text-2xl text-white">
                                    LENA
                                </span>
                                <span className="font-outfit font-light tracking-[0.3em] text-[12px] text-blue-light">
                                    SOLUTIONS
                                </span>
                            </div>
                        </Link>
                        <p className="text-white italic font-playfair pr-4">
                            Accompagnement · Transition énergétique · Croissance durable
                        </p>
                        <a href="mailto:contact@lena-solutions.com" className="hover:text-accent transition-colors underline underline-offset-4 decoration-accent/30 w-fit">
                            contact@lena-solutions.com
                        </a>
                        <a href="tel:+33620784557" className="hover:text-accent transition-colors font-mono">
                            +33 620784557
                        </a>
                    </div>

                    {/* Col 2: Expertises */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-outfit font-bold text-lg mb-2">Expertises</h4>
                        <Link to="/expertises/strategie-climat" className="text-white hover:text-accent transition-colors text-sm">Stratégie Climat & Transition</Link>
                        <Link to="/expertises/bilan-carbone" className="text-white hover:text-accent transition-colors text-sm">Bilan Carbone & Mesure</Link>
                        <Link to="/expertises/rse-esg" className="text-white hover:text-accent transition-colors text-sm">RSE, ESG & Conformité</Link>
                        <Link to="/expertises/performance-energetique" className="text-white hover:text-accent transition-colors text-sm">Performance & Décarbonation</Link>
                        <Link to="/expertises/financement" className="text-white hover:text-accent transition-colors text-sm">Financement & Ingénierie</Link>
                        <Link to="/expertises/sensibilisation" className="text-white hover:text-accent transition-colors text-sm">Sensibilisation & Formation</Link>
                    </div>

                    {/* Col 3: Navigation */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-outfit font-bold text-lg mb-2">Navigation</h4>
                        <Link to="/a-propos" className="text-white hover:text-accent transition-colors text-sm">À propos de nous</Link>
                        <Link to="/projets" className="text-white hover:text-accent transition-colors text-sm">Nos Références</Link>
                        <Link to="/blog" className="text-white hover:text-accent transition-colors text-sm">Blog & Actualités</Link>
                        <Link to="/contact" className="text-white hover:text-accent transition-colors text-sm">Nous contacter</Link>
                    </div>

                    {/* Col 4: CTA */}
                    <div className="flex flex-col gap-6 items-start lg:items-end lg:text-right">
                        <p className="font-playfair italic text-lg text-white">
                            Premier échange gratuit et sans engagement.
                        </p>
                        <Link to="/contact" className="magnetic-button bg-gradient-accent text-dark w-fit">
                            Discuter de votre projet
                        </Link>
                    </div>
                </div>

                {/* Bottom Status Bar */}
                <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-white">
                    <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-gradient-accent"></span>
                        </span>
                        <span>Disponible pour nouveaux mandats</span>
                    </div>
                    <div>
                        LENA SOLUTIONS — © {new Date().getFullYear()}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
