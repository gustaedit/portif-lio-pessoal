import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Eye,
  Linkedin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { LivePreviewModal } from './components/LivePreviewModal';
import { ProjectPreviewFrame } from './components/ProjectPreviewFrame';
import { Scene3D, type PortfolioMode } from './components/Scene3D';
import { TiltCard } from './components/TiltCard';
import {
  EDUCATION_LIST,
  EXPERIENCES,
  MODE_PROFILES,
  PROJECTS,
  SKILL_GROUPS,
  TECH_EVENTS,
  type ProjectItem,
} from './data/portfolioData';

type ProjectFilter = 'all' | 'saas' | 'web';

export default function App() {
  const [mode, setMode] = useState<PortfolioMode>('dev');
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activePreviewProject, setActivePreviewProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'cyber') {
      root.classList.add('mode-cyber');
    } else {
      root.classList.remove('mode-cyber');
    }
  }, [mode]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const profile = MODE_PROFILES[mode];

  const filteredProjects = PROJECTS.filter(
    (project) => projectFilter === 'all' || project.category === projectFilter
  );

  const handleCopyPhone = async () => {
    const phone = '+55 71 8184-1947';
    try {
      await navigator.clipboard.writeText(phone);
      setToastMessage(`Telefone copiado: ${phone}`);
    } catch {
      setToastMessage(`Contato direto: ${phone}`);
    }
  };

  return (
    <div className="min-h-screen relative selection:bg-[var(--accent-primary)] selection:text-[var(--text-on-accent)]">
      {/* Interactive 3D Background Canvas */}
      <Scene3D mode={mode} />
      <div className="tech-grid-overlay" aria-hidden="true" />
      <div className="cyber-scanlines" aria-hidden="true" />

      {/* 3-Zone Top Navigation Bar */}
      <header
        className="fixed top-0 left-0 right-0 z-40 border-b transition-colors duration-300"
        style={{
          backgroundColor: 'var(--bg-header)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Clean single-line brand wordmark */}
          <a
            href="#inicio"
            className="font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors hover:opacity-90"
            style={{ color: 'var(--text-main)' }}
          >
            Gustavo Alves
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
            style={{ color: 'var(--text-muted)' }}
            aria-label="Navegação principal"
          >
            <a
              href="#sobre"
              className="whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4 transition-colors hover:text-[var(--text-main)]"
            >
              Perfil
            </a>
            <a
              href="#experiencia"
              className="whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4 transition-colors hover:text-[var(--text-main)]"
            >
              Trajetória
            </a>
            <a
              href="#projetos"
              className="whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4 transition-colors hover:text-[var(--text-main)]"
            >
              Projetos
            </a>
            <a
              href="#competencias"
              className="whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4 transition-colors hover:text-[var(--text-main)]"
            >
              Competências
            </a>
            <a
              href="#contato"
              className="whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-4 transition-colors hover:text-[var(--text-main)]"
            >
              Contato
            </a>
          </nav>

          {/* Zone 3: Dynamic Mode Switcher */}
          <div
            className="flex items-center p-1 rounded-xl border shrink-0"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
            role="group"
            aria-label="Alternar tema e posicionamento do portfólio"
          >
            <button
              type="button"
              onClick={() => setMode('dev')}
              aria-pressed={mode === 'dev'}
              className="px-3 sm:px-3.5 py-2 min-h-[36px] rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={
                mode === 'dev'
                  ? {
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--text-on-accent)',
                    }
                  : { color: 'var(--text-muted)' }
              }
            >
              <Code2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Desenvolvedor</span>
            </button>

            <button
              type="button"
              onClick={() => setMode('cyber')}
              aria-pressed={mode === 'cyber'}
              className="px-3 sm:px-3.5 py-2 min-h-[36px] rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={
                mode === 'cyber'
                  ? {
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--text-on-accent)',
                    }
                  : { color: 'var(--text-muted)' }
              }
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Cibersegurança</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Portfolio Content */}
      <main className="relative z-10 pt-28 sm:pt-32 pb-20">
        {/* HERO SECTION */}
        <section
          id="inicio"
          className="max-w-[1200px] mx-auto px-4 sm:px-6 min-h-[76vh] flex flex-col justify-center"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Primary Identity & Positioning */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div
                className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium"
                style={{ color: 'var(--accent-primary)' }}
              >
                <span>{profile.kicker}</span>
              </div>

              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                  Salvador, Bahia, Brasil · Intercâmbio em Coimbra, Portugal
                </p>

                <h1
                  className="font-display font-extrabold tracking-tight leading-[1.06] text-balance"
                  style={{ fontSize: 'clamp(2.35rem, 4.8vw, 4.1rem)' }}
                >
                  Gustavo Alves{' '}
                  <span
                    className="transition-colors duration-300"
                    style={{
                      color: 'var(--accent-primary)',
                      textShadow: '0 0 28px var(--accent-glow)',
                    }}
                  >
                    de Andrade
                  </span>
                </h1>

                <h2
                  className="font-display text-lg sm:text-2xl font-semibold leading-snug text-balance"
                  style={{ color: 'var(--text-main)' }}
                >
                  {profile.role}
                </h2>
              </div>

              <p
                className="text-base sm:text-[17px] leading-relaxed max-w-[65ch]"
                style={{ color: 'var(--text-muted)' }}
              >
                {profile.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projetos"
                  className="px-6 py-3 min-h-[44px] rounded-xl text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--text-on-accent)',
                    boxShadow: '0 10px 26px -8px var(--accent-glow)',
                  }}
                >
                  <span>Explorar Projetos</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="https://www.linkedin.com/in/gustavo-alves-tech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 min-h-[44px] rounded-xl text-sm font-semibold border inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-white/5"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-main)',
                  }}
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://wa.me/557181841947"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 min-h-[44px] rounded-xl text-sm font-semibold border inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-white/5"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span className="font-mono-tech">+55 71 8184-1947</span>
                </a>
              </div>
            </div>

            {/* Right Column: Adaptive 3D Tilt Metrics Summary */}
            <div className="lg:col-span-5 flex">
              <TiltCard className="p-6 sm:p-8 flex flex-col justify-between w-full">
                <div className="space-y-6">
                  <div
                    className="flex items-center justify-between pb-4 border-b"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <span
                      className="text-xs font-mono-tech font-medium"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {profile.telemetryHeading}
                    </span>
                    <span className="text-xs font-mono-tech" style={{ color: 'var(--text-dim)' }}>
                      {mode === 'dev' ? 'Full-Stack & Cloud' : 'AppSec & Infra'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-6 gap-y-6">
                    {profile.highlights.map((item) => (
                      <div key={item.label} className="space-y-1.5">
                        <div
                          className="font-display font-extrabold text-2xl sm:text-3xl font-mono-tech tracking-tight"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          {item.metric}
                        </div>
                        <p className="text-xs sm:text-sm leading-snug" style={{ color: 'var(--text-muted)' }}>
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="pt-5 mt-6 border-t text-xs leading-relaxed"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                >
                  {profile.focusLabel}. Mova o cursor sobre os cards e alterne o modo no topo para explorar a cena 3D e os destaques técnicos.
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* SECTION 01: SÍNTESE PROFISSIONAL */}
        <section id="sobre" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-20">
          <div className="surface-card rounded-2xl p-6 sm:p-10">
            <div className="card-glare" aria-hidden="true" />
            <div
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="space-y-1.5">
                <span className="text-xs font-mono-tech" style={{ color: 'var(--accent-primary)' }}>
                  01. Síntese Profissional
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                  Visão Integrada: Engenharia de Software &amp; Cibersegurança
                </h2>
              </div>
              <p className="text-xs sm:text-sm max-w-md" style={{ color: 'var(--text-muted)' }}>
                {profile.synthesisLead}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold" style={{ color: 'var(--accent-primary)' }}>
                  Arquitetura Full-Stack &amp; Produtos Digitais
                </h3>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Experiência completa no ciclo de engenharia de software: modelagem de bancos de dados relacionais (PostgreSQL e Supabase), APIs, automação de coleta de dados em Python (Playwright, Selenium, BeautifulSoup) e interfaces web responsivas com Next.js, React e TypeScript. Na Mobtex, atuou com desenvolvimento web (JavaScript, PHP, Java) e jogos educacionais em Realidade Virtual 3D/VR escritos em Go.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold" style={{ color: 'var(--accent-primary)' }}>
                  Cibersegurança Ofensiva, AppSec &amp; Infraestrutura
                </h3>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Atuação de 1 ano no Tribunal Regional do Trabalho (TRT) conduzindo testes de penetração baseados no OWASP Top 10 (SQL Injection, ataques de força bruta com Hydra e simulações de phishing), além de liderar a capacitação que expandiu o núcleo de pentesting de 1 para 5 profissionais. Formação contínua pela FIAP em DevOps &amp; Agile Culture e Gestão de Infraestrutura de TI.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: TRAJETÓRIA & FORMAÇÃO */}
        <section id="experiencia" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-24">
          <div className="mb-10 space-y-1.5">
            <span className="text-xs font-mono-tech" style={{ color: 'var(--accent-primary)' }}>
              02. Trajetória &amp; Credenciais
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              Experiência Profissional &amp; Formação Acadêmica
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Experience Cards */}
            <div className="lg:col-span-7 space-y-5">
              {EXPERIENCES.map((exp) => {
                const isEmphasized = exp.emphasisMode === mode || exp.emphasisMode === 'both';
                return (
                  <TiltCard
                    key={exp.id}
                    className="p-6 sm:p-7"
                    maxTilt={3.5}
                  >
                    <div
                      className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech mb-2.5"
                      style={{ color: isEmphasized ? 'var(--accent-primary)' : 'var(--text-muted)' }}
                    >
                      <span>{exp.period}</span>
                      <span>{exp.domain}</span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold">
                      {exp.title}
                    </h3>
                    <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--accent-primary)' }}>
                      {exp.organization}
                    </p>
                    <p className="text-sm sm:text-[15px] mt-3 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {exp.description}
                    </p>
                  </TiltCard>
                );
              })}
            </div>

            {/* Education & Tech Events */}
            <div className="lg:col-span-5 space-y-6">
              <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-5">
                <div className="card-glare" aria-hidden="true" />
                <h3
                  className="font-display text-lg font-bold pb-3 border-b"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  Formação Acadêmica &amp; Especializações
                </h3>

                <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                  {EDUCATION_LIST.map((edu, idx) => (
                    <div
                      key={edu.title}
                      className={idx === 0 ? 'pb-4' : idx === EDUCATION_LIST.length - 1 ? 'pt-4' : 'py-4'}
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="text-xs font-mono-tech" style={{ color: 'var(--accent-primary)' }}>
                        {edu.period}
                      </div>
                      <div className="font-display font-bold text-base mt-1">{edu.title}</div>
                      <div className="text-sm font-medium mt-0.5" style={{ color: 'var(--text-main)' }}>
                        {edu.institution}
                      </div>
                      <p className="text-xs sm:text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {edu.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-4">
                <div className="card-glare" aria-hidden="true" />
                <h3
                  className="font-display text-lg font-bold pb-3 border-b"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  Hackathons &amp; Comunidade Tech
                </h3>

                <ul className="space-y-4">
                  {TECH_EVENTS.map((ev) => (
                    <li key={ev.name} className="space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-semibold text-sm" style={{ color: 'var(--text-main)' }}>
                          {ev.name}
                        </span>
                        <span className="text-xs font-mono-tech" style={{ color: 'var(--accent-primary)' }}>
                          · {ev.location}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {ev.summary}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: VITRINE DE PROJETOS REAIS (TILT 3D) */}
        <section id="projetos" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div className="space-y-1.5">
              <span className="text-xs font-mono-tech" style={{ color: 'var(--accent-primary)' }}>
                03. Produção &amp; Aplicações Reais
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                Portfólio de Plataformas &amp; Projetos
              </h2>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div
              className="inline-flex items-center p-1 rounded-xl border self-start md:self-auto"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
              role="group"
              aria-label="Filtrar projetos por categoria"
            >
              {(
                [
                  { id: 'all', label: 'Todos (6)' },
                  { id: 'saas', label: 'SaaS & Produtividade' },
                  { id: 'web', label: 'Portfólios & Negócios' },
                ] as const
              ).map((tab) => {
                const active = projectFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setProjectFilter(tab.id)}
                    aria-pressed={active}
                    className="px-3.5 py-2 min-h-[36px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200"
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--accent-primary)',
                            color: 'var(--text-on-accent)',
                          }
                        : { color: 'var(--text-muted)' }
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <TiltCard
                key={project.id}
                className="p-5 sm:p-6 flex flex-col justify-between h-full"
              >
                <div>
                  <ProjectPreviewFrame
                    project={project}
                    onExpand={(item) => setActivePreviewProject(item)}
                  />

                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="text-xs font-mono-tech leading-snug" style={{ color: 'var(--accent-primary)' }}>
                      <span>{project.categoryLabel}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span style={{ color: 'var(--text-muted)' }}>{project.impactLabel}</span>
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir ${project.title} em nova aba`}
                      className="p-2 -mr-2 -mt-2 rounded-lg transition-colors hover:bg-white/10 shrink-0"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  <h3 className="font-display text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
                    {project.description}
                  </p>
                </div>

                <div
                  className="pt-4 border-t space-y-4"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <p className="text-xs font-mono-tech leading-relaxed" style={{ color: 'var(--text-dim)' }}>
                    {project.stack.join(' · ')}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActivePreviewProject(project)}
                      className="py-2.5 px-3 min-h-[42px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-opacity duration-200 hover:opacity-90"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: 'var(--text-on-accent)',
                      }}
                    >
                      <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Prévia ao vivo</span>
                    </button>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 min-h-[42px] rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors duration-200 hover:bg-white/5"
                      style={{
                        borderColor: 'var(--border-strong)',
                        color: 'var(--text-main)',
                      }}
                    >
                      <span>{project.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* SECTION 04: STACK TÉCNICA & COMPETÊNCIAS */}
        <section id="competencias" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-24">
          <div className="mb-10 space-y-1.5">
            <span className="text-xs font-mono-tech" style={{ color: 'var(--accent-primary)' }}>
              04. Arsenal Técnico
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              Stack Tecnológica &amp; Competências
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILL_GROUPS.map((group) => {
              const highlighted = group.emphasisMode === mode || group.emphasisMode === 'both';
              return (
                <TiltCard key={group.index} className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono-tech" style={{ color: 'var(--text-dim)' }}>
                        {group.index}
                      </span>
                      {highlighted && (
                        <span className="text-xs font-mono-tech" style={{ color: 'var(--accent-primary)' }}>
                          Foco principal
                        </span>
                      )}
                    </div>

                    <h3
                      className="font-display text-lg font-bold"
                      style={{ color: highlighted ? 'var(--accent-primary)' : 'var(--text-main)' }}
                    >
                      {group.title}
                    </h3>

                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {group.summary}
                    </p>
                  </div>

                  <div
                    className="pt-4 border-t grid grid-cols-2 gap-x-3 gap-y-2 text-xs font-mono-tech"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-main)' }}
                  >
                    {group.items.map((tech) => (
                      <span key={tech} className="truncate" title={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </section>

        {/* SECTION 05: CONTATO */}
        <section id="contato" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-24">
          <div className="surface-card rounded-2xl p-8 sm:p-12 text-center space-y-6">
            <div className="card-glare" aria-hidden="true" />
            <span className="text-xs font-mono-tech inline-block" style={{ color: 'var(--accent-primary)' }}>
              05. Conectar &amp; Colaborar
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold max-w-2xl mx-auto text-balance">
              Pronto para construir soluções digitais seguras e escaláveis?
            </h2>

            <p className="text-sm sm:text-base max-w-xl mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Disponível para oportunidades em Engenharia de Software, Desenvolvimento Full-Stack, Cibersegurança e Infraestrutura de TI no Brasil ou em atuação remota internacional.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <a
                href="https://www.linkedin.com/in/gustavo-alves-tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 min-h-[44px] rounded-xl text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                  boxShadow: '0 10px 26px -8px var(--accent-glow)',
                }}
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>Conectar no LinkedIn</span>
              </a>

              <a
                href="https://wa.me/557181841947"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 min-h-[44px] rounded-xl text-sm font-semibold border inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-white/5"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-main)',
                }}
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="px-5 py-3 min-h-[44px] rounded-xl text-sm font-mono-tech border inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:bg-white/5"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              >
                <Copy className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <span>+55 71 8184-1947</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer
        className="relative z-10 border-t py-8 text-xs"
        style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Gustavo Alves de Andrade · Salvador, Bahia, Brasil</p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/gustavo-alves-tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4 transition-colors hover:text-[var(--text-main)]"
            >
              LinkedIn
            </a>
            <a
              href="https://wa.me/557181841947"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4 transition-colors hover:text-[var(--text-main)]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Live Site Preview Modal */}
      <LivePreviewModal
        project={activePreviewProject}
        onClose={() => setActivePreviewProject(null)}
      />

      {/* Accessible Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl border text-sm font-medium flex items-center gap-2.5 shadow-2xl"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--accent-primary)',
            color: 'var(--text-main)',
          }}
        >
          <Check className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
