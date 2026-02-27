import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Tag, User } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';
import blogArticles from '../data/blogData';

gsap.registerPlugin(ScrollTrigger);

const BlogArticle = () => {
    const { slug } = useParams();
    const containerRef = useRef(null);

    const article = blogArticles.find((a) => a.slug === slug);
    const related = blogArticles.filter((a) => a.slug !== slug).slice(0, 3);

    useEffect(() => {
        if (!article) return;
        const ctx = gsap.context(() => {
            gsap.fromTo('.article-hero-title', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
            gsap.fromTo('.article-hero-meta', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'power2.out' });
            gsap.utils.toArray('.article-section').forEach((elem) => {
                gsap.fromTo(elem,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: elem, start: 'top 88%' } }
                );
            });
        }, containerRef);
        return () => ctx.revert();
    }, [article]);

    if (!article) {
        return (
            <div className="bg-bg min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="font-outfit font-extrabold text-4xl text-dark mb-4">Article introuvable</h1>
                    <Link to="/blog" className="text-accent font-bold hover:underline flex items-center justify-center gap-2">
                        <ArrowLeft size={18} /> Retour au blog
                    </Link>
                </div>
            </div>
        );
    }

    const renderSection = (section, index) => {
        switch (section.type) {
            case 'intro':
                return (
                    <div key={index} className="article-section">
                        <p className="text-lg md:text-xl text-dark leading-relaxed font-sans border-l-4 border-accent pl-6 py-2 italic">
                            {section.content}
                        </p>
                    </div>
                );
            case 'heading':
                return (
                    <h2 key={index} className="article-section font-outfit font-bold text-2xl md:text-3xl text-dark mt-12 mb-4">
                        {section.content}
                    </h2>
                );
            case 'paragraph':
                return (
                    <p key={index} className="article-section text-dark/80 font-sans text-base md:text-lg leading-relaxed mb-4">
                        {section.content}
                    </p>
                );
            case 'list':
                return (
                    <ul key={index} className="article-section space-y-3 my-6 pl-2">
                        {section.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-dark/80 font-sans text-base md:text-lg">
                                <span className="mt-2 w-2 h-2 rounded-full bg-accent shrink-0"></span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                );
            case 'callout':
                const variants = {
                    info: { bg: 'bg-primary/5', border: 'border-accent', icon: '💡', label: 'À RETENIR' },
                    warning: { bg: 'bg-amber-50', border: 'border-amber-400', icon: '⚠️', label: 'ATTENTION' },
                    danger: { bg: 'bg-red-50', border: 'border-red-400', icon: '🚨', label: 'SANCTION' }
                };
                const v = variants[section.variant] || variants.info;
                return (
                    <div key={index} className={`article-section ${v.bg} border-l-4 ${v.border} rounded-2xl p-6 md:p-8 my-8`}>
                        <p className="font-mono text-xs font-bold text-dark/60 mb-2 tracking-wider">{v.icon} {v.label}</p>
                        <p className="text-dark font-sans text-base md:text-lg leading-relaxed">{section.content}</p>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div ref={containerRef} className="bg-bg min-h-screen">
            {/* HERO — solid dark background, no image behind text */}
            <section className="relative bg-dark overflow-hidden pb-16 pt-32">
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-official z-20" />
                <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-5 pointer-events-none rotate-12 -translate-x-1/4">
                    <LenaSymbol size={500} />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-6 w-full">
                    <Link to="/blog" className="inline-flex items-center gap-2 text-white hover:text-accent font-mono text-sm mb-8 transition-colors">
                        <ArrowLeft size={16} /> Retour au blog
                    </Link>
                    <div className="article-hero-meta flex flex-wrap items-center gap-4 font-mono text-xs mb-6">
                        <span className="text-dark bg-gradient-accent px-3 py-1 rounded font-bold">{article.tag}</span>
                        <span className="flex items-center gap-1 text-white"><CalendarDays size={14} /> {article.date}</span>
                        <span className="flex items-center gap-1 text-white"><Clock size={14} /> {article.read} de lecture</span>
                        <span className="flex items-center gap-1 text-white"><User size={14} /> {article.author}</span>
                    </div>
                    <h1 className="article-hero-title font-outfit font-extrabold text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
                        {article.title}
                    </h1>
                </div>
            </section>

            {/* HERO IMAGE — separate banner */}
            {article.heroImage && (
                <div className="max-w-5xl mx-auto px-6 -mt-1">
                    <div className="rounded-b-3xl overflow-hidden shadow-xl">
                        <img
                            src={article.heroImage}
                            alt={article.title}
                            className="w-full h-64 md:h-80 lg:h-96 object-cover"
                        />
                    </div>
                </div>
            )}

            {/* BODY */}
            <section className="py-16 md:py-24">
                <article className="max-w-4xl mx-auto px-6">
                    <div className="space-y-2">
                        {article.sections.map((section, i) => renderSection(section, i))}
                    </div>

                    {/* CTA */}
                    <div className="article-section mt-16 bg-dark rounded-3xl p-8 md:p-12 text-center border-t-4 border-accent">
                        <h3 className="font-outfit font-bold text-2xl md:text-3xl text-white mb-4">
                            Besoin d'un accompagnement ?
                        </h3>
                        <p className="text-white font-sans mb-8 max-w-xl mx-auto">
                            Nos consultants sont spécialisés dans les sujets abordés dans cet article. Premier échange gratuit et sans engagement.
                        </p>
                        <Link to="/contact" className="magnetic-button bg-gradient-accent text-dark">
                            Discuter de votre projet <ArrowRight size={18} className="ml-2" />
                        </Link>
                    </div>
                </article>
            </section>

            {/* RELATED ARTICLES */}
            <section className="py-16 bg-bg-alt px-6">
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-outfit font-bold text-2xl md:text-3xl text-dark mb-12 text-center">Articles connexes</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {related.map((art) => (
                            <Link
                                key={art.id}
                                to={`/blog/${art.slug}`}
                                className="group bg-white rounded-3xl p-8 border border-blue-light/10 hover:border-accent hover:shadow-xl transition-all duration-300 flex flex-col"
                            >
                                <span className="font-mono text-[10px] text-dark bg-bg-alt px-2 py-1 rounded tracking-wide font-bold w-fit mb-4">{art.tag}</span>
                                <h3 className="font-outfit font-bold text-xl text-dark mb-3 group-hover:text-primary transition-colors leading-tight">{art.title}</h3>
                                <p className="text-sm text-dark/60 mb-6 flex-grow line-clamp-3">{art.desc}</p>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-blue-light/10">
                                    <span className="font-mono text-[10px] text-dark/50">{art.date} • {art.read}</span>
                                    <span className="text-primary group-hover:text-accent transition-colors">
                                        <ArrowRight size={16} className="-rotate-45" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BlogArticle;
