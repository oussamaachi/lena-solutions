import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const ExpertiseFinancement = () => {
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
      // Simple Scheduler animation
      gsap.to('.scheduler-progress', {
        width: '100%',
        duration: 3,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-bg min-h-screen">
      <section className="relative h-[50vh] min-h-[400px] flex items-center bg-dark overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-accent" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 opacity-5 pointer-events-none rotate-[45deg]">
          <LenaSymbol size={500} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8">
          <p className="font-mono text-accent text-lg mb-4 opacity-80">05. Ingénierie Financière</p>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-outfit font-extrabold text-white mb-6 leading-tight">
            Financement <br />de la Transition
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mb-6"></div>
          <p className="text-xl font-sans text-white max-w-2xl">
            Sécurisez les aides publiques et privées indispensables pour rentabiliser vos opérations de décarbonation.
          </p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="reveal space-y-6">
          <h2 className="font-outfit font-bold text-3xl text-dark">Une transition ambitieuse nécessite des capitaux.</h2>
          <p className="text-text font-sans text-lg">
            Les subventions et dispositifs de financement (ADEME, CEE, Bpifrance, UE) sont nombreux mais complexes. Les fenêtres de tir sont courtes et le non-respect des formalités rend inéligible.
          </p>
          <ul className="space-y-4 pt-6">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={24} className="text-accent shrink-0" />
              <span className="text-dark font-medium"><strong className="text-primary">Fonds Chaleur ADEME</strong> (jusqu'à 45% pour la biomasse, géothermie, réseaux)</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={24} className="text-accent shrink-0" />
              <span className="text-dark font-medium"><strong className="text-primary">CEE 6e période</strong> (valorisation optimisée des fiches standardisées et spécifiques)</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={24} className="text-accent shrink-0" />
              <span className="text-dark font-medium"><strong className="text-primary">Guichets européens</strong> (LIFE, Horizon Europe, Innovation Fund)</span>
            </li>
          </ul>
        </div>
        <div className="reveal order-first lg:order-last bg-white p-8 rounded-3xl border border-blue-light/20 shadow-xl overflow-hidden relative">
          <p className="font-mono text-accent text-sm mb-6 text-center">SCHÉMATISATION DÉPÔT DOSSIER (ADEME)</p>
          {/* CARTE INTERACTIVE: SCHEDULER */}
          <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs text-text-light mb-2">
            <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-8 opacity-60">
            {[...Array(28)].map((_, i) => (
              <div key={i} className={`h-8 rounded ${i > 3 && i < 12 ? 'bg-primary' : (i > 15 && i < 19 ? 'bg-accent' : 'bg-bg-alt')}`}></div>
            ))}
          </div>
          <div className="h-2 w-full bg-bg-alt rounded-full overflow-hidden relative">
            <div className="scheduler-progress h-full bg-gradient-official w-0 rounded-full"></div>
          </div>
          <p className="font-mono text-red-500 font-bold text-xs mt-4 text-center">⚠️ RÈGLE D'OR : DEMANDE DE CEE/ADEME AVANT TOUTE SIGNATURE DE DEVIS.</p>
        </div>
      </section>

      <section className="py-12 bg-bg px-6">
        <div className="reveal max-w-5xl mx-auto bg-dark text-white rounded-3xl p-8 lg:p-12 border-t-4 border-mint shadow-xl">
          <h3 className="font-mono text-xl text-mint mb-8">PANORAMA DES DISPOSITIFS — 2025/2026</h3>
          <div className="space-y-4 font-mono text-sm border-l border-white/10 pl-4 md:pl-8 py-2">
            <div className="flex flex-col md:flex-row justify-between border-b border-white/5 pb-2">
              <span className="text-white w-48 shrink-0">ADEME Fonds Chaleur</span>
              <span className="text-white">Jusqu'à 45% (biomasse, géothermie)</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between border-b border-white/5 pb-2">
              <span className="text-white w-48 shrink-0">France 2030</span>
              <span className="text-white">Décarbonation industrie, ENR, Hydrogène</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between border-b border-white/5 pb-2">
              <span className="text-white w-48 shrink-0">Tremplin PME/TPE</span>
              <span className="text-white">Aides simplifiées Transition écologique</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between border-b border-white/5 pb-2">
              <span className="text-white w-48 shrink-0">Diag Décarbon'Action</span>
              <span className="text-white">40% financé par Bpifrance (6–8 mois pour le BEGES)</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between border-b border-white/5 pb-2">
              <span className="text-mint w-48 shrink-0">CEE 6e période</span>
              <span className="text-white">jan. 2026→déc. 2030 (Objectif +35% TWh cumac)</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between pt-2">
              <span className="text-white w-48 shrink-0">Plafond R&D ADEME</span>
              <span className="text-white font-bold">300 000€ / projet</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-alt py-24 text-center px-6">
        <Link to="/contact" className="magnetic-button bg-gradient-official text-dark">
          Simuler vos aides <ArrowRight size={18} className="ml-2" />
        </Link>
      </section>
    </div>
  );
};

export default ExpertiseFinancement;
