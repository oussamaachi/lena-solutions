import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CountUp from 'react-countup';
import LenaSymbol from '../components/LenaSymbol';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Accueil = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      gsap.from('.hero-text', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
      });

      // Reveal animations for scroll
      gsap.utils.toArray('.reveal').forEach((elem) => {
        gsap.from(elem, {
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
        });
      });

      // Floating symbol background
      gsap.to('.hero-watermark', {
        rotation: 360,
        duration: 200,
        repeat: -1,
        ease: 'linear'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="bg-bg w-full">
      {/* SECTION: HERO */}
      <section className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 bg-black/20 z-0 mix-blend-multiply"></div>
        {/* Placeholder for Unsplash Image Overlay */}
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>

        <div className="hero-watermark absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5  pointer-events-none z-0">
          <LenaSymbol size={600} />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 h-full flex flex-col justify-center translate-y-8">
          <div className="max-w-4xl">
            <h1 className="flex flex-col gap-2 mb-8">
              <span className="hero-text text-white font-sans font-bold text-4xl md:text-5xl lg:text-[3.5rem] leading-tight">
                La transition durable,
              </span>
              <span className="hero-text font-playfair font-black italic text-accent text-6xl md:text-7xl lg:text-[7rem] leading-tight">
                ça se pilote.
              </span>
            </h1>

            <p className="hero-text text-white text-lg md:text-xl font-sans max-w-2xl mb-12">
              Nous accompagnons les entreprises, collectivités et industriels dans la structuration, le pilotage et la mise en œuvre de leur transformation durable.
            </p>

            <div className="hero-text flex flex-col sm:flex-row gap-4 mb-16">
              <Link to="/contact" className="magnetic-button bg-gradient-accent text-dark">
                Engager notre accompagnement
              </Link>
              <Link to="/expertises" className="magnetic-button magnetic-button-outline">
                Découvrir nos expertises <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>

            <div className="hero-text border-l-4 border-accent pl-6 py-2 bg-white/5 backdrop-blur-md rounded-r-2xl max-w-fit">
              <p className="text-white font-outfit uppercase tracking-wider text-sm">
                <span className="text-accent font-bold">Accompagnement</span> <span className="mx-2 opacity-50">·</span>
                <span className="text-mint font-bold">Transition énergétique</span> <span className="mx-2 opacity-50">·</span>
                <span className="text-teal font-bold">Croissance durable</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: 3 CONVICTIONS */}
      <section className="bg-dark py-24 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none rotate-45">
          <LenaSymbol size={300} />
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
          <div className="reveal">
            <h3 className="text-accent font-outfit font-extrabold text-2xl mb-4">STRATÉGIQUE</h3>
            <p className="text-white text-xl font-playfair italic pr-8">avant d'être <span className="text-accent font-sans not-italic font-bold">technique</span></p>
          </div>
          <div className="reveal border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12">
            <h3 className="text-accent font-outfit font-extrabold text-2xl mb-4">MESURABLE</h3>
            <p className="text-white text-xl font-playfair italic pr-8">condition d'une <span className="text-accent font-sans not-italic font-bold">action crédible</span></p>
          </div>
          <div className="reveal border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12">
            <h3 className="text-accent font-outfit font-extrabold text-2xl mb-4">FINANÇABLE</h3>
            <p className="text-white text-xl font-playfair italic pr-8">pilotable et <span className="text-accent font-sans not-italic font-bold">mobilisateur</span></p>
          </div>
        </div>
      </section>

      {/* SECTION: CHIFFRES CLÉS */}
      <section className="bg-bg-alt py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-official" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="reveal bg-white rounded-3xl p-8 shadow-sm border border-blue-light/20 flex flex-col items-center text-center">
              <div className="text-5xl font-mono font-bold text-transparent bg-clip-text bg-gradient-official mb-2">
                <CountUp end={10000} separator=" " suffix="+" enableScrollSpy scrollSpyOnce />
              </div>
              <p className="text-text font-outfit font-bold mb-1">entreprises engagées SBTi</p>
              <p className="text-text-light text-sm">(jan. 2026)</p>
            </div>
            <div className="reveal bg-white rounded-3xl p-8 shadow-sm border border-blue-light/20 flex flex-col items-center text-center">
              <div className="text-5xl font-mono font-bold text-transparent bg-clip-text bg-gradient-official mb-2">
                <CountUp end={31} suffix="%" enableScrollSpy scrollSpyOnce />
              </div>
              <p className="text-text font-outfit font-bold mb-1">seulement conformes BEGES</p>
              <p className="text-text-light text-sm">(2025)</p>
            </div>
            <div className="reveal bg-white rounded-3xl p-8 shadow-sm border border-blue-light/20 flex flex-col items-center text-center">
              <div className="text-5xl font-mono font-bold text-transparent bg-clip-text bg-gradient-official mb-2">
                <CountUp end={50000} separator=" " suffix="€" enableScrollSpy scrollSpyOnce />
              </div>
              <p className="text-text font-outfit font-bold mb-1">amende max non-conformité</p>
              <p className="text-text-light text-sm">BEGES</p>
            </div>
            <div className="reveal bg-white rounded-3xl p-8 shadow-sm border border-blue-light/20 flex flex-col items-center text-center">
              <div className="text-5xl font-mono font-bold text-transparent bg-clip-text bg-gradient-official mb-2">
                <CountUp end={15000} separator=" " enableScrollSpy scrollSpyOnce />
              </div>
              <p className="text-text font-outfit font-bold mb-1">entreprises concernées</p>
              <p className="text-text-light text-sm">CSRD post-Omnibus</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: 6 EXPERTISES GRILLE */}
      <section className="bg-bg py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="reveal text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-primary mb-6">Nos Domaines d'Intervention</h2>
            <div className="h-1 w-24 bg-gradient-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { num: '01', title: 'Stratégie Climat', desc: 'Trajectoires bas-carbone, Net Zéro, SBTi, TCFD, feuilles de route sur-mesure.', path: '/expertises/strategie-climat' },
              { num: '02', title: 'Bilan Carbone', desc: 'BEGES réglementaire V9, ACV, empreinte produit et comptabilité carbone.', path: '/expertises/bilan-carbone' },
              { num: '03', title: 'RSE & ESG', desc: 'Double matérialité, conformité CSRD, taxonomie et stratégies d\'impact ESG.', path: '/expertises/rse-esg' },
              { num: '04', title: 'Performance', desc: 'Diagnostic énergétique, décret tertiaire, audit ISO 50001 et décarbonation opérationnelle.', path: '/expertises/performance-energetique' },
              { num: '05', title: 'Financement', desc: 'Montage de dossiers ADEME, CEE, subventions nationales et européennes.', path: '/expertises/financement' },
              { num: '06', title: 'Sensibilisation', desc: 'Fresques, formations dirigeants, accompagnement à la transformation.', path: '/expertises/sensibilisation' },
            ].map((exp, i) => (
              <Link to={exp.path} key={i} className="reveal group relative bg-white border border-blue-light/20 rounded-3xl p-8 transition-all duration-300 hover:bg-dark hover:border-accent hover:shadow-xl hover:-translate-y-2 overflow-hidden flex flex-col h-full">
                <div className="absolute top-0 right-0 text-9xl font-mono font-bold text-bg-alt group-hover:text-white/5 -mt-8 -mr-8 transition-colors select-none">
                  {exp.num}
                </div>
                <div className="flex flex-col flex-grow relative z-10">
                  <span className="font-mono text-accent text-sm font-bold mb-4">{exp.num}.</span>
                  <h3 className="font-outfit font-bold text-2xl text-text group-hover:text-white mb-4 transition-colors">{exp.title}</h3>
                  <p className="text-text-light group-hover:text-white mb-8 transition-colors">{exp.desc}</p>

                  <div className="mt-auto flex items-center text-primary group-hover:text-accent font-bold text-sm transition-colors">
                    Découvrir l'expertise <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: MANIFESTE */}
      <section className="bg-dark py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-official opacity-70" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none -rotate-12">
          <LenaSymbol size={400} />
        </div>
        <div className="max-w-5xl mx-auto px-6 text-center reveal relative z-10">
          <p className="text-white text-xl md:text-2xl mb-8 leading-relaxed font-outfit">
            "La plupart des organisations abordent la transition<br className="hidden md:block" /> comme une contrainte."
          </p>
          <p className="font-playfair italic text-3xl md:text-5xl lg:text-6xl !leading-tight text-transparent bg-clip-text bg-gradient-accent pb-2">
            "Chez LENA SOLUTIONS, nous la construisons comme un avantage compétitif."
          </p>
        </div>
      </section>

      {/* SECTION: RÉGLEMENTAIRE */}
      <section className="bg-bg py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal bg-primary rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
            {/* Decorative line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-accent" />

            <h2 className="text-white font-outfit font-bold text-3xl mb-12 flex items-center gap-4">
              <span className="bg-white/10 p-3 rounded-2xl text-accent"><CheckCircle2 size={32} /></span>
              CALENDRIER RÉGLEMENTAIRE
            </h2>

            <div className="font-mono text-white text-sm md:text-base space-y-6">
              <div className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/10 pb-6">
                <span className="text-accent font-bold w-16 shrink-0">2025</span>
                <div className="space-y-2 flex-grow">
                  <p><strong className="text-white">CSRD vague 1 :</strong> 1er reporting (ex-NFRD, &gt;500 sal.)</p>
                  <p><strong className="text-white">BEGES V9 (jan. 2025) :</strong> nouvelle méthode 7 étapes</p>
                  <p><strong className="text-white">Sanctions :</strong> Amende BEGES portée à 50 000€ (récidive 100 000€)</p>
                  <p className="text-teal pt-2">Loi DDADUE 30 avr. 2025 : report 2 ans vagues 2 & 3</p>
                  <p className="text-teal">Stop-the-Clock adopté avril 2025 (Omnibus)</p>
                  <p className="text-dark font-bold mt-2 bg-mint inline-block px-3 py-1 rounded">Omnibus déc. 2025 : seuil relevé 1 000 sal. + 450M€ CA</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/10 pb-6">
                <span className="text-accent font-bold w-16 shrink-0">2026</span>
                <div className="space-y-2 flex-grow">
                  <p><strong className="text-white">CSRD vague 2 :</strong> 250 sal., 50M€ CA, 25M€ bilan</p>
                  <p><strong className="text-white">BEGES :</strong> annuel obligatoire pour entreprises CSRD</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/10 pb-6">
                <span className="text-accent font-bold w-16 shrink-0">2027</span>
                <div className="space-y-2 flex-grow">
                  <p><strong className="text-white">CSRD vague 3 :</strong> PME cotées</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                <span className="text-accent font-bold w-16 shrink-0">2028</span>
                <div className="space-y-2 flex-grow">
                  <p><strong className="text-white">Assurance :</strong> raisonnable CSRD obligatoire</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-6">
              <p className="font-outfit text-white">Ce qui change maintenant pour votre organisation.</p>
              <Link to="/contact" className="magnetic-button bg-gradient-accent text-dark w-full sm:w-auto text-center shrink-0">
                Vérifier ma conformité <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA ALREADY IN DESIGN BUT ADDING A WRAPPER FOR SMOOTHNESS */}
      <section className="bg-gradient-official py-24 px-6 text-center flex flex-col items-center justify-center">
        <h2 className="reveal font-playfair italic font-black text-4xl md:text-5xl text-dark mb-10 max-w-3xl leading-tight">
          "Votre stratégie bas-carbone commence par une conversation."
        </h2>
        <Link to="/contact" className="reveal magnetic-button bg-dark text-white hover:text-accent hover:shadow-2xl hover:shadow-dark/50 px-12 py-5 text-lg">
          Contactez-nous aujourd'hui
        </Link>
      </section>

    </div>
  );
};

export default Accueil;
