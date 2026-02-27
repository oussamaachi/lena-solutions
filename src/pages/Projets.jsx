import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, X } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const Projets = () => {
  const containerRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [modalOpen, setModalOpen] = useState(null);

  const filters = ['Tous', 'Industrie', 'Tertiaire', 'Collectivité', 'Institutionnel', 'ETI/Grand groupe'];

  const projects = [
    { id: 1, title: 'Stratégie Net Zéro + SBTi validée', type: 'Industrie', date: '2024', client: 'Groupe industriel 1 500 sal.', result: 'Objectifs 1,5°C sans réserve', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2940&auto=format&fit=crop' },
    { id: 2, title: 'Rapport CSRD complet + double matérialité', type: 'Tertiaire', date: '2025', client: 'ETI tertiaire 400M€ CA', result: 'Vague 1 — Audit validé', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2940&auto=format&fit=crop' },
    { id: 3, title: 'BEGES Scope 1+2+3 + plan de transition', type: 'ETI/Grand groupe', date: '2024', client: 'PME 600 sal.', result: 'Publication plateforme ADEME', img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2813&auto=format&fit=crop' },
    { id: 4, title: 'Structuration financement France 2030', type: 'Industrie', date: '2024', client: 'Industriel', result: '2,3M€ de subvention sécurisée', img: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2940&auto=format&fit=crop' },
    { id: 5, title: 'Programme formation CSRD', type: 'Collectivité', date: '2025', client: '12 collectivités Grand Paris', result: '200 cadres formés aux ESRS', img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2940&auto=format&fit=crop' },
    { id: 6, title: 'Stratégie RSE + label B Corp', type: 'Institutionnel', date: '2025', client: 'ETI services B2B', result: 'Certification obtenue (92 pts)', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2940&auto=format&fit=crop' },
  ];

  const filteredProjects = activeFilter === 'Tous' ? projects : projects.filter(p => p.type === activeFilter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.accent-line', { width: 0, duration: 1.5, ease: 'power3.inOut' });
      gsap.utils.toArray('.reveal').forEach((elem) => {
        gsap.from(elem, {
          y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: elem, start: 'top 85%' }
        });
      });
      gsap.from('.project-card', {
        y: 40, opacity: 0, stagger: 0.1, duration: 0.8,
        scrollTrigger: { trigger: '.projects-grid', start: 'top 80%' }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-bg min-h-screen">
      <section className="relative h-[40vh] min-h-[350px] flex items-center bg-dark overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-official" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-5 pointer-events-none -rotate-12 translate-x-1/4">
          <LenaSymbol size={600} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-outfit font-extrabold text-white mb-6 leading-tight">
            Nos Références
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mb-6 mx-auto"></div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6">
        {/* FILTERS */}
        <div className="reveal flex flex-wrap justify-center gap-3 mb-16">
          {filters.map((f, i) => (
            <button
              key={i}
              onClick={() => setActiveFilter(f)}
              className={`px-6 py-3 rounded-full font-mono text-sm transition-all duration-300 shadow-sm ${activeFilter === f
                  ? 'bg-gradient-accent text-dark font-bold scale-105 shadow-accent/20 border-transparent shadow-lg'
                  : 'bg-white text-text-light border border-blue-light/20 hover:bg-dark hover:text-accent hover:border-accent'
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              className="project-card group relative bg-dark rounded-3xl overflow-hidden aspect-[4/5] cursor-pointer"
              onClick={() => setModalOpen(p)}
            >
              {/* background image */}
              <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" style={{ backgroundImage: `url(${p.img})` }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent"></div>

              {/* Content text */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="font-mono text-xs text-dark bg-gradient-accent px-3 py-1 rounded w-fit mb-4 font-bold">{p.type} — {p.date}</span>
                <h3 className="font-outfit font-bold text-2xl text-white mb-2 leading-tight group-hover:text-accent transition-colors">{p.title}</h3>
                <p className="font-sans text-white text-sm mb-6">{p.client}</p>

                {/* Result Slide-up Panel */}
                <div className="flex items-center gap-4 border-t border-white/20 pt-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex-grow">
                    <p className="font-mono tracking-widest text-[10px] text-accent mb-1 uppercase">Résultat Clé</p>
                    <p className="font-bold text-white text-sm">{p.result}</p>
                  </div>
                  <div className="bg-accent/20 p-2 rounded-full translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    <ArrowRight size={16} className="text-accent -rotate-45" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL (FICTIF POUR MAINTENANT, slide-up pleine page requis) */}
      {modalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center pointer-events-none">
          {/* Overlay */}
          <div className="absolute inset-0 bg-dark/80 backdrop-blur-md pointer-events-auto" onClick={() => setModalOpen(null)}></div>
          {/* Modal Content */}
          <div className="bg-bg w-full h-[90vh] md:h-auto md:max-h-[85vh] md:max-w-5xl rounded-t-3xl md:rounded-3xl shadow-2xl relative z-10 pointer-events-auto flex flex-col overflow-hidden animate-in slide-in-from-bottom-32 duration-300">
            <button className="absolute top-6 right-6 z-20 bg-dark text-white p-2 rounded-full hover:bg-accent hover:text-dark transition-colors" onClick={() => setModalOpen(null)}>
              <X size={24} />
            </button>
            <div className="relative h-64 md:h-80 bg-cover bg-center" style={{ backgroundImage: `url(${modalOpen.img})` }}>
              <div className="absolute inset-0 bg-dark/60"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <span className="font-mono text-xs text-dark bg-gradient-accent px-3 py-1 rounded w-fit mb-4 font-bold inline-block">{modalOpen.type}</span>
                <h2 className="text-3xl md:text-4xl text-white font-outfit font-bold">{modalOpen.title}</h2>
              </div>
            </div>
            <div className="p-8 md:p-12 overflow-y-auto bg-bg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-2 space-y-6">
                  <h3 className="font-outfit font-bold text-2xl text-primary">Contexte de la mission</h3>
                  <p className="text-text font-sans leading-relaxed">Le besoin exprimé par ce client consistait à s'aligner rapidement sur les nouvelles exigences réglementaires tout en maximisant l'acceptabilité interne. Nous avons structuré une approche en 3 phases pour livrer une trajectoire cohérente et auditable.</p>
                  <h3 className="font-outfit font-bold text-2xl text-primary pt-4">Notre approche</h3>
                  <p className="text-text font-sans leading-relaxed">Mise en place d'outils de collecte de données automatisés, consultation des parties prenantes et réalisation de l'analyse via la matrice de double matérialité ESRS. Le volet Scope 3 a été particulièrement scruté sur la chaîne d'approvisionnement (Catégorie 1).</p>
                </div>
                <div className="space-y-8 bg-white p-8 rounded-3xl border border-blue-light/10">
                  <div>
                    <h4 className="font-mono text-accent text-xs mb-2 tracking-widest">RÉSULTAT</h4>
                    <p className="font-outfit font-bold text-xl text-dark">{modalOpen.result}</p>
                  </div>
                  <div>
                    <h4 className="font-mono text-accent text-xs mb-2 tracking-widest">CADRES MOBILISÉS</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-bg-alt text-dark text-xs font-mono px-2 py-1 rounded">CSRD/ESRS</span>
                      <span className="bg-bg-alt text-dark text-xs font-mono px-2 py-1 rounded">BEGES</span>
                      <span className="bg-bg-alt text-dark text-xs font-mono px-2 py-1 rounded">SBTi</span>
                    </div>
                  </div>
                  <div className="pt-4 mt-8 mb-4 border-t border-blue-light/20">
                    <Link to="/contact" className="w-full magnetic-button bg-gradient-official text-dark text-sm !px-4">Nous contacter</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="bg-bg-alt py-24 text-center px-6 border-t border-blue-light/10">
        <h2 className="reveal font-outfit font-bold text-3xl md:text-4xl text-dark mb-8">Et votre organisation ?</h2>
        <Link to="/contact" className="reveal magnetic-button bg-gradient-official text-dark">
          Discutons d'un cas similaire <ArrowRight size={18} className="ml-2" />
        </Link>
      </section>

    </div>
  );
};

export default Projets;
