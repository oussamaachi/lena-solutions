import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, FileText, CheckCircle2, ShieldAlert } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const ExpertiseStrategie = () => {
  const containerRef = useRef(null);
  const shufflerItems = ['Trajectoire Net Zéro', 'Feuille de route SBTi', 'TCFD Risk Assessment'];
  const [activeShuffle, setActiveShuffle] = useState(0);

  useEffect(() => {
    const shuffleInterval = setInterval(() => {
      setActiveShuffle((p) => (p + 1) % shufflerItems.length);
    }, 2000);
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
      {/* HERO COMMON */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center bg-dark overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-accent" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 opacity-5 pointer-events-none rotate-[30deg]">
          <LenaSymbol size={500} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8">
          <p className="font-mono text-accent text-lg mb-4 opacity-80">01. Stratégie Climat</p>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-outfit font-extrabold text-white mb-6 leading-tight">
            Stratégie Climat <br />& Transition
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mb-6"></div>
          <p className="text-xl font-sans text-white max-w-2xl">
            Des trajectoires bas-carbone scientifiquement validées, au service de la résilience de votre modèle d'affaires.
          </p>
        </div>
      </section>

      {/* DEFINITION & LISTE */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        <div className="reveal space-y-6">
          <h2 className="font-outfit font-bold text-3xl text-dark">L'alignement avec les 1,5°C n'est plus une option.</h2>
          <p className="text-text font-sans text-lg">
            Face à l'urgence climatique et la pression grandissante des donneurs d'ordres et investisseurs, la "Stratégie Climat" d'une entreprise doit dépasser l'intention pour devenir un véritable plan d'affaires.
          </p>
          <p className="text-text font-sans text-lg">
            Nous structurons des schémas directeurs climat concrets, ambitieux et techniquement réalisables. Notre approche s'inscrit dans les référentiels internationaux les plus stricts pour vous garantir une crédibilité incontestable.
          </p>
          <ul className="space-y-4 pt-6">
            {['Définition de trajectoires Net Zéro', 'Validation des cibles SBTi (Science Based Targets)', 'Analyse des risques et opportunités (TCFD)', 'Schémas directeurs énergie-climat', 'Intégration de la tarification interne du carbone'].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 size={24} className="text-accent shrink-0" />
                <span className="text-dark font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal order-first lg:order-last">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-dark">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-50"></div>

            {/* CARTE INTERACTIVE: SHUFFLER */}
            <div className="absolute inset-0 flex items-center justify-center p-8 backdrop-blur-[2px]">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl w-full max-w-md text-center shadow-2xl">
                <p className="font-mono text-accent text-sm mb-4">MOTEUR STRATÉGIQUE ACTIF</p>
                <div className="h-16 flex items-center justify-center overflow-hidden relative border border-white/10 bg-dark/50 rounded-lg">
                  {shufflerItems.map((item, i) => (
                    <div
                      key={i}
                      className="absolute inset-0 flex items-center justify-center font-outfit font-bold text-xl text-white transition-all duration-500 ease-in-out"
                      style={{
                        opacity: activeShuffle === i ? 1 : 0,
                        transform: activeShuffle === i ? 'translateY(0)' : (i > activeShuffle ? 'translateY(100%)' : 'translateY(-100%)')
                      }}
                    >
                      [ {item} ]
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENCART REGLEMENTAIRE */}
      <section className="py-12 bg-bg px-6">
        <div className="reveal max-w-5xl mx-auto bg-primary text-white rounded-3xl p-8 lg:p-12 border-l-4 border-accent shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
            <ShieldAlert size={400} />
          </div>

          <h3 className="font-mono text-xl text-accent mb-8 flex items-center gap-3 relative z-10">
            <ShieldAlert size={28} /> ÉTAT RÉGLEMENTAIRE CLIMAT — 2025/2026
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-mono text-sm leading-relaxed relative z-10">
            <div>
              <p className="font-bold text-white mb-2 bg-white/10 px-2 py-1 inline-block">SBTi Corporate Net-Zero 2.0</p>
              <ul className="text-white space-y-2 mb-6">
                <li><span className="text-accent">→</span> Draft publié le 6 nov. 2025</li>
                <li><span className="text-accent">→</span> 1,5°C : seul niveau acceptable désormais</li>
                <li><span className="text-accent">→</span> Scope 3 obligatoire si &gt; 40% émissions focales</li>
                <li><span className="text-accent">→</span> Consultation Sectorielle Auto (fév. 2026)</li>
                <li className="text-mint font-bold pt-2">10 000+ entreprises engagées (jan. 2026)</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-white mb-2 bg-white/10 px-2 py-1 inline-block">Alignement TCFD / CSRD</p>
              <ul className="text-white space-y-2 mb-6">
                <li><span className="text-accent">→</span> Totalement intégré dans ESRS E1 (Climat)</li>
                <li><span className="text-accent">→</span> Scenario analysis (transition + physique) requis</li>
                <li><span className="text-accent">→</span> Plans de transition audités</li>
              </ul>
              <p className="font-bold text-white mb-2 bg-white/10 px-2 py-1 inline-block">Accord de Paris (UE)</p>
              <ul className="text-white space-y-2">
                <li><span className="text-accent">→</span> Objectif 2030 : -55% GES (vs 1990)</li>
                <li><span className="text-accent">→</span> Neutralité Carbone visée 2050</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CAS PRATIQUES FICTIFS */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <h2 className="reveal font-outfit font-bold text-3xl text-dark mb-12 text-center">Exemples d'Intervention</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="reveal bg-white p-8 rounded-3xl border border-blue-light/20 shadow-sm hover:shadow-xl transition-shadow group">
            <FileText className="text-blue-light mb-6 group-hover:text-accent transition-colors" size={40} />
            <h4 className="font-outfit font-bold text-xl mb-4 text-primary">Feuille de route SBTi 1,5°C</h4>
            <p className="font-mono text-sm text-text-light mb-4">Groupe Industriel • 1 500 salariés • 2024</p>
            <p className="text-text font-sans mb-6">Structuration de la trajectoire de réduction Scope 1, 2, 3 alignée 1,5°C. Dossier validé par l'initiative SBTi en 5 mois sans réserve.</p>
            <span className="text-accent font-bold text-sm bg-bg-alt px-3 py-1 rounded">Validation SBTi</span>
          </div>
          <div className="reveal bg-white p-8 rounded-3xl border border-blue-light/20 shadow-sm hover:shadow-xl transition-shadow group">
            <FileText className="text-blue-light mb-6 group-hover:text-accent transition-colors" size={40} />
            <h4 className="font-outfit font-bold text-xl mb-4 text-primary">Stratégie d'Adaptation TCFD</h4>
            <p className="font-mono text-sm text-text-light mb-4">Acteur de l'Immobilier • Portefeuille 2Md€ • 2025</p>
            <p className="text-text font-sans mb-6">Analyse de scénarios climatiques physiques (RCP 4.5 / 8.5) sur 150 actifs immobiliers. Intégration dans le reporting financier CSRD.</p>
            <span className="text-accent font-bold text-sm bg-bg-alt px-3 py-1 rounded">ESRS E1 Conformité</span>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-bg-alt py-24 text-center px-6 border-t border-blue-light/10">
        <h2 className="font-outfit font-bold text-3xl md:text-4xl text-dark mb-8">Prêt à aligner votre stratégie ?</h2>
        <Link to="/contact" className="magnetic-button bg-gradient-accent text-dark">
          Discuter de votre projet <ArrowRight size={18} className="ml-2" />
        </Link>
      </section>

    </div>
  );
};

export default ExpertiseStrategie;
