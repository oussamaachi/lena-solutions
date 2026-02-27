import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const ExpertiseBilanCarbone = () => {
  const containerRef = useRef(null);
  const [typedText, setTypedText] = useState("");
  const codeLines = [
    "> Collecte données Scope 1+2+3 en cours...",
    "> Catégories significatives Scope 3 : 14 identifiées",
    "> Bilan Carbone® V9 — niveau standard atteint ✓",
    "> Publication plateforme ADEME BEGES : OK ✓",
    "> Plan de réduction : généré"
  ];

  useEffect(() => {
    let currentLine = 0;
    let currentChar = 0;
    let currentHtml = "";

    const typeNextChar = () => {
      if (currentLine < codeLines.length) {
        if (currentChar < codeLines[currentLine].length) {
          currentHtml += codeLines[currentLine][currentChar];
          setTypedText(currentHtml);
          currentChar++;
          setTimeout(typeNextChar, Math.random() * 50 + 20);
        } else {
          currentHtml += "\n";
          setTypedText(currentHtml);
          currentChar = 0;
          currentLine++;
          setTimeout(typeNextChar, 500);
        }
      }
    };

    const timer = setTimeout(typeNextChar, 1000);
    return () => clearTimeout(timer);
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
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 opacity-5 pointer-events-none rotate-[15deg]">
          <LenaSymbol size={500} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8">
          <p className="font-mono text-accent text-lg mb-4 opacity-80">02. Bilan Carbone & Mesure</p>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-outfit font-extrabold text-white mb-6 leading-tight">
            Comptabilité Carbone <br />& Ingénierie
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mb-6"></div>
          <p className="text-xl font-sans text-white max-w-2xl">
            La mesure rigoureuse de votre empreinte est la condition absolue d'une action climatique crédible.
          </p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        <div className="reveal space-y-6">
          <h2 className="font-outfit font-bold text-3xl text-dark">Une cartographie incontestable de vos émissions.</h2>
          <p className="text-text font-sans text-lg">
            La méthodologie Bilan Carbone a profondément changé depuis le 1er janvier 2025. Réaliser ou mettre à jour son empreinte exige désormais une rigueur d'ingénierie et une intégration systématique du Scope 3.
          </p>
          <ul className="space-y-4 pt-6">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={24} className="text-accent shrink-0" />
              <span className="text-dark font-medium">Bilan Carbone® V9 & BEGES réglementaire complet</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={24} className="text-accent shrink-0" />
              <span className="text-dark font-medium">Analyses de Cycle de Vie (ACV) de vos produits/services</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={24} className="text-accent shrink-0" />
              <span className="text-dark font-medium">Automatisation et fiabilisation de la donnée d'activité</span>
            </li>
          </ul>
        </div>
        <div className="reveal order-first lg:order-last">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-dark flex flex-col p-6 shadow-2xl border border-blue-light/20">
            {/* CARTE INTERACTIVE: TYPEWRITER TERMINAL */}
            <div className="flex gap-2 mb-4 drop-shadow-md">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-accent/80"></div>
            </div>
            <div className="flex-grow font-mono text-sm md:text-base text-accent-mint whitespace-pre-wrap flex flex-col justify-end p-2 opacity-90">
              {typedText}
              <span className="animate-pulse pl-1 inline-block h-4 w-2 bg-accent mt-at"></span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-bg px-6">
        <div className="reveal max-w-5xl mx-auto bg-primary text-white rounded-3xl p-8 lg:p-12 border-l-4 border-accent shadow-xl relative overflow-hidden">
          <h3 className="font-mono text-xl text-accent mb-8 flex items-center gap-3">
            <AlertCircle size={28} /> BEGES RÉGLEMENTAIRE — ÉTAT 2025
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono text-sm leading-relaxed">
            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white">Obligatoire</span>
                <span className="text-white font-bold text-right">&gt; 500 salariés (4 ans)</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white">Scope 3</span>
                <span className="text-white font-bold text-right">Obligatoire (jan. 23)</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white">Méthode V9</span>
                <span className="text-white font-bold text-right text-accent">En vigueur jan. 2025</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white">Sanction</span>
                <span className="text-red-400 font-bold text-right">50 000€ (récidive 100k€)</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white">Conformité FR</span>
                <span className="text-white font-bold text-right text-accent">Seulement 31%</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white">Aides publiques</span>
                <span className="text-white font-bold text-right">Conditionnées au BEGES</span>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center sm:text-left bg-white/5 p-4 rounded-xl inline-block w-full text-white">
            <strong className="text-accent">Diag Décarbon'Action</strong> : Jusqu'à 40% remboursé par Bpifrance (nous sommes certifiés).
          </div>
        </div>
      </section>

      <section className="bg-bg-alt py-24 text-center px-6">
        <Link to="/contact" className="magnetic-button bg-gradient-official text-dark">
          Discuter de votre projet
        </Link>
      </section>

    </div>
  );
};

export default ExpertiseBilanCarbone;
