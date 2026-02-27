import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Globe, BarChart3, Users, BookOpen } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const ExpertiseSensibilisation = () => {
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
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const formations = [
    { title: "Fresque du Climat & Enjeux Bas-Carbone", duration: "1 jour", target: "Collaborateurs / Tous", icon: <Globe size={32} /> },
    { title: "Lire et piloter un Bilan Carbone® V9", duration: "1 jour", target: "Responsables RSE / Achats", icon: <BarChart3 size={32} /> },
    { title: "CSRD & Rapport de Durabilité", duration: "2 jours", target: "Directions Financières", icon: <BookOpen size={32} /> },
    { title: "Stratégie Net Zéro (Séminaire)", duration: "1 jour", target: "Comité de Direction (CoDir)", icon: <Users size={32} /> },
  ];

  return (
    <div ref={containerRef} className="bg-bg min-h-screen">
      <section className="relative h-[50vh] min-h-[400px] flex items-center bg-dark overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-official" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-5 pointer-events-none -rotate-12 translate-x-1/4">
          <LenaSymbol size={600} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8">
          <p className="font-mono text-accent text-lg mb-4 opacity-80">06. Compétences & Culture</p>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-outfit font-extrabold text-white mb-6 leading-tight">
            Sensibilisation <br />& Ingénierie Pédagogique
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mb-6"></div>
          <p className="text-xl font-sans text-white max-w-2xl">
            La transformation de votre entreprise repose in fine sur l'appropriation des sujets par vos équipes.
          </p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <h2 className="reveal font-outfit font-bold text-3xl md:text-4xl text-dark mb-6">Une offre de formation qualifiante.</h2>
        <p className="reveal text-text font-sans text-lg max-w-3xl mx-auto mb-16">
          Nous concevons et animons des ateliers, des séminaires dirigeants et des parcours de formation sur-mesure combinant apports techniques de très haut niveau et intelligence collective.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {formations.map((f, i) => (
            <div key={i} className="reveal bg-white p-8 rounded-3xl shadow-sm border border-transparent hover:border-accent hover:shadow-xl transition-all group flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6 text-primary group-hover:text-accent transition-colors">
                <div className="p-3 bg-bg-alt rounded-2xl group-hover:bg-accent/10 transition-colors">
                  {f.icon}
                </div>
                <div>
                  <span className="font-mono text-xs text-text-light uppercase tracking-wider block mb-1">Cible : {f.target}</span>
                  <span className="font-mono text-sm text-dark font-bold bg-dark/5 px-2 py-1 rounded">{f.duration}</span>
                </div>
              </div>
              <h3 className="font-outfit font-bold text-2xl text-dark mb-4 group-hover:text-primary transition-colors">{f.title}</h3>
              <div className="mt-auto pt-4 flex justify-end">
                <Link to="/contact" className="text-primary font-bold hover:text-accent flex items-center text-sm">
                  Demander le programme <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-bg-alt py-24 text-center px-6 border-t border-blue-light/10">
        <h2 className="reveal font-outfit font-bold text-3xl md:text-4xl text-dark mb-8">Un besoin de formation intra ou sur-mesure ?</h2>
        <Link to="/contact" className="reveal magnetic-button bg-gradient-official text-dark">
          Nous écrire <ArrowRight size={18} className="ml-2" />
        </Link>
      </section>

    </div>
  );
};

export default ExpertiseSensibilisation;
