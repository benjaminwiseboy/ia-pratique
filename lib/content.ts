// =============================================================================
//  Contenu du diagnostic — 9 profils × 3 douleurs = 27 modèles de résultats.
//  Les modèles 1_1, 4_2 et 8_3 reprennent le cahier des charges à l'identique.
//  Les 24 autres ont été rédigés dans le même style et la même structure.
// =============================================================================

// URL de l'appel à l'action final (à personnaliser une fois le bootcamp en ligne).
export const BOOTCAMP_CTA_URL = "#";

export type Tool = { name: string; desc: string };
export type Lever = { title: string; desc: string };

export type ResultTemplate = {
  /** Titre du diagnostic (avec emoji) */
  diagnosticTitle: string;
  /** Paragraphes du diagnostic */
  diagnostic: string[];
  /** Titre du "Quick Win" */
  quickWinTitle: string;
  /** Intro avant le prompt */
  quickWinIntro: string;
  /** Le prompt expert prêt à copier-coller */
  prompt: string;
  /** Une idée d'automatisation concrète (le cran au-dessus du prompt) */
  automationIdea: string;
  /** Outils recommandés */
  tools: Tool[];
  /** 3 autres leviers (teasers) */
  otherLevers: Lever[];
  /** Titre du bloc bootcamp */
  bootcampTitle: string;
  /** Paragraphes du bloc bootcamp */
  bootcamp: string[];
  /** Libellé du bouton CTA */
  ctaLabel: string;
};

export type Pain = {
  id: string;
  label: string;
  description: string;
  result: ResultTemplate;
};

export type Profile = {
  id: string;
  emoji: string;
  label: string;
  /** Intitulé de la question 2.x propre à ce profil */
  question: string;
  pains: Pain[];
};

export const MATURITY_OPTIONS = [
  { id: "MAT_1", label: "Je n'ai jamais vraiment essayé" },
  { id: "MAT_2", label: "J'ai testé pour m'amuser, mais pas dans mon travail" },
  {
    id: "MAT_3",
    label: "Je l'utilise un peu, mais je sais que je sous-exploite son potentiel",
  },
] as const;

export const MAGIC_WAND_QUESTION =
  "Si une baguette magique pouvait automatiser une seule tâche répétitive dans votre travail demain, quelle serait-elle ?";

export const EMAIL_QUESTION =
  "Renseignez une adresse e-mail valide pour accéder à votre diagnostic personnalisé";

// -----------------------------------------------------------------------------

