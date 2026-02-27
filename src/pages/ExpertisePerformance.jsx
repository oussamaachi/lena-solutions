import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Power, ArrowRight, Activity, Leaf, CheckCircle2 } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const ExpertisePerformance = () => {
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

  return (
    <div ref={containerRef} className="bg-bg min-h-screen">
      <section className="relative h-[50vh] min-h-[400px] flex items-center bg-dark overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-official" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-5 pointer-events-none -rotate-12 translate-x-1/4">
          <LenaSymbol size={600} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8">
          <p className="font-mono text-accent text-lg mb-4 opacity-80">04. Performance & Décarbonation</p>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-outfit font-extrabold text-white mb-6 leading-tight">
            Performance <br />Énergétique
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mb-6"></div>
          <p className="text-xl font-sans text-white max-w-2xl">
            Optimisez vos consommations, réduisez vos coûts d'exploitation et engagez la décarbonation profonde de votre chaîne de valeur.
          </p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="reveal space-y-6 max-w-4xl text-center mx-auto mb-16">
          <h2 className="font-outfit font-bold text-3xl text-dark">La sobriété énergétique comme vecteur de compétitivité.</h2>
          <p className="text-text font-sans text-lg">
            Face à la volatilité des prix de l'énergie et aux injonctions réglementaires (Décret Tertiaire, BACS), la performance énergétique est le levier roi avec le ROI le plus immédiat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="reveal bg-white p-8 rounded-3xl shadow-sm border border-blue-light/10 text-center">
            <Power className="mx-auto text-accent mb-6" size={40} />
            <h3 className="font-outfit font-bold text-xl mb-4 text-primary">Audits & ISO 50001</h3>
            <p className="text-text-light text-sm">Cartographie complète de vos usages énergétiques et déploiement de Systèmes de Management de l'Énergie.</p>
          </div>
          <div className="reveal bg-white p-8 rounded-3xl shadow-sm border border-blue-light/10 text-center">
            <Activity className="mx-auto text-blue-mid mb-6" size={40} />
            <h3 className="font-outfit font-bold text-xl mb-4 text-primary">Décret Tertiaire</h3>
            <p className="text-text-light text-sm">Modélisation de trajectoires vers l'atteinte des objectifs 2030, 2040, 2050 et déclarations géomatiques OPERAT.</p>
          </div>
          <div className="reveal bg-white p-8 rounded-3xl shadow-sm border border-blue-light/10 text-center">
            <Leaf className="mx-auto text-mint mb-6" size={40} />
            <h3 className="font-outfit font-bold text-xl mb-4 text-primary">Décarbonation Supply Chain</h3>
            <p className="text-text-light text-sm">Approche globale Scope 3, éco-conception, mobilité durable et intégration d'ENR (photovoltaïque, géothermie).</p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-dark text-white px-6">
        <div className="reveal max-w-5xl mx-auto rounded-3xl p-8 lg:p-12 relative overflow-hidden">
          <h3 className="font-mono text-xl text-accent mb-12 border-b border-white/20 pb-4">PANORAMA RÉGLEMENTAIRE — PERFORMANCE ÉNERGIE</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-mono text-sm leading-relaxed">
            <div>
              <p className="font-bold text-accent mb-2">Décret Tertiaire OPERAT</p>
              <ul className="text-white space-y-2 mb-8">
                <li>• <strong className="text-white">Obj. 2030:</strong> -40% consommation vs réf.</li>
                <li>• <strong className="text-white">Décl. 2024:</strong> Échéance le 30 sept. 2025</li>
                <li>• <strong className="text-white">Sanction:</strong> 7 500€ + "name & shame"</li>
              </ul>

              <p className="font-bold text-accent mb-2">Audit Énergétique</p>
              <ul className="text-white space-y-2">
                <li>• <strong className="text-white">&gt; 250 sal.:</strong> Obligatoire ts les 4 ans</li>
                <li>• <strong className="text-white">Exception:</strong> ISO 50001 certifiée</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-accent mb-2">Décret BACS</p>
              <ul className="text-white space-y-2 mb-8">
                <li>• <strong className="text-white">&gt; 290 kW:</strong> Obligatoire depuis jan. 2025</li>
                <li>• <strong className="text-white">70–290 kW:</strong> Obligatoire d'ici jan. 2030</li>
              </ul>
              <p className="font-bold text-accent mb-2">Loi Climat & Résilience</p>
              <ul className="text-white space-y-2">
                <li>• <strong className="text-white">&gt; 500 m²:</strong> Solarisation neuf/lourde rénov obligatoire (jan. 2025)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-alt py-24 text-center px-6">
        <Link to="/contact" className="magnetic-button bg-gradient-official text-dark">
          Optimiser mon bâtiment
        </Link>
      </section>
    </div>
  );
};

export default ExpertisePerformance;
