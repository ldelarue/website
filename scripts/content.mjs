export const roles = {
  general: ['Ingénieur logiciel | Plateforme & Backend', 'Software Engineer | Platform & Backend'],
  platform: ['Ingénieur plateforme', 'Platform Engineer'],
  backend: ['Ingénieur backend | Python & Go', 'Backend Software Engineer | Python & Go'],
  lead: ['Tech Lead Python', 'Python Tech Lead'],
};

const summaries = {
  general: [
    'Je développe des API, bibliothèques Python et plateformes cloud, avec une documentation claire.',
    'I build APIs, Python libraries and cloud platforms, backed by clear documentation.',
  ],
  platform: [
    'Je développe des plateformes cloud et des outils en Python pour donner aux équipes la main sur leurs déploiements. Je combine automatisation CI/CD, documentation et expérience de la production.',
    'I build cloud platforms and Python tools that give teams control over deployments. I bring hands-on production experience to CI/CD automation, self-service infrastructure and documentation.',
  ],
  backend: [
    'Je conçois des API et des bibliothèques Python, de la définition des contrats à leur mise en production. Je contribue aussi à des providers Terraform en Go et développe de petites API avec Huma et chi.',
    'I develop Python APIs and libraries from interface design through production. I also contribute to Terraform providers in Go and build small APIs with Huma and chi.',
  ],
  lead: [
    'J’accompagne les équipes Python dans la conception d’API et les migrations de contrats. Je reste impliqué dans le code, les revues, le mentorat et la documentation des décisions techniques.',
    'I guide Python teams through API design and interface migrations. I stay hands-on through implementation, code reviews, mentoring and documenting technical decisions.',
  ],
};

