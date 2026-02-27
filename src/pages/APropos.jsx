import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Target, Activity, Users, Globe2, Building2, Factory, Landmark, Briefcase } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const APropos = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Line Animation
      gsap.from('.accent-line', {
        width: 0,
        duration: 1.5,
        ease: 'power3.inOut'
      });

      // Reveal animations
      gsap.utils.toArray('.reveal').forEach((elem) => {
        gsap.from(elem, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
          }
        });
      });

      // Cadres animation
      gsap.from('.cadre-pill', {
        scale: 0.8,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.cadres-container',
          start: 'top 80%'
        }
      });

      // Values stagger
      gsap.from('.value-card', {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.values-grid',
          start: 'top 80%'
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-bg min-h-screen">
      {/* HERO INTERNE */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center bg-dark overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-official" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none z-0 rotate-[15deg]">
          <LenaSymbol size={600} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8 text-center flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-outfit font-extrabold text-white mb-6">
            LENA SOLUTIONS
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mb-6"></div>
          <p className="text-2xl md:text-3xl font-playfair italic text-white max-w-2xl">
            Un cabinet construit sur trois convictions.
          </p>
        </div>
      </section>

      {/* 3 CONVICTIONS SCROLL */}
      <section>
        {/* Conviction 1 */}
        <div className="bg-bg py-24 md:py-32 px-6">
          <div className="max-w-4xl mx-auto text-center reveal">
            <h2 className="text-accent font-outfit font-bold text-lg md:text-xl tracking-widest uppercase mb-6">Conviction 01</h2>
            <p className="font-playfair italic text-3xl md:text-5xl lg:text-6xl text-dark leading-tight">
              "Une transition efficace est stratégique avant d'être technique."
            </p>
          </div>
        </div>
        {/* Conviction 2 */}
        <div className="bg-dark py-24 md:py-32 px-6 relative overflow-hidden text-center">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none -translate-x-1/4">
            <LenaSymbol size={400} />
          </div>
          <div className="max-w-4xl mx-auto reveal relative z-10">
            <h2 className="text-accent font-outfit font-bold text-lg md:text-xl tracking-widest uppercase mb-6">Conviction 02</h2>
            <p className="font-playfair italic text-3xl md:text-5xl lg:text-6xl text-white leading-tight">
              "La mesure est la condition d'une action crédible."
            </p>
          </div>
        </div>
        {/* Conviction 3 */}
        <div className="bg-bg-alt py-24 md:py-32 px-6">
          <div className="max-w-4xl mx-auto text-center reveal">
            <h2 className="text-accent font-outfit font-bold text-lg md:text-xl tracking-widest uppercase mb-6">Conviction 03</h2>
            <p className="font-playfair italic text-3xl md:text-5xl lg:text-6xl text-primary leading-tight">
              "Un projet durable doit être finançable, pilotable et mobilisateur."
            </p>
          </div>
        </div>
      </section>

      {/* NOTRE APPROCHE */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="reveal order-2 md:order-1 flex flex-col gap-6">
            <h3 className="font-outfit font-bold text-3xl text-primary mb-4">Notre Approche</h3>
            <p className="text-text font-sans text-lg leading-relaxed">
              Nous n'apportons pas de solutions prêtes à l'emploi. Chaque organisation possède un ADN propre, des contraintes d'affaires spécifiques et un historique unique.
            </p>
            <p className="text-text font-sans text-lg leading-relaxed">
              Nous concevons la transition énergétique et écologique comme un levier de croissance, d'innovation et de résilience. Dès le premier jour, notre obsession est double : la conformité irréprochable et la performance économique de vos initiatives bas-carbone.
            </p>
          </div>
          <div className="reveal order-1 md:order-2 border-l-4 border-accent pl-8 py-4">
            <p className="font-playfair italic text-3xl md:text-4xl leading-snug text-transparent bg-clip-text bg-gradient-accent">
              "Au croisement de l'exigence réglementaire et de la stratégie d'entreprise."
            </p>
          </div>
        </div>
      </section>

      {/* SECTEURS CLIENTS */}
      <section className="bg-primary py-24 px-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
          <LenaSymbol size={500} />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h3 className="reveal font-outfit font-bold text-3xl text-white text-center mb-16">Nos Secteurs d'Intervention</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Briefcase size={32} />, label: "Entreprises privées" },
              { icon: <Landmark size={32} />, label: "Collectivités" },
              { icon: <Factory size={32} />, label: "Industriels" },
              { icon: <Building2 size={32} />, label: "Institutionnels" }
            ].map((secteur, i) => (
              <div key={i} className="reveal bg-dark/50 backdrop-blur-md border border-white/10 rounded-2xl p-8 flex flex-col items-center text-center hover:bg-dark transition-colors hover:border-accent">
                <div className="text-accent mb-4 p-4 bg-white/5 rounded-full">{secteur.icon}</div>
                <h4 className="font-outfit font-bold text-white text-lg">{secteur.label}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTRE VALEURS */}
      <section className="py-24 bg-bg px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="reveal font-outfit font-bold text-3xl text-primary text-center mb-16">Nos Piliers</h3>
          <div className="values-grid grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="value-card bg-white p-10 rounded-3xl border border-blue-light/10 shadow-sm">
              <div className="h-12 w-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
                <Target size={24} />
              </div>
              <h4 className="font-outfit font-bold text-2xl text-dark mb-4">Rigueur stratégique</h4>
              <p className="text-text-light">Nous alignons chaque action climat avec vos objectifs d'affaires. Une stratégie environnementale qui dessert votre modèle économique est vouée à l'échec.</p>
            </div>
            <div className="value-card bg-white p-10 rounded-3xl border border-blue-light/10 shadow-sm">
              <div className="h-12 w-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
                <Activity size={24} />
              </div>
              <h4 className="font-outfit font-bold text-2xl text-dark mb-4">Culture de la mesure</h4>
              <p className="text-text-light">Pas de greenwashing. Seulement des données auditables, conformes aux cadres réglementaires les plus exigeants (BEGES V9, SBTi).</p>
            </div>
            <div className="value-card bg-white p-10 rounded-3xl border border-blue-light/10 shadow-sm">
              <div className="h-12 w-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
                <Users size={24} />
              </div>
              <h4 className="font-outfit font-bold text-2xl text-dark mb-4">Engagement client</h4>
              <p className="text-text-light">Nous intégrons vos équipes dans le processus. L'appropriation des sujets est la clé pour transformer la stratégie en exécution terrain.</p>
            </div>
            <div className="value-card bg-white p-10 rounded-3xl border border-blue-light/10 shadow-sm">
              <div className="h-12 w-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
                <Globe2 size={24} />
              </div>
              <h4 className="font-outfit font-bold text-2xl text-dark mb-4">Vision systémique</h4>
              <p className="text-text-light">Carbone, énergie, ressource, financement. Nous décloisonnons la transition écologique pour maximiser vos effets de levier.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CADRES MAITRISÉS */}
      <section className="bg-dark py-24 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto cadres-container text-center relative z-10">
          <h3 className="reveal font-outfit font-bold text-2xl md:text-3xl text-white mb-12">Cadres & Standards Maîtrisés</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['SBTi', 'CSRD/ESRS', 'TCFD', 'ISO 50001', 'ISO 26000', 'GRI Standards', 'Taxonomie UE', 'BEGES V9', 'Bilan Carbone®', 'Accord de Paris', 'Double matérialité'].map((cadre, i) => (
              <span key={i} className="cadre-pill px-6 py-3 bg-white/5 border border-white/10 rounded-full font-mono text-accent text-sm md:text-base hover:bg-accent hover:text-dark hover:border-accent transition-all cursor-default">
                {cadre}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* NOTRE EQUIPE / QUICK CONTACT */}
      <section className="py-24 px-6 bg-bg-alt flex items-center justify-center">
        <div className="reveal max-w-4xl w-full bg-gradient-official rounded-3xl p-12 md:p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-dark mix-blend-overlay opacity-10 pointer-events-none"></div>
          <h2 className="relative z-10 font-outfit font-extrabold text-3xl md:text-5xl text-dark mb-8">
            Rencontrons-nous.
          </h2>
          <p className="relative z-10 font-sans text-lg md:text-xl text-dark/80 mb-10 max-w-2xl mx-auto font-medium">
            Parlez-nous de vos enjeux de conformité ou de vos ambitions de décarbonation. Le premier échange est gratuit et confidentiel.
          </p>
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="mailto:contact@lena-solutions.com" className="font-mono text-dark bg-white/30 backdrop-blur-sm px-6 py-3 rounded-full flex items-center justify-center gap-2 font-bold hover:bg-white/50 transition-colors">
                📧 contact@lena-solutions.com
              </a>
              <a href="tel:+33620784557" className="font-mono text-dark bg-white/30 backdrop-blur-sm px-6 py-3 rounded-full flex items-center justify-center gap-2 font-bold hover:bg-white/50 transition-colors">
                📞 +33 620784557
              </a>
            </div>
            <Link to="/contact" className="magnetic-button bg-dark text-white hover:text-accent hover:shadow-xl w-full sm:w-auto">
              Nous écrire <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default APropos;
