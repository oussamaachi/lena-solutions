import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, FileText, BarChart, Table, Unlock, CheckCircle2, ArrowRight } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const Ressources = () => {
  const containerRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [downloadingUrl, setDownloadingUrl] = useState(null);

  const filters = ['Tous', 'Guides', 'Infographies', 'Outils', 'Analyses réglementaires', 'Modèles'];

  const ressources = [
    { id: 1, title: 'Guide CSRD Omnibus 2025', desc: 'Impacts et actions immédiates : Le seuil à 1 000 salariés, report des vagues, préparation au reporting.', type: 'Guides', format: 'PDF 24p', icon: <FileText size={24} /> },
    { id: 2, title: 'Template double matérialité', desc: 'Matrice Excel ESRS pré-remplie avec formules de pondération impacts, risques et opportunités (IRO).', type: 'Outils', format: 'Excel', icon: <Table size={24} /> },
    { id: 3, title: 'Infographie BEGES V9 2025', desc: 'Qui ? Quand ? Comment ? Sanctions. Une synthèse visuelle en 7 étapes des nouvelles obligations FR.', type: 'Infographies', format: 'PDF', icon: <BarChart size={24} /> },
    { id: 4, title: 'Guide Financement Transition', desc: 'Panorama ADEME, CEE 6e période, guichets Bpifrance et fonds européens pour 2026-2030.', type: 'Guides', format: 'PDF 18p', icon: <FileText size={24} /> },
    { id: 5, title: 'Checklist validation SBTi', desc: '12 étapes incontournables pour préparer et engager la validation de votre trajectoire Net-Zero.', type: 'Modèles', format: 'Checklist PDF', icon: <CheckCircle2 size={24} /> },
    { id: 6, title: 'Benchmark CSRD vague 1', desc: 'Analyse comparée des 10 premiers rapports de durabilité (ex-NFRD) : meilleures pratiques et écueils.', type: 'Analyses réglementaires', format: 'Rapport 40p', icon: <FileText size={24} /> },
  ];

  const filtered = activeFilter === 'Tous' ? ressources : ressources.filter(r => r.type === activeFilter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.accent-line', { width: 0, duration: 1.5, ease: 'power3.inOut' });
      gsap.from('.resource-card', {
        y: 30, opacity: 0, stagger: 0.1, duration: 0.8,
        scrollTrigger: { trigger: '.resources-grid', start: 'top 85%' }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-bg min-h-screen">
      <section className="relative h-[35vh] min-h-[300px] flex items-center bg-dark overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-official" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 opacity-5 pointer-events-none rotate-[20deg]">
          <LenaSymbol size={400} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-outfit font-extrabold text-white mb-6 leading-tight">
            Nos Ressources <br />& Outils
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mx-auto"></div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6">
        {/* FILTERS */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {filters.map((f, i) => (
            <button
              key={i}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full font-mono text-sm transition-all duration-300 shadow-sm ${activeFilter === f
                ? 'bg-gradient-accent text-dark font-bold scale-105 shadow-accent/20 border-transparent'
                : 'bg-white text-text-light border border-blue-light/10 hover:bg-dark hover:text-accent hover:border-accent'
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="resources-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((r) => (
            <div key={r.id} className="resource-card bg-white p-8 rounded-3xl border border-blue-light/10 shadow-sm hover:shadow-xl hover:border-accent transition-all duration-300 group flex flex-col h-full">
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-bg flex items-center justify-center text-accent rounded-2xl group-hover:bg-accent/10 transition-colors">
                  {r.icon}
                </div>
                <span className="font-mono text-[10px] text-dark bg-bg-alt px-2 py-1 rounded tracking-wide font-bold">{r.format}</span>
              </div>

              <div className="mb-8 flex-grow">
                <span className="font-mono text-xs text-text-light mb-2 block">{r.type}</span>
                <h3 className="font-outfit font-bold text-xl text-dark mb-4 leading-tight group-hover:text-primary transition-colors">{r.title}</h3>
                <p className="font-sans text-sm text-text-light">{r.desc}</p>
              </div>

              <div className="mt-auto">
                {downloadingUrl === r.id ? (
                  <div className="bg-bg-alt rounded-2xl p-4 flex flex-col gap-3 border border-accent/20">
                    <p className="font-mono text-xs text-dark/70 text-center font-bold">ACCÈS RESSOURCE</p>
                    <input type="email" placeholder="Votre email professionnel" className="w-full bg-white border border-blue-light/20 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-accent" />
                    <button className="w-full magnetic-button !py-2 bg-gradient-accent text-dark text-sm" onClick={() => setDownloadingUrl(null)}>Recevoir le document</button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDownloadingUrl(r.id)}
                    className="w-full flex items-center justify-center gap-2 font-bold text-sm bg-bg-alt hover:bg-gradient-accent hover:text-dark text-primary py-3 rounded-xl transition-all duration-300"
                  >
                    <Unlock size={16} /> Débloquer la ressource
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-dark py-24 text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 max-w-xl opacity-10 pointer-events-none scale-150 transform translate-x-1/4 -translate-y-1/4">
          <LenaSymbol size={400} />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-white mb-8">Vous ne trouvez pas ce que vous cherchez ?</h2>
          <p className="text-white font-sans text-lg mb-8">
            Nos consultants peuvent adapter nos méthodologies et matrices à votre contexte spécifique.
          </p>
          <Link to="/contact" className="magnetic-button bg-gradient-official text-dark">
            Nous contacter <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Ressources;
