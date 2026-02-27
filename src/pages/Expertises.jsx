import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const Expertises = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.expertise-card', {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.expertises-grid',
          start: 'top 85%'
        }
      });

      gsap.from('.accent-line', {
        width: 0,
        duration: 1.5,
        ease: 'power3.inOut'
      });

      gsap.to('.hero-watermark', {
        rotation: 360,
        duration: 250,
        repeat: -1,
        ease: 'linear'
      });
    });
    return () => ctx.revert();
  }, []);

  const expertisesList = [
    { num: '01', title: 'Stratégie Climat & Transition', desc: 'Trajectoires bas-carbone, Net Zéro, SBTi, TCFD, feuilles de route sur-mesure pour intégrer le climat au cœur de votre modèle d\'affaires.', path: '/expertises/strategie-climat' },
    { num: '02', title: 'Bilan Carbone & Mesure', desc: 'Réalisation de BEGES réglementaire V9, analyses de cycle de vie (ACV), empreinte produit et structuration de la comptabilité carbone.', path: '/expertises/bilan-carbone' },
    { num: '03', title: 'RSE, ESG & Conformité', desc: 'Analyse de double matérialité, préparation au reporting CSRD, alignement Taxonomie européenne et stratégies d\'impact global.', path: '/expertises/rse-esg' },
    { num: '04', title: 'Performance & Décarbonation', desc: 'Audits énergétiques, conformité au décret tertiaire, accompagnement ISO 50001, décarbonation de la supply chain et mobilité durable.', path: '/expertises/performance-energetique' },
    { num: '05', title: 'Financement & Ingénierie', desc: 'Montage de dossiers ADEME, CEE, Fonds Chaleur, subventions nationales (France 2030) et européennes pour financer votre transition.', path: '/expertises/financement' },
    { num: '06', title: 'Sensibilisation & Formation', desc: 'Animation de fresques, formations expertes pour vos dirigeants et équipes, et accompagnement au changement de vos parties prenantes.', path: '/expertises/sensibilisation' },
  ];

  return (
    <div className="bg-bg min-h-screen">
      {/* HERO INTERNE */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-overlay z-0"></div>
        <div className="hero-watermark absolute top-1/2 right-0 -translate-y-1/2 opacity-5 pointer-events-none z-0">
          <LenaSymbol size={500} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-outfit font-bold text-white mb-6">Nos 6 Domaines <br /><span className="text-gradient">d'Expertise</span></h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full max-w-sm mb-6"></div>
          <p className="text-xl md:text-2xl font-playfair italic text-white max-w-2xl">
            Une offre intégrée, de la stratégie à la mise en œuvre.
          </p>
        </div>
      </section>

      {/* GRILLE */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 expertises-grid">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {expertisesList.map((exp, i) => (
              <div key={i} className="expertise-card group h-full">
                <Link to={exp.path} className="flex flex-col h-full bg-white rounded-3xl p-10 border border-blue-light/20 transition-all duration-300 hover:bg-dark hover:-translate-y-2 hover:shadow-2xl hover:shadow-dark/10 group-hover:border-accent">

                  <div className="flex justify-between items-start mb-16">
                    <span className="font-mono text-3xl font-bold text-accent">{exp.num}.</span>
                    <div className="h-10 w-10 rounded-full bg-bg-alt flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <ArrowRight size={20} className="text-primary group-hover:text-accent group-hover:-rotate-45 transition-transform" />
                    </div>
                  </div>

                  <div className="flex flex-col flex-grow">
                    <h2 className="font-outfit font-bold text-2xl text-text group-hover:text-white mb-4 transition-colors leading-tight">
                      {exp.title}
                    </h2>
                    <p className="font-sans text-text-light group-hover:text-white mb-8 transition-colors">
                      {exp.desc}
                    </p>
                  </div>

                  <div className="mt-auto border-t border-blue-light/20 pt-6 group-hover:border-white/10 transition-colors">
                    <span className="text-primary font-bold group-hover:text-accent transition-colors flex items-center">
                      En savoir plus <ArrowRight size={16} className="ml-2" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CITATION TRANSVERSALE */}
      <section className="bg-primary py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 max-w-xl opacity-10 pointer-events-none scale-150 transform translate-x-1/4 -translate-y-1/4">
          <LenaSymbol size={400} />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="font-playfair italic font-black text-3xl md:text-5xl leading-tight text-transparent bg-clip-text bg-gradient-accent">
            "Chaque recommandation doit être techniquement pertinente, économiquement viable et mesurable."
          </p>
        </div>
      </section>
    </div>
  );
};

export default Expertises;
