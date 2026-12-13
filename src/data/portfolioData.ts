import type { PortfolioMode } from '../components/Scene3D';

export interface ModeProfileCopy {
  kicker: string;
  role: string;
  summary: string;
  focusLabel: string;
  telemetryHeading: string;
  highlights: Array<{
    metric: string;
    label: string;
  }>;
  synthesisTitle: string;
  synthesisLead: string;
}

export const MODE_PROFILES: Record<PortfolioMode, ModeProfileCopy> = {
  dev: {
    kicker: 'Engenharia de Software · Arquitetura Full-Stack & Produtos Digitais',
    role: 'Engenheiro de Software Full-Stack & Arquiteto de Soluções',
    summary:
      'Graduando em Engenharia de Software pela UCSal com intercâmbio acadêmico em Engenharia Informática e Cibersegurança na Universidade de Coimbra (Portugal). Especializado em arquitetura full-stack (Next.js, React, TypeScript, Python), automação de dados, APIs escaláveis, bancos de dados PostgreSQL/Supabase e produtos digitais em produção pela Alves Web Studio.',
    focusLabel: 'Posicionamento Ativo: Desenvolvimento Full-Stack & Automação',
    telemetryHeading: 'Indicadores de Engenharia',
    highlights: [
      { metric: '+200', label: 'Usuários ativos em menos de 3 dias no Selva Questões' },
      { metric: '6+', label: 'Aplicações Web e plataformas SaaS em produção' },
      { metric: '1 Ano', label: 'Desenvolvimento Web & Jogos 3D/VR em Go na Mobtex' },
      { metric: 'PT / BR', label: 'Intercâmbio na Universidade de Coimbra · Inglês B2+' },
    ],
    synthesisTitle: 'Construção ponta a ponta de produtos digitais e automação',
    synthesisLead:
      'Da modelagem relacional e pipelines de extração em Python até interfaces responsivas de alta conversão, APIs REST e integração de gateways de pagamento.',
  },
  cyber: {
    kicker: 'Cibersegurança Ofensiva · AppSec, OWASP Top 10 & Infraestrutura',
    role: 'Especialista em Cibersegurança, Pentesting & Infraestrutura de TI',
    summary:
      'Atuação de 1 ano em Cibersegurança no Tribunal Regional do Trabalho (TRT), executando testes de penetração baseados no OWASP Top 10, análise de vulnerabilidades, prevenção a ataques (SQL Injection, Brute Force, phishing) e liderança técnica na expansão do núcleo de pentesting de 1 para 5 profissionais. Em formação complementar pela FIAP em DevOps & Agile Culture e Gestão de Infraestrutura de TI.',
    focusLabel: 'Posicionamento Ativo: Segurança Ofensiva, AppSec & Infraestrutura',
    telemetryHeading: 'Indicadores de Segurança & Infra',
    highlights: [
      { metric: '1 Ano', label: 'Atuação em Cibersegurança & Pentest no TRT (2024/2025)' },
      { metric: '1 → 5', label: 'Expansão do núcleo técnico de pentesting no setor público' },
      { metric: 'OWASP', label: 'Auditorias Top 10, SQLi, Brute Force e hardening web' },
      { metric: 'FIAP', label: 'DevOps & Agile Culture e Gestão de Infraestrutura de TI' },
    ],
    synthesisTitle: 'Defesa proativa, análise de vulnerabilidades e resiliência de infraestrutura',
    synthesisLead:
      'Aplicação de testes ofensivos e práticas de DevSecOps para identificar falhas antes da exploração, proteger aplicações web e estruturar ambientes seguros.',
  },
};