export const PROFILES: Profile[] = [
  // ===========================================================================
  // PROFIL 1 — 💼 Dirigeant / Manager
  // ===========================================================================
  {
    id: "ID_PRO_1",
    emoji: "💼",
    label: "Dirigeant / Manager",
    question:
      "En tant que Dirigeant / Manager, quel est votre plus grand défi quotidien ?",
    pains: [
      {
        id: "ID_PAIN_1_1",
        label: "Le suivi des réunions & la coordination",
        description:
          "Passer trop de temps à rédiger des comptes-rendus et à relancer l'équipe sur les plans d'action.",
        result: {
          diagnosticTitle:
            "📊 Votre Diagnostic : La « Réunionite » et la surcharge administrative",
          diagnostic: [
            "En tant que manager ou dirigeant, votre véritable valeur ajoutée réside dans la stratégie, l'écoute de vos équipes et la prise de décisions importantes. Pourtant, vous passez une partie substantielle de vos semaines à réaliser des tâches de secrétariat : synthétiser ce qui s'est dit en réunion, lister les actions de chacun et envoyer des e-mails de suivi.",
            "L'IA peut absorber **jusqu'à 80% de cette charge mentale administrative** en transformant vos discussions orales brutes en plans d'action structurés en moins de 30 secondes.",
          ],
          quickWinTitle: '🔥 Votre Quick Win : Le prompt "Zéro Note de Réunion"',
          quickWinIntro:
            "Ne perdez plus de temps à rédiger de longs comptes-rendus. Aujourd'hui, vous pouvez utiliser un outil pour enregistrer et transcrire votre réunion (comme l'application Dictaphone gratuite de votre téléphone, Zoom, Teams, ou des outils comme Otter/Fireflies), puis donner cette transcription brute à l'IA. Voici le prompt exact à copier-coller dans ChatGPT (GPT-4o) ou Claude (Sonnet) pour obtenir un compte-rendu impeccable :",
          automationIdea:
            "Reliez votre visio (Zoom/Teams) à Make ou n8n : dès qu'une réunion se termine, la transcription part dans l'IA et le compte-rendu, les tâches et les relances atterrissent seuls dans votre Notion, votre Trello et sur Slack — sans un seul copier-coller.",
          prompt: `Agis en tant que Chef de Projet Executive Senior et Secrétaire de Séance d'élite.
Je vais te fournir la transcription brute d'une réunion d'équipe.
Ton objectif est de nettoyer ce chaos pour en faire un compte-rendu clair et actionnable.

Rédige le document selon la structure suivante :
1. **Résumé exécutif** : Un paragraphe de 3 phrases maximum sur l'objectif et l'issue de la réunion.
2. **Décisions clés** : Une liste à puces des décisions qui ont été validées lors des échanges.
3. **Plan d'action (Qui fait Quoi pour Quand)** : Un tableau avec 3 colonnes : Tâche | Responsable | Date limite. Si le responsable ou la date n'est pas explicite dans le texte, écris "[À clarifier par le manager]".
4. **Prochaine étape** : L'ordre du jour suggéré pour notre prochaine réunion d'équipe.

Voici la transcription brute :
[Collez votre texte ou votre transcription brute ici]`,
          tools: [
            {
              name: "Pour transcrire",
              desc: "L'application gratuite MacWhisper (sur Mac), Whisper Memos (sur mobile), ou les outils de transcription automatiques de Zoom / MS Teams.",
            },
            {
              name: "Pour analyser",
              desc: "Claude (Sonnet) d'Anthropic. C'est actuellement l'IA la plus subtile pour capter l'ironie, les sous-entendus et le ton d'une conversation humaine complexe.",
            },
            {
              name: "Fireflies.ai",
              desc: "Rejoint vos réunions, les transcrit et déclenche des workflows automatiques (compte-rendu, actions à suivre) sans intervention de votre part.",
            },
            {
              name: "Krisp",
              desc: "Réduit le bruit ambiant pendant vos appels et en génère un résumé avec les points d'action en direct.",
            },
          ],
          otherLevers: [
            {
              title: "La prise de décision stratégique",
              desc: "Faites analyser des rapports de marché ou financiers de 100 pages par l'IA pour n'en extraire que les 3 chiffres clés et les risques majeurs en 1 clic.",
            },
            {
              title: "La création de présentations (Pitching)",
              desc: "Ne partez plus d'une feuille blanche pour vos slides. L'IA peut structurer le storytelling complet de vos réunions stratégiques.",
            },
            {
              title: "La marque employeur & RH",
              desc: "Rédigez des fiches de poste attractives et personnalisées à partir de simples consignes vocales.",
            },
            {
              title: "La délégation claire",
              desc: "Transformez une idée floue en brief de mission précis pour un collaborateur, avec objectifs et critères de réussite.",
            },
            {
              title: "La gestion des e-mails",
              desc: "Faites trier, résumer et pré-rédiger les réponses à votre boîte de réception surchargée.",
            },
            {
              title: "Le suivi des objectifs (OKR)",
              desc: "Transformez vos comptes-rendus en mise à jour de l'avancement de vos objectifs trimestriels.",
            },
          ],
          bootcampTitle:
            "🚀 Dirigeants : Automatisez votre management avec notre Bootcamp",
          bootcamp: [
            "Savoir copier-coller un prompt sur internet est une excellente première étape. Cependant, pour que l'IA change fondamentalement votre quotidien, elle doit s'intégrer de manière invisible et automatisée dans vos flux de travail récurrents.",
            "Notre Bootcamp IA Pratique repose sur une promesse simple et rigoureuse : **1 Objectif clair en entrant ➔ 1 Système opérationnel et maîtrisé en sortant.** Si vous choisissez le suivi de réunions comme objectif, nous bâtirons pas à pas, avec vous, le système complet : dès qu'une réunion se termine, l'IA génère le compte-rendu en arrière-plan, l'envoie sur votre Slack/Teams, et met à jour automatiquement les tâches sur votre Notion ou Trello sans que vous n'ayez besoin de copier-coller quoi que ce soit.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_1_2",
        label: "La prise de décision & la veille",
        description:
          "Devoir assimiler des rapports financiers, des contrats ou des données de marché complexes pour décider vite.",
        result: {
          diagnosticTitle:
            "📊 Votre Diagnostic : La surcharge informationnelle du décideur",
          diagnostic: [
            "En tant que dirigeant, votre plus grande ressource n'est pas le temps, mais votre attention. Or, chaque semaine, elle est diluée par des dizaines de pages de rapports, de contrats, d'études de marché et de tableaux de bord qu'il faut lire, recouper et interpréter avant de trancher — souvent dans l'urgence.",
            "L'IA agit ici comme un **analyste junior disponible 24h/24** : elle digère des centaines de pages en quelques secondes pour en extraire l'essentiel, les signaux faibles et les risques, vous laissant faire ce que vous seul savez faire — décider.",
          ],
          quickWinTitle: '🔥 Votre Quick Win : Le prompt "Analyste Stratégique"',
          quickWinIntro:
            "Ne lisez plus un rapport de la première à la dernière ligne. Collez le texte (ou uploadez le PDF) dans Claude ou ChatGPT et laissez l'IA faire le premier tri décisionnel avec ce prompt :",
          automationIdea:
            "Programmez un agent de veille (Make + Perplexity) qui, chaque lundi matin, compile l'actualité de votre secteur et vos indicateurs clés dans une note de synthèse d'une page, déposée directement dans votre boîte mail.",
          prompt: `Agis en tant qu'Analyste Stratégique senior au service d'un comité de direction.
Je vais te fournir un document (rapport, étude de marché, contrat ou note financière).
Ta mission est de me faire gagner 45 minutes de lecture.

Produis une note de synthèse décisionnelle structurée ainsi :
1. **L'essentiel en 3 phrases** : de quoi parle ce document et pourquoi il compte pour ma décision.
2. **Les 3 chiffres / faits clés** à retenir absolument.
3. **Les risques et angles morts** : ce qui n'est pas dit, ou ce qui pourrait mal tourner.
4. **Les 2 questions critiques** que je devrais poser avant de valider.
5. **Ta recommandation** : si tu devais trancher, que ferais-tu et pourquoi (en 3 lignes) ?

Reste factuel, signale toute incertitude, et ne conclus jamais au-delà de ce que le texte permet.

Voici le document :
[Collez le contenu ici]`,
          tools: [
            {
              name: "Claude (Sonnet)",
              desc: "Le meilleur pour analyser de longs documents nuancés (contrats, rapports) grâce à sa large fenêtre de contexte et sa rigueur.",
            },
            {
              name: "NotebookLM (Google)",
              desc: "Gratuit : uploadez plusieurs rapports et interrogez-les comme une base de connaissances, avec citation des sources pour éviter les hallucinations.",
            },
            {
              name: "Microsoft Copilot",
              desc: "Intégré à Office : synthèse de documents volumineux, analyses ad hoc dans Excel et rédaction de rapports stratégiques.",
            },
            {
              name: "Perplexity AI",
              desc: "Recherche et veille avec citation systématique de sources fiables — pour décider sur des bases vérifiables.",
            },
          ],
          otherLevers: [
            {
              title: "La veille concurrentielle automatisée",
              desc: "Faites résumer chaque semaine les actualités de vos concurrents ou de votre secteur en une note d'une page.",
            },
            {
              title: "L'analyse de contrats",
              desc: "Demandez à l'IA de repérer les clauses à risque, les engagements cachés et les échéances dans un contrat de 40 pages.",
            },
            {
              title: "La préparation de comité",
              desc: "Transformez des données brutes en une note de décision claire, avec scénarios et recommandations, prête pour votre board.",
            },
            {
              title: "Le décryptage de tableaux",
              desc: "Collez un tableau de chiffres complexe et obtenez son interprétation en langage clair, tendances et anomalies incluses.",
            },
            {
              title: "La préparation de négociation",
              desc: "Anticipez les arguments et objections de l'autre partie avant un entretien ou une négociation difficile.",
            },
            {
              title: "La revue de presse quotidienne",
              desc: "Recevez chaque matin une revue de presse ciblée sur vos concurrents et votre marché, en 5 points.",
            },
          ],
          bootcampTitle:
            "🚀 Dirigeants : Transformez la donnée en décision avec notre Bootcamp",
          bootcamp: [
            "Utiliser un prompt ponctuel est utile, mais la vraie bascule survient quand l'analyse devient un réflexe systématisé plutôt qu'une corvée manuelle.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons ensemble votre « assistant décisionnel » : un système qui ingère automatiquement vos rapports récurrents, vous en livre une synthèse formatée à votre goût, et alimente vos tableaux de bord, sans copier-coller.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_1_3",
        label: "La communication interne & le leadership",
        description:
          "Préparer des présentations stratégiques, animer des réunions importantes ou synthétiser les feedbacks.",
        result: {
          diagnosticTitle:
            "📊 Votre Diagnostic : La communication qui épuise avant même d'être dite",
          diagnostic: [
            "Un bon leader passe son temps à traduire : traduire une vision en présentation percutante, une décision difficile en message rassurant, une masse de feedbacks contradictoires en cap clair. Ce travail de mise en forme et de storytelling est invisible mais dévore vos soirées.",
            "L'IA devient votre **plume et votre coach de communication** : elle structure vos idées en récits convaincants, ajuste le ton selon l'audience et vous prépare aux questions difficiles, pour que vous montiez sur scène (réelle ou virtuelle) avec une longueur d'avance.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Architecte de Discours"',
          quickWinIntro:
            "Ne partez plus d'une page blanche pour vos prises de parole importantes. Donnez vos idées en vrac à l'IA et laissez-la construire le squelette narratif :",
          automationIdea:
            "Connectez votre formulaire de feedback interne à l'IA : chaque réponse est automatiquement classée par thème et compilée dans un tableau de bord des ressentis de l'équipe, prêt avant votre prochaine réunion.",
          prompt: `Agis en tant que Coach en prise de parole et Speechwriter de dirigeants.
Je dois préparer une communication interne importante.

Contexte : [Décrivez la situation, ex : annoncer une réorganisation / présenter les résultats trimestriels]
Audience : [ex : mes 40 collaborateurs, plutôt inquiets]
Objectif : [ex : rassurer et remobiliser autour d'un cap clair]
Mes idées en vrac : [Collez vos notes brutes ici]

Fournis-moi :
1. **Un fil narratif en 3 temps** (accroche → message central → appel à l'action).
2. **La formulation des 2 phrases clés** que mon audience doit retenir.
3. **Les 3 objections ou craintes probables** de l'audience, avec une réponse honnête et humaine pour chacune.
4. **Une phrase d'ouverture forte** et **une phrase de clôture mémorable**.

Ton : sincère, direct, sans langue de bois corporate.`,
          tools: [
            {
              name: "Claude (Sonnet)",
              desc: "Idéal pour le ton juste et nuancé d'une communication humaine et sensible.",
            },
            {
              name: "Gamma ou Tome",
              desc: "Générez une présentation entière (slides + design) à partir de votre trame de discours en quelques minutes.",
            },
            {
              name: "Microsoft Copilot",
              desc: "Transforme vos notes en présentations PowerPoint et vos idées en rapports, directement dans vos outils Office.",
            },
          ],
          otherLevers: [
            {
              title: "La synthèse de feedbacks",
              desc: "Collez 50 réponses à un sondage interne et obtenez les 5 grands thèmes, les points de tension et les verbatims marquants.",
            },
            {
              title: "L'animation de réunion",
              desc: "Faites générer un déroulé minuté, des questions d'ouverture et des exercices pour rendre vos réunions vivantes.",
            },
            {
              title: "Les messages difficiles",
              desc: "Faites relire et adoucir (ou muscler) un e-mail sensible avant de l'envoyer à toute l'équipe.",
            },
            {
              title: "L'animation de réunion",
              desc: "Obtenez un déroulé minuté et des questions d'ouverture pour animer vos réunions importantes.",
            },
            {
              title: "La culture d'équipe",
              desc: "Rédigez vos valeurs, chartes ou messages internes pour ancrer une culture claire et partagée.",
            },
            {
              title: "L'entraînement à la prise de parole",
              desc: "Répétez un discours important en faisant jouer à l'IA le rôle d'un public exigeant qui vous questionne.",
            },
          ],
          bootcampTitle:
            "🚀 Dirigeants : Incarnez un leadership augmenté avec notre Bootcamp",
          bootcamp: [
            "Un prompt vous aide pour une prise de parole. Un système vous aide pour toutes les autres.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous créons votre « studio de communication » personnel : un assistant qui connaît votre ton, vos valeurs et votre entreprise, capable de transformer une idée en présentation, en message d'équipe ou en discours en quelques minutes.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
    ],
  },

  // ===========================================================================
  // PROFIL 2 — 🖥️ Informatique et Tech (IT)
  // ===========================================================================
  {
    id: "ID_PRO_2",
    emoji: "🖥️",
    label: "Informatique et Tech (IT)",
    question:
      "En tant que professionnel de l'IT, qu'est-ce qui pèse le plus sur votre quotidien ?",
    pains: [
      {
        id: "ID_PAIN_2_1",
        label: "Le débogage et le code répétitif",
        description:
          "Perdre du temps à chercher l'origine d'une erreur ou à écrire du code standard sans valeur ajoutée.",
        result: {
          diagnosticTitle:
            "💻 Votre Diagnostic : Le temps perdu sur le code à faible valeur",
          diagnostic: [
            "Vous n'êtes pas payé pour écrire du boilerplate ou traquer une virgule manquante pendant deux heures. Votre valeur, c'est l'architecture, la résolution de problèmes complexes et les bonnes décisions techniques. Pourtant, une part énorme de votre journée part dans du code répétitif et du débogage fastidieux.",
            "L'IA est aujourd'hui un **pair-programmeur infatigable** : elle génère le code standard, explique une stack trace obscure et propose des correctifs en quelques secondes, pour que vous restiez concentré sur les vrais défis.",
          ],
          quickWinTitle: '🔥 Votre Quick Win : Le prompt "Rubber Duck augmenté"',
          quickWinIntro:
            "Quand un bug vous résiste, ne restez pas seul face à votre écran. Décrivez le problème et collez l'erreur à l'IA avec ce prompt de débogage méthodique :",
          automationIdea:
            "Ajoutez une action IA à votre pipeline CI : à chaque pull request, un agent analyse le diff, repère les bugs potentiels et propose des correctifs en commentaire, avant même la revue humaine.",
          prompt: `Agis en tant qu'ingénieur logiciel senior qui fait une revue de code bienveillante mais rigoureuse.
Je suis bloqué sur un bug. Aide-moi à raisonner, ne te contente pas de cracher du code.

Langage / stack : [ex : Python 3.11 / FastAPI]
Comportement attendu : [ce que le code devrait faire]
Comportement observé : [ce qui se passe réellement]
Message d'erreur / stack trace :
[Collez l'erreur ici]

Le code concerné :
[Collez le code ici]

Procède ainsi :
1. Explique en clair ce que dit réellement l'erreur.
2. Liste les 3 causes les plus probables, de la plus probable à la moins probable.
3. Pour la cause n°1, propose un correctif minimal et explique POURQUOI il fonctionne.
4. Suggère une vérification simple pour confirmer le diagnostic avant que je modifie quoi que ce soit.`,
          tools: [
            {
              name: "GitHub Copilot / Cursor",
              desc: "L'autocomplétion et le chat intégrés à l'éditeur : le code répétitif s'écrit presque tout seul, en contexte de votre projet.",
            },
            {
              name: "Claude (Sonnet) / ChatGPT",
              desc: "Excellents pour le raisonnement de débogage, l'explication d'erreurs complexes et le refactoring guidé.",
            },
            {
              name: "Replit AI",
              desc: "Environnement de dev avec IA intégrée pour prototyper, corriger et exécuter du code sans configuration.",
            },
          ],
          otherLevers: [
            {
              title: "L'écriture de tests",
              desc: "Générez automatiquement des tests unitaires couvrant les cas limites de vos fonctions.",
            },
            {
              title: "La traduction de langage",
              desc: "Convertissez un script d'un langage à un autre (ex : bash → Python) en respectant les idiomes cibles.",
            },
            {
              title: "Le refactoring",
              desc: "Faites proposer une version plus lisible et performante d'une fonction, avec explication des changements.",
            },
            {
              title: "Les expressions régulières",
              desc: "Décrivez ce que vous cherchez et obtenez la regex exacte, expliquée et accompagnée de cas de test.",
            },
            {
              title: "L'exploration de code",
              desc: "Faites expliquer une base de code inconnue ou une librairie tierce pour prendre la main beaucoup plus vite.",
            },
            {
              title: "La revue de sécurité",
              desc: "Faites relire une fonction pour détecter les failles de sécurité et les mauvaises pratiques courantes.",
            },
          ],
          bootcampTitle:
            "🚀 IT : Intégrez l'IA dans votre workflow de dev avec notre Bootcamp",
          bootcamp: [
            "Coller du code dans un chat, c'est bien. L'intégrer proprement à votre pipeline, c'est un multiplicateur de productivité.",
            "Notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — vous aide à câbler l'IA à votre vrai environnement : génération de code contextuelle, revue automatisée de PR, ou agent qui documente et teste votre code au fil de l'eau.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_2_2",
        label: "La rédaction de la documentation",
        description:
          "Devoir documenter le code, créer des guides techniques ou des rapports d'architecture.",
        result: {
          diagnosticTitle:
            "💻 Votre Diagnostic : La documentation, cette dette qu'on ne rembourse jamais",
          diagnostic: [
            "Tout le monde veut de la doc, personne ne veut l'écrire. Documenter du code, rédiger un guide d'installation ou une note d'architecture est une tâche indispensable mais ingrate, systématiquement repoussée — jusqu'à ce que l'absence de doc coûte des heures à toute l'équipe.",
            "L'IA transforme cette corvée en formalité : à partir de votre code ou de quelques notes, elle produit une **documentation claire, structurée et à jour** que vous n'avez plus qu'à relire.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Documentation depuis le code"',
          quickWinIntro:
            "Ne rédigez plus votre doc à la main. Donnez votre code à l'IA et laissez-la produire une première version propre avec ce prompt :",
          automationIdea:
            "Branchez un workflow sur votre dépôt Git : à chaque merge sur la branche principale, la documentation du module modifié est régénérée et publiée automatiquement, pour qu'elle ne prenne plus jamais de retard.",
          prompt: `Agis en tant que Technical Writer expérimenté travaillant avec une équipe d'ingénieurs.
Je vais te fournir du code. Génère une documentation claire, destinée à un développeur qui découvre ce module.

Produis :
1. **Vue d'ensemble** : à quoi sert ce module, en 2-3 phrases.
2. **Fonctions / classes publiques** : pour chacune, sa signature, ce qu'elle fait, ses paramètres, sa valeur de retour et les erreurs possibles.
3. **Exemple d'utilisation** : un extrait de code minimal et fonctionnel.
4. **Points d'attention** : effets de bord, prérequis, ou pièges à connaître.

Utilise un format Markdown propre. Si un comportement n'est pas clair d'après le code, signale-le par "[À confirmer]" plutôt que d'inventer.

Voici le code :
[Collez le code ici]`,
          tools: [
            {
              name: "Claude (Sonnet)",
              desc: "Excellent pour produire une prose technique claire et fidèle au code, sans broder.",
            },
            {
              name: "Mintlify / Swimm",
              desc: "Des outils dédiés qui génèrent et maintiennent la documentation directement depuis votre base de code.",
            },
          ],
          otherLevers: [
            {
              title: "Les messages de commit et PR",
              desc: "Générez des descriptions de pull request claires à partir du diff de votre code.",
            },
            {
              title: "Les schémas d'architecture",
              desc: "Décrivez votre système et obtenez un diagramme Mermaid prêt à coller dans votre README.",
            },
            {
              title: "Les guides d'onboarding",
              desc: "Transformez vos notes éparses en un guide de démarrage pour les nouveaux développeurs.",
            },
            {
              title: "Les notes de version",
              desc: "Générez des changelogs clairs à partir de vos commits pour informer vos utilisateurs à chaque release.",
            },
            {
              title: "La documentation d'API",
              desc: "Produisez une référence d'API complète (endpoints, paramètres, exemples) directement à partir de votre code.",
            },
            {
              title: "Les plans de migration",
              desc: "Faites documenter et planifier la migration d'une techno ou d'une version à une autre, étape par étape.",
            },
          ],
          bootcampTitle:
            "🚀 IT : Ne laissez plus jamais votre doc prendre du retard",
          bootcamp: [
            "Générer une doc une fois est simple. La garder synchronisée avec le code qui évolue, c'est un système.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons un pipeline où votre documentation se met à jour automatiquement à chaque changement significatif, pour qu'elle cesse enfin d'être une dette.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_2_3",
        label: "Le tri et la gestion des tickets",
        description:
          "Catégoriser, prioriser et répondre manuellement aux demandes répétitives du support.",
        result: {
          diagnosticTitle:
            "💻 Votre Diagnostic : La file de tickets qui ne désemplit jamais",
          diagnostic: [
            "Catégoriser, prioriser, router et répondre aux mêmes demandes encore et encore : le support technique est un flux constant qui fragmente votre concentration et vous empêche d'avancer sur le fond.",
            "L'IA excelle précisément là-dessus : **classer, résumer et pré-rédiger** des réponses. Elle peut absorber le premier niveau de tri et vous préparer 80% de la réponse, pour que vous ne fassiez plus que valider.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Tri et réponse de tickets"',
          quickWinIntro:
            "Copiez le contenu d'un ticket entrant et laissez l'IA le qualifier et amorcer la réponse avec ce prompt :",
          automationIdea:
            "Reliez votre outil de support à n8n : chaque ticket entrant est automatiquement catégorisé, priorisé, routé vers la bonne personne et accompagné d'un brouillon de réponse — vous n'avez plus qu'à valider.",
          prompt: `Agis en tant qu'ingénieur support N2 rigoureux et pédagogue.
Je vais te coller un ticket de support brut (parfois mal rédigé par l'utilisateur).

Fais ce qui suit :
1. **Catégorie** : classe le ticket (Bug / Demande d'évolution / Question d'usage / Incident / Autre).
2. **Priorité suggérée** : P1 à P4, avec une justification en une phrase.
3. **Résumé technique** : reformule le problème réel en 2 phrases claires pour un développeur.
4. **Informations manquantes** : liste ce qu'il faut demander à l'utilisateur si le ticket est incomplet.
5. **Brouillon de réponse** : un message courtois, clair et actionnable à envoyer à l'utilisateur.

Voici le ticket :
[Collez le ticket ici]`,
          tools: [
            {
              name: "Claude / ChatGPT",
              desc: "Parfaits pour classer, résumer et rédiger des réponses claires à partir de tickets bruts.",
            },
            {
              name: "Zendesk AI / Intercom Fin",
              desc: "Des assistants IA intégrés à votre outil de support qui suggèrent catégorie et réponse automatiquement.",
            },
            {
              name: "n8n / Zapier",
              desc: "Automatisez le routage et les réponses de premier niveau en reliant votre ticketing à vos autres apps (n8n est auto-hébergeable pour garder la main sur vos données).",
            },
            {
              name: "Dynatrace",
              desc: "Surveillance IA (AIOps) qui détecte les anomalies système en amont — moins d'incidents, donc moins de tickets.",
            },
          ],
          otherLevers: [
            {
              title: "La base de connaissances",
              desc: "Transformez les tickets récurrents en articles d'aide clairs pour réduire le volume à la source.",
            },
            {
              title: "L'analyse de tendances",
              desc: "Faites résumer 100 tickets du mois pour identifier les 3 problèmes qui reviennent le plus.",
            },
            {
              title: "La traduction instantanée",
              desc: "Répondez à un utilisateur international dans sa langue sans effort, avec le bon ton.",
            },
            {
              title: "Les rapports post-mortem",
              desc: "Transformez le fil d'un incident en rapport structuré, avec causes racines et actions correctives.",
            },
            {
              title: "La priorisation intelligente",
              desc: "Faites regrouper et prioriser une file de tickets par thème et par urgence en un instant.",
            },
            {
              title: "La détection de doublons",
              desc: "Repérez et regroupez automatiquement les tickets qui signalent le même problème sous-jacent.",
            },
          ],
          bootcampTitle:
            "🚀 IT : Désengorgez votre support avec un agent sur mesure",
          bootcamp: [
            "Répondre plus vite est bien. Faire en sorte que le premier niveau se traite quasiment seul est un changement d'échelle.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons un agent connecté à votre outil de ticketing et à votre base de connaissances : il trie, priorise et pré-rédige, vous laissant seulement valider les cas complexes.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
    ],
  },

  // ===========================================================================
  // PROFIL 3 — 🧑‍🏫 Enseignant / Formateur
  // ===========================================================================
  {
    id: "ID_PRO_3",
    emoji: "🧑‍🏫",
    label: "Enseignant / Formateur",
    question:
      "En tant qu'Enseignant / Formateur, quelle est votre tâche la plus chronophage ?",
    pains: [
      {
        id: "ID_PAIN_3_1",
        label: "La correction et les appréciations",
        description:
          "Passer des heures sur les copies et essayer de trouver des commentaires personnalisés et constructifs.",
        result: {
          diagnosticTitle:
            "🍎 Votre Diagnostic : Le mur des copies à corriger",
          diagnostic: [
            "Corriger est essentiel, mais c'est aussi le trou noir de votre temps : des heures penché sur des copies, à chercher des commentaires à la fois justes, personnalisés et encourageants — souvent le soir et le week-end.",
            "L'IA ne corrige pas à votre place (le jugement pédagogique reste le vôtre), mais elle devient votre **assistant de correction** : elle vous aide à formuler des appréciations constructives, à repérer les erreurs types et à gagner un temps considérable sur la partie mécanique.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Appréciations constructives"',
          quickWinIntro:
            "Ne cherchez plus vos mots pour chaque copie. Donnez à l'IA la grille et quelques observations, et laissez-la formuler des retours personnalisés :",
          automationIdea:
            "Créez un flux où vous déposez vos copies scannées dans un dossier : l'IA en extrait le texte, applique votre grille et vous rend un tableau de notes avec des appréciations pré-rédigées à relire.",
          prompt: `Agis en tant qu'enseignant expérimenté et bienveillant, expert en feedback pédagogique constructif.
Je te fournis les critères d'évaluation et mes observations brutes sur le travail d'un élève.
Rédige une appréciation personnalisée et motivante.

Niveau / matière : [ex : Terminale, dissertation de philosophie]
Critères attendus : [ex : problématisation, argumentation, exemples, langue]
Mes observations brutes : [ex : bonne intro, mais argument 2 confus, pas d'exemple concret, belle langue]

Produis une appréciation qui :
1. Commence par un point fort réel et précis (pas de flatterie vague).
2. Identifie 1 à 2 axes de progrès formulés de façon actionnable ("la prochaine fois, essaie de...").
3. Se termine par un encouragement sincère.
Ton : exigeant mais bienveillant, à la 2e personne. Longueur : 4-5 phrases.`,
          tools: [
            {
              name: "Claude (Sonnet)",
              desc: "Le plus nuancé et humain pour formuler des retours pédagogiques justes et encourageants.",
            },
            {
              name: "ChatGPT",
              desc: "Très efficace pour générer rapidement plusieurs variantes d'appréciations à ajuster.",
            },
            {
              name: "NotebookLM (Google)",
              desc: "Gratuit : déposez vos grilles et corrigés types comme référence, l'IA s'appuie dessus pour des retours cohérents, sourcés et sans invention.",
            },
            {
              name: "Examino",
              desc: "Correction automatisée de copies manuscrites et numériques pour accélérer vos paquets de copies.",
            },
            {
              name: "Gradescope AI",
              desc: "Uniformise et fiabilise la notation sur de gros volumes, avec un feedback réutilisable d'une copie à l'autre.",
            },
          ],
          otherLevers: [
            {
              title: "Les grilles d'évaluation",
              desc: "Générez une grille critériée détaillée pour n'importe quel devoir en quelques secondes.",
            },
            {
              title: "Le repérage d'erreurs types",
              desc: "Faites analyser un lot de copies pour identifier les incompréhensions collectives à retravailler en classe.",
            },
            {
              title: "Les corrigés modèles",
              desc: "Obtenez un corrigé type détaillé et pédagogique à distribuer aux élèves.",
            },
            {
              title: "Les commentaires dictés",
              desc: "Dictez vos remarques à l'oral après une copie, l'IA les met en forme en appréciation propre et structurée.",
            },
            {
              title: "Le suivi individuel",
              desc: "Générez une synthèse de progression par élève à partir de vos notes accumulées sur l'année.",
            },
            {
              title: "Le bilan de classe",
              desc: "Générez une synthèse des forces et fragilités de toute la classe à partir d'un lot de copies.",
            },
          ],
          bootcampTitle:
            "🚀 Enseignants : Récupérez vos soirées avec notre Bootcamp",
          bootcamp: [
            "Un prompt vous aide pour une pile de copies. Un système vous libère durablement.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre assistant de correction personnalisé, calé sur vos grilles et votre ton, pour transformer des heures de correction en une session de validation rapide.",
          ],
          ctaLabel:
            "Découvrir la méthode enseignante et réserver ma place au Bootcamp",
        },
      },
      {
        id: "ID_PAIN_3_2",
        label: "La création de supports et d'exercices",
        description:
          "Trouver de nouvelles idées de cours, générer des quiz variés ou des évaluations.",
        result: {
          diagnosticTitle:
            "🍎 Votre Diagnostic : La fabrique de supports sans fin",
          diagnostic: [
            "Chaque séquence demande de nouveaux supports : exercices variés, quiz, études de cas, évaluations. Repartir de zéro à chaque fois, chercher des exemples pertinents et décliner les niveaux de difficulté est un travail invisible qui engloutit vos préparations.",
            "L'IA est une **fabrique d'exercices infatigable** : à partir d'un objectif pédagogique, elle génère instantanément quiz, exercices gradués et études de cas que vous n'avez plus qu'à sélectionner et affiner.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Générateur d\'exercices gradués"',
          quickWinIntro:
            "Ne cherchez plus vos exercices dispersés dans dix manuels. Décrivez votre objectif et laissez l'IA produire un jeu d'exercices calibré :",
          automationIdea:
            "Automatisez la génération : à partir d'une simple ligne dans un tableur (notion + niveau), un scénario produit le cours, le quiz et l'évaluation correspondants, prêts à imprimer.",
          prompt: `Agis en tant que concepteur pédagogique expert.
Crée un jeu d'exercices sur le thème suivant, pour ce niveau.

Matière / niveau : [ex : Mathématiques, 4e]
Notion visée : [ex : théorème de Pythagore]
Objectif : évaluer la compréhension et l'application.

Produis :
1. **3 exercices progressifs** : un facile (application directe), un intermédiaire, un défi (situation-problème).
2. Pour chaque exercice : l'énoncé, puis la **correction détaillée** étape par étape.
3. **1 quiz de 5 questions** (QCM) pour vérifier les prérequis, avec les bonnes réponses.
4. **1 erreur classique** à anticiper sur cette notion, et comment y remédier.

Adapte le vocabulaire au niveau indiqué.`,
          tools: [
            {
              name: "ChatGPT / Claude",
              desc: "Génération rapide et variée d'exercices, quiz et corrigés adaptés à chaque niveau.",
            },
            {
              name: "Magic School / Curipod",
              desc: "Des plateformes IA dédiées à l'enseignement qui produisent activités et supports interactifs.",
            },
            {
              name: "NotebookLM (Google)",
              desc: "Gratuit : uploadez votre manuel, votre programme ou vos cours, et générez quiz, résumés et exercices directement à partir de VOS sources, sans hallucination.",
            },
            {
              name: "ClassPoint AI",
              desc: "Génère des quiz interactifs directement dans PowerPoint pour animer vos cours en direct.",
            },
            {
              name: "QuestionWell",
              desc: "Crée automatiquement questions et quiz à partir de n'importe quel support existant.",
            },
          ],
          otherLevers: [
            {
              title: "Les études de cas",
              desc: "Générez des scénarios réalistes et engageants pour ancrer une notion dans le concret.",
            },
            {
              title: "Les supports visuels",
              desc: "Créez des schémas, cartes mentales et illustrations pour dynamiser vos cours.",
            },
            {
              title: "Les évaluations différenciées",
              desc: "Obtenez plusieurs versions d'un même contrôle pour limiter la triche et adapter la difficulté.",
            },
            {
              title: "Les jeux pédagogiques",
              desc: "Créez quiz interactifs, escape games ou jeux de rôle pour rendre une notion vivante et mémorable.",
            },
            {
              title: "Les séquences complètes",
              desc: "Générez la progression d'une séquence entière (objectifs, séances, évaluations) à partir d'un simple thème.",
            },
            {
              title: "Les supports projetables",
              desc: "Transformez un cours en diaporama structuré, prêt à projeter, en quelques secondes.",
            },
          ],
          bootcampTitle:
            "🚀 Enseignants : Industrialisez vos préparations avec notre Bootcamp",
          bootcamp: [
            "Générer un support ponctuel est facile. Bâtir une banque de ressources cohérente et réutilisable, c'est un système.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre générateur de supports calé sur votre programme et votre progression, pour préparer une séquence entière en une fraction du temps habituel.",
          ],
          ctaLabel:
            "Découvrir la méthode enseignante et réserver ma place au Bootcamp",
        },
      },
      {
        id: "ID_PAIN_3_3",
        label: "L'adaptation des cours (différenciation)",
        description:
          "Devoir décliner un même sujet pour des élèves en difficulté ou plus avancés.",
        result: {
          diagnosticTitle:
            "🍎 Votre Diagnostic : La différenciation, ce luxe impossible à tenir",
          diagnostic: [
            "Vous savez que chaque élève apprend différemment. Mais décliner concrètement le même cours pour l'élève en difficulté, l'élève dys et l'élève en avance représente trois fois le travail — un idéal pédagogique que le temps rend souvent inatteignable.",
            "L'IA rend la différenciation **enfin réaliste** : à partir d'un support unique, elle génère en quelques secondes les versions adaptées à chaque profil, sans que vous ayez à tout réécrire.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Différenciation instantanée"',
          quickWinIntro:
            "Ne réécrivez plus votre cours trois fois. Collez votre support de base et laissez l'IA produire les déclinaisons :",
          automationIdea:
            "Mettez en place un flux où chaque support déposé génère automatiquement ses trois versions (soutien, standard, approfondissement) dans des dossiers séparés, prêtes à distribuer.",
          prompt: `Agis en tant qu'expert en pédagogie différenciée et en accessibilité.
Je te fournis un support de cours conçu pour un niveau moyen. Décline-le pour trois profils.

Niveau / matière : [ex : Histoire, 5e]
Voici mon support de base :
[Collez votre texte de cours ici]

Produis trois versions :
1. **Version soutien** (élève en difficulté) : phrases plus courtes, vocabulaire simplifié, une consigne à la fois, un exemple concret ajouté.
2. **Version approfondissement** (élève avancé) : une question ouverte supplémentaire, un document complémentaire à analyser, un défi.
3. **Version accessible** (troubles dys / attention) : structure aérée, points clés en gras, étapes numérotées.

Conserve rigoureusement le même contenu notionnel dans les trois versions.`,
          tools: [
            {
              name: "Claude (Sonnet)",
              desc: "Excellent pour reformuler et adapter le niveau de langue tout en préservant le fond.",
            },
            {
              name: "ChatGPT",
              desc: "Rapide pour générer plusieurs variantes d'un même contenu selon les profils d'élèves.",
            },
            {
              name: "NotebookLM (Google)",
              desc: "Gratuit : centralisez vos supports de référence pour produire des versions adaptées (soutien, approfondissement) fidèles à votre contenu d'origine.",
            },
            {
              name: "MagicSchool AI",
              desc: "Suite pédagogique complète : différenciation, plans de cours et communication aux familles en quelques clics.",
            },
            {
              name: "Mistral (Le Chat)",
              desc: "Alternative européenne à ChatGPT pour reformuler et adapter vos supports selon les niveaux.",
            },
          ],
          otherLevers: [
            {
              title: "Les consignes adaptées",
              desc: "Reformulez une même consigne en plusieurs niveaux de guidage selon l'autonomie des élèves.",
            },
            {
              title: "Le soutien linguistique",
              desc: "Adaptez vos supports pour les élèves allophones sans dénaturer le contenu.",
            },
            {
              title: "Les parcours autonomes",
              desc: "Créez des fiches d'auto-remédiation que les élèves avancés peuvent suivre seuls.",
            },
            {
              title: "La communication aux familles",
              desc: "Reformulez une consigne ou un bilan pour qu'il soit clair et accessible pour les parents.",
            },
            {
              title: "La traduction pédagogique",
              desc: "Adaptez un même support à plusieurs langues pour vos élèves allophones, sans en trahir le sens.",
            },
            {
              title: "Les supports audio",
              desc: "Générez une version audio de vos cours pour les élèves qui apprennent mieux en écoutant.",
            },
          ],
          bootcampTitle:
            "🚀 Enseignants : Rendez la différenciation soutenable avec notre Bootcamp",
          bootcamp: [
            "Adapter un cours ponctuellement est utile. Systématiser la différenciation sans y laisser vos nuits est transformateur.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre atelier de différenciation : un flux où chaque support que vous créez génère automatiquement ses versions adaptées, prêtes à distribuer.",
          ],
          ctaLabel:
            "Découvrir la méthode enseignante et réserver ma place au Bootcamp",
        },
      },
    ],
  },

  // ===========================================================================
  // PROFIL 4 — 🎓 Étudiant / Chercheur
  // ===========================================================================
  {
    id: "ID_PRO_4",
    emoji: "🎓",
    label: "Étudiant / Chercheur",
    question:
      "En tant qu'Étudiant / Chercheur, sur quoi bloquez-vous le plus ?",
    pains: [
      {
        id: "ID_PAIN_4_1",
        label: "La revue de littérature et la recherche",
        description:
          "Devoir digérer des dizaines de thèses et d'articles de 50 pages sans savoir s'ils sont utiles.",
        result: {
          diagnosticTitle:
            "🎓 Votre Diagnostic : Se noyer dans l'océan de la littérature",
          diagnostic: [
            "La revue de littérature est un passage obligé, mais c'est aussi un labyrinthe : des dizaines de PDF de 40 à 60 pages à lire, dont on ne sait souvent qu'après plusieurs heures s'ils sont réellement pertinents pour son sujet.",
            "L'IA devient votre **assistant de recherche** : elle scanne un article dense en secondes pour en extraire la problématique, la méthode, les résultats et les limites — vous permettant de trier vite et de ne lire en profondeur que ce qui compte vraiment.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Fiche de lecture express"',
          quickWinIntro:
            "Avant de lire un article en entier, faites-le passer par ce filtre. Collez le texte (ou uploadez le PDF) et obtenez une fiche de lecture structurée :",
          automationIdea:
            "Créez un dossier « À lire » surveillé par un automatisme : chaque PDF que vous y déposez est résumé en fiche de lecture standardisée et rangé dans votre base Notion de sources.",
          prompt: `Agis en tant que chercheur méthodique t'adressant à un doctorant.
Je te fournis un article scientifique. Produis une fiche de lecture critique et concise.

Structure :
1. **Question de recherche** : quel problème précis l'article traite-t-il ?
2. **Méthodologie** : comment les auteurs ont-ils procédé (type d'étude, échantillon, méthode) ?
3. **Résultats clés** : les 3 conclusions principales, chiffrées si possible.
4. **Limites reconnues** : ce que les auteurs eux-mêmes admettent comme faiblesses.
5. **Pertinence pour mon sujet** : mon sujet est "[Insérez votre sujet]". En quoi cet article m'est-il utile, ou non ?
6. **Citation à retenir** : une phrase marquante avec sa localisation approximative.

Ne conclus rien qui ne soit pas dans le texte. Signale toute incertitude.

Voici l'article :
[Collez le texte ici]`,
          tools: [
            {
              name: "NotebookLM (Google)",
              desc: "Gratuit : uploadez toutes vos sources et interrogez-les ensemble, avec citations précises pour éviter les hallucinations.",
            },
            {
              name: "Elicit / Consensus",
              desc: "Des moteurs de recherche scientifiques qui trouvent et synthétisent les articles pertinents à partir d'une question.",
            },
            {
              name: "Scispace",
              desc: "Interrogez des articles scientifiques en langage naturel et extrayez méthodes, résultats et limites.",
            },
            {
              name: "OpenAlex",
              desc: "Base ouverte de millions de publications (accès aux DOI) pour constituer et cartographier votre corpus.",
            },
          ],
          otherLevers: [
            {
              title: "La synthèse comparative",
              desc: "Faites comparer 5 articles pour dégager les points de consensus et les controverses du champ.",
            },
            {
              title: "La cartographie des concepts",
              desc: "Transformez vos lectures en carte mentale des auteurs et notions clés de votre domaine.",
            },
            {
              title: "L'aide à la citation",
              desc: "Reformulez et référencez proprement des idées sources pour nourrir votre état de l'art sans plagier.",
            },
            {
              title: "La détection de lacunes",
              desc: "Faites identifier les questions encore peu traitées dans votre champ pour situer votre contribution.",
            },
            {
              title: "L'aide bibliographique",
              desc: "Obtenez des pistes de mots-clés et de bases de données pertinentes pour élargir votre recherche.",
            },
            {
              title: "Le suivi de veille",
              desc: "Soyez alerté des nouvelles publications sur votre sujet précis, résumées automatiquement.",
            },
          ],
          bootcampTitle:
            "🚀 Étudiants & Chercheurs : Maîtrisez la recherche augmentée",
          bootcamp: [
            "Résumer un article est un premier pas. Bâtir un système de veille et de synthèse pour toute votre thèse est un accélérateur décisif.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif académique clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre espace de recherche intelligent : une base de vos sources, interrogeable, qui vous aide à écrire votre état de l'art de façon rigoureuse et sourcée.",
          ],
          ctaLabel:
            "Découvrir la méthode étudiante et réserver ma place au Bootcamp",
        },
      },
      {
        id: "ID_PAIN_4_2",
        label: "La rédaction et la structure de documents",
        description:
          "Le syndrome de la page blanche pour rédiger un mémoire, une thèse ou un article scientifique.",
        result: {
          diagnosticTitle:
            "🎓 Votre Diagnostic : Le syndrome de la page blanche universitaire",
          diagnostic: [
            "La rédaction d'un mémoire, d'une thèse ou d'un article scientifique est un exercice de longue haleine, solitaire et souvent stressant. Trouver la bonne tournure académique, articuler sa problématique de manière fluide et structurer logiquement ses chapitres sans s'éparpiller demande un effort intellectuel colossal.",
            "L'IA n'est pas là pour rédiger à votre place (ce qui produirait un texte fade et s'apparenterait à du plagiat), mais pour agir comme un **mentor d'écriture et un sparring-partner méthodologique**.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "L\'Accoucheur de Plan Académique"',
          quickWinIntro:
            "Pour surmonter le syndrome de la page blanche, n'écrivez pas directement. Utilisez l'IA pour structurer vos idées et challenger la logique scientifique de votre plan de recherche. Voici le prompt expert à copier-coller dans Claude (Sonnet) ou ChatGPT pour consolider votre plan de mémoire :",
          automationIdea:
            "Reliez votre gestionnaire de références (Zotero) à l'IA : chaque source ajoutée est résumée et rattachée à la section concernée de votre plan, pour construire votre état de l'art au fil de l'eau.",
          prompt: `Agis en tant que Directeur de Recherche universitaire exigeant, méthodique et bienveillant.
Mon sujet de mémoire/thèse est le suivant : "[Insérer votre sujet précis ici]".
La problématique que je tente de résoudre est : "[Insérer votre problématique ici]".

Voici l'ébauche actuelle de mon plan pour ma [Insérer la section, ex: Première Partie / Chapitre 1] :
- Section 1 : [Titre de la section 1]
- Section 2 : [Titre de la section 2]

Analyse cette ébauche selon les critères suivants :
1. **Rigueur logique** : Y a-t-il des sauts logiques, des incohérences ou des hors-sujets évidents ?
2. **Profondeur** : Quelle sous-partie mériterait d'être plus creusée d'un point de vue académique ?
3. **Contradictions** : Identifie 2 objections solides ou questions difficiles qu'un jury exigeant pourrait me poser lors de la soutenance sur cette structure.
4. **Suggestions** : Propose des pistes de sous-parties ou d'arguments pour équilibrer la structure.`,
          tools: [
            {
              name: "Claude (Sonnet)",
              desc: "De loin l'outil le plus performant pour la logique académique, avec un ton beaucoup plus « humain » et rigoureux que ses concurrents.",
            },
            {
              name: "NotebookLM de Google",
              desc: "Un outil gratuit révolutionnaire qui vous permet d'uploader toutes vos sources scientifiques (PDFs, textes, liens) dans un espace clos pour travailler dessus en toute sécurité sans risque d'hallucinations de l'IA.",
            },
            {
              name: "StudyTexter",
              desc: "Workflow guidé en 5 étapes pour rédiger un mémoire appuyé sur des sources réelles et vérifiables.",
            },
            {
              name: "Quillbot",
              desc: "Reformulez et affinez vos paragraphes tout en gardant le sens — pour fluidifier votre style sans plagier.",
            },
          ],
          otherLevers: [
            {
              title: "Revue de littérature accélérée",
              desc: "Demandez à l'IA de scanner un document scientifique complexe de 40 pages et d'en extraire la méthodologie, les résultats clés et les limites admises en 20 secondes.",
            },
            {
              title: "Tuteur de révision interactif",
              desc: "Fournissez vos notes de cours à l'IA et demandez-lui de vous poser des questions de type examen, puis de corriger rigoureusement vos réponses en expliquant vos lacunes.",
            },
            {
              title: "Polissage stylistique",
              desc: "Améliorez la qualité de votre écriture en demandant de réécrire vos paragraphes bruts dans un style plus académique ou d'en corriger la grammaire avancée.",
            },
            {
              title: "La traduction académique",
              desc: "Traduisez vos passages en anglais scientifique de qualité pour publier ou exploiter des sources étrangères.",
            },
            {
              title: "La préparation de soutenance",
              desc: "Faites-vous poser les questions difficiles d'un jury et entraînez vos réponses à l'oral, calmement.",
            },
            {
              title: "La cohérence terminologique",
              desc: "Faites vérifier que vous employez vos concepts clés de façon constante dans tout le document.",
            },
          ],
          bootcampTitle:
            "🚀 Étudiants & Chercheurs : Maîtrisez la méthodologie de pointe avec notre Bootcamp",
          bootcamp: [
            "Il y a une immense différence entre « savoir que l'IA existe » et savoir s'en servir de façon éthique, rigoureuse et scientifique pour valider son année ou publier ses travaux.",
            "Notre Bootcamp IA Pratique vous accompagne sur un parcours d'implémentation stricte : **1 Objectif académique clair en entrant ➔ 1 Système opérationnel en sortant.** Vous viendrez avec votre propre projet (mémoire, recherche, révision) et nous concevrons ensemble votre assistant d'étude personnalisé, capable d'analyser vos sources, de vous aider à rédiger sans plagier et de vous entraîner pour votre soutenance orale finale.",
          ],
          ctaLabel:
            "Découvrir la méthode étudiante et réserver ma place au Bootcamp",
        },
      },
      {
        id: "ID_PAIN_4_3",
        label: "L'assimilation et les révisions",
        description:
          "Comprendre rapidement un concept théorique complexe ou se tester avant un examen de manière efficace.",
        result: {
          diagnosticTitle:
            "🎓 Votre Diagnostic : Réviser beaucoup, retenir peu",
          diagnostic: [
            "Relire ses cours dix fois donne l'illusion d'apprendre, mais le cerveau retient surtout ce qu'il doit aller rechercher activement. Face à un concept abstrait ou à un examen qui approche, on ne sait souvent pas si on a vraiment compris — jusqu'à l'épreuve.",
            "L'IA devient votre **tuteur particulier disponible à toute heure** : elle vulgarise un concept difficile de plusieurs façons, vous interroge activement et corrige vos lacunes, transformant vos révisions passives en apprentissage efficace.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Tuteur qui m\'interroge"',
          quickWinIntro:
            "Ne relisez plus passivement. Donnez vos notes à l'IA et demandez-lui de vous faire réviser activement avec ce prompt :",
          automationIdea:
            "Automatisez la création de flashcards : chaque chapitre déposé génère un jeu de cartes question/réponse importé directement dans Anki, avec un planning de révision espacée.",
          prompt: `Agis en tant que tuteur particulier expert et exigeant.
Je te fournis mes notes de cours. Ton rôle est de me faire réviser activement, pas de tout me réexpliquer d'un coup.

Voici mes notes :
[Collez vos notes de cours ici]

Déroule la session ainsi :
1. Commence par m'expliquer le concept le plus important en 3 niveaux : "comme à un enfant", puis "comme à un lycéen", puis "au niveau de mon cours".
2. Ensuite, pose-moi UNE question à la fois (de difficulté croissante).
3. Attends ma réponse, puis corrige-la précisément : ce qui est juste, ce qui manque, ce qui est faux, et pourquoi.
4. Après 5 questions, dresse le bilan de mes points faibles et dis-moi quoi retravailler en priorité.

Reste rigoureux : ne valide pas une réponse approximative.`,
          tools: [
            {
              name: "Claude / ChatGPT",
              desc: "Vos tuteurs interactifs : ils expliquent, interrogent et corrigent avec patience, à votre rythme.",
            },
            {
              name: "NotebookLM (Google)",
              desc: "Uploadez vos cours et générez automatiquement des questions, résumés et même un podcast de révision.",
            },
            {
              name: "Lynote.ai",
              desc: "Prise de notes et synthèse optimisées pour l'étude multi-sources (PDF, vidéo, audio).",
            },
            {
              name: "Mathos AI / Symbolab",
              desc: "Explications pas à pas et résolution de problèmes de maths complexes pour réviser efficacement.",
            },
          ],
          otherLevers: [
            {
              title: "Les fiches de révision",
              desc: "Transformez un chapitre entier en une fiche synthétique claire, avec l'essentiel à retenir.",
            },
            {
              title: "Les flashcards",
              desc: "Générez des cartes question/réponse prêtes à importer dans Anki pour la répétition espacée.",
            },
            {
              title: "L'explication par l'analogie",
              desc: "Demandez une analogie du quotidien pour ancrer un concept abstrait qui ne rentre pas.",
            },
            {
              title: "Le planning de révision",
              desc: "Obtenez un planning de révision réaliste et priorisé jusqu'à la date de votre examen.",
            },
            {
              title: "L'entraînement sur annales",
              desc: "Entraînez-vous sur des sujets type et faites corriger vos réponses selon un barème détaillé.",
            },
            {
              title: "La carte mentale de révision",
              desc: "Transformez un chapitre en carte mentale qui relie visuellement les notions à retenir.",
            },
          ],
          bootcampTitle:
            "🚀 Étudiants : Apprenez à apprendre avec l'IA dans notre Bootcamp",
          bootcamp: [
            "Se tester une fois est utile. Bâtir une vraie méthode de travail augmentée pour toute votre scolarité change la donne.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif académique clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre assistant de révision personnalisé, calé sur vos cours et votre calendrier d'examens, pour réviser plus intelligemment et non plus longuement.",
          ],
          ctaLabel:
            "Découvrir la méthode étudiante et réserver ma place au Bootcamp",
        },
      },
    ],
  },

  // ===========================================================================
  // PROFIL 5 — 📣 Marketing et Communication
  // ===========================================================================
  {
    id: "ID_PRO_5",
    emoji: "📣",
    label: "Marketing et Communication",
    question:
      "En tant que professionnel du Marketing / Comm, quel est votre plus grand gouffre à temps ?",
    pains: [
      {
        id: "ID_PAIN_5_1",
        label: "La création de visuels et de vidéos",
        description:
          "Produire du contenu multimédia pour les réseaux sociaux sans y passer des journées entières.",
        result: {
          diagnosticTitle:
            "📣 Votre Diagnostic : La faim insatiable de contenu visuel",
          diagnostic: [
            "Les algorithmes réclament du visuel, tout le temps, en quantité. Produire des images et des vidéos de qualité pour vos réseaux, décliner chaque format et respecter la charte graphique peut engloutir des journées entières et saturer votre équipe créative.",
            "L'IA générative fait basculer le rapport de force : elle produit **visuels, déclinaisons et montages** en quelques minutes, transformant une idée en contenu publiable et libérant votre temps pour la stratégie.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Brief créatif + visuel"',
          quickWinIntro:
            "Avant de générer une image, faites définir le brief par l'IA pour un rendu pro. Utilisez ce prompt dans ChatGPT pour obtenir une description prête à coller dans un générateur d'images :",
          automationIdea:
            "Connectez votre calendrier éditorial (Airtable) à un générateur d'images : chaque ligne validée déclenche la création automatique du visuel au bon format, déposé dans votre bibliothèque de marque.",
          prompt: `Agis en tant que Directeur Artistique spécialisé en réseaux sociaux.
Je veux créer un visuel pour le post suivant.

Marque / univers : [ex : marque de café artisanal, ton chaleureux]
Message du post : [ex : lancement de notre édition d'automne]
Plateforme : [ex : Instagram, format carré]

Produis :
1. **Concept visuel** : l'idée créative en 2 phrases.
2. **Prompt image détaillé** (en anglais, optimisé pour Midjourney/DALL·E) : sujet, style, lumière, ambiance, palette, cadrage.
3. **Suggestion d'accroche** à intégrer sur le visuel.
4. **3 variantes de concept** pour A/B tester.`,
          tools: [
            {
              name: "Midjourney / DALL·E",
              desc: "Génération d'images de haute qualité à partir d'une description texte, pour des visuels uniques.",
            },
            {
              name: "Canva Magic Studio",
              desc: "Génération et retouche IA directement dans votre outil de design, avec vos gabarits de marque.",
            },
            {
              name: "Synthesia / HeyGen",
              desc: "Créez des vidéos avec avatar et voix off réalistes, sans caméra ni tournage.",
            },
          ],
          otherLevers: [
            {
              title: "Le montage vidéo assisté",
              desc: "Transformez une vidéo longue en plusieurs clips courts sous-titrés pour TikTok/Reels automatiquement.",
            },
            {
              title: "La déclinaison multi-format",
              desc: "Adaptez un même visuel à tous les formats (story, post, bannière) en un clic.",
            },
            {
              title: "Les avatars et voix off",
              desc: "Générez des vidéos avec voix off ou présentateur IA pour vos contenus explicatifs.",
            },
            {
              title: "Le détourage et la retouche",
              desc: "Supprimez un fond, agrandissez ou nettoyez une image en un clic, sans logiciel complexe.",
            },
            {
              title: "Les moodboards",
              desc: "Générez rapidement des planches d'inspiration et des directions artistiques pour cadrer une campagne.",
            },
            {
              title: "Le sous-titrage automatique",
              desc: "Générez des sous-titres dynamiques et traduits pour vos vidéos, en un clic.",
            },
          ],
          bootcampTitle:
            "🚀 Marketing : Industrialisez votre production créative avec notre Bootcamp",
          bootcamp: [
            "Générer un visuel est amusant. Bâtir une chaîne de production de contenu cohérente et à votre marque est un avantage concurrentiel.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre studio créatif : un flux qui transforme un calendrier éditorial en visuels et vidéos prêts à publier, tout en respectant votre identité de marque.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_5_2",
        label: "La rédaction de contenus de zéro",
        description:
          "Écrire des articles de blog, des newsletters ou des posts LinkedIn à la chaîne.",
        result: {
          diagnosticTitle:
            "📣 Votre Diagnostic : La cadence éditoriale qui épuise",
          diagnostic: [
            "Un article de blog par semaine, une newsletter, des posts LinkedIn quotidiens : la machine de contenu ne s'arrête jamais. Écrire de zéro, encore et encore, en gardant un ton cohérent et un angle frais, mène tout droit au syndrome de la page blanche et à l'épuisement créatif.",
            "L'IA devient votre **rédacteur assistant** : elle produit brouillons, structures et déclinaisons à partir de vos idées, pour que vous passiez de « rédacteur » à « éditeur » — un rôle bien plus rapide et à plus forte valeur.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Du brief au brouillon"',
          quickWinIntro:
            "Ne partez plus d'une page blanche. Donnez votre angle et votre audience, et laissez l'IA produire une première version structurée :",
          automationIdea:
            "Mettez en place un flux « un article → tout le reste » : dès qu'un article est publié, l'IA en tire automatiquement 5 posts LinkedIn, une newsletter et un script vidéo, planifiés dans Buffer.",
          prompt: `Agis en tant que rédacteur de contenu B2C/B2B expérimenté, spécialiste du copywriting.
Rédige un premier jet à partir de ce brief.

Format : [ex : post LinkedIn / article de blog / newsletter]
Sujet & angle : [ex : "3 erreurs que font les PME sur leur SEO"]
Audience : [ex : dirigeants de PME peu techniques]
Objectif : [ex : générer des prises de contact]
Ton de marque : [ex : expert mais accessible, un peu direct]

Produis :
1. **3 accroches** différentes (dont une un peu clivante).
2. Le **corps du texte** structuré, fluide, avec des exemples concrets.
3. Un **appel à l'action** clair en conclusion.
Évite le jargon creux et les formules génériques. Écris comme un humain, pas comme une brochure.`,
          tools: [
            {
              name: "Claude (Sonnet)",
              desc: "Le meilleur pour un ton naturel, nuancé et non « robotique » — idéal pour du contenu qui sonne humain.",
            },
            {
              name: "ChatGPT",
              desc: "Très polyvalent pour générer rapidement structures, variantes et déclinaisons multi-plateformes.",
            },
            {
              name: "Jasper AI",
              desc: "Pensé pour respecter votre voix de marque sur les formats longs (articles, pages de vente).",
            },
            {
              name: "Copy.ai",
              desc: "Idéal pour générer rapidement des accroches publicitaires et des posts réseaux sociaux.",
            },
          ],
          otherLevers: [
            {
              title: "Le recyclage de contenu",
              desc: "Transformez un article de blog en 5 posts LinkedIn, une newsletter et un script vidéo.",
            },
            {
              title: "L'optimisation SEO",
              desc: "Faites intégrer naturellement vos mots-clés et générez titres et méta-descriptions performants.",
            },
            {
              title: "L'adaptation de ton",
              desc: "Déclinez un même message pour LinkedIn (pro), Instagram (léger) et une newsletter (proche).",
            },
            {
              title: "Les titres et objets d'e-mail",
              desc: "Générez des dizaines de titres d'articles et d'objets d'e-mails optimisés pour le taux d'ouverture.",
            },
            {
              title: "La relecture éditoriale",
              desc: "Faites corriger, raccourcir et fluidifier vos textes tout en gardant votre voix de marque.",
            },
            {
              title: "Le repurposing SEO",
              desc: "Transformez vos contenus existants en pages optimisées pour capter du trafic de recherche.",
            },
          ],
          bootcampTitle:
            "🚀 Marketing : Passez de rédacteur à éditeur avec notre Bootcamp",
          bootcamp: [
            "Écrire un post avec l'IA est simple. Bâtir une machine éditoriale qui respecte votre voix de marque et alimente tous vos canaux est un changement d'échelle.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre assistant rédactionnel entraîné sur votre ton, qui transforme une idée ou un calendrier en contenus prêts à relire et publier.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_5_3",
        label: "Le manque d'inspiration (idéation)",
        description:
          "Trouver constamment de nouveaux angles d'attaque, des concepts de campagne ou des idées de contenus.",
        result: {
          diagnosticTitle:
            "📣 Votre Diagnostic : Le puits à idées qui se tarit",
          diagnostic: [
            "Le plus dur en marketing n'est pas d'exécuter, c'est de trouver le prochain angle. Après des mois sur le même produit, la source d'idées fraîches se tarit, et vous tournez en rond sur les mêmes concepts de campagne et de contenu.",
            "L'IA est un **partenaire de brainstorming inépuisable** : elle génère des dizaines d'angles, de concepts et de formats à la demande, brise les blocages et vous relance quand l'inspiration manque.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Machine à angles"',
          quickWinIntro:
            "Quand vous séchez, ne fixez plus l'écran. Décrivez votre sujet et laissez l'IA produire une pluie d'angles à trier :",
          automationIdea:
            "Créez un agent de veille créative : chaque semaine, Make agrège les tendances de votre secteur et l'IA vous livre 10 angles de contenu frais dans un tableau, prêts à piocher.",
          prompt: `Agis en tant que Directeur de la Stratégie créative dans une agence primée.
Je dois trouver des idées de contenu / campagne sur le sujet suivant, et je suis à court d'inspiration.

Produit / sujet : [ex : une application de méditation]
Cible : [ex : jeunes actifs stressés]
Objectif : [ex : notoriété + inscriptions]

Génère :
1. **10 angles de contenu** variés (émotionnel, data, contre-intuitif, humoristique, storytelling...).
2. **3 concepts de campagne** avec un nom accrocheur et l'idée directrice de chacun.
3. **5 formats** originaux à tester (au-delà du simple post).
4. Pour ton concept préféré, un mini plan d'activation en 3 étapes.

Sois audacieux : propose au moins 2 idées volontairement décalées.`,
          tools: [
            {
              name: "ChatGPT / Claude",
              desc: "Partenaires de brainstorming rapides : idéation à volume, variations d'angles et concepts de campagne.",
            },
            {
              name: "AnswerThePublic / AlsoAsked",
              desc: "Pour ancrer vos idées dans les vraies questions que se pose votre audience.",
            },
            {
              name: "Hootsuite / Buffer",
              desc: "Le social listening pour repérer les sujets qui montent et les angles qui résonnent déjà auprès de votre audience.",
            },
          ],
          otherLevers: [
            {
              title: "La veille inspirante",
              desc: "Faites analyser les campagnes de vos concurrents pour identifier les angles inexploités.",
            },
            {
              title: "Les personas",
              desc: "Générez des profils clients détaillés pour tester la résonance de vos idées avant de lancer.",
            },
            {
              title: "Le calendrier éditorial",
              desc: "Transformez un thème mensuel en un calendrier de contenus varié et cohérent.",
            },
            {
              title: "Les hooks percutants",
              desc: "Générez des accroches accrocheuses calées sur les codes de chaque réseau social.",
            },
            {
              title: "Le territoire de marque",
              desc: "Explorez noms, slogans et concepts pour un nouveau produit ou une nouvelle offre.",
            },
            {
              title: "Les tests de concepts",
              desc: "Faites réagir des personas IA à vos idées de campagne pour anticiper ce qui accrochera.",
            },
          ],
          bootcampTitle:
            "🚀 Marketing : Ne soyez plus jamais à court d'idées avec notre Bootcamp",
          bootcamp: [
            "Brainstormer avec l'IA ponctuellement est utile. Disposer d'un système d'idéation nourri de votre marché et de votre audience est un moteur de croissance.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre studio d'idéation : un assistant qui connaît votre marque et votre cible, et vous propose en continu des angles frais et pertinents.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
    ],
  },

  // ===========================================================================
  // PROFIL 6 — 🤝 Vente et Commerce
  // ===========================================================================
  {
    id: "ID_PRO_6",
    emoji: "🤝",
    label: "Vente et Commerce",
    question:
      "En tant que Commercial / Vendeur, qu'est-ce qui freine votre efficacité ?",
    pains: [
      {
        id: "ID_PAIN_6_1",
        label: "La personnalisation de la prospection",
        description:
          "Passer trop de temps à chercher des infos sur un prospect pour lui écrire un message sur-mesure.",
        result: {
          diagnosticTitle:
            "🤝 Votre Diagnostic : Le dilemme volume vs personnalisation",
          diagnostic: [
            "Vous le savez : un message générique finit à la corbeille, un message personnalisé convertit. Mais rechercher chaque prospect, comprendre son contexte et rédiger une approche sur-mesure prend un temps fou — impossible à tenir sur un gros volume.",
            "L'IA résout enfin ce dilemme : elle **analyse un profil et rédige une accroche personnalisée** en quelques secondes, vous permettant d'allier la pertinence du sur-mesure à la puissance du volume.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Accroche personnalisée"',
          quickWinIntro:
            "Ne rédigez plus vos messages d'approche à la main. Collez les infos publiques du prospect (profil LinkedIn, site) et laissez l'IA composer une accroche pertinente :",
          automationIdea:
            "Reliez votre liste de prospects (CRM) à l'IA : chaque nouveau lead est automatiquement enrichi, scoré, et accompagné d'un message d'approche personnalisé prêt à envoyer.",
          prompt: `Agis en tant que commercial B2B d'élite, expert en social selling et en approche non-intrusive.
Je vais te donner des informations publiques sur un prospect. Rédige un message d'approche personnalisé.

Ce que je vends : [ex : logiciel de gestion RH pour PME]
Bénéfice clé pour ce type de client : [ex : diviser par 2 le temps de paie]
Infos sur le prospect : [Collez ici le résumé de son profil LinkedIn / actualité de son entreprise]

Rédige un message qui :
1. Ouvre sur un point SPÉCIFIQUE et sincère lié à SON contexte (pas une flatterie générique).
2. Fait un pont naturel vers le problème que je résous, sans pitch agressif.
3. Se termine par une question ouverte, facile à répondre (pas "avez-vous 30 min ?").
Longueur max : 5 phrases. Ton : humain, direct, zéro jargon commercial.`,
          tools: [
            {
              name: "Claude / ChatGPT",
              desc: "Pour transformer des infos brutes en accroches personnalisées au ton naturel et non-robotique.",
            },
            {
              name: "Apollo / Lemlist",
              desc: "Des plateformes de prospection avec IA intégrée pour enrichir les contacts et personnaliser à l'échelle.",
            },
            {
              name: "HubSpot AI / Salesforce Einstein",
              desc: "Scoring prédictif des prospects et enrichissement automatique des données dans votre CRM.",
            },
          ],
          otherLevers: [
            {
              title: "Le résumé de prospect",
              desc: "Faites synthétiser en 3 points clés qui est votre interlocuteur avant chaque appel.",
            },
            {
              title: "Les séquences de relance",
              desc: "Générez une séquence de 4 messages de suivi qui apportent de la valeur au lieu de harceler.",
            },
            {
              title: "La qualification (BANT)",
              desc: "Préparez les bonnes questions de découverte adaptées à chaque prospect et son secteur.",
            },
            {
              title: "Le scoring de leads",
              desc: "Faites qualifier une liste de prospects selon vos critères pour concentrer vos efforts sur les bons.",
            },
            {
              title: "Les accroches d'appel",
              desc: "Obtenez une ouverture personnalisée pour bien démarrer un appel à froid sans blanc gênant.",
            },
            {
              title: "La réactivation de leads froids",
              desc: "Relancez d'anciens prospects avec un message contextualisé sur leur actualité récente.",
            },
          ],
          bootcampTitle:
            "🚀 Commerciaux : Personnalisez à l'échelle avec notre Bootcamp",
          bootcamp: [
            "Personnaliser un message avec l'IA est un bon réflexe. Bâtir une machine de prospection qui recherche, personnalise et relance automatiquement est un accélérateur de pipeline.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre système de prospection : il enrichit vos leads, génère des approches sur-mesure et gère les relances, pour que vous passiez plus de temps à conclure.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_6_2",
        label: "La rédaction des offres et devis",
        description:
          "Mettre en forme des propositions commerciales complexes après un rendez-vous client.",
        result: {
          diagnosticTitle:
            "🤝 Votre Diagnostic : Le temps mort entre l'accord verbal et la signature",
          diagnostic: [
            "Un bon rendez-vous se conclut souvent par « envoyez-moi une proposition ». Puis vient le temps mort : plusieurs heures à mettre en forme une offre complexe, reprendre les besoins, calibrer les prix — un délai pendant lequel l'enthousiasme du client retombe.",
            "L'IA comble ce temps mort : à partir de vos notes de rendez-vous, elle **structure une proposition commerciale claire et persuasive** en quelques minutes, pour envoyer tant que le fer est chaud.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Proposition depuis mes notes"',
          quickWinIntro:
            "Ne repartez plus de zéro après chaque rendez-vous. Dictez ou collez vos notes et laissez l'IA structurer l'offre :",
          automationIdea:
            "Automatisez le devis : à partir d'un formulaire de brief rempli après le rendez-vous, un scénario génère la proposition personnalisée dans PandaDoc et l'envoie pour signature, en quelques minutes.",
          prompt: `Agis en tant que responsable commercial expert en rédaction d'offres qui convertissent.
Je te donne mes notes brutes prises pendant un rendez-vous client. Structure une proposition commerciale persuasive.

Ce que je propose : [ex : prestation de conseil en organisation]
Mes notes du rendez-vous : [Collez vos notes brutes ici]

Structure la proposition ainsi :
1. **Compréhension du besoin** : reformule les enjeux du client avec ses propres mots pour montrer que j'ai écouté.
2. **Objectifs & résultats attendus** : ce que le client obtiendra concrètement.
3. **Ma solution** : découpée en phases claires et digestes.
4. **Modalités** : ce dont j'ai besoin de sa part pour démarrer.
Reste factuel là où mes notes le permettent, et signale par "[À compléter]" ce qui manque. Ne fixe pas de prix sans données.`,
          tools: [
            {
              name: "Claude / ChatGPT",
              desc: "Pour transformer des notes brutes en une proposition structurée et convaincante en minutes.",
            },
            {
              name: "PandaDoc / Qwilr",
              desc: "Des outils de propositions commerciales avec modèles et IA pour un rendu pro et un suivi de lecture.",
            },
            {
              name: "Gong.io",
              desc: "Analyse vos échanges commerciaux pour nourrir vos offres et affiner votre argumentaire de closing.",
            },
          ],
          otherLevers: [
            {
              title: "Le suivi d'objections",
              desc: "Préparez des réponses solides aux objections classiques de prix ou de délai.",
            },
            {
              title: "Le résumé de rendez-vous",
              desc: "Transformez une transcription d'appel en compte-rendu et en actions de suivi.",
            },
            {
              title: "Les e-mails de closing",
              desc: "Générez des relances de proposition qui créent de l'urgence sans être agressives.",
            },
            {
              title: "La grille d'options",
              desc: "Structurez plusieurs formules (essentiel / confort / premium) pour augmenter le panier moyen.",
            },
            {
              title: "Le traitement des objections",
              desc: "Anticipez les objections de prix ou de délai et préparez des réponses solides à l'avance.",
            },
            {
              title: "Le comparatif concurrentiel",
              desc: "Intégrez à votre offre un argumentaire clair sur ce qui vous distingue des alternatives du marché.",
            },
          ],
          bootcampTitle:
            "🚀 Commerciaux : Réduisez votre cycle de vente avec notre Bootcamp",
          bootcamp: [
            "Rédiger une offre avec l'IA fait gagner des heures. Automatiser tout le flux de la note d'appel jusqu'au devis envoyé fait gagner des ventes.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre générateur de propositions : à partir de vos notes, il produit une offre à votre image, prête à envoyer, avec suivi automatique.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_6_3",
        label: "La gestion des avis et de la relation client",
        description:
          "Prendre le temps de répondre aux avis en ligne ou traiter les questions répétitives.",
        result: {
          diagnosticTitle:
            "🤝 Votre Diagnostic : La relation client, ce sprint permanent",
          diagnostic: [
            "Répondre à chaque avis, traiter les mêmes questions dix fois par jour, garder un ton irréprochable même face à un client mécontent : la relation client est vitale pour votre réputation, mais elle grignote un temps considérable et use la patience.",
            "L'IA vous seconde ici avec constance : elle **rédige des réponses adaptées et diplomates** aux avis comme aux questions récurrentes, en préservant votre ton, pour que vous restiez présent et impeccable sans y passer vos journées.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Réponse aux avis"',
          quickWinIntro:
            "Ne rédigez plus chaque réponse en partant de zéro. Collez l'avis (positif ou négatif) et laissez l'IA proposer une réponse à votre ton :",
          automationIdea:
            "Branchez vos plateformes d'avis (Google, Trustpilot) à un flux : chaque nouvel avis déclenche un brouillon de réponse à votre ton, envoyé pour validation avant publication.",
          prompt: `Agis en tant que responsable de la relation client, expert en e-réputation.
Je te fournis un avis client. Rédige une réponse publique professionnelle et humaine.

Nom / type d'établissement : [ex : restaurant familial]
Ton de marque : [ex : chaleureux et sincère]
L'avis reçu : [Collez l'avis ici]

Règles :
- Si l'avis est POSITIF : remercie sincèrement, personnalise avec un détail de l'avis, invite à revenir.
- Si l'avis est NÉGATIF : reste calme et empathique, ne te justifie pas de façon défensive, reconnais ce qui peut l'être, propose une suite concrète (contact privé), sans jamais nier le ressenti du client.
Longueur : 3-4 phrases. Jamais de copier-coller générique : cite un élément précis de l'avis.`,
          tools: [
            {
              name: "Claude / ChatGPT",
              desc: "Pour des réponses au ton juste, empathiques et personnalisées, même face à un avis difficile.",
            },
            {
              name: "Chatbots (Intercom, Crisp)",
              desc: "Des assistants IA qui répondent instantanément aux questions récurrentes 24h/24.",
            },
            {
              name: "Zendesk AI / Intercom Fin",
              desc: "Chatbots capables de résoudre des requêtes complexes en langage naturel, sans intervention humaine.",
            },
            {
              name: "AirAgent",
              desc: "Agents vocaux IA pour gérer les appels entrants et qualifier les demandes automatiquement.",
            },
          ],
          otherLevers: [
            {
              title: "La FAQ dynamique",
              desc: "Transformez les questions récurrentes en une FAQ claire qui réduit le volume de sollicitations.",
            },
            {
              title: "L'analyse de sentiment",
              desc: "Faites synthétiser 200 avis pour identifier vos points forts et vos irritants récurrents.",
            },
            {
              title: "Les réponses multilingues",
              desc: "Répondez à une clientèle internationale dans sa langue, avec le bon niveau de politesse.",
            },
            {
              title: "Les enquêtes de satisfaction",
              desc: "Générez des questionnaires efficaces puis synthétisez les réponses en actions concrètes.",
            },
            {
              title: "La fidélisation",
              desc: "Rédigez des messages d'après-vente et de relance qui font revenir vos clients.",
            },
            {
              title: "L'analyse de satisfaction",
              desc: "Faites analyser vos scores et verbatims pour prioriser vos actions d'amélioration.",
            },
          ],
          bootcampTitle:
            "🚀 Commerce : Soignez chaque client sans vous épuiser avec notre Bootcamp",
          bootcamp: [
            "Répondre plus vite avec l'IA est un gain immédiat. Automatiser la veille et la réponse aux avis et questions est un atout de réputation durable.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre assistant relation client : il surveille vos avis, pré-rédige les réponses à votre ton et traite les questions récurrentes, pour une présence irréprochable.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
    ],
  },

  // ===========================================================================
  // PROFIL 7 — 👥 Ressources Humaines / Administratif
  // ===========================================================================
  {
    id: "ID_PRO_7",
    emoji: "👥",
    label: "Ressources Humaines / Administratif",
    question:
      "En tant que professionnel RH / Admin, quelle tâche répétitive vous frustre le plus ?",
    pains: [
      {
        id: "ID_PAIN_7_1",
        label: "Le tri des candidatures et des CV",
        description:
          "Parcourir des centaines de profils pour en extraire les compétences clés.",
        result: {
          diagnosticTitle:
            "👥 Votre Diagnostic : La montagne de CV à trier",
          diagnostic: [
            "Chaque offre attractive génère des centaines de candidatures. Les parcourir une à une, en extraire les compétences, comparer les parcours et présélectionner de façon juste est un travail colossal — souvent bâclé faute de temps, avec le risque de laisser passer de bons profils.",
            "L'IA agit comme un **premier filtre objectif et rapide** : elle résume, structure et compare les candidatures selon vos critères, pour que vous consacriez votre temps aux entretiens, pas au tri mécanique.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Grille de présélection"',
          quickWinIntro:
            "Ne lisez plus chaque CV en entier. Collez le CV et votre fiche de poste, et laissez l'IA produire une fiche d'évaluation structurée :",
          automationIdea:
            "Créez un flux où chaque candidature reçue par mail est automatiquement analysée selon vos critères et ajoutée à un tableau de présélection scoré, avec les points à vérifier en entretien.",
          prompt: `Agis en tant que recruteur senior rigoureux et attaché à l'équité.
Je te fournis une fiche de poste et un CV. Évalue objectivement l'adéquation, sans discrimination.

Fiche de poste (critères essentiels) : [Collez ici, ex : 3 ans d'expérience, maîtrise de X, gestion d'équipe]
Le CV : [Collez le CV ici]

Produis une fiche d'évaluation :
1. **Adéquation aux critères essentiels** : pour chaque critère, indique Oui / Partiel / Non + la preuve dans le CV.
2. **Points forts** : les 3 atouts les plus pertinents pour CE poste.
3. **Points de vigilance** : ce qui manque ou reste à vérifier en entretien.
4. **Questions à poser en entretien** : 3 questions ciblées sur les zones d'ombre.
Base-toi UNIQUEMENT sur le contenu du CV. Ignore tout élément lié à l'âge, au genre, à l'origine ou à la photo.`,
          tools: [
            {
              name: "Claude / ChatGPT",
              desc: "Pour résumer, structurer et comparer des candidatures selon des critères que vous définissez.",
            },
            {
              name: "ATS avec IA (Recruitee, etc.)",
              desc: "Des logiciels de recrutement qui scorent et classent automatiquement les candidatures reçues.",
            },
            {
              name: "365Talents",
              desc: "Cartographie des compétences internes (Skills Vision) et recrutement prédictif basé sur les talents déjà présents.",
            },
          ],
          otherLevers: [
            {
              title: "Les offres d'emploi",
              desc: "Rédigez des annonces attractives, inclusives et optimisées à partir de la fiche de poste.",
            },
            {
              title: "La synthèse d'entretien",
              desc: "Transformez vos notes d'entretien en compte-rendu structuré et comparable entre candidats.",
            },
            {
              title: "Les réponses aux candidats",
              desc: "Générez des réponses personnalisées et respectueuses, y compris pour les refus.",
            },
            {
              title: "Les trames d'entretien",
              desc: "Préparez une trame d'entretien structurée et des critères d'évaluation homogènes entre candidats.",
            },
            {
              title: "Le sourcing",
              desc: "Rédigez des messages d'approche personnalisés pour contacter des profils passifs sur LinkedIn.",
            },
            {
              title: "Le vivier de talents",
              desc: "Gardez le contact avec les bons profils non retenus grâce à des messages de suivi personnalisés.",
            },
          ],
          bootcampTitle:
            "🚀 RH : Recrutez plus vite et plus juste avec notre Bootcamp",
          bootcamp: [
            "Trier des CV avec l'IA fait gagner des heures. Bâtir un processus de présélection équitable et systématique fait gagner en qualité de recrutement.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre assistant de recrutement : il structure les candidatures selon vos critères et prépare vos entretiens, dans le respect de l'équité.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_7_2",
        label: "L'onboarding et l'administratif d'accueil",
        description:
          "Créer les dossiers, envoyer toujours les mêmes e-mails de bienvenue et planifier les intégrations.",
        result: {
          diagnosticTitle:
            "👥 Votre Diagnostic : L'accueil, un rituel qui se répète à l'identique",
          diagnostic: [
            "Chaque nouvelle recrue déclenche la même séquence : dossier à créer, e-mails de bienvenue à envoyer, planning d'intégration à monter, mêmes documents à transmettre. C'est répétitif, chronophage, et la moindre étape oubliée nuit à la première impression.",
            "L'IA **standardise et pré-remplit** tout ce flux : parcours d'onboarding, e-mails personnalisés, checklists et documents s'assemblent en quelques minutes, pour un accueil impeccable à chaque fois.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Parcours d\'onboarding"',
          quickWinIntro:
            "Ne repartez plus de zéro à chaque arrivée. Donnez le contexte du poste et laissez l'IA générer le parcours et les messages :",
          automationIdea:
            "Reliez votre outil RH à Make : dès qu'une recrue est confirmée, dossier, e-mails de bienvenue, accès et planning d'intégration se créent et s'envoient automatiquement.",
          prompt: `Agis en tant que responsable RH expert en expérience collaborateur.
Prépare le parcours d'onboarding d'une nouvelle recrue.

Poste : [ex : chargé de clientèle]
Équipe / contexte : [ex : équipe de 8 personnes, télétravail partiel]
Outils à maîtriser : [ex : CRM interne, messagerie, logiciel de paie]

Produis :
1. **Un plan d'intégration sur 30 jours** (semaine par semaine : rencontres, formations, premiers objectifs).
2. **Un e-mail de bienvenue** chaleureux à envoyer avant le jour J.
3. **Une checklist administrative** des documents et accès à préparer.
4. **3 questions de suivi** à poser à la recrue à la fin de la première semaine.
Ton : accueillant et rassurant.`,
          tools: [
            {
              name: "Claude / ChatGPT",
              desc: "Pour générer parcours, e-mails et checklists personnalisés en quelques minutes.",
            },
            {
              name: "Notion AI / Make",
              desc: "Pour transformer ces modèles en flux automatisés (documents créés et e-mails envoyés tout seuls).",
            },
            {
              name: "DocuSign",
              desc: "Envoi et signature automatisés des documents d'accueil (contrats, chartes, accès).",
            },
            {
              name: "Motion AI / Reclaim.ai",
              desc: "Optimisent automatiquement les plannings d'intégration et les agendas des équipes.",
            },
          ],
          otherLevers: [
            {
              title: "La base de connaissances RH",
              desc: "Transformez vos procédures en un FAQ interne où les employés trouvent leurs réponses seuls.",
            },
            {
              title: "Les modèles de courriers",
              desc: "Générez attestations, avenants et courriers administratifs à partir de quelques informations.",
            },
            {
              title: "L'offboarding",
              desc: "Standardisez aussi les départs : checklist, entretien de sortie, transfert de savoir.",
            },
            {
              title: "Les livrets d'accueil",
              desc: "Générez un livret d'accueil clair (règles, contacts, outils) personnalisé par service.",
            },
            {
              title: "Les enquêtes d'intégration",
              desc: "Créez des questionnaires de suivi à 30/60/90 jours et synthétisez les retours des recrues.",
            },
            {
              title: "Le parcours par rôle",
              desc: "Adaptez automatiquement le plan d'intégration selon le poste et le service de la recrue.",
            },
          ],
          bootcampTitle:
            "🚀 RH : Offrez un accueil sans faille avec notre Bootcamp",
          bootcamp: [
            "Générer un parcours d'onboarding est un bon début. Automatiser tout le flux administratif d'accueil est un vrai gain de temps et d'image.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre chaîne d'onboarding : dès qu'une recrue est confirmée, documents, e-mails et planning se préparent automatiquement.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_7_3",
        label: "La saisie et le copier-coller",
        description:
          "Transférer manuellement des informations d'un outil à un autre (e-mails, CRM, tableurs).",
        result: {
          diagnosticTitle:
            "👥 Votre Diagnostic : Le copier-coller qui grignote vos journées",
          diagnostic: [
            "Recopier une information d'un e-mail vers un tableur, d'un formulaire vers le CRM, d'un PDF vers un logiciel de paie : ces micro-tâches semblent anodines, mais additionnées elles dévorent des heures chaque semaine et multiplient les risques d'erreur.",
            "L'IA, couplée à l'automatisation, **extrait et transfère l'information** d'un outil à l'autre à votre place : elle lit, structure et remplit, pour vous rendre le temps que le presse-papier vous volait.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Extraction structurée"',
          quickWinIntro:
            "Avant de recopier des données à la main, faites-les extraire proprement. Collez le texte brut (e-mail, document) et obtenez un tableau prêt à coller :",
          automationIdea:
            "Mettez en place un pont Make/Zapier : chaque e-mail ou formulaire entrant est lu par l'IA, les données extraites et poussées directement dans votre CRM et vos tableurs, sans copier-coller.",
          prompt: `Agis en tant qu'assistant de saisie de données ultra-rigoureux.
Je te fournis un texte non structuré (e-mail, formulaire ou document). Extrais les informations demandées.

Champs à extraire : [ex : Nom, Email, Téléphone, Entreprise, Demande]
Format de sortie souhaité : un tableau (colonnes = champs), une ligne par entité trouvée.

Règles strictes :
- N'invente JAMAIS une donnée. Si un champ est absent, écris "N/A".
- Conserve les données telles quelles (n'auto-corrige pas les emails/numéros).
- Si plusieurs personnes/entités sont présentes, crée une ligne pour chacune.

Voici le texte :
[Collez le texte brut ici]`,
          tools: [
            {
              name: "ChatGPT / Claude",
              desc: "Pour extraire des données structurées (tableaux, listes) à partir de texte désordonné.",
            },
            {
              name: "Make / Zapier",
              desc: "Pour connecter vos outils et automatiser réellement le transfert de données, sans copier-coller.",
            },
            {
              name: "ChatPDF / Humata AI",
              desc: "Extraient et interrogent les informations de documents PDF denses en quelques secondes.",
            },
          ],
          otherLevers: [
            {
              title: "La lecture de documents",
              desc: "Extrayez automatiquement les montants et références d'une facture ou d'un bon de commande.",
            },
            {
              title: "Le nettoyage de fichiers",
              desc: "Faites uniformiser et dédupliquer un fichier client mal tenu en quelques secondes.",
            },
            {
              title: "Les rapports automatiques",
              desc: "Transformez des données brutes en un rapport de synthèse lisible, prêt à diffuser.",
            },
            {
              title: "Le tri des e-mails",
              desc: "Faites classer et router automatiquement vos e-mails entrants par catégorie et priorité.",
            },
            {
              title: "Le remplissage de documents",
              desc: "Pré-remplissez des documents récurrents à partir d'une source unique de données.",
            },
            {
              title: "La déduplication de données",
              desc: "Détectez et fusionnez les doublons dans vos bases pour des données propres et fiables.",
            },
          ],
          bootcampTitle:
            "🚀 Admin : Supprimez la saisie manuelle avec notre Bootcamp",
          bootcamp: [
            "Extraire des données avec l'IA est utile. Câbler vos outils pour que l'information circule seule est une libération.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons vos automatisations : e-mails, formulaires et documents alimentent automatiquement votre CRM et vos tableurs, sans un seul copier-coller.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
    ],
  },

  // ===========================================================================
  // PROFIL 8 — 🦅 Indépendant / Solopreneur
  // ===========================================================================
  {
    id: "ID_PRO_8",
    emoji: "🦅",
    label: "Indépendant / Solopreneur",
    question:
      "En tant qu'Indépendant / Solopreneur, quelle est votre plus grande source de surcharge ?",
    pains: [
      {
        id: "ID_PAIN_8_1",
        label: "La prospection et la personnalisation",
        description:
          "Trouver les bons clients et leur écrire sans passer pour un robot commercial.",
        result: {
          diagnosticTitle:
            "🦅 Votre Diagnostic : Prospecter seul, sans y laisser toute son énergie",
          diagnostic: [
            "En solo, vous êtes à la fois la production ET la force de vente. Trouver les bons prospects, comprendre leur besoin et les approcher avec un message qui ne sonne pas « robot commercial » demande un temps et une énergie que vous préféreriez consacrer à vos clients actuels.",
            "L'IA devient votre **assistant commercial** : elle identifie les bons signaux, rédige des approches personnalisées et gère les relances, pour maintenir un flux de prospection régulier sans y sacrifier vos journées.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Approche humaine"',
          quickWinIntro:
            "Ne bâclez plus vos messages de prospection. Collez les infos publiques du prospect et laissez l'IA composer une approche authentique :",
          automationIdea:
            "Automatisez votre routine : chaque prospect ajouté à une liste déclenche son enrichissement et la préparation d'un message d'approche personnalisé, prêt à relire le matin avec votre café.",
          prompt: `Agis en tant qu'indépendant expert en développement commercial doux (sans pression).
Je vais te donner des infos sur un prospect. Rédige un premier message d'approche personnalisé et humain.

Mon activité : [ex : consultant en communication pour associations]
Le problème que je résous : [ex : donner de la visibilité aux petites structures]
Infos sur le prospect : [Collez ici : son activité, une actualité, un besoin visible]

Le message doit :
1. Montrer que je me suis vraiment intéressé à LUI (un détail précis).
2. Apporter une petite valeur ou une observation utile dès le premier message.
3. Proposer un échange léger, sans forcer la vente.
Ton : celui d'un pair sincère, pas d'un commercial. Max 4 phrases.`,
          tools: [
            {
              name: "Claude / ChatGPT",
              desc: "Pour des messages d'approche authentiques, à votre voix, qui ne sonnent pas automatisés.",
            },
            {
              name: "LinkedIn + Lemlist",
              desc: "Pour trouver et approcher vos cibles idéales avec une personnalisation assistée par IA.",
            },
            {
              name: "HubSpot (gratuit)",
              desc: "CRM gratuit avec IA pour suivre vos prospects et prioriser vos relances sans usine à gaz.",
            },
          ],
          otherLevers: [
            {
              title: "Le ciblage client idéal",
              desc: "Définissez précisément votre client idéal pour concentrer vos efforts sur les bons profils.",
            },
            {
              title: "Les relances de valeur",
              desc: "Générez des relances qui apportent une ressource utile plutôt que de simplement « relancer ».",
            },
            {
              title: "La préparation d'appel",
              desc: "Obtenez un briefing rapide sur votre prospect et les bonnes questions avant chaque rendez-vous.",
            },
            {
              title: "Les séquences multicanal",
              desc: "Construisez une séquence e-mail + LinkedIn cohérente qui apporte de la valeur à chaque contact.",
            },
            {
              title: "L'analyse de vos ventes",
              desc: "Faites analyser vos échanges passés pour comprendre ce qui fait vraiment signer vos clients.",
            },
            {
              title: "Le calendrier de relance",
              desc: "Ne perdez plus un prospect : programmez des relances de valeur rappelées automatiquement au bon moment.",
            },
          ],
          bootcampTitle:
            "🚀 Solopreneurs : Un pipeline régulier sans vous épuiser",
          bootcamp: [
            "Personnaliser un message avec l'IA aide ponctuellement. Bâtir une routine de prospection semi-automatisée vous assure un flux constant de clients.",
            "Dans notre Bootcamp IA Pratique — **1 Défi business critique en entrant ➔ 1 Système automatisé opérationnel en sortant** — nous construisons votre machine de prospection : elle repère, personnalise et relance, pour que vous ne soyez plus jamais à court de prospects.",
          ],
          ctaLabel:
            "Découvrir les projets Solopreneurs et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_8_2",
        label: "La création de contenu pour exister",
        description:
          "Alimenter ses réseaux sociaux pour asseoir son autorité sans y laisser ses week-ends.",
        result: {
          diagnosticTitle:
            "🦅 Votre Diagnostic : Être visible sans y sacrifier ses week-ends",
          diagnostic: [
            "Pour un indépendant, la visibilité est vitale : sans contenu, pas d'autorité, pas d'inbound. Mais alimenter régulièrement LinkedIn, Instagram ou une newsletter en plus de son vrai métier finit par déborder sur les soirées et les week-ends.",
            "L'IA devient votre **assistant éditorial** : à partir de votre expertise, elle génère angles, brouillons et déclinaisons, pour tenir une présence régulière en une fraction du temps — et sans sacrifier votre repos.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Une idée → une semaine de posts"',
          quickWinIntro:
            "Ne cherchez plus quoi publier chaque jour. Donnez une idée forte et laissez l'IA en tirer toute une série :",
          automationIdea:
            "Créez une chaîne « idée → publication » : vous dictez une idée, l'IA en fait une semaine de posts, et Buffer/Taplio les planifie automatiquement — vos week-ends sont sauvés.",
          prompt: `Agis en tant que ghostwriter spécialisé dans le personal branding des indépendants.
À partir d'UNE idée, génère une semaine de contenu cohérent pour LinkedIn.

Mon expertise : [ex : coach en gestion du temps pour freelances]
L'idée de départ : [ex : "on ne manque pas de temps, on manque de priorités"]
Ma voix : [ex : directe, un peu provocante, orientée action]

Produis 5 posts, un par jour, qui déclinent l'idée sous différents angles :
- Jour 1 : un post d'opinion tranchée (accroche forte).
- Jour 2 : une histoire personnelle / cas client.
- Jour 3 : un post pratique (liste ou méthode).
- Jour 4 : un mythe à déconstruire.
- Jour 5 : un post qui invite à l'échange (question à l'audience).
Pour chacun : une accroche percutante + le corps du texte. Ton humain, zéro langue de bois.`,
          tools: [
            {
              name: "Claude (Sonnet)",
              desc: "Le plus naturel pour écrire à votre voix, sans le ton « corporate » reconnaissable de l'IA.",
            },
            {
              name: "Taplio / Canva",
              desc: "Pour planifier vos posts LinkedIn et créer les visuels associés rapidement.",
            },
            {
              name: "Notion AI",
              desc: "Votre « second cerveau » pour capitaliser idées, notes et une base de contenus réutilisables.",
            },
          ],
          otherLevers: [
            {
              title: "Le recyclage intelligent",
              desc: "Transformez un ancien post performant ou un appel client en nouveau contenu.",
            },
            {
              title: "La newsletter",
              desc: "Compilez vos meilleures idées de la semaine en une newsletter prête à envoyer.",
            },
            {
              title: "Les scripts vidéo",
              desc: "Générez des scripts courts et rythmés pour vos Reels ou vidéos YouTube.",
            },
            {
              title: "Les carrousels",
              desc: "Transformez une idée en carrousel LinkedIn ou Instagram structuré, slide par slide.",
            },
            {
              title: "La preuve sociale",
              desc: "Reformulez un retour client en témoignage ou étude de cas percutante pour votre site.",
            },
            {
              title: "La réutilisation de contenus",
              desc: "Redonnez vie à vos meilleurs posts en les réécrivant sous un nouvel angle.",
            },
          ],
          bootcampTitle:
            "🚀 Solopreneurs : Une présence régulière et automatisée",
          bootcamp: [
            "Générer des posts avec l'IA fait gagner du temps. Bâtir une machine de contenu qui tourne en arrière-plan vous rend vos week-ends.",
            "Dans notre Bootcamp IA Pratique — **1 Défi business critique en entrant ➔ 1 Système automatisé opérationnel en sortant** — nous construisons votre machine à créer du contenu LinkedIn : de l'idée à la publication planifiée, à votre voix, sans y passer vos soirées.",
          ],
          ctaLabel:
            "Découvrir les projets Solopreneurs et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_8_3",
        label: "La rédaction de propositions commerciales",
        description:
          "Passer des heures à structurer un devis ou une offre sur-mesure après un appel de découverte.",
        result: {
          diagnosticTitle:
            "🦅 Votre Diagnostic : Le temps de vente non-facturable qui grignote votre rentabilité",
          diagnostic: [
            "En tant que solopreneur ou indépendant, chaque heure de votre journée compte. Pourtant, vous passez une partie importante de votre semaine à faire des tâches « gratuites » : après un appel de découverte passionnant avec un prospect, vous devez passer 2 à 3 heures à rédiger une proposition commerciale sur-mesure, structurer vos offres, calibrer vos tarifs et relire vos devis.",
            "Ce temps de vente réduit votre temps de production facturable et crée une surcharge cognitive constante. L'IA peut agir comme votre **Directeur Commercial Virtuel** pour diviser par 4 le temps de rédaction de vos offres, tout en maximisant leur impact persuasif.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Le Rédacteur de Propositions Persuasives"',
          quickWinIntro:
            "Ne partez plus d'une feuille blanche pour vos devis complexes. Prenez simplement des notes rapides pendant votre appel découverte (ou dictez un résumé vocal des besoins de votre client), puis donnez-les à l'IA avec ce prompt structuré selon les meilleures techniques de copywriting :",
          automationIdea:
            "Reliez votre prise de notes vocale à un scénario : après chaque appel, la proposition est rédigée, transformée en devis, et le suivi de facturation (Stripe/Indy) est déclenché automatiquement.",
          prompt: `Agis en tant que Concepteur-Rédacteur Commercial et Copywriter d'élite B2B.
Je vais te donner les notes brutes de mon entretien avec un client potentiel.
Ton objectif est de rédiger la structure d'une proposition commerciale ultra-persuasive.

Structure la proposition de la manière suivante :
1. **La Formulation du Problème** : Reformule les frustrations et le besoin urgent du client avec empathie, pour lui montrer qu'il est parfaitement compris (Utilise ses propres mots si présents dans les notes).
2. **L'État Futur Souhaité** : Décris à quoi ressemblera sa situation une fois que nous aurons travaillé ensemble (les bénéfices, pas seulement les fonctionnalités).
3. **La Solution (Ma Méthode)** : Présente mon accompagnement découpé en 3 phases logiques et digestes.
4. **Pourquoi moi** : Explique pourquoi mon approche est unique par rapport aux solutions classiques du marché.

Voici mes notes brutes de l'appel :
[Collez vos notes de réunion ou la transcription de votre résumé vocal ici]`,
          tools: [
            {
              name: "ChatGPT (GPT-4o) ou Claude (Sonnet)",
              desc: "Les deux leaders incontestés de la rédaction persuasive. Claude aura tendance à adopter un ton moins « générique » et plus naturel que ChatGPT.",
            },
            {
              name: "Loom ou Vocal Memos",
              desc: "Prenez l'habitude de vous enregistrer en audio pendant 2 minutes juste après votre appel client pour résumer le besoin. Transcrivez cet audio gratuit et passez-le au prompt. Vous gagnerez des heures d'écriture.",
            },
            {
              name: "Indy / Pennylane",
              desc: "Automatisez le passage devis → facture et le suivi administratif (Indy est pensé pour les indépendants français).",
            },
          ],
          otherLevers: [
            {
              title: "Création de contenu automatique",
              desc: "Automatisez la création de vos carrousels et de vos posts LinkedIn pour attirer des clients en continu sans y passer vos week-ends.",
            },
            {
              title: "Hyper-personnalisation de la prospection",
              desc: "Laissez l'IA analyser le profil LinkedIn d'un prospect clé pour vous suggérer un message d'approche unique et percutant.",
            },
            {
              title: "Clonage de temps administratif",
              desc: "Automatisez le flux de vos devis, factures et relances en reliant vos outils (Airtable, Stripe, Gmail) via des scénarios intelligents.",
            },
            {
              title: "Les études de cas",
              desc: "Transformez une mission réussie en étude de cas qui vend votre expertise à votre place.",
            },
            {
              title: "L'onboarding client",
              desc: "Générez vos e-mails et documents de démarrage de mission pour lancer chaque projet du bon pied.",
            },
            {
              title: "La relance de devis",
              desc: "Programmez des relances automatiques et polies sur vos devis en attente de réponse.",
            },
          ],
          bootcampTitle:
            "🚀 Solopreneurs : Multipliez votre productivité par 2 avec notre Bootcamp",
          bootcamp: [
            "La différence entre un indépendant débordé et un solopreneur libre réside dans les systèmes qu'il utilise. Savoir exécuter des prompts à la main est un bon début, mais cela reste une tâche manuelle de plus sur votre liste.",
            "Notre Bootcamp IA Pratique est basé sur une méthodologie d'action implacable : **1 Défi business critique en entrant ➔ 1 Système automatisé opérationnel en sortant.** Vous choisirez l'outil numéro un dont votre entreprise a besoin pour grandir (votre générateur de devis sur-mesure, votre système de prospection automatique ou votre machine à créer du contenu LinkedIn). Ensemble, nous le construirons et l'automatiserons de bout en bout.",
          ],
          ctaLabel:
            "Découvrir les projets Solopreneurs et réserver un appel de cadrage",
        },
      },
    ],
  },

  // ===========================================================================
  // PROFIL 9 — 📊 Finance et Comptabilité
  // ===========================================================================
  {
    id: "ID_PRO_9",
    emoji: "📊",
    label: "Finance et Comptabilité",
    question:
      "En tant que professionnel de la Finance / Compta, qu'est-ce qui alourdit vos semaines ?",
    pains: [
      {
        id: "ID_PAIN_9_1",
        label: "La saisie et le rapprochement bancaire",
        description:
          "Vérifier manuellement les lignes de compte, chasser les erreurs de factures et les reçus manquants.",
        result: {
          diagnosticTitle:
            "📊 Votre Diagnostic : Le rapprochement, ce marathon mensuel",
          diagnostic: [
            "Vérifier ligne à ligne, rapprocher les relevés des factures, traquer un reçu manquant ou une erreur de quelques centimes : le rapprochement bancaire est indispensable mais mécanique, répétitif et propice à la fatigue et aux erreurs.",
            "L'IA, associée à vos outils, **repère les anomalies et structure l'information** : elle catégorise les transactions, signale les écarts et extrait les données des justificatifs, pour recentrer votre expertise sur l'analyse plutôt que sur la saisie.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Détecteur d\'anomalies"',
          quickWinIntro:
            "Avant de pointer un relevé à la main, faites-le pré-analyser. Collez vos lignes (anonymisées) et laissez l'IA repérer ce qui cloche :",
          automationIdea:
            "Connectez votre banque et vos factures à un outil comme Pennylane : le rapprochement est pré-fait automatiquement, et l'IA ne vous soumet que les anomalies à trancher.",
          prompt: `Agis en tant que comptable senior méticuleux, spécialiste du contrôle.
Je te fournis une liste de transactions (données non sensibles / anonymisées). Aide-moi à repérer ce qui mérite un contrôle.

Voici les transactions (date, libellé, montant) :
[Collez vos lignes ici]

Analyse et signale :
1. **Doublons potentiels** : transactions très similaires (même montant/libellé rapproché).
2. **Anomalies** : montants inhabituels, libellés vagues, écarts suspects.
3. **Catégorisation** : propose une catégorie comptable pour chaque ligne.
4. **À vérifier en priorité** : les 3 lignes qui méritent ton attention en premier, et pourquoi.
N'invente aucun chiffre. Si une ligne est ambiguë, dis-le plutôt que de deviner.`,
          tools: [
            {
              name: "ChatGPT / Claude",
              desc: "Pour catégoriser, repérer des anomalies et structurer des données comptables (sur des données anonymisées).",
            },
            {
              name: "Dext / Pennylane",
              desc: "Des outils comptables qui utilisent l'IA pour extraire les données des factures et automatiser le rapprochement.",
            },
            {
              name: "H2O.ai",
              desc: "Détection d'anomalies et de fraudes dans les écritures comptables par apprentissage automatique.",
            },
          ],
          otherLevers: [
            {
              title: "L'extraction de factures",
              desc: "Récupérez automatiquement montants, TVA et références depuis un lot de factures PDF.",
            },
            {
              title: "La relance des impayés",
              desc: "Générez des relances client graduées, fermes mais courtoises, adaptées à l'ancienneté de la dette.",
            },
            {
              title: "Les écritures récurrentes",
              desc: "Faites préparer les libellés et affectations des écritures qui reviennent chaque mois.",
            },
            {
              title: "Les relances d'impayés",
              desc: "Générez des relances graduées et personnalisées selon l'ancienneté de la créance.",
            },
            {
              title: "Le contrôle de cohérence",
              desc: "Faites vérifier la concordance entre plusieurs documents (facture, bon de commande, livraison).",
            },
            {
              title: "Le suivi de trésorerie",
              desc: "Obtenez une vue claire et à jour de vos entrées/sorties à partir de vos écritures.",
            },
          ],
          bootcampTitle:
            "🚀 Finance : Automatisez la saisie avec notre Bootcamp",
          bootcamp: [
            "Repérer des anomalies avec l'IA fait gagner du temps. Automatiser l'extraction et le rapprochement vous libère des journées entières.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre chaîne de traitement : les justificatifs sont lus, les données extraites et pré-rapprochées automatiquement, pour que vous vous concentriez sur le contrôle et le conseil.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_9_2",
        label: "La veille réglementaire et fiscale",
        description:
          "Suivre l'évolution constante des lois et analyser la conformité des déclarations.",
        result: {
          diagnosticTitle:
            "📊 Votre Diagnostic : Courir après une réglementation qui ne s'arrête jamais",
          diagnostic: [
            "Lois de finances, seuils, taux, obligations déclaratives : la réglementation fiscale et comptable évolue en permanence. Rester à jour, comprendre l'impact concret d'un texte et s'assurer de la conformité demande une veille constante et chronophage — avec un vrai risque en cas d'oubli.",
            "L'IA devient votre **assistant de veille** : elle vulgarise un texte réglementaire dense, en extrait les impacts pratiques et vous aide à vérifier des points de conformité — à condition de toujours recouper avec la source officielle.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Décryptage réglementaire"',
          quickWinIntro:
            "Face à un texte réglementaire indigeste, ne le lisez pas dix fois. Collez-le et laissez l'IA en extraire l'essentiel opérationnel :",
          automationIdea:
            "Créez un agent de veille réglementaire : chaque nouveau texte publié sur vos sources est automatiquement résumé en mémo d'impact et déposé dans votre espace d'équipe, avec le lien vers la source.",
          prompt: `Agis en tant qu'expert-comptable pédagogue qui explique la réglementation à un dirigeant pressé.
Je te fournis un extrait de texte réglementaire / fiscal. Explique-m'en la portée pratique.

Voici le texte :
[Collez le texte réglementaire ici]

Produis :
1. **En clair** : que dit ce texte, en langage simple, en 3 phrases ?
2. **Qui est concerné** et à partir de quand (dates, seuils) ?
3. **Ce que ça change concrètement** : les actions à prévoir pour être en conformité.
4. **Points de vigilance** : les zones d'interprétation ou les risques.
IMPORTANT : rappelle-moi de vérifier auprès de la source officielle, et ne donne pas de conseil définitif là où le texte est ambigu. Signale toute incertitude.`,
          tools: [
            {
              name: "Claude (Sonnet)",
              desc: "Le plus fiable pour vulgariser un texte juridique dense sans en trahir le sens.",
            },
            {
              name: "NotebookLM (Google)",
              desc: "Uploadez vos textes de référence et interrogez-les avec citations, pour une veille sourcée et sans hallucination.",
            },
            {
              name: "ChatPDF / Humata AI",
              desc: "Interrogez un texte réglementaire ou fiscal dense en langage naturel pour en extraire l'essentiel.",
            },
          ],
          otherLevers: [
            {
              title: "Les notes de synthèse",
              desc: "Transformez une nouvelle réglementation en une note d'une page pour vos clients ou votre direction.",
            },
            {
              title: "Les checklists de conformité",
              desc: "Générez une checklist des obligations applicables à un type de structure donné.",
            },
            {
              title: "La réponse aux questions clients",
              desc: "Préparez des explications claires aux questions fiscales récurrentes de vos clients.",
            },
            {
              title: "Les mémos internes",
              desc: "Transformez une évolution de la loi en mémo d'application concret pour vos équipes.",
            },
            {
              title: "La comparaison de versions",
              desc: "Faites repérer ce qui a changé entre deux versions d'un texte réglementaire ou d'une convention.",
            },
            {
              title: "La FAQ de conformité",
              desc: "Constituez une base de réponses fiables aux questions réglementaires fréquentes de vos équipes.",
            },
          ],
          bootcampTitle:
            "🚀 Finance : Une veille fiable et efficace avec notre Bootcamp",
          bootcamp: [
            "Décrypter un texte avec l'IA fait gagner du temps. Bâtir un système de veille sourcé et fiable est un atout de conformité durable.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre assistant de veille : il suit vos textes de référence, en extrait les impacts et vous alerte, toujours avec les sources pour vérification.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
      {
        id: "ID_PAIN_9_3",
        label: "La construction de reportings et prévisions",
        description:
          "Se battre avec des tableurs Excel complexes pour sortir les bilans ou les budgets.",
        result: {
          diagnosticTitle:
            "📊 Votre Diagnostic : La bataille sans fin contre les tableurs",
          diagnostic: [
            "Construire un reporting mensuel, monter un budget prévisionnel, jongler avec des formules Excel qui cassent au moindre changement : produire des états financiers clairs et fiables absorbe un temps considérable, au détriment de l'analyse qui, elle, crée vraiment de la valeur.",
            "L'IA devient votre **copilote analytique** : elle vous aide à construire des formules complexes, à interpréter vos chiffres et à rédiger le commentaire de gestion, pour passer plus vite du tableau brut à l'insight décisionnel.",
          ],
          quickWinTitle:
            '🔥 Votre Quick Win : Le prompt "Commentaire de gestion"',
          quickWinIntro:
            "Ne rédigez plus vos analyses de chiffres à la main. Collez vos données de synthèse (anonymisées) et laissez l'IA rédiger le commentaire :",
          automationIdea:
            "Automatisez la clôture : vos données alimentent un tableau de bord Power BI qui se met à jour seul, et l'IA génère le commentaire de gestion associé, prêt pour votre comité.",
          prompt: `Agis en tant que Directeur Administratif et Financier (DAF) expérimenté.
Je te fournis des données de synthèse (chiffres non sensibles). Rédige un commentaire de gestion clair pour un comité de direction.

Voici les données (ex : CA, marge, charges, écart vs budget, vs N-1) :
[Collez vos chiffres ici]

Produis :
1. **Faits marquants** : les 3 évolutions les plus importantes, chiffrées.
2. **Explications probables** : hypothèses d'analyse (à confirmer), sans surinterpréter.
3. **Points de vigilance** : ce qui doit alerter la direction.
4. **Recommandations** : 2 actions concrètes à envisager.
Reste factuel, appuie chaque affirmation sur un chiffre, et distingue clairement les faits des hypothèses.`,
          tools: [
            {
              name: "ChatGPT (Advanced Data Analysis)",
              desc: "Uploadez un fichier Excel/CSV et faites-lui calculer, visualiser et commenter vos données directement.",
            },
            {
              name: "Claude (Sonnet)",
              desc: "Excellent pour rédiger un commentaire de gestion nuancé et pour construire des formules Excel complexes.",
            },
            {
              name: "Power BI / Zoho Analytics",
              desc: "Tableaux de bord et prévision de trésorerie (cash forecasting) à partir de vos historiques.",
            },
            {
              name: "Forecasty.AI",
              desc: "Spécialisé dans la prévision financière et l'interprétation des historiques de vente.",
            },
          ],
          otherLevers: [
            {
              title: "L'aide aux formules",
              desc: "Décrivez ce que vous voulez obtenir et obtenez la formule Excel (ou la macro) prête à l'emploi.",
            },
            {
              title: "Les scénarios prévisionnels",
              desc: "Faites modéliser rapidement plusieurs hypothèses de budget (optimiste, réaliste, pessimiste).",
            },
            {
              title: "Les tableaux de bord",
              desc: "Transformez des données brutes en indicateurs clés lisibles pour votre direction.",
            },
            {
              title: "Les slides de comité",
              desc: "Transformez votre reporting en slides claires et narratives, prêtes pour votre comité de direction.",
            },
            {
              title: "La modélisation Excel",
              desc: "Décrivez un calcul complexe et obtenez la formule, la macro ou le tableau croisé prêt à l'emploi.",
            },
            {
              title: "L'analyse d'écarts",
              desc: "Faites expliquer automatiquement les écarts entre réalisé, budget et N-1, chiffres à l'appui.",
            },
          ],
          bootcampTitle:
            "🚀 Finance : Passez du tableur à l'analyse avec notre Bootcamp",
          bootcamp: [
            "Faire commenter un reporting par l'IA fait gagner du temps. Automatiser la production de vos états et de leur analyse est un saut de productivité.",
            "Dans notre Bootcamp IA Pratique — **1 Objectif clair en entrant ➔ 1 Système opérationnel en sortant** — nous construisons votre chaîne de reporting : vos données alimentent automatiquement des tableaux de bord et un commentaire de gestion prêt à présenter.",
          ],
          ctaLabel:
            "Découvrir le programme du Bootcamp et réserver un appel de cadrage",
        },
      },
    ],
  },
];

// -----------------------------------------------------------------------------
//  Helpers de recherche
// -----------------------------------------------------------------------------

export function getProfile(profileId: string): Profile | undefined {
  return PROFILES.find((p) => p.id === profileId);
}

export function getPain(
  profileId: string,
  painId: string
): Pain | undefined {
  return getProfile(profileId)?.pains.find((p) => p.id === painId);
}

export function getResult(
  profileId: string,
  painId: string
): ResultTemplate | undefined {
  return getPain(profileId, painId)?.result;
}

/** Libellés lisibles pour l'admin */
export function labelForProfile(profileId: string): string {
  const p = getProfile(profileId);
  return p ? `${p.emoji} ${p.label}` : profileId;
}

export function labelForPain(profileId: string, painId: string): string {
  return getPain(profileId, painId)?.label ?? painId;
}

export function labelForMaturity(maturityId: string): string {
  return MATURITY_OPTIONS.find((m) => m.id === maturityId)?.label ?? maturityId;
}
