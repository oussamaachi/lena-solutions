import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Clock, ShieldCheck, ArrowRight, Phone } from 'lucide-react';
import LenaSymbol from '../components/LenaSymbol';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const containerRef = useRef(null);

  // ESG Simulator State
  const [esgStep, setEsgStep] = useState(0);
  const [esgAnswers, setEsgAnswers] = useState({});
  const [esgResult, setEsgResult] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.accent-line', { width: 0, duration: 1.5, ease: 'power3.inOut' });
      gsap.utils.toArray('.reveal').forEach((elem) => {
        gsap.from(elem, {
          y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: elem, start: 'top 85%' }
        });
      });
      gsap.to('.hero-watermark', { rotation: 360, duration: 250, repeat: -1, ease: 'linear' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const simulateurQuestions = [
    { id: 'q1', q: "Avez-vous réalisé un Bilan Carbone® ?", options: [{ l: "Oui, récent < 2 ans", score: 2 }, { l: "Oui, > 2 ans", score: 1 }, { l: "Non", score: 0 }, { l: "En cours", score: 1 }] },
    { id: 'q2', q: "Êtes-vous soumis à la CSRD ?", options: [{ l: "Oui, vague 1", score: 2 }, { l: "Oui, vague 2 (2027)", score: 1 }, { l: "Non / incertain", score: 0 }] },
    { id: 'q3', q: "Avez-vous une stratégie RSE formalisée ?", options: [{ l: "Oui, publiée", score: 2 }, { l: "En cours", score: 1 }, { l: "Non", score: 0 }] },
    { id: 'q4', q: "Avez-vous identifié vos financements transition ?", options: [{ l: "Oui", score: 2 }, { l: "Partiellement", score: 1 }, { l: "Non", score: 0 }] },
    { id: 'q5', q: "Vos équipes sont-elles sensibilisées aux enjeux climat ?", options: [{ l: "Largement", score: 2 }, { l: "Partiellement", score: 1 }, { l: "Pas encore", score: 0 }] }
  ];

  const handleAnswer = (score) => {
    const newAnswers = { ...esgAnswers, [esgStep]: score };
    setEsgAnswers(newAnswers);

    if (esgStep < simulateurQuestions.length - 1) {
      setEsgStep(esgStep + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (answers) => {
    const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
    let level, text, priorities, expertises;

    if (totalScore <= 3) {
      level = "Niveau Initial";
      text = "Votre démarche en est à ses débuts. Il est temps de structurer votre socle.";
      priorities = "Bilan Carbone à réaliser · Acculturation des équipes · Veille réglementaire";
      expertises = "Bilan Carbone + Sensibilisation";
    } else if (totalScore <= 7) {
      level = "Niveau Intermédiaire";
      text = "Vous avez initié de bonnes actions, le défi est désormais de passer à l'échelle stratégique.";
      priorities = "Actualisation BEGES · Trajectoire de réduction · Identification financements";
      expertises = "Stratégie Climat + Financement + Bilan Carbone";
    } else {
      level = "Niveau Avancé";
      text = "Votre maturité est excellente. Sécurisons votre conformité documentaire et valorisons vos acquis.";
      priorities = "Conformité CSRD précise · Label d'excellence · Stratégie Net-Zero opposable";
      expertises = "RSE & ESG + Stratégie Climat";
    }

    setEsgResult({ totalScore, level, text, priorities, expertises });
  };

  const fillScoreBar = (score) => {
    const blocks = [];
    for (let i = 0; i < 5; i++) {
      if (score / 2 > i) blocks.push('■');
      else blocks.push('□');
    }
    return blocks.join('');
  }

  return (
    <div ref={containerRef} className="bg-bg min-h-screen">
      {/* HERO */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center bg-dark text-center overflow-hidden">
        <div className="hero-watermark absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none z-0">
          <LenaSymbol size={600} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full translate-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-outfit font-extrabold text-white mb-6 leading-tight">
            Engager notre <br />accompagnement
          </h1>
          <div className="accent-line h-1 bg-gradient-accent rounded-full w-24 mx-auto mb-6"></div>
          <p className="text-xl font-sans text-white max-w-2xl mx-auto">
            Nous transformons vos contraintes réglementaires en moteur de croissance durable.
          </p>
        </div>
      </section>

      {/* CHANGER GRID 60/40 */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* FORMULAIRE (60%) */}
          <div className="lg:col-span-7 reveal flex flex-col gap-8">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-blue-light/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-official" />
              <h2 className="font-outfit font-bold text-2xl text-dark mb-8">Parlez-nous de vos enjeux</h2>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message envoyé.'); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs font-bold text-text-light mb-2">PRÉNOM & NOM *</label>
                    <input type="text" required className="w-full bg-bg border border-blue-light/20 rounded-xl px-4 py-3 focus:border-accent focus:outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs font-bold text-text-light mb-2">EMAIL PROFESSIONNEL *</label>
                    <input type="email" required placeholder="contact@lena-solutions.com" className="w-full bg-bg border border-blue-light/20 rounded-xl px-4 py-3 focus:border-accent focus:outline-none transition-colors" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs font-bold text-text-light mb-2">TÉLÉPHONE</label>
                    <input type="tel" className="w-full bg-bg border border-blue-light/20 rounded-xl px-4 py-3 focus:border-accent focus:outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs font-bold text-text-light mb-2">ORGANISATION / SOCIÉTÉ</label>
                    <input type="text" className="w-full bg-bg border border-blue-light/20 rounded-xl px-4 py-3 focus:border-accent focus:outline-none transition-colors" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs font-bold text-text-light mb-2">SECTEUR</label>
                    <select className="w-full bg-bg border border-blue-light/20 rounded-xl px-4 py-3 focus:border-accent focus:outline-none transition-colors appearance-none">
                      <option>Industrie</option>
                      <option>Tertiaire</option>
                      <option>Collectivité</option>
                      <option>Finance</option>
                      <option>Commerce</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-xs font-bold text-text-light mb-2">TAILLE</label>
                    <select className="w-full bg-bg border border-blue-light/20 rounded-xl px-4 py-3 focus:border-accent focus:outline-none transition-colors appearance-none">
                      <option>&lt; 250 sal.</option>
                      <option>250–500</option>
                      <option>500–1 000</option>
                      <option>&gt; 1 000</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs font-bold text-text-light mb-2">BESOIN PRINCIPAL</label>
                  <select className="w-full bg-bg border border-blue-light/20 rounded-xl px-4 py-3 focus:border-accent focus:outline-none transition-colors appearance-none">
                    <option>Stratégie Climat & Net Zéro</option>
                    <option>Bilan Carbone® / BEGES</option>
                    <option>Conformité CSRD / RSE</option>
                    <option>Performance Énergétique</option>
                    <option>Financement de Projets</option>
                    <option>Formation & Sensibilisation</option>
                    <option>Approche globale multi-expertises</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-xs font-bold text-text-light mb-2">CONTEXTE & ENJEUX</label>
                  <textarea rows="4" className="w-full bg-bg border border-blue-light/20 rounded-xl px-4 py-3 focus:border-accent focus:outline-none transition-colors resize-none"></textarea>
                </div>

                <div className="flex items-center gap-3">
                  <input type="checkbox" id="privacy" className="w-5 h-5 accent-accent" required />
                  <label htmlFor="privacy" className="text-sm text-text-light cursor-pointer">J'accepte la politique de confidentialité *</label>
                </div>

                <button type="submit" className="w-full magnetic-button bg-gradient-accent text-dark mt-4 shadow-xl">
                  Engager notre accompagnement <ArrowRight size={18} className="ml-2" />
                </button>
              </form>
            </div>
          </div>

          {/* INFOS (40%) */}
          <div className="lg:col-span-5 reveal flex flex-col gap-10">
            {/* Infos Contact */}
            <div className="bg-dark text-white p-8 md:p-10 rounded-3xl shadow-xl border-l-4 border-accent">
              <div className="flex items-center gap-3 mb-8">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-gradient-accent"></span>
                </span>
                <span className="font-mono text-sm tracking-widest text-white">DISPONIBLE POUR NOUVEAUX MANDATS</span>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="text-accent mt-1" size={24} />
                  <div>
                    <p className="font-mono text-xs text-white mb-1">NOUS ÉCRIRE</p>
                    <a href="mailto:contact@lena-solutions.com" className="text-lg hover:text-accent transition-colors">contact@lena-solutions.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-accent mt-1" size={24} />
                  <div>
                    <p className="font-mono text-xs text-white mb-1">NOUS APPELER</p>
                    <a href="tel:+33620784557" className="text-lg hover:text-accent transition-colors">+33 620784557</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-accent mt-1" size={24} />
                  <div>
                    <p className="font-mono text-xs text-white mb-1">RÉACTIVITÉ</p>
                    <p className="text-lg">Réponse garantie sous 48h</p>
                    <p className="text-white text-sm mt-1">Premier échange d'évaluation gratuit</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <ShieldCheck className="text-accent mt-1" size={24} />
                  <div>
                    <p className="font-mono text-xs text-white mb-1">CONFIDENTIALITÉ</p>
                    <p className="text-lg">Accompagnement exclusif</p>
                    <p className="text-white text-sm mt-1">Protection totale de vos données stratégiques.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* SIMULATEUR ESG */}
            <div className="bg-bg-alt p-8 md:p-10 rounded-3xl border border-blue-light/20 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 max-w-xs opacity-5 pointer-events-none translate-x-1/4 -translate-y-1/4">
                <LenaSymbol size={250} />
              </div>
              <h3 className="font-outfit font-bold text-2xl text-primary mb-2">Simulateur de Maturité ESG</h3>
              <p className="text-sm text-text-light mb-8">Évaluez l'avancement de votre organisation en 5 questions rapides.</p>

              {!esgResult ? (
                <div>
                  <div className="mb-6 flex justify-between items-center text-xs font-mono font-bold text-accent">
                    <span>QUESTION {esgStep + 1} / 5</span>
                    {/* Progress bar */}
                    <div className="flex gap-1">
                      {[0, 1, 2, 3, 4].map(i => <div key={i} className={`h-1.5 w-6 rounded-full ${i <= esgStep ? 'bg-accent' : 'bg-white'}`}></div>)}
                    </div>
                  </div>

                  <p className="font-outfit font-bold text-lg text-dark mb-6 leading-tight min-h-[50px]">{simulateurQuestions[esgStep].q}</p>

                  <div className="space-y-3">
                    {simulateurQuestions[esgStep].options.map((opt, i) => (
                      <button key={i} onClick={() => handleAnswer(opt.score)} className="w-full text-left bg-white border border-blue-light/30 px-6 py-4 rounded-xl hover:border-accent hover:bg-white hover:shadow-md transition-all group flex justify-between items-center">
                        <span className="text-dark font-medium group-hover:text-primary transition-colors">{opt.l}</span>
                        <ArrowRight size={16} className="text-white group-hover:text-accent transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="animate-in fade-in duration-500 bg-white p-6 rounded-2xl shadow-inner text-center md:text-left">
                  <p className="font-mono text-accent text-3xl mb-2 tracking-widest leading-none">
                    <span className="opacity-40">[</span>{fillScoreBar(esgResult.totalScore)}<span className="opacity-40">]</span>
                  </p>
                  <p className="font-outfit font-bold text-2xl text-dark mb-4">{esgResult.level}</p>
                  <p className="text-sm text-text mb-6">{esgResult.text}</p>

                  <div className="space-y-4 text-sm mb-6 pb-6 border-b border-blue-light/10">
                    <div>
                      <strong className="block text-primary font-mono text-xs mb-1">PRIORITÉS IDENTIFIÉES :</strong>
                      <span className="text-dark">{esgResult.priorities}</span>
                    </div>
                    <div>
                      <strong className="block text-primary font-mono text-xs mb-1">EXPERTISES RECOMMANDÉES :</strong>
                      <span className="text-dark">{esgResult.expertises}</span>
                    </div>
                  </div>

                  <button onClick={() => { setEsgStep(0); setEsgResult(null); setEsgAnswers({}); }} className="text-accent hover:text-primary font-bold text-sm w-full font-mono">
                    [ REFAIRE LE TEST ]
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
