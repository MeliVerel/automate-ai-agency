export type Locale = "fr" | "en";

export const dictionaries = {
  fr: {
    nav: {
      services: "Services",
      achievements: "Réalisations",
      testimonials: "Témoignages",
      contact: "Contact",
      cta: "Commencer",
    },
    hero: {
      title: "Automatisez votre business",
      titleHighlight: "avec l'IA",
      subtitle:
        "Nous concevons des solutions d'automatisation intelligentes qui transforment vos processus métier et boostent votre productivité.",
      cta: "Découvrir nos services",
      ctaSecondary: "Voir nos réalisations",
    },
    services: {
      badge: "Nos Services",
      title: "Des solutions IA sur mesure",
      subtitle:
        "Nous combinons expertise technique et compréhension métier pour créer des automatisations qui génèrent un ROI mesurable.",
      items: [
        {
          title: "Chatbots IA",
          description:
            "Assistants virtuels intelligents disponibles 24/7 pour votre service client, ventes et support interne.",
          icon: "chat",
        },
        {
          title: "Automatisation de Processus",
          description:
            "Éliminez les tâches répétitives grâce à des workflows intelligents pilotés par l'IA.",
          icon: "workflow",
        },
        {
          title: "Analyse de Données IA",
          description:
            "Transformez vos données brutes en insights actionnables avec nos modèles de machine learning.",
          icon: "analytics",
        },
        {
          title: "Intégrations API",
          description:
            "Connectez vos outils existants grâce à des intégrations sur mesure et des pipelines automatisés.",
          icon: "api",
        },
        {
          title: "Agents IA Autonomes",
          description:
            "Déployez des agents intelligents qui exécutent des tâches complexes de manière autonome.",
          icon: "agent",
        },
        {
          title: "Consulting & Formation",
          description:
            "Accompagnement stratégique et formation de vos équipes pour une adoption réussie de l'IA.",
          icon: "consulting",
        },
      ],
    },
    achievements: {
      badge: "Réalisations",
      title: "Des projets qui parlent d'eux-mêmes",
      subtitle:
        "Découvrez comment nous avons aidé nos clients à transformer leurs opérations.",
      items: [
        {
          title: "Automatisation E-commerce",
          client: "FashionTech",
          description:
            "Pipeline complet de gestion des commandes, du support client automatisé au suivi logistique en temps réel.",
          metric: "+340% d'efficacité",
          tags: ["Chatbot", "Workflow", "API"],
        },
        {
          title: "Analyse Prédictive Finance",
          client: "FinanceFlow",
          description:
            "Modèle de prédiction des risques avec tableau de bord interactif et alertes automatisées.",
          metric: "-60% de risques",
          tags: ["ML", "Dashboard", "Alertes"],
        },
        {
          title: "Agent de Recrutement IA",
          client: "TalentHub",
          description:
            "Agent autonome de tri et pré-qualification des candidatures, réduisant le temps de recrutement.",
          metric: "5x plus rapide",
          tags: ["Agent IA", "NLP", "Automatisation"],
        },
      ],
    },
    testimonials: {
      badge: "Témoignages",
      title: "Ce que disent nos clients",
      subtitle: "Ils nous ont fait confiance et partagent leur expérience.",
      items: [
        {
          name: "Sophie Martin",
          role: "CEO, FashionTech",
          content:
            "AutoMate AI a transformé notre service client. Le chatbot gère 80% des demandes et nos clients sont plus satisfaits que jamais.",
          avatar: "SM",
        },
        {
          name: "Thomas Dubois",
          role: "CTO, FinanceFlow",
          content:
            "L'analyse prédictive mise en place a réduit nos pertes de 60%. Un ROI exceptionnel en moins de 3 mois.",
          avatar: "TD",
        },
        {
          name: "Marie Laurent",
          role: "DRH, TalentHub",
          content:
            "Le processus de recrutement qui prenait des semaines se fait maintenant en quelques jours. Impressionnant.",
          avatar: "ML",
        },
      ],
    },
    stats: [
      { value: "50+", label: "Projets livrés" },
      { value: "98%", label: "Clients satisfaits" },
      { value: "3x", label: "ROI moyen" },
      { value: "24/7", label: "Support inclus" },
    ],
    cta: {
      title: "Prêt à automatiser votre business ?",
      subtitle:
        "Réservez un appel découverte gratuit et discutons de votre projet.",
      button: "Réserver un appel gratuit",
      note: "Sans engagement · Réponse sous 24h",
    },
    footer: {
      description:
        "Agence spécialisée dans l'automatisation par intelligence artificielle. Nous transformons vos processus métier.",
      servicesTitle: "Services",
      companyTitle: "Entreprise",
      company: ["À propos", "Blog", "Carrières", "Contact"],
      legalTitle: "Légal",
      legal: [
        "Mentions légales",
        "Politique de confidentialité",
        "CGV",
      ],
      rights: "Tous droits réservés.",
    },
  },
  en: {
    nav: {
      services: "Services",
      achievements: "Portfolio",
      testimonials: "Testimonials",
      contact: "Contact",
      cta: "Get Started",
    },
    hero: {
      title: "Automate your business",
      titleHighlight: "with AI",
      subtitle:
        "We design intelligent automation solutions that transform your business processes and boost your productivity.",
      cta: "Discover our services",
      ctaSecondary: "View our work",
    },
    services: {
      badge: "Our Services",
      title: "Tailored AI solutions",
      subtitle:
        "We combine technical expertise and business understanding to create automations that generate measurable ROI.",
      items: [
        {
          title: "AI Chatbots",
          description:
            "Intelligent virtual assistants available 24/7 for your customer service, sales, and internal support.",
          icon: "chat",
        },
        {
          title: "Process Automation",
          description:
            "Eliminate repetitive tasks with intelligent AI-driven workflows.",
          icon: "workflow",
        },
        {
          title: "AI Data Analytics",
          description:
            "Transform raw data into actionable insights with our machine learning models.",
          icon: "analytics",
        },
        {
          title: "API Integrations",
          description:
            "Connect your existing tools with custom integrations and automated pipelines.",
          icon: "api",
        },
        {
          title: "Autonomous AI Agents",
          description:
            "Deploy intelligent agents that execute complex tasks autonomously.",
          icon: "agent",
        },
        {
          title: "Consulting & Training",
          description:
            "Strategic guidance and team training for successful AI adoption.",
          icon: "consulting",
        },
      ],
    },
    achievements: {
      badge: "Portfolio",
      title: "Projects that speak for themselves",
      subtitle:
        "Discover how we helped our clients transform their operations.",
      items: [
        {
          title: "E-commerce Automation",
          client: "FashionTech",
          description:
            "Complete order management pipeline, from automated customer support to real-time logistics tracking.",
          metric: "+340% efficiency",
          tags: ["Chatbot", "Workflow", "API"],
        },
        {
          title: "Predictive Finance Analytics",
          client: "FinanceFlow",
          description:
            "Risk prediction model with interactive dashboard and automated alerts.",
          metric: "-60% risk",
          tags: ["ML", "Dashboard", "Alerts"],
        },
        {
          title: "AI Recruitment Agent",
          client: "TalentHub",
          description:
            "Autonomous agent for screening and pre-qualifying applications, reducing hiring time.",
          metric: "5x faster",
          tags: ["AI Agent", "NLP", "Automation"],
        },
      ],
    },
    testimonials: {
      badge: "Testimonials",
      title: "What our clients say",
      subtitle: "They trusted us and share their experience.",
      items: [
        {
          name: "Sophie Martin",
          role: "CEO, FashionTech",
          content:
            "AutoMate AI transformed our customer service. The chatbot handles 80% of requests and our clients are happier than ever.",
          avatar: "SM",
        },
        {
          name: "Thomas Dubois",
          role: "CTO, FinanceFlow",
          content:
            "The predictive analytics reduced our losses by 60%. Exceptional ROI in under 3 months.",
          avatar: "TD",
        },
        {
          name: "Marie Laurent",
          role: "HR Director, TalentHub",
          content:
            "The recruitment process that took weeks now takes days. Impressive.",
          avatar: "ML",
        },
      ],
    },
    stats: [
      { value: "50+", label: "Projects delivered" },
      { value: "98%", label: "Satisfied clients" },
      { value: "3x", label: "Average ROI" },
      { value: "24/7", label: "Support included" },
    ],
    cta: {
      title: "Ready to automate your business?",
      subtitle:
        "Book a free discovery call and let's discuss your project.",
      button: "Book a free call",
      note: "No commitment · Response within 24h",
    },
    footer: {
      description:
        "Agency specialized in artificial intelligence automation. We transform your business processes.",
      servicesTitle: "Services",
      companyTitle: "Company",
      company: ["About", "Blog", "Careers", "Contact"],
      legalTitle: "Legal",
      legal: ["Legal Notice", "Privacy Policy", "Terms of Service"],
      rights: "All rights reserved.",
    },
  },
} satisfies Record<Locale, unknown>;

export type Dictionary = (typeof dictionaries)["fr" | "en"];