export interface ExperienceItem {
  id: string;
  period: string;
  domain: string;
  title: string;
  organization: string;
  description: string;
  emphasisMode: PortfolioMode | 'both';
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'alves-web-studio',
    period: '2025 – Presente',
    domain: 'Full-Stack · SaaS · Automação',
    title: 'Fundador & Desenvolvedor Full-Stack',
    organization: 'Alves Web Studio & Projetos Independentes',
    description:
      'Arquitetura e entrega de plataformas SaaS, APIs, sistemas de pagamento integrados (Mercado Pago), portfólios de alta performance e pipelines de extração e automação de dados em Python (Playwright, Selenium, BeautifulSoup). Destaque para o Projeto Selva Questões, que atingiu mais de 200 usuários ativos em menos de 3 dias de lançamento.',
    emphasisMode: 'dev',
  },
  {
    id: 'trt-ciberseguranca',
    period: '2024 – 2025 (1 ano)',
    domain: 'Pentesting · OWASP Top 10 · Setor Público',
    title: 'Atuação em Cibersegurança & Testes de Intrusão',
    organization: 'Tribunal Regional do Trabalho (TRT)',
    description:
      'Execução de testes de penetração baseados no framework OWASP Top 10 em aplicações governamentais, identificando vulnerabilidades como SQL Injection, falhas de força bruta (Hydra) e vetores de phishing. Iniciativa pioneira na implantação da rotina de pentesting na equipe de segurança (12 integrantes), capacitando colegas seniores e ampliando o núcleo de 1 para 5 profissionais.',
    emphasisMode: 'cyber',
  },
  {
    id: 'mobtex',
    period: '2023 – 2024 (1 ano)',
    domain: 'Desenvolvimento Web · Go · Realidade Virtual 3D',
    title: 'Desenvolvedor Web & Aplicações 3D/VR',
    organization: 'Mobtex',
    description:
      'Desenvolvimento e manutenção de aplicações web utilizando JavaScript, PHP e Java em ambiente ágil, além da participação ativa na construção de jogos educacionais em Realidade Virtual (3D/VR) desenvolvidos em Go para instituições de ensino.',
    emphasisMode: 'both',
  },
];

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  detail: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    period: 'Conclusão prevista: 2026',
    title: 'Bacharelado em Engenharia de Software',
    institution: 'Universidade Católica do Salvador (UCSal)',
    detail: 'Base sólida em arquitetura de sistemas, engenharia de requisitos, qualidade e segurança de software.',
  },
  {
    period: 'Intercâmbio Internacional · 2025/2026',
    title: 'Engenharia Informática & Cibersegurança',
    institution: 'Universidade de Coimbra — Portugal',
    detail: 'Imersão acadêmica europeia com foco em sistemas distribuídos, segurança computacional e redes.',
  },
  {
    period: 'Especialização Técnica · FIAP',
    title: 'DevOps & Agile Culture · Gestão de Infraestrutura de TI',
    institution: 'FIAP — Faculdade de Informática e Administração Paulista',
    detail: 'Cultura DevOps, integração contínua, automação de ambientes, governança e resiliência de infraestrutura.',
  },
];

export interface EventItem {
  name: string;
  location: string;
  summary: string;
}

