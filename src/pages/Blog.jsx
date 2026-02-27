import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Clock, CalendarDays, ExternalLink } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';
import blogArticles from '../data/blogData';

gsap.registerPlugin(ScrollTrigger);

const Blog = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.accent-line', { width: 0, duration: 1.5, ease: 'power3.inOut' });
      gsap.utils.toArray('.reveal').forEach((elem) => {
        gsap.from(elem, {
          y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: elem, start: 'top 85%' }
        });
      });
      gsap.from('.article-card', {
        y: 40, opacity: 0, stagger: 0.1, duration: 0.8,
        scrollTrigger: { trigger: '.articles-grid', start: 'top 85%' }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const featured = blogArticles[0];
  const remaining = blogArticles.slice(1);

  return (
    <div ref={containerRef} className="bg-bg min-h-screen">
      <section className="relative h-[35vh] min-h-[300px] flex items-center bg-dark overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-official" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-5 pointer-events-none -rotate-12 translate-x-1/4">
          <LenaSymbol size={400} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-outfit font-extrabold text-white mb-6 leading-tight">
            Actualités <br />&amp; Analyses
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mx-auto"></div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6">
        {/* ARTICLE VEDETTE */}
        <Link to={`/blog/${featured.slug}`} className="reveal md:flex bg-white rounded-3xl border border-blue-light/20 shadow-xl overflow-hidden mb-16 hover:border-accent transition-colors group">
          <div className="md:w-1/2 relative min-h-[300px] overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
            <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/10 transition-colors"></div>
            <div className="absolute top-6 left-6 font-mono text-xs font-bold text-dark bg-gradient-accent px-3 py-1 rounded">À LA UNE</div>
          </div>
          <div className="md:w-1/2 p-10 lg:p-14 flex flex-col justify-center">
            <h2 className="font-outfit font-bold text-3xl md:text-4xl text-dark mb-6 leading-tight group-hover:text-primary transition-colors">
              {featured.title}
            </h2>
            <p className="font-sans text-dark/70 text-lg mb-8 line-clamp-3">
              {featured.desc}
            </p>
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-blue-light/10">
              <div className="flex items-center gap-4 font-mono text-xs text-dark/50">
                <span className="flex items-center gap-1"><CalendarDays size={14} /> {featured.date}</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {featured.read} de lecture</span>
              </div>
              <span className="text-accent font-bold group-hover:-translate-y-1 transition-transform flex items-center">
                Lire l'analyse <ExternalLink size={16} className="ml-2" />
              </span>
            </div>
          </div>
        </Link>

        {/* GRILLE ARTICLES */}
        <div className="articles-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {remaining.map((art) => (
            <Link key={art.id} to={`/blog/${art.slug}`} className="article-card flex flex-col bg-white rounded-3xl border border-blue-light/10 shadow-sm hover:shadow-xl hover:border-accent transition-all duration-300 group overflow-hidden">
              {art.heroImage && (
                <div className="relative h-44 overflow-hidden">
                  <img src={art.heroImage} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-dark/10 group-hover:bg-dark/0 transition-colors" />
                </div>
              )}
              <div className="p-8 flex flex-col flex-grow">
                <div className="mb-4">
                  <span className="font-mono text-[10px] text-dark bg-bg-alt px-2 py-1 rounded tracking-wide font-bold">{art.tag}</span>
                </div>
                <h3 className="font-outfit font-bold text-xl text-dark mb-3 leading-tight group-hover:text-primary transition-colors">{art.title}</h3>
                <p className="font-sans text-sm text-dark/60 mb-6 flex-grow line-clamp-2">{art.desc}</p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-blue-light/10">
                  <div className="flex items-center gap-3 font-mono text-[10px] text-dark/50 uppercase">
                    <span>{art.date}</span>
                    <span className="text-blue-light/50">•</span>
                    <span>{art.read}</span>
                  </div>
                  <span className="text-primary group-hover:text-accent font-bold text-sm bg-bg-alt group-hover:bg-accent/10 p-2 rounded-xl transition-colors">
                    <ArrowRight size={16} className="-rotate-45" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-dark py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-official" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none -rotate-12 translate-x-1/4">
          <LenaSymbol size={400} />
        </div>

        <div className="reveal relative z-10 max-w-3xl mx-auto text-center border border-white/10 rounded-3xl p-10 md:p-16 backdrop-blur-md bg-white/5">
          <h2 className="font-outfit font-extrabold text-3xl md:text-4xl text-white mb-6">
            Recevez notre veille mensuelle
          </h2>
          <p className="text-white font-sans text-lg mb-10 max-w-xl mx-auto">
            Décryptage CSRD, BEGES, SBTi, financement. Sans jargon, sans greenwashing. Directement dans votre boîte mail.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => { e.preventDefault(); alert('Abonnement réussi !'); }}>
            <input
              type="email"
              required
              placeholder="Votre email professionnel"
              className="flex-grow bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors"
            />
            <button type="submit" className="magnetic-button bg-gradient-accent text-dark !px-8 whitespace-nowrap">
              S'abonner
            </button>
          </form>
        </div>
      </section>

    </div>
  );
};

export default Blog;
