import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const ExpertiseRSE = () => {
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['[ Matrice double matérialité ]', '[ Rapport CSRD/ESRS ]', '[ Label B Corp/Lucie ]'];

  useEffect(() => {
    const shuffleInterval = setInterval(() => {
      setActiveTab((p) => (p + 1) % tabs.length);
    }, 2500);
    return () => clearInterval(shuffleInterval);
  }, []);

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
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-accent" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-5 pointer-events-none -rotate-12 translate-x-1/4">
          <LenaSymbol size={600} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8 text-right md:text-left">
          <p className="font-mono text-accent text-lg mb-4 opacity-80">03. RSE & Conformité ESG</p>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-outfit font-extrabold text-white mb-6 leading-tight">
            Performances RSE <br />& Exigence CSRD
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mb-6 md:ml-0 ml-auto"></div>
          <p className="text-xl font-sans text-white max-w-2xl md:ml-0 ml-auto md:text-left">
            Transformez l'avalanche de normes en une plateforme différenciante et résiliente, ancrée dans la double matérialité.
          </p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="reveal order-last lg:order-first">
          <div className="bg-primary p-8 md:p-12 rounded-3xl text-center flex flex-col gap-6 shadow-xl relative overflow-hidden">
            {/* CARTE INTERACTIVE: SHUFFLER HORIZONTAL */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-official" />
            <p className="font-mono text-xs text-white mb-2 mt-4 letter-spacing-widest">PROCESSUS DE VALORISATION EN COURS</p>
            <div className="space-y-4">
              {tabs.map((tab, i) => (
                <div key={i} className={`p-4 font-mono transition-all duration-300 rounded ${activeTab === i ? 'bg-accent/20 text-accent border border-accent/50 scale-105 shadow-lg' : 'bg-white/5 text-white/40 border border-transparent'}`}>
                  {tab}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="reveal space-y-6">
          <h2 className="font-outfit font-bold text-3xl text-dark">La taxonomie comme nouveau langage.</h2>
          <p className="text-text font-sans text-lg">
            La CSRD (Corporate Sustainability Reporting Directive) bouscule totalement le reporting extra-financier. Il ne s'agit plus de communication, mais d'une donnée probante auditable, exigée par le marché et l'état.
          </p>
          <p className="text-text font-sans text-lg">
            Nous menons l'exercice fondamental de la Double Matérialité (impact financier sur l'entreprise + impact environnemental de l'entreprise) pour focaliser votre stratégie sur ce qui compte vraiment.
          </p>
          <ul className="space-y-4 pt-4">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={24} className="text-accent shrink-0" />
              <span className="text-dark font-medium">Cartographie de l'alignement sur la Taxonomie UE</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={24} className="text-accent shrink-0" />
              <span className="text-dark font-medium">Préparation intégrale CSRD (normes ESRS x12)</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="py-12 bg-bg px-6">
        <div className="reveal max-w-5xl mx-auto bg-dark text-white rounded-3xl p-8 lg:p-12 border-t-4 border-accent shadow-xl">
          <h3 className="font-mono text-xl text-accent mb-8">ÉTAT RÉGLEMENTAIRE CSRD / ESRS (2025/2026)</h3>

          <div className="space-y-6 font-mono text-sm border-l border-white/10 pl-4 md:pl-8 py-2">
            <div className="flex flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
              <span className="text-white w-32 shrink-0">Bascule</span>
              <span className="text-white">Loi DDADUE avril 2025 : report vagues 2 & 3. Omnibus : seuils à 1 000 sal.</span>
            </div>
            <div className="flex flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
              <span className="text-white w-32 shrink-0 text-accent">Vague 1</span>
              <span className="text-white">Ex-NFRD (&gt;500 sal.) — Publication effectuée en <strong className="text-accent">2025 (sur ex. 2024)</strong></span>
            </div>
            <div className="flex flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
              <span className="text-white w-32 shrink-0">Vague 2</span>
              <span className="text-white">&gt; 250 sal. — Décalé. Reporting sur exercice 2026 / pub. 2027</span>
            </div>
            <div className="flex flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
              <span className="text-white w-32 shrink-0">Double Mat.</span>
              <span className="text-white">ESRS 1 (obligatoire) focalise le rapport sur les impacts significatifs.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-alt py-24 text-center px-6 border-t border-blue-light/10">
        <h2 className="font-outfit font-bold text-3xl md:text-4xl text-dark mb-8">Préparez votre reporting de durabilité.</h2>
        <Link to="/contact" className="magnetic-button bg-gradient-official text-dark">
          Discuter de votre projet
        </Link>
      </section>

    </div>
  );
};

export default ExpertiseRSE;