export const TECH_EVENTS: EventItem[] = [
  {
    name: 'Shift Appens',
    location: 'Coimbra, Portugal',
    summary: 'Hackathon de 48h focado na construção acelerada de software e validação de arquitetura sob pressão.',
  },
  {
    name: 'UpToData',
    location: 'Portugal',
    summary: 'Encontro europeu de tecnologia e engenharia de dados com imersão e networking junto a empresas do setor.',
  },
  {
    name: 'Bahia Tech Experience',
    location: 'Salvador, BA',
    summary: 'Painéis estratégicos sobre cibersegurança corporativa, inteligência artificial aplicada e escala de produtos digitais.',
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  category: 'saas' | 'web';
  categoryLabel: string;
  impactLabel: string;
  url: string;
  ctaLabel: string;
  description: string;
  stack: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'selva-questoes',
    title: 'Projeto Selva Questões',
    domain: 'kim-questoes-lancamento.netlify.app',
    category: 'saas',
    categoryLabel: 'SaaS Educacional',
    impactLabel: '+200 usuários em 3 dias',
    url: 'https://kim-questoes-lancamento.netlify.app',
    ctaLabel: 'Acessar Plataforma',
    description:
      'Plataforma SaaS de simulados e preparação para concursos militares e policiais. Alcançou mais de 200 usuários ativos em menos de 3 dias de lançamento, com banco de +2.000 questões estruturadas via pipelines Python e checkout integrado ao Mercado Pago.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Python', 'Mercado Pago'],
  },
  {
    id: 'frequency',
    title: 'Frequency',
    domain: 'frequencyt.netlify.app',
    category: 'saas',
    categoryLabel: 'Aplicação Web de Produtividade',
    impactLabel: 'Rotina Semanal & Foco',
    url: 'https://frequencyt.netlify.app/',
    ctaLabel: 'Acessar Aplicação',
    description:
      'Aplicação web minimalista e gamificada para rastreamento de hábitos e sessões de estudo, inspirada em mapas de contribuição estilo GitHub, sistema de streaks contínuos e organização limpa inspirada no Notion.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Gamificação'],
  },
  {
    id: 'ler-rapido',
    title: 'Ler Rápido',
    domain: 'lerrapido.netlify.app',
    category: 'saas',
    categoryLabel: 'Ferramenta Web',
    impactLabel: 'Leitura Dinâmica de PDF',
    url: 'https://lerrapido.netlify.app/',
    ctaLabel: 'Abrir Leitor',
    description:
      'Ferramenta web voltada à leitura dinâmica e produtividade, projetada para extração, visualização limpa e processamento ágil de documentos PDF diretamente no navegador sem atrito.',
    stack: ['JavaScript', 'Processamento PDF', 'UX Minimalista'],
  },
  {
    id: 'rui-rezende',
    title: 'Rui Rezende Fotografia',
    domain: 'decorateste10.netlify.app',
    category: 'web',
    categoryLabel: 'Portfólio & Acervo Digital',
    impactLabel: 'Fotógrafo da Caatinga · 5M+ Fotos',
    url: 'https://decorateste10.netlify.app/',
    ctaLabel: 'Visitar Site',
    description:
      'Portfólio fotográfico profissional e sistema de acervo digital desenvolvido para o fotógrafo Rui Rezende, com exibição de obras visuais em alta resolução, carregamento otimizado e galeria imersiva.',
    stack: ['Frontend', 'Performance Web', 'Design Responsivo'],
  },
  {
    id: 'team-ramos',
    title: 'Team Ramos Personal',
    domain: 'ramosteste.netlify.app',
    category: 'web',
    categoryLabel: 'Consultoria Fitness',
    impactLabel: 'Foco em Conversão',
    url: 'https://ramosteste.netlify.app/',
    ctaLabel: 'Visitar Site',
    description:
      'Plataforma web de consultoria fitness e treinamento personalizado com arquitetura voltada à conversão de alunos, apresentação clara de planos e identidade visual esportiva.',
    stack: ['Landing Page', 'UI/UX Esportivo', 'CRO'],
  },
  {
    id: 'brisa-capricho',
    title: 'Brisa Capricho',
    domain: 'brisacapricho.netlify.app',
    category: 'web',
    categoryLabel: 'Moda Artesanal em Crochê',
    impactLabel: 'Experiência Mobile-First',
    url: 'https://brisacapricho.netlify.app/',
    ctaLabel: 'Visitar Site',
    description:
      'Vitrine digital desenvolvida sob medida para Capricho\'s por Brisa Nunes (moda artesanal em crochê), com foco em experiência fluida, catálogo organizado e navegação intuitiva em dispositivos móveis.',
    stack: ['Web Design', 'Vitrine Digital', 'Mobile-First'],
  },
];

export interface SkillGroup {
  index: string;
  title: string;
  summary: string;
  items: string[];
  emphasisMode: PortfolioMode | 'both';
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Desenvolvimento Full-Stack & Automação',
    summary: 'Construção de produtos digitais completos, APIs escaláveis, automação de dados e interfaces interativas.',
    items: [
      'TypeScript',
      'JavaScript',
      'Python',
      'Go',
      'Java',
      'PHP',
      'React',
      'Next.js',
      'Node.js',
      'Tailwind CSS',
      'Playwright & Selenium',
    ],
    emphasisMode: 'dev',
  },
  {
    index: '02',
    title: 'Dados, Cloud & Infraestrutura de TI',
    summary: 'Modelagem relacional, conteinerização, cultura DevOps e gestão de infraestrutura corporativa.',
    items: [
      'PostgreSQL',
      'Supabase',
      'Docker',
      'Linux',
      'AWS / Azure',
      'Terraform',
      'DevOps & Agile Culture (FIAP)',
      'Gestão de Infraestrutura de TI (FIAP)',
    ],
    emphasisMode: 'both',
  },
  {
    index: '03',
    title: 'Cibersegurança & AppSec',
    summary: 'Testes de penetração, auditoria de vulnerabilidades web, prevenção a ataques e hardening de aplicações.',
    items: [
      'OWASP Top 10',
      'Pentesting',
      'SQL Injection',
      'Brute Force (Hydra)',
      'Simulação de Phishing',
      'Kali Linux',
      'Análise de Vulnerabilidades',
      'Hardening de Aplicações',
    ],
    emphasisMode: 'cyber',
  },
];
