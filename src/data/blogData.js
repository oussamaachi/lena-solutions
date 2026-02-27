const blogArticles = [
    {
        id: 1,
        slug: 'csrd-omnibus-2025',
        title: 'CSRD Omnibus : ce qui change vraiment pour les entreprises',
        heroImage: '/images/blog/csrd-omnibus.png',
        desc: 'Accord Omnibus déc. 2025 : seuil rehaussé à 1 000 sal. + 450M€ CA. 80% d\'entreprises exemptées. Loi DDADUE avril 2025 : report de 2 ans des vagues 2 & 3.',
        date: 'Fév. 2026',
        read: '7 min',
        tag: 'Réglementation',
        author: 'LENA SOLUTIONS',
        sections: [
            {
                type: 'intro',
                content: 'Le paysage du reporting de durabilité a été profondément transformé par l\'adoption de la directive Omnibus en décembre 2025. Ce texte, accompagné en France par la loi DDADUE du 30 avril 2025, redéfinit les contours de la CSRD et offre un calendrier révisé aux entreprises. Tour d\'horizon des changements concrets.'
            },
            {
                type: 'heading',
                content: 'Les nouveaux seuils : 80% d\'entreprises exemptées'
            },
            {
                type: 'paragraph',
                content: 'La directive Omnibus relève drastiquement les critères d\'éligibilité à la CSRD. Désormais, seules les entreprises dépassant simultanément 1 000 salariés et 450 millions d\'euros de chiffre d\'affaires net sont soumises au reporting obligatoire. Résultat : environ 80% des entreprises initialement concernées sortent du périmètre.'
            },
            {
                type: 'callout',
                variant: 'warning',
                content: 'Les PME cotées sont définitivement exclues du dispositif CSRD. Cependant, elles restent indirectement impactées par les demandes d\'information de leurs donneurs d\'ordres, banques et acheteurs publics.'
            },
            {
                type: 'heading',
                content: 'Le calendrier révisé : « Stop the Clock »'
            },
            {
                type: 'list',
                items: [
                    'Vague 1 (ex-NFRD, > 500 sal.) : publication effectuée en 2025 sur l\'exercice 2024 — pas de changement.',
                    'Vague 2 (> 250 sal., grandes non cotées) : reporting reporté à 2028, sur l\'exercice 2027.',
                    'Vague 3 (PME cotées) : reportée à 2029, sur l\'exercice 2028.',
                    'Entreprises hors UE (> 450M€ CA en UE) : calendrier aligné sur la vague 2.'
                ]
            },
            {
                type: 'heading',
                content: 'Simplification des normes ESRS'
            },
            {
                type: 'paragraph',
                content: 'L\'EFRAG a soumis ses recommandations de simplification le 3 décembre 2025. Le nombre de datapoints obligatoires passe de 1 100 à environ 400 (réduction de 61%), les datapoints volontaires sont supprimés, et l\'analyse de double matérialité est allégée. La Commission européenne devrait adopter les ESRS révisés par acte délégué d\'ici mi-2026.'
            },
            {
                type: 'callout',
                variant: 'info',
                content: 'La norme VSME (Voluntary SME Standard) est désormais disponible pour les PME non soumises à la CSRD mais souhaitant structurer leur reporting volontaire.'
            },
            {
                type: 'heading',
                content: 'Ce que cela implique pour votre entreprise'
            },
            {
                type: 'paragraph',
                content: 'Si vous êtes en-dessous des nouveaux seuils, vous n\'êtes plus légalement tenues de publier un rapport CSRD. Mais attention : les investisseurs, les donneurs d\'ordres et les banques continuent d\'exiger des données ESG structurées. Nous recommandons de maintenir une démarche de reporting volontaire via la VSME, qui servira de socle crédible face au marché.'
            },
            {
                type: 'paragraph',
                content: 'Pour les entreprises toujours dans le périmètre (vagues 1 et 2), le calendrier révisé offre un répit bienvenu — mais il ne faut pas confondre report et annulation. La préparation doit se poursuivre, notamment sur la collecte des données Scope 3 et la structuration de l\'analyse de double matérialité.'
            }
        ]
    },
    {
        id: 2,
        slug: 'double-materialite-csrd',
        title: 'Double matérialité CSRD : comment réaliser votre analyse pas à pas',
        heroImage: '/images/blog/double-materialite.png',
        desc: 'Fondement ESRS 1, standard obligatoire. Matérialité financière + impact. 4 étapes clés : cartographie, hiérarchisation, consultation, validation.',
        date: 'Jan. 2026',
        read: '8 min',
        tag: 'Méthodologie',
        author: 'LENA SOLUTIONS',
        sections: [
            {
                type: 'intro',
                content: 'L\'analyse de double matérialité est le pilier fondateur du reporting CSRD. Contrairement à la matérialité financière simple (utilisée par la TCFD ou l\'ISSB), la double matérialité exige d\'évaluer à la fois l\'impact de l\'environnement sur l\'entreprise ET l\'impact de l\'entreprise sur l\'environnement et la société. Voici notre méthodologie éprouvée en 4 étapes.'
            },
            {
                type: 'heading',
                content: 'Étape 1 — Cartographie des enjeux IRO'
            },
            {
                type: 'paragraph',
                content: 'La première phase consiste à identifier l\'ensemble des Impacts, Risques et Opportunités (IRO) pertinents pour votre organisation. On s\'appuie sur la liste des thèmes ESRS (E1 à S4, G1), le contexte sectoriel, la chaîne de valeur amont/aval, et les attentes des parties prenantes. Le résultat est une longue liste de 40 à 80 enjeux potentiels.'
            },
            {
                type: 'heading',
                content: 'Étape 2 — Hiérarchisation et scoring'
            },
            {
                type: 'paragraph',
                content: 'Chaque enjeu est évalué selon deux axes : sa matérialité financière (probabilité × amplitude de l\'impact financier sur l\'entreprise) et sa matérialité d\'impact (gravité × irréversibilité × étendue de l\'impact de l\'entreprise sur l\'environnement/société). Les enjeux se positionnent sur une matrice 2D. Ceux qui dépassent les seuils définis sont considérés comme « matériels ».'
            },
            {
                type: 'callout',
                variant: 'warning',
                content: 'Erreur fréquente : confondre la double matérialité CSRD avec la matérialité simple de la TCFD. La CSRD exige les deux perspectives (outside-in ET inside-out), là où la TCFD ne regarde que l\'impact financier sur l\'entreprise.'
            },
            {
                type: 'heading',
                content: 'Étape 3 — Consultation des parties prenantes'
            },
            {
                type: 'paragraph',
                content: 'L\'ESRS 1 impose d\'impliquer les parties prenantes affectées (salariés, communautés, fournisseurs) dans le processus de matérialité. Concrètement : entretiens qualitatifs, enquêtes quantitatives par panel, et ateliers de co-construction. La diversité des points de vue renforce la robustesse de l\'analyse et réduit les risques d\'audit.'
            },
            {
                type: 'heading',
                content: 'Étape 4 — Validation et documentation'
            },
            {
                type: 'paragraph',
                content: 'Le résultat final — la matrice de double matérialité validée — doit être approuvé par la gouvernance (Conseil d\'administration ou Comité ESG). La documentation doit tracer les hypothèses, les sources de données, les seuils retenus et la méthodologie de scoring. C\'est cette documentation que l\'auditeur examinera en premier.'
            },
            {
                type: 'list',
                items: [
                    'Documenter les seuils de matérialité retenus et leur justification.',
                    'Conserver la trace des consultations de parties prenantes.',
                    'Archiver les sources de données (rapports sectoriels, études de marché).',
                    'Prévoir une revue annuelle de l\'analyse pour intégrer les évolutions.'
                ]
            },
            {
                type: 'paragraph',
                content: 'En 2026, avec la simplification Omnibus, l\'analyse de double matérialité est allégée mais reste obligatoire. L\'EFRAG recommande désormais une approche proportionnée au secteur et à la taille de l\'entreprise. Chez LENA SOLUTIONS, nous accompagnons nos clients de la cartographie initiale à la validation finale, en structurant un livrable directement auditable.'
            }
        ]
    },
    {
        id: 3,
        slug: 'beges-2025-conformite',
        title: 'BEGES 2025 : seulement 31% de conformité — comprendre et agir',
        heroImage: '/images/blog/beges-conformite.png',
        desc: 'Art. L.229-25 Code envir. (> 500 sal.). Bilan Carbone® V9 à 7 étapes. Sanction : 50 000€ (x5 vs ancienne). Aides conditionnées au BEGES.',
        date: 'Jan. 2026',
        read: '6 min',
        tag: 'Mesure',
        author: 'LENA SOLUTIONS',
        sections: [
            {
                type: 'intro',
                content: 'Le Bilan d\'Émissions de Gaz à Effet de Serre (BEGES) est une obligation légale pour toute entreprise de plus de 500 salariés en France (250 en Outre-mer). Pourtant, début 2026, le taux de conformité ne dépasse pas 31%. Avec des amendes multipliées par cinq depuis la loi Industrie Verte de 2023, l\'inaction n\'est plus une option.'
            },
            {
                type: 'heading',
                content: 'Le cadre juridique renforcé'
            },
            {
                type: 'paragraph',
                content: 'L\'article L.229-25 du Code de l\'environnement impose la réalisation d\'un BEGES tous les 4 ans pour les entreprises (3 ans pour les collectivités). Le périmètre couvre les scopes 1, 2 et 3 (émissions significatives). Les résultats doivent être publiés sur la plateforme de l\'ADEME.'
            },
            {
                type: 'callout',
                variant: 'danger',
                content: 'Sanctions : 50 000€ d\'amende pour non-réalisation ou non-publication du BEGES. 100 000€ en cas de récidive. Le non-respect entraîne également l\'exclusion des aides publiques à la transition écologique et des marchés publics.'
            },
            {
                type: 'heading',
                content: 'Bilan Carbone® V9 : la nouvelle méthodologie'
            },
            {
                type: 'paragraph',
                content: 'Publiée en juillet 2024 et opérationnelle depuis janvier 2025, la version 9 de la méthodologie Bilan Carbone® de l\'ABC (Association pour la transition Bas Carbone) structure le bilan en 7 étapes et introduit 3 niveaux de maturité (Initial, Standard, Avancé). Ce n\'est plus un simple exercice comptable : c\'est un processus complet de transition bas-carbone.'
            },
            {
                type: 'list',
                items: [
                    'Étape 1 : Cadrage et périmètre (organisationnel + opérationnel)',
                    'Étape 2 : Collecte des données d\'activité',
                    'Étape 3 : Calcul des émissions et estimation des incertitudes',
                    'Étape 4 : Analyse des résultats et identification des postes majeurs',
                    'Étape 5 : Définition de la trajectoire de réduction',
                    'Étape 6 : Construction du plan d\'action',
                    'Étape 7 : Suivi, pilotage et itération'
                ]
            },
            {
                type: 'heading',
                content: 'Pourquoi agir maintenant ?'
            },
            {
                type: 'paragraph',
                content: 'Au-delà de l\'obligation légale, le BEGES conditionne l\'accès à un nombre croissant de dispositifs d\'aide. Le Diag Décarbon\'Action, financé à 40% par Bpifrance, exige un BEGES à jour. Les CEE (6e période, 2026-2030) et le Fonds Chaleur ADEME demandent également des données carbone structurées. En somme, pas de BEGES, pas de financement.'
            },
            {
                type: 'paragraph',
                content: 'LENA SOLUTIONS réalise votre BEGES réglementaire V9 de A à Z : cadrage, collecte automatisée des données, calcul certifié, plan de transition et publication sur la plateforme ADEME. Durée moyenne : 6 à 8 semaines.'
            }
        ]
    },
    {
        id: 4,
        slug: 'sbti-net-zero-2',
        title: 'SBTi Net-Zero Standard 2.0 : ce qui change pour les entreprises',
        heroImage: '/images/blog/sbti-netzero.png',
        desc: 'Version finale attendue au printemps 2026. Scope 3 renforcé, catégorisation des entreprises, et nouveau cadre de responsabilité carbone.',
        date: 'Fév. 2026',
        read: '7 min',
        tag: 'Stratégie',
        author: 'LENA SOLUTIONS',
        sections: [
            {
                type: 'intro',
                content: 'Après deux phases de consultation publique (mars et novembre 2025), le SBTi Corporate Net-Zero Standard 2.0 approche de sa version finale, attendue au printemps 2026. Ce nouveau standard redéfinit en profondeur la manière dont les entreprises doivent fixer et atteindre leurs objectifs climatiques. Décryptage des principaux changements.'
            },
            {
                type: 'heading',
                content: 'Un calendrier clair'
            },
            {
                type: 'list',
                items: [
                    'Printemps 2026 : publication de la version finale du SBTi Net-Zero Standard 2.0.',
                    '2026-2027 : période de transition, les entreprises peuvent choisir entre v1.3 et v2.0.',
                    '1er janvier 2028 : le Standard 2.0 devient obligatoire pour tout nouvel engagement SBTi.',
                    'Les objectifs validés sous v1.3 restent valides 5 ans ou jusqu\'à fin 2030.'
                ]
            },
            {
                type: 'heading',
                content: 'Catégorisation des entreprises'
            },
            {
                type: 'paragraph',
                content: 'Le nouveau standard introduit deux catégories. La Catégorie A regroupe les grandes entreprises et celles des pays à hauts revenus, soumises aux exigences les plus strictes. La Catégorie B concerne les PME et les entreprises des pays en développement, avec des critères adaptés. Cette flexibilité vise à rendre le SBTi accessible à une plus grande diversité d\'acteurs.'
            },
            {
                type: 'heading',
                content: 'Scope 3 : une approche par matérialité'
            },
            {
                type: 'paragraph',
                content: 'Plutôt qu\'un pourcentage fixe de couverture, le Standard 2.0 exige désormais que les entreprises se concentrent sur les sources d\'émissions Scope 3 les plus pertinentes. Tous les objectifs — y compris Scope 3 — doivent être alignés sur une trajectoire 1,5°C. Les certificats de compensation et les émissions évitées restent exclus des objectifs de réduction SBTi.'
            },
            {
                type: 'callout',
                variant: 'info',
                content: 'Nouveau concept : l\'Ongoing Emissions Responsibility (OER). À partir de 2035, les entreprises devront progressivement « prendre en charge » leurs émissions résiduelles via des crédits de retrait carbone certifiés, pour atteindre 100% de couverture d\'ici 2050.'
            },
            {
                type: 'heading',
                content: 'Validation en trois étapes'
            },
            {
                type: 'paragraph',
                content: 'Le processus de validation passe à trois étapes : Entry Check (admissibilité), Initial Validation (vérification des objectifs et du plan de transition), et Renewal Validation (réévaluation périodique). Les entreprises de Catégorie A devront obtenir une assurance tierce limitée sur leur inventaire GES.'
            },
            {
                type: 'paragraph',
                content: 'Chez LENA SOLUTIONS, nous accompagnons les entreprises dans la définition de leurs trajectoires Net-Zero SBTi, du diagnostic carbone initial à la soumission du dossier de validation. Plus de 10 000 entreprises sont déjà engagées dans le réseau SBTi à travers le monde — n\'attendez pas 2028 pour prendre de l\'avance.'
            }
        ]
    },
    {
        id: 5,
        slug: 'financer-transition-2026',
        title: 'Financer sa transition : panorama complet des aides 2026',
        heroImage: '/images/blog/financement.png',
        desc: 'CEE 6e période, Fonds Chaleur ADEME, France 2030, Diag Décarbon\'Action… Toutes les aides disponibles et comment les cumuler.',
        date: 'Jan. 2026',
        read: '9 min',
        tag: 'Financement',
        author: 'LENA SOLUTIONS',
        sections: [
            {
                type: 'intro',
                content: 'Décarboner coûte cher. Mais les dispositifs de financement n\'ont jamais été aussi nombreux ni aussi généreux qu\'en 2026. Encore faut-il les connaître, respecter les règles d\'éligibilité — et surtout déposer les dossiers AVANT de signer vos devis. Voici notre guide actualisé des principales aides disponibles.'
            },
            {
                type: 'heading',
                content: 'CEE 6e période (2026-2030) : les grandes nouveautés'
            },
            {
                type: 'paragraph',
                content: 'La 6e période des Certificats d\'Économies d\'Énergie a débuté le 1er janvier 2026 et s\'étend jusqu\'au 31 décembre 2030. L\'objectif annuel bondit à 1 050 TWh cumac, soit une hausse de 35% par rapport à la 5e période. La part précarité est fixée à 280 TWh cumac/an.'
            },
            {
                type: 'list',
                items: [
                    'Fin des gestes isolés : priorité à la rénovation globale.',
                    'Bonifications renforcées pour la récupération de chaleur fatale (PAC, stockage).',
                    'Pénalités doublées : 30 €/MWhc pour les obligés hors quota.',
                    'Contrôles renforcés : plus de postes à la DGEC, indépendance des organismes d\'inspection.',
                    'Seuils de franchise abaissés : plus d\'acteurs soumis à l\'obligation.'
                ]
            },
            {
                type: 'callout',
                variant: 'danger',
                content: 'RÈGLE D\'OR : la demande de CEE doit être déposée AVANT toute signature de devis ou commencement de travaux. Le non-respect de cette règle entraîne l\'inéligibilité totale du dossier.'
            },
            {
                type: 'heading',
                content: 'Fonds Chaleur ADEME'
            },
            {
                type: 'paragraph',
                content: 'Le Fonds Chaleur finance jusqu\'à 45% des projets de chaleur renouvelable : biomasse, géothermie, solaire thermique, réseaux de chaleur. Les dossiers sont instruits par les directions régionales de l\'ADEME, avec des appels à projets réguliers tout au long de l\'année.'
            },
            {
                type: 'heading',
                content: 'Diag Décarbon\'Action'
            },
            {
                type: 'paragraph',
                content: 'Ce dispositif, co-financé à 40% par Bpifrance et l\'ADEME, permet aux PME et ETI de réaliser un Bilan Carbone accompagné d\'un plan de transition, sur une durée de 6 à 8 mois. Condition : avoir un BEGES réglementaire à jour.'
            },
            {
                type: 'heading',
                content: 'France 2030 et guichets européens'
            },
            {
                type: 'paragraph',
                content: 'France 2030 continue de financer les projets de décarbonation industrielle, hydrogène vert et énergies renouvelables. Pour les projets d\'envergure, les guichets européens LIFE, Horizon Europe et le Fonds Innovation restent accessibles. Les financements sont cumulables avec les CEE et les aides régionales (FEDER), sous réserve de ne pas dépasser les plafonds d\'intensité.'
            },
            {
                type: 'paragraph',
                content: 'LENA SOLUTIONS vous accompagne dans l\'ingénierie financière complète : identification des dispositifs éligibles, montage des dossiers, respect des calendriers et optimisation des cumuls. Nous sécurisons en moyenne 200 000€ d\'aides par projet industriel.'
            }
        ]
    },
    {
        id: 6,
        slug: 'cbam-mecanisme-carbone-frontieres',
        title: 'CBAM : le mécanisme carbone aux frontières entre en vigueur',
        heroImage: '/images/blog/cbam-frontieres.png',
        desc: 'Depuis janvier 2026, l\'UE taxe le carbone importé. Ciment, acier, aluminium, engrais, électricité, hydrogène : ce que les importateurs doivent savoir.',
        date: 'Fév. 2026',
        read: '7 min',
        tag: 'Réglementation',
        author: 'LENA SOLUTIONS',
        sections: [
            {
                type: 'intro',
                content: 'Le CBAM (Carbon Border Adjustment Mechanism), ou Mécanisme d\'Ajustement Carbone aux Frontières, est pleinement opérationnel depuis le 1er janvier 2026. Après deux ans de phase transitoire de reporting (2023-2025), les importateurs doivent désormais acheter des certificats CBAM correspondant aux émissions intégrées dans leurs produits importés. C\'est un changement majeur pour les chaînes d\'approvisionnement internationales.'
            },
            {
                type: 'heading',
                content: 'Quels secteurs sont concernés ?'
            },
            {
                type: 'list',
                items: [
                    'Ciment',
                    'Fer et acier',
                    'Aluminium',
                    'Engrais azotés',
                    'Électricité',
                    'Hydrogène'
                ]
            },
            {
                type: 'paragraph',
                content: 'Ces secteurs représentent environ la moitié des émissions industrielles de l\'UE. Une extension à d\'autres produits (chimie, pétrole brut) est envisagée d\'ici 2030.'
            },
            {
                type: 'heading',
                content: 'Les obligations des importateurs en 2026'
            },
            {
                type: 'list',
                items: [
                    'Obtenir le statut de « déclarant CBAM autorisé » avant toute importation.',
                    'Collecter les données d\'émissions primaires vérifiées auprès de chaque fournisseur hors-UE.',
                    'Acheter des certificats CBAM au prix du marché carbone européen (SEQE).',
                    'Détenir un stock minimum de certificats (80% des besoins estimés) chaque trimestre.',
                    'Déposer une déclaration annuelle — la première (sur 2026) est due avant le 31 mai 2027.'
                ]
            },
            {
                type: 'callout',
                variant: 'warning',
                content: 'Les valeurs par défaut (estimations) ne sont plus acceptées depuis 2026. Seules les données d\'émissions primaires vérifiées sont admises. Les importateurs qui ne coopèrent pas avec leurs fournisseurs pour obtenir ces données s\'exposent à des surcoûts significatifs.'
            },
            {
                type: 'heading',
                content: 'Impact financier et stratégique'
            },
            {
                type: 'paragraph',
                content: 'Le coût du CBAM dépend du prix du carbone européen (autour de 70-80 €/tCO2 début 2026), du volume importé et de l\'intensité carbone des produits. Pour certains importateurs d\'acier ou d\'aluminium, le surcoût peut représenter 5 à 15% du prix d\'achat. C\'est un signal prix puissant qui encourage la décarbonation des fournisseurs et le relocalisation des approvisionnements.'
            },
            {
                type: 'paragraph',
                content: 'LENA SOLUTIONS accompagne les industriels dans le diagnostic CBAM : cartographie des importations concernées, collecte des données fournisseurs, calcul des émissions intégrées et optimisation de la stratégie d\'approvisionnement pour minimiser l\'exposition.'
            }
        ]
    },
    {
        id: 7,
        slug: 'decret-tertiaire-operat-2026',
        title: 'Décret Tertiaire & OPERAT : guide complet 2026',
        heroImage: '/images/blog/decret-tertiaire.png',
        desc: 'Échéance 30 sept. 2026 pour les données 2025. Objectifs -40% d\'ici 2030. Sanctions : 7 500€ + Name & Shame. Mode d\'emploi.',
        date: 'Jan. 2026',
        read: '8 min',
        tag: 'Énergie',
        author: 'LENA SOLUTIONS',
        sections: [
            {
                type: 'intro',
                content: 'Le Décret Tertiaire (ou Dispositif Éco Énergie Tertiaire – DEET) impose une réduction progressive des consommations énergétiques des bâtiments tertiaires de plus de 1 000 m². Avec l\'échéance du 30 septembre 2026 pour les déclarations 2025 et la fin de la période transitoire, il devient urgent de structurer sa conformité.'
            },
            {
                type: 'heading',
                content: 'Les objectifs chiffrés'
            },
            {
                type: 'list',
                items: [
                    '-40% d\'ici 2030 (par rapport à l\'année de référence 2010-2020)',
                    '-50% d\'ici 2040',
                    '-60% d\'ici 2050'
                ]
            },
            {
                type: 'paragraph',
                content: 'Il s\'agit d\'une obligation de résultat : l\'entreprise est libre de choisir ses moyens (sobriété, efficacité énergétique, rénovation, pilotage des installations). L\'année de référence peut être choisie entre 2010 et 2020.'
            },
            {
                type: 'heading',
                content: 'Échéances 2026'
            },
            {
                type: 'list',
                items: [
                    '30 septembre 2026 : date limite pour déclarer les consommations 2025 sur OPERAT.',
                    '30 septembre 2026 : date butoir pour les dossiers de modulation technique.',
                    'Juillet 2026 : fin de la période transitoire pour l\'affichage de l\'attestation annuelle.'
                ]
            },
            {
                type: 'heading',
                content: 'La plateforme OPERAT'
            },
            {
                type: 'paragraph',
                content: 'OPERAT (Observatoire de la Performance Énergétique, de la Rénovation et des Actions du Tertiaire) est la plateforme numérique de l\'ADEME où chaque assujetti doit déclarer annuellement ses consommations. La déclaration couvre : électricité, chauffage, climatisation, eau chaude sanitaire, équipements et recharge de véhicules électriques.'
            },
            {
                type: 'callout',
                variant: 'danger',
                content: 'Sanctions : mise en demeure, puis publication de la non-conformité (Name & Shame) sur un site de l\'État. Amendes : jusqu\'à 7 500€ par bâtiment pour les personnes morales, cumulables pour chaque site en infraction.'
            },
            {
                type: 'heading',
                content: 'Comment se mettre en conformité ?'
            },
            {
                type: 'paragraph',
                content: 'La démarche commence par l\'identification du parc immobilier concerné, la collecte des factures énergétiques, le choix de l\'année de référence, la déclaration sur OPERAT et la mise en place d\'un plan d\'action « performance énergétique ». Les leviers principaux : GTB/GTC (gestion technique du bâtiment), LED, CVC optimisée, isolation, et sensibilisation des occupants.'
            },
            {
                type: 'paragraph',
                content: 'LENA SOLUTIONS accompagne les gestionnaires de parc tertiaire dans la mise en conformité complète : audit énergétique, déclaration OPERAT, plan de performance et demande de modulation si nécessaire.'
            }
        ]
    },
    {
        id: 8,
        slug: 'scope-3-supply-chain',
        title: 'Scope 3 & Supply Chain : cartographier l\'invisible',
        heroImage: '/images/blog/scope3-supply.png',
        desc: 'Jusqu\'à 90% de l\'empreinte carbone. CBAM en vigueur. SNBC 3 et PPE 3. Stratégies d\'engagement fournisseurs et outils de mesure.',
        date: 'Déc. 2025',
        read: '8 min',
        tag: 'Mesure',
        author: 'LENA SOLUTIONS',
        sections: [
            {
                type: 'intro',
                content: 'Pour la majorité des entreprises, les émissions de Scope 3 — celles de la chaîne de valeur amont et aval — représentent entre 70% et 90% de l\'empreinte carbone totale. Pourtant, ce sont les plus difficiles à mesurer et à réduire. En 2026, entre le CBAM, le BEGES obligatoire et le SBTi 2.0, le Scope 3 passe du « nice to have » au « must have ».'
            },
            {
                type: 'heading',
                content: 'Le cadre réglementaire en 2026'
            },
            {
                type: 'list',
                items: [
                    'BEGES : Scope 3 obligatoire pour les entreprises de plus de 500 salariés depuis 2023.',
                    'CBAM : depuis janvier 2026, tarification carbone sur les importations UE (ciment, acier, alu, engrais, électricité, H2).',
                    'SNBC 3 et PPE 3 : trajectoire nationale de réduction des GES jusqu\'en 2050, fixant le cadre des obligations sectorielles.',
                    'SBTi 2.0 : Scope 3 aligné 1,5°C obligatoire pour les sources d\'émissions les plus pertinentes.'
                ]
            },
            {
                type: 'heading',
                content: 'Les défis de la mesure Scope 3'
            },
            {
                type: 'paragraph',
                content: 'La complexité du Scope 3 tient à trois facteurs : la multiplicité des acteurs (fournisseurs de rang 1, 2, 3…), la faible qualité des données disponibles (souvent des ratios monétaires plutôt que des données physiques), et la réticence de certains fournisseurs à partager leurs informations d\'émissions.'
            },
            {
                type: 'heading',
                content: '5 leviers d\'action concrets'
            },
            {
                type: 'list',
                items: [
                    '1. Cartographier les hotspots : identifier les 20% de fournisseurs/postes qui représentent 80% des émissions Scope 3.',
                    '2. Engager les fournisseurs stratégiques : co-construire des plans de décarbonation avec vos top-20 fournisseurs.',
                    '3. Intégrer un critère carbone dans vos appels d\'offres (pondération 10-20% du scoring).',
                    '4. Optimiser la logistique : mutualisation des flux, report modal (route → rail/fluvial), véhicules bas-carbone.',
                    '5. Passer des facteurs d\'émission monétaires aux données primaires fournisseurs pour améliorer la précision.'
                ]
            },
            {
                type: 'callout',
                variant: 'info',
                content: 'En 2026, la décarbonation du Scope 3 est devenue un avantage concurrentiel. Les donneurs d\'ordres privilégient les fournisseurs capables de fournir des données carbone fiables et de démontrer une trajectoire de réduction.'
            },
            {
                type: 'paragraph',
                content: 'LENA SOLUTIONS vous accompagne dans la cartographie complète de votre Scope 3, l\'engagement structuré de vos fournisseurs et la construction d\'une stratégie de décarbonation pragmatique et mesurable.'
            }
        ]
    },
    {
        id: 9,
        slug: 'fresques-climat-entreprise',
        title: 'Fresques du Climat en entreprise : retour d\'expérience et bonnes pratiques',
        heroImage: '/images/blog/fresque-climat.png',
        desc: 'Basé sur le GIEC, 3 heures d\'intelligence collective. Formation d\'animateurs internes, déploiement massif et lien avec la stratégie RSE.',
        date: 'Nov. 2025',
        read: '5 min',
        tag: 'Formation',
        author: 'LENA SOLUTIONS',
        sections: [
            {
                type: 'intro',
                content: 'La Fresque du Climat est devenue l\'outil de référence pour sensibiliser les collaborateurs aux enjeux climatiques. En 3 heures, cet atelier collaboratif basé sur les données du GIEC permet à n\'importe quelle équipe de comprendre les mécanismes du changement climatique et d\'identifier les leviers d\'action. Mais comment transformer une simple sensibilisation en moteur de transformation durable ?'
            },
            {
                type: 'heading',
                content: 'Le format en détail'
            },
            {
                type: 'paragraph',
                content: 'L\'atelier réunit 6 à 8 participants autour d\'un jeu de 42 cartes représentant les composantes du système climatique. Les participants relient les cartes entre elles pour reconstituer les chaînes de cause à effet : activité humaine → émissions → réchauffement → impacts. La phase créative finale débouche sur des engagements individuels et collectifs.'
            },
            {
                type: 'heading',
                content: 'Déploiement en entreprise : 3 modèles'
            },
            {
                type: 'list',
                items: [
                    'Animation ponctuelle : un prestataire externe organise 1 à 5 ateliers pour des équipes ciblées (CoDir, managers, équipe projet).',
                    'Formation d\'animateurs internes : 1 journée de formation pour créer un réseau de « fresqueurs » capables d\'animer de façon autonome et récurrente.',
                    'Déploiement massif : combinaison des deux approches pour toucher l\'ensemble des collaborateurs en 3 à 6 mois.'
                ]
            },
            {
                type: 'heading',
                content: 'Au-delà de la sensibilisation'
            },
            {
                type: 'paragraph',
                content: 'La vraie valeur de la Fresque réside dans ce qui se passe après. Les meilleures pratiques que nous observons : enchaîner avec un atelier « 2 tonnes » pour fixer des objectifs personnels, créer des groupes de travail thématiques (mobilité, achats, énergie), et intégrer les engagements dans les objectifs RSE de l\'entreprise.'
            },
            {
                type: 'callout',
                variant: 'info',
                content: 'Il existe aussi des variantes sectorielles : Fresque de la Biodiversité, Fresque du Numérique, Fresque de l\'Économie Circulaire. Ces ateliers complémentaires permettent d\'approfondir des thématiques spécifiques à votre secteur.'
            },
            {
                type: 'heading',
                content: 'Notre offre de formation'
            },
            {
                type: 'paragraph',
                content: 'LENA SOLUTIONS propose l\'animation de Fresques du Climat sur site, la formation de vos animateurs internes, et le déploiement de parcours de sensibilisation intégrés à votre stratégie RSE. Nos animateurs sont certifiés par l\'association La Fresque du Climat et disposent d\'une expertise complémentaire en stratégie bas-carbone.'
            }
        ]
    },
    {
        id: 10,
        slug: 'taxonomie-verte-europeenne',
        title: 'Taxonomie verte européenne : accéder aux financements durables',
        heroImage: '/images/blog/taxonomie-verte.png',
        desc: 'Reporting obligatoire dès 2026 sur les 6 objectifs environnementaux. Critères DNSH, alignement CA/CapEx/OpEx et nouvelles simplifications.',
        date: 'Fév. 2026',
        read: '7 min',
        tag: 'Conformité',
        author: 'LENA SOLUTIONS',
        sections: [
            {
                type: 'intro',
                content: 'La Taxonomie verte de l\'Union européenne est le système de classification qui définit quelles activités économiques peuvent être considérées comme « durables ». Depuis le 1er janvier 2026, les grandes entreprises doivent publier un reporting complet sur l\'alignement de leurs activités avec les six objectifs environnementaux. C\'est la clé d\'accès aux financements verts.'
            },
            {
                type: 'heading',
                content: 'Les 6 objectifs environnementaux'
            },
            {
                type: 'list',
                items: [
                    '1. Atténuation du changement climatique',
                    '2. Adaptation au changement climatique',
                    '3. Utilisation durable des ressources aquatiques et marines',
                    '4. Transition vers une économie circulaire',
                    '5. Prévention et contrôle de la pollution',
                    '6. Protection de la biodiversité et des écosystèmes'
                ]
            },
            {
                type: 'heading',
                content: 'Les critères d\'alignement'
            },
            {
                type: 'paragraph',
                content: 'Une activité est « alignée » si elle contribue substantiellement à au moins un objectif, respecte le principe DNSH (Do No Significant Harm) pour les cinq autres, et respecte les garanties minimales sociales (conventions OIT, droits de l\'Homme). L\'entreprise doit mesurer et publier la part de son chiffre d\'affaires, CapEx et OpEx alignée.'
            },
            {
                type: 'heading',
                content: 'Nouveautés 2026'
            },
            {
                type: 'paragraph',
                content: 'Le « Simplification Delegated Act », entré en vigueur en janvier 2026, introduit un seuil de matérialité permettant d\'exclure les activités non significatives de l\'évaluation détaillée. Les modèles de reporting sont simplifiés et les critères DNSH affinés, notamment pour la pollution. Les institutions financières bénéficient d\'un délai supplémentaire jusqu\'à fin 2027 pour les modèles détaillés.'
            },
            {
                type: 'callout',
                variant: 'info',
                content: 'Être « aligné Taxonomie » n\'est pas qu\'un exercice de conformité : c\'est un signal fort envoyé aux investisseurs et aux banques. Les entreprises alignées bénéficient de conditions de financement plus favorables (Green Bonds, prêts verts, fonds ESG).'
            },
            {
                type: 'heading',
                content: 'Comment améliorer votre taux d\'alignement ?'
            },
            {
                type: 'paragraph',
                content: 'La démarche commence par un screening de toutes vos activités, suivi d\'une analyse d\'éligibilité (l\'activité est-elle couverte par les actes délégués ?), puis d\'une analyse d\'alignement (critères techniques de contribution substantielle + DNSH). Les résultats alimentent directement le rapport CSRD.'
            },
            {
                type: 'paragraph',
                content: 'LENA SOLUTIONS accompagne ses clients dans le screening Taxonomie, l\'analyse d\'alignement et la maximisation du taux d\'alignement CA/CapEx/OpEx, en identifiant les investissements et projets qui permettent de basculer des activités « éligibles mais non alignées » vers un alignement complet.'
            }
        ]
    }
];

export default blogArticles;
