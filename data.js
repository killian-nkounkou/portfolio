/*
  data.js — CONTENU DU PORTFOLIO & ÉPREUVE E4
  ============================================
  Centralise les informations de profil, compétences (reliées aux blocs E5),
  expériences, projets détaillés (stage + dépôts GitHub), matrice E5 et veille.
*/

const PORTFOLIO_DATA = {

  // ---------------------------------------------------------------
  // IDENTITÉ
  // ---------------------------------------------------------------
  profile: {
    name: "Killian Nkounkou",
    role: "Étudiant BTS SIO SLAM — 2ᵉ année | Dossier Épreuve E5",
    tagline: "Je conçois, développe et sécurise des applications web et métiers, de la modélisation Merise/SQL jusqu'au déploiement.",
    location: "Orléans, France (Permis B)",
    email: "killiannkounkou06@gmail.com",
    phone: "06 21 04 64 48",
    github: "https://github.com/killian-nkounkou",
    linkedin: "https://www.linkedin.com/in/killian-nkounkou",
    cvFile: "CV — Killian Nkounkou.pdf",
    availability: "2ᵉ année BTS SIO SLAM (2025 — 2027) • Candidat L3 Pro Administration & Sécurité des Systèmes et Réseaux",
    summary: "Étudiant en 2ᵉ année de BTS SIO option SLAM (Solutions Logicielles et Applications Métiers) au Lycée Benjamin Franklin d'Orléans, je présente ici mes réalisations en stage et mes dépôts GitHub en lien direct avec les compétences évaluées lors de l'épreuve E5.",
    softSkills: ["Autonome", "Esprit analytique", "Créatif", "Curieux", "Travail en équipe (SCRUM)"]
  },

  // ---------------------------------------------------------------
  // COMPÉTENCES TECHNIQUES (RELIÉES AUX COMPÉTENCES E4)
  // ---------------------------------------------------------------
  skillGroups: [
    {
      category: "Développement Web",
      e5Bloc: "E5 • Développer la présence en ligne • Mettre à disposition un service",
      skills: [
        { name: "PHP (PDO / MVC)", proof: "gsbv_2026" },
        { name: "JavaScript (ES6+)", proof: "Mode-projection" },
        { name: "HTML5 / CSS3", proof: "Signal Net 41" },
        { name: "jQuery & Ajax", proof: "Formation SLAM" },
        { name: "Bootstrap & CodeIgniter", proof: "Formation SLAM" }
      ]
    },
    {
      category: "POO & Développement Mobile",
      e5Bloc: "E5 • Mettre à disposition des utilisateurs un service informatique",
      skills: [
        { name: "Java & JUnit (tests)", proof: "Formation SLAM" },
        { name: "Python", proof: "Scripts & CTF" },
        { name: "Android Studio (XML)", proof: "Formation SLAM" },
        { name: "SonarQube (qualité)", proof: "Patrimoine IT" }
      ]
    },
    {
      category: "Bases de données (SGBDR)",
      e5Bloc: "E5 • Gérer le patrimoine informatique",
      skills: [
        { name: "MySQL", proof: "gsbv_2026" },
        { name: "MariaDB", proof: "Environnement dev" },
        { name: "SQL Server", proof: "Formation SLAM" },
        { name: "SQLite", proof: "Mobile / Local" }
      ]
    },
    {
      category: "Conception & Gestion de projet",
      e5Bloc: "E5 • Travailler en mode projet",
      skills: [
        { name: "Merise (MCD / MLD)", proof: "gsbv_2026" },
        { name: "UML", proof: "Conception" },
        { name: "Méthode Agile SCRUM", proof: "Mode-projection" },
        { name: "Trello & GanttProject", proof: "Suivi & planning" }
      ]
    },
    {
      category: "Cybersécurité & Droit IT",
      e5Bloc: "E5 • Gérer le patrimoine informatique • Présence en ligne",
      skills: [
        { name: "Requêtes préparées (anti-SQLi)", proof: "gsbv_2026" },
        { name: "Hachage & sessions sécurisées", proof: "PassionHub" },
        { name: "Jetons JWT & CSRF", proof: "Sécurité web" },
        { name: "Conformité RGPD & HTTPS", proof: "Signal Net 41" }
      ]
    },
    {
      category: "CMS & Outils Métier",
      e5Bloc: "E5 • Répondre aux incidents et demandes d'assistance et d'évolution",
      skills: [
        { name: "GLPI (Gestion de parc / tickets)", proof: "Incidents" },
        { name: "WordPress & WooCommerce", proof: "Présence en ligne" },
        { name: "Composer", proof: "Dépendances PHP" },
        { name: "Doxygen", proof: "Documentation" }
      ]
    },
    {
      category: "Environnement & Versioning",
      e5Bloc: "E5 • Gérer le patrimoine informatique • Mettre à disposition un service",
      skills: [
        { name: "Git / GitHub (Sublime Merge)", proof: "4 dépôts actifs" },
        { name: "VS Code & Eclipse IDE", proof: "Développement" },
        { name: "XAMPP & Hébergement Web", proof: "Signal Net 41" },
        { name: "Linux / Windows / macOS", proof: "Multi-OS" },
        { name: "VirtualBox", proof: "Virtualisation" }
      ]
    },
    {
      category: "Veille, IA & Communication",
      e5Bloc: "E5 • Organiser son développement professionnel",
      skills: [
        { name: "Vibe-coding & IA générative (audit/itérations)", proof: "Mode-projection" },
        { name: "Veille cybersécurité (FIDO2 / ANSSI)", proof: "Support .pptx" },
        { name: "Français (natif)", proof: "Rédaction / Oral" },
        { name: "Anglais (Niveau B1 — technique)", proof: "Doc / GitHub" }
      ]
    }
  ],

  // ---------------------------------------------------------------
  // PARCOURS
  // ---------------------------------------------------------------
  education: [
    {
      period: "2025 — 2027 (2ᵉ année en cours)",
      title: "BTS SIO — option SLAM",
      place: "Lycée Benjamin Franklin — Orléans (45)",
      detail: "Solutions Logicielles et Applications Métiers : conception d'applications, SGBDR et cybersécurité."
    },
    {
      period: "2023 — 2024",
      title: "Baccalauréat STI2D",
      place: "Lycée Maurice Genevoix — Ingré (45)",
      detail: "Sciences et Technologies de l'Industrie et du Développement Durable."
    },
    {
      period: "2021",
      title: "Diplôme National du Brevet",
      place: "Collège René Cassin — Ouzouer-le-Marché (41)",
      detail: ""
    }
  ],

  educationGoal: {
    title: "Poursuite d'études envisagée",
    detail: "Licence Professionnelle (L3 Pro) Métiers de l'informatique — Administration et sécurité des systèmes et réseaux"
  },

  // ---------------------------------------------------------------
  // EXPÉRIENCES PROFESSIONNELLES
  // ---------------------------------------------------------------
  experience: [
    {
      period: "Mai — Juin 2026",
      title: "Développeur Web & Identité Visuelle — Stage (1ʳᵉ année BTS)",
      place: "Signal Net 41",
      url: "https://www.signal-net.fr",
      tasks: [
        "Conception, développement et mise en ligne du site vitrine professionnel (www.signal-net.fr)",
        "Sécurisation de l'application web (HTTPS, protection des formulaires, bonnes pratiques)",
        "Configuration de l'hébergement web et du nom de domaine",
        "Création de l'identité visuelle (flyers) et déploiement de la présence sur les réseaux sociaux"
      ]
    },
    {
      period: "2024 — 2025",
      title: "Préparateur de commandes — CDD",
      place: "Amazon",
      url: "",
      tasks: [
        "Tri, rangement et préparation des commandes dans le respect des délais et normes qualité",
        "Manutention et travail en équipe au sein d'un environnement logistique rythmé"
      ]
    }
  ],

  // ---------------------------------------------------------------
  // PROJETS DÉTAILLÉS (STAGE + DÉPÔTS GITHUB)
  // ---------------------------------------------------------------
  projects: [
    {
      title: "Site vitrine & Identité numérique — Signal Net 41",
      period: "Mai — Juin 2026",
      context: "Stage en entreprise (1ʳᵉ année BTS SIO)",
      description: "Conception, sécurisation et mise en production complète de la présence en ligne d'une entreprise de nettoyage et d'entretien.",
      highlights: [
        "Développement et intégration responsive du site vitrine présentant les prestations et la prise de contact (www.signal-net.fr).",
        "Sécurisation des formulaires et mise en place du certificat SSL (HTTPS) lors de la configuration de l'hébergement.",
        "Création de supports de communication (flyers) et déploiement des profils sur les réseaux sociaux."
      ],
      e5Competences: "E5 : Développer la présence en ligne de l'organisation • Mettre à disposition un service informatique",
      stack: ["HTML5", "CSS3", "PHP", "JavaScript", "Sécurité Web", "Hébergement"],
      link: "https://www.signal-net.fr",
      repo: ""
    },
    {
      title: "GSB v2026 — Gestion des Comptes-Rendus & Praticiens",
      period: "2026",
      context: "Projet BTS SIO SLAM (2ᵉ année) • Dépôt GitHub",
      description: "Application métier de suivi des visites des délégués médicaux, des praticiens de santé et des échantillons pharmaceutiques pour le laboratoire Galaxy Swiss Bourdin.",
      highlights: [
        "Modélisation complète des données sous Merise (MCD/MLD) et implémentation de la base relationnelle sous MySQL.",
        "Développement des fonctionnalités CRUD en PHP / PDO (saisie des comptes-rendus, consultation des praticiens et médicaments).",
        "Sécurisation des accès et protection contre les injections SQL via requêtes préparées paramétrées."
      ],
      e5Competences: "E5 : Gérer le patrimoine informatique • Mettre à disposition un service informatique • Travailler en mode projet",
      stack: ["PHP", "PDO", "MySQL", "Merise", "HTML/CSS", "Git"],
      link: "",
      repo: "https://github.com/killian-nkounkou/gsbv_2026"
    },
    {
      title: "Mode-Projection — Application de projection & régie scénique",
      period: "2026",
      context: "Projet collaboratif • Vibe-coding (IA) • Dépôt GitHub",
      description: "Application de présentation et de projection multi-langue destinée à l'affichage scénique (paroles, textes, régie vidéo et flux OBS Studio), conçue via une approche de vibe-coding (prototypage rapide et itératif assisté par IA).",
      highlights: [
        "Prototypage rapide et développement itératif assisté par IA (vibe-coding) : rédaction de prompts techniques ciblés, audit du code généré, débogage et validation fonctionnelle.",
        "Gestion et affichage dynamique d'une bibliothèque de contenus (chants, textes structurés, import XML/JSON) avec interface de contrôle inspirée de ProPresenter.",
        "Support de l'internationalisation (FR/EN), intégration OBS Studio et travail collaboratif versionné sur GitHub."
      ],
      e5Competences: "E5 : Travailler en mode projet • Mettre à disposition un service informatique • Organiser son développement professionnel",
      stack: ["Vibe-coding (IA)", "HTML5 / CSS3", "JavaScript (ES6+)", "JSON / XML (LocalStorage)", "OBS Studio", "Git"],
      link: "",
      repo: "https://github.com/killian-nkounkou/Mode-projection"
    },
    {
      title: "PassionHub — Plateforme web communautaire & authentification",
      period: "2025 — 2026",
      context: "Projet BTS SIO SLAM (1ʳᵉ année) • Dépôt GitHub",
      description: "Application web dynamique développée en PHP/PDO et MySQL permettant le partage de contenus thématiques avec gestion complète des utilisateurs, authentification sécurisée et administration.",
      highlights: [
        "Conception de la base de données relationnelle sous MySQL et accès aux données via PHP / PDO avec requêtes préparées.",
        "Implémentation de l'inscription, de la connexion sécurisée (hachage des mots de passe, gestion des sessions PHP) et des droits d'accès.",
        "Structuration claire du code et documentation technique en vue de la revue de code de 1ʳᵉ année BTS SIO."
      ],
      e5Competences: "E5 : Gérer le patrimoine informatique • Développer la présence en ligne • Mettre à disposition un service informatique",
      stack: ["PHP", "PDO", "MySQL", "HTML5", "CSS3", "Git"],
      link: "",
      repo: "https://github.com/killian-nkounkou/Passion-hub"
    },
    {
      title: "Portfolio & Dossier de Veille Technologique",
      period: "2026",
      context: "Projet personnel • Dépôt GitHub",
      description: "Vitrine professionnelle développée sans framework lourd pour présenter mon parcours, mes réalisations BTS SIO SLAM, ma matrice E5 et ma veille cybersécurité.",
      highlights: [
        "Architecture modulaire pilotée par un fichier de configuration centralisé (data.js) permettant une mise à jour rapide.",
        "Intégration d'un tableau de correspondance avec le référentiel E5 et d'un support de veille téléchargeable (.pptx).",
        "Déploiement continu via GitHub et GitHub Pages."
      ],
      e5Competences: "E5 : Développer la présence en ligne • Organiser son développement professionnel",
      stack: ["HTML5", "CSS3", "JavaScript Vanilla", "GitHub Pages"],
      link: "https://killian-nkounkou.github.io/portfolio/",
      repo: "https://github.com/killian-nkounkou/portfolio"
    }
  ],

  // ---------------------------------------------------------------
  // ÉPREUVE E4 — CORRESPONDANCE COMPÉTENCES & RÉALISATIONS
  // ---------------------------------------------------------------
  e5: {
    title: "Lien avec l'épreuve E5 (Support et mise à disposition de services informatiques)",
    subtitle: "Tableau de correspondance entre les 6 blocs de compétences du référentiel BTS SIO et les preuves concrètes issues de mon stage et de mes dépôts GitHub.",
    rows: [
      {
        bloc: "Gérer le patrimoine informatique",
        attendus: "Recenser et identifier les ressources numériques, exploiter des référentiels, normes et standards, vérifier les niveaux d'habilitation, la continuité, les sauvegardes et les règles d'utilisation.",
        preuves: "Modélisation Merise (MCD/MLD) & bases MySQL sur gsbv_2026 et PassionHub ; gestion de version sur GitHub (Passion-hub, gsbv_2026, Mode-projection, portfolio) ; requêtes préparées PDO, hachage et conformité RGPD."
      },
      {
        bloc: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
        attendus: "Collecter, suivre et orienter des demandes ; traiter des demandes concernant les services réseau et système, applicatifs et les applications.",
        preuves: "Analyse et correction de bugs PHP/SQL et d'affichage sur gsbv_2026 et Mode-projection ; tests de formulaires et suivi des tickets sur Trello / GLPI."
      },
      {
        bloc: "Développer la présence en ligne de l'organisation",
        attendus: "Participer à la valorisation de l'image de l'organisation sur les médias numériques (cadre juridique et enjeux économiques), référencer les services en ligne et participer à l'évolution d'un site Web.",
        preuves: "Stage Signal Net 41 (conception, sécurisation HTTPS et mise en ligne de www.signal-net.fr, flyers, réseaux sociaux) et publication de ce portfolio sur GitHub Pages."
      },
      {
        bloc: "Travailler en mode projet",
        attendus: "Analyser les objectifs et les modalités d'organisation d'un projet, planifier les activités, évaluer les indicateurs de suivi d'un projet et analyser les écarts.",
        preuves: "Développement collaboratif par vibe-coding (prototypage itératif assisté par IA, revue et intégration) sur le dépôt Mode-projection ; conduite du projet gsbv_2026 avec méthode SCRUM, Trello et GanttProject."
      },
      {
        bloc: "Mettre à disposition des utilisateurs un service informatique",
        attendus: "Réaliser les tests d'intégration et d'acceptation d'un service, déployer un service et accompagner les utilisateurs dans la mise en place d'un service.",
        preuves: "Déploiement en production et configuration d'hébergement chez Signal Net 41 ; mise à disposition des interfaces métier sur gsbv_2026 et de la régie d'affichage Mode-projection."
      },
      {
        bloc: "Organiser son développement professionnel",
        attendus: "Mettre en place son environnement d'apprentissage personnel, mettre en œuvre des outils et stratégies de veille informationnelle, gérer son identité professionnelle et développer son projet professionnel.",
        preuves: "Veille technologique sur l'évolution des méthodes d'authentification (Passkeys FIDO2, MFA Fatigue ANSSI, biométrie comportementale + support .pptx), profil GitHub actif et poursuite d'études en L3 Pro Métiers de l'informatique — Administration et sécurité des systèmes et réseaux."
      }
    ]
  },

  // ---------------------------------------------------------------
  // VEILLE TECHNOLOGIQUE
  // ---------------------------------------------------------------
  veille: {
    subject: "L'évolution des méthodes d'authentification",
    summary: "Analyse de la transition vers le « Passwordless » face aux limites des mots de passe classiques et du MFA par SMS : explosion de la MFA Fatigue (ANSSI), généralisation des Passkeys (FIDO2) imposée par Microsoft dès septembre 2026, et émergence de la biométrie comportementale passive pilotée par l'IA.",
    highlights: [
      "Menaces actuelles : phishing automatisé par IA et attaques par harcèlement de notifications Push (MFA Fatigue).",
      "Standardisation FIDO2 / Passkeys : cryptographie asymétrique liée au domaine et retrait progressif du MFA par SMS.",
      "Authentification continue (Zero Trust) : analyse en arrière-plan de la frappe clavier et des mouvements de souris."
    ],
    articlePage: "VEILLE_INFORMATIONNELLE_v2.pptx"
  }
};