export function content(language, role, figures = false) {
  const english = language === 'en';
  const text = (french, translation) => english ? translation : french;
  const platform = role === 'platform';
  const jobs = [
    {
      company: 'OVHcloud', title: 'Site Reliability Engineer', since: '2026-09',
      points: [
        text('Exploitation du service mondial de messagerie sur serveurs bare metal et cloud. Automatisation de la remédiation sur les serveurs physiques.', 'Operate global email infrastructure on bare metal and cloud servers. Improve orchestration and automated remediation on physical servers.'),
        text(`Réduction des faux positifs d’astreinte${figures ? ` de ${figures.alerts} %` : ''} par regroupement des alertes, priorisation et vérification de la durée des anomalies.`, `Reduced false-positive on-call alerts${figures ? ` by ${figures.alerts}%` : ''} by grouping events, assigning priorities and checking how long anomalies persist.`),
      ],
    },
    {
      company: 'Devoteam', title: 'Platform & Backend Engineer', since: '2024-11', until: '2026-08',
      points: [
        text('Décathlon : développement d’API FastAPI pour le provisionnement de ressources Terraform sur Google Cloud.', 'Decathlon: built FastAPI endpoints for provisioning infrastructure with Terraform on Google Cloud.'),
        text(`Décathlon : pilotage du passage de JSON Schema${figures ? ' (plus de 40 000 lignes)' : ''} à Pydantic. Le nouveau contrat réduit les bugs et les ruptures de compatibilité${figures ? `. La plateforme couvre environ ${figures.projects} % des projets GCP de Décathlon Digital` : ''}.`, `Decathlon: led the migration from JSON Schema${figures ? ' (over 40,000 lines)' : ''} to Pydantic, reducing bugs and breaking changes${figures ? `. The platform serves about ${figures.projects}% of Decathlon Digital’s GCP projects` : ''}.`),
        text('ADEO : ajout de fonctionnalités à une API Python unifiant les services CDN de Fastly et Cloudflare.', 'ADEO: extended a Python API that unified Fastly and Cloudflare CDN services.'),
      ],
    },
    {
      company: 'SFEIR', title: 'Platform & Backend Engineer', since: '2022-09', until: '2024-10',
      points: [
        text(`Décathlon : participation à la création de l’équipe plateforme. Workflows GitHub Actions et Flux CD pour les contrôles qualité et les déploiements Kubernetes de ${figures ? `${figures.teams} équipes (${figures.developers} développeurs)` : 'plusieurs équipes e-commerce'}.`, `Decathlon: helped establish the platform team. Built shared GitHub Actions workflows and configured Flux CD for quality checks and Kubernetes deployments across ${figures ? `${figures.teams} teams (${figures.developers} developers)` : 'e-commerce teams'}.`),
        text('Décathlon et ADEO : ajout de ressources réseau aux providers Terraform en Go pour automatiser leur provisionnement. API Python pour les services de données.', 'Decathlon and ADEO: extended Terraform providers in Go to automate network resource provisioning. Contributed to Python data service APIs.'),
        text('ADEO : création d’une base documentaire et accompagnement des contributeurs internationaux.', 'ADEO: created onboarding documentation and guided international contributors.'),
      ],
    },
    {
      company: 'Capgemini', title: 'Cloud DevOps Engineer', since: '2021-07', until: '2022-08',
      points: [text(`Orange France : développement d’un framework Python simplifiant l’accès à BigQuery, Pub/Sub et GKE pour ${figures ? `${figures.engineers} data engineers` : 'les équipes data'}. Création d’API REST sur Cloud Run.`, `Orange France: developed a Python framework simplifying access to BigQuery, Pub/Sub and GKE for ${figures ? `${figures.engineers} data engineers` : 'data teams'}. Built REST APIs on Cloud Run.`)],
    },
  ];
  const skills = [
    ['Backend', 'Python, FastAPI, Pydantic, Go (Golang), Huma, chi, REST'],
    ['Data', text('SQL, PostgreSQL, modélisation de schémas, transactions', 'SQL, PostgreSQL, schema design, transactions')],
    ['Quality', text('Tests unitaires, d’intégration et de contrat, compatibilité ascendante', 'Unit, integration and contract tests, backward compatibility')],
    ['Concurrency', text('WebSockets, goroutines, traitements asynchrones et événementiels', 'WebSockets, goroutines, async and event-driven systems')],
    ['Cloud', 'Google Cloud (GCP), Kubernetes, Terraform, Docker, Linux'],
    ['CI/CD & GitOps', 'GitHub Actions, GitLab CI, Flux CD, Git, Shell'],
    ['SRE', text('Datadog, observabilité, gestion d’incidents', 'Datadog, observability, incident response')],
  ];
  if (platform) skills.push(skills.shift());
  if (role === 'lead' || role === 'backend') jobs[1].points.unshift(jobs[1].points.splice(1, 1)[0]);
  return {
    title: text(...roles[role]),
    summary: text('Avec 7 ans d’expérience en développement logiciel et infrastructure, ', 'With 7 years of software and infrastructure experience, ')
      + text(...summaries[role]) + text(
      ' Curieux, j’aime apprendre, transmettre et construire en équipe des systèmes fiables et sécurisés.',
      ' I’m curious by nature; I love learning, teaching and building reliable, secure systems with a team.',
    ),
    jobs, skills,
    location: text('Lille, France · Paris · Hybride', 'Lille, France · Paris · Hybrid'),
    languages: text('Français natif · Anglais professionnel', 'Native French · Professional English'),
    experience: text('Expériences professionnelles récentes', 'Recent professional experience'),
    expertise: text('Compétences techniques', 'Technical skills'),
    today: text('Aujourd’hui', 'Present'),
    interests: english ? [] : [
      ['heart', 'Guitare, myrmécologie, arts martiaux'],
      ['server', 'Homelab, blog, sciences'],
      ['glider', 'Hacks, électronique, sécurité'],
    ],
    sections: [
      [text('Leadership technique et transmission', 'Technical leadership'), text('Conception d’API et définition de standards Python. Mentorat, revues de code et évaluation de candidats chez SFEIR. Ancien enseignant en mathématiques et en informatique.', 'Designed APIs and set Python coding standards. Mentoring, code reviews and candidate assessment at SFEIR. Former mathematics teacher and university computing instructor.')],
      [text('Conférences', 'Speaking'), text('« What the doc? » : efficacité de la documentation technique. SFEIR Lille (2023) et ADEO Dev Summit (2025).', '“What the doc?” on documentation effectiveness at SFEIR Lille (2023) and ADEO Dev Summit (2025).')],
      [text('Projets personnels en informatique', 'Personal IT projects'), text('Serveur Go : multijoueur, reconnexion, API Huma/chi, Swagger. Agent harness sandboxé, validé par un humain. Docs as Code et Diátaxis.', 'Go game server: reconnection, Huma/chi API, Swagger. Sandboxed agent harness with human approval. Docs as Code and Diátaxis.')],
      [text('Formation', 'Education'), text('Diplôme d’ingénieur, majeure cybersécurité · ISEN Lille, 2019', 'Engineering degree, cybersecurity major · ISEN Lille, 2019'),
        text('Certification obtenue : Google Cloud Professional Cloud Architect', 'Certification earned: Google Cloud Professional Cloud Architect')],
    ],
  };
}