import { useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewFrameProps {
  project: ProjectItem;
  onExpand: (project: ProjectItem) => void;
}

function ProjectMockupBackdrop({ project }: { project: ProjectItem }) {
  switch (project.id) {
    case 'selva-questoes':
      return (
        <div className="w-full h-full bg-[#090d0a] p-3.5 flex flex-col justify-between text-left select-none">
          <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
            <span className="text-[10px] font-bold tracking-wide text-emerald-400">SELVA QUESTÕES</span>
            <span className="text-[9px] font-mono-tech text-zinc-400">+2.000 Questões · Simulados</span>
          </div>
          <div className="space-y-1.5 my-auto">
            <div className="text-[11px] font-bold text-white leading-tight">
              Simulados Policiais e Militares
            </div>
            <div className="h-1.5 w-4/5 rounded bg-emerald-500/25" />
            <div className="grid grid-cols-2 gap-1.5 pt-1.5">
              <div className="p-1.5 rounded bg-white/5 border border-emerald-500/20">
                <div className="text-[9px] font-mono-tech text-emerald-300">PMBA / CFO</div>
                <div className="h-1 w-3/4 rounded bg-white/15 mt-1" />
              </div>
              <div className="p-1.5 rounded bg-white/5 border border-white/10">
                <div className="text-[9px] font-mono-tech text-zinc-300">Desempenho</div>
                <div className="h-1 w-2/3 rounded bg-white/15 mt-1" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono-tech text-emerald-400/80">
            <span>+200 alunos ativos</span>
            <span>Mercado Pago</span>
          </div>
        </div>
      );

    case 'frequency':
      return (
        <div className="w-full h-full bg-[#0b0e14] p-3.5 flex flex-col justify-between text-left select-none">
          <div className="flex items-center justify-between border-b border-sky-500/20 pb-2">
            <span className="text-[10px] font-bold text-sky-400">FREQUENCY</span>
            <span className="text-[9px] font-mono-tech text-zinc-400">Rotina Semanal &amp; Foco</span>
          </div>
          <div className="grid grid-cols-10 gap-1 my-auto py-1">
            {Array.from({ length: 30 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-square rounded-[2px]"
                style={{
                  backgroundColor:
                    idx % 5 === 0
                      ? 'rgba(56, 189, 248, 0.85)'
                      : idx % 3 === 0
                        ? 'rgba(56, 189, 248, 0.45)'
                        : 'rgba(255, 255, 255, 0.08)',
                }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono-tech text-zinc-400">
            <span>Streak: 14 dias</span>
            <span className="text-sky-300">25:00 Focus</span>
          </div>
        </div>
      );

    case 'ler-rapido':
      return (
        <div className="w-full h-full bg-[#0f172a] p-3.5 flex flex-col justify-between text-left select-none">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-[10px] font-bold text-white">LER RÁPIDO</span>
            <span className="text-[9px] font-mono-tech text-sky-300">PDF Reader</span>
          </div>
          <div className="my-auto rounded-lg bg-white/5 border border-white/10 p-2.5 space-y-1.5">
            <div className="h-1.5 w-2/3 rounded bg-sky-400/50" />
            <div className="h-1.5 w-full rounded bg-white/15" />
            <div className="h-1.5 w-5/6 rounded bg-white/15" />
            <div className="h-1.5 w-3/4 rounded bg-white/10" />
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono-tech text-zinc-400">
            <span>320 PPM</span>
            <span>Leitura limpa</span>
          </div>
        </div>
      );

    case 'rui-rezende':
      return (
        <div className="w-full h-full bg-[#120f0c] p-3.5 flex flex-col justify-between text-left select-none">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
            <span className="text-[10px] font-bold text-amber-300">RUI REZENDE</span>
            <span className="text-[9px] font-mono-tech text-stone-400">Fotógrafo da Caatinga</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-auto h-20">
            <div className="col-span-2 rounded bg-gradient-to-br from-amber-900/50 to-stone-900 border border-amber-500/20 p-2 flex items-end">
              <span className="text-[9px] font-medium text-amber-100">Acervo 5M+ Fotos</span>
            </div>
            <div className="rounded bg-stone-800/80 border border-white/10" />
          </div>
          <div className="text-[9px] font-mono-tech text-stone-400">
            Galeria · Expedições · Fine Art
          </div>
        </div>
      );

    case 'team-ramos':
      return (
        <div className="w-full h-full bg-[#09090b] p-3.5 flex flex-col justify-between text-left select-none">
          <div className="flex items-center justify-between border-b border-red-500/25 pb-2">
            <span className="text-[10px] font-bold text-red-400">TEAM RAMOS</span>
            <span className="text-[9px] font-mono-tech text-zinc-400">Personal Trainer</span>
          </div>
          <div className="my-auto space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase tracking-tight text-white">
              Consultoria &amp; Alta Performance
            </div>
            <div className="h-1.5 w-3/4 rounded bg-red-500/35" />
            <div className="flex gap-1.5 pt-1">
              <div className="px-2 py-1 rounded bg-red-500/20 border border-red-500/30 text-[8px] font-mono-tech text-red-200">
                Treino Sob Medida
              </div>
              <div className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[8px] font-mono-tech text-zinc-300">
                Planos
              </div>
            </div>
          </div>
          <div className="text-[9px] font-mono-tech text-zinc-400">Conversão de alunos</div>
        </div>
      );

    case 'brisa-capricho':
    default:
      return (
        <div className="w-full h-full bg-[#171214] p-3.5 flex flex-col justify-between text-left select-none">
          <div className="flex items-center justify-between border-b border-rose-400/20 pb-2">
            <span className="text-[10px] font-bold text-rose-300">CAPRICHO&apos;S · BRISA NUNES</span>
            <span className="text-[9px] font-mono-tech text-stone-400">Crochê Artesanal</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-auto h-20">
            <div className="rounded bg-rose-950/60 border border-rose-300/20" />
            <div className="rounded bg-stone-800/70 border border-rose-300/15" />
            <div className="rounded bg-rose-900/40 border border-rose-300/20" />
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono-tech text-rose-200/80">
            <span>Moda Artesanal</span>
            <span>Catálogo Digital</span>
          </div>
        </div>
      );
  }
}

export function ProjectPreviewFrame({ project, onExpand }: ProjectPreviewFrameProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.28);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 1280);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="rounded-xl overflow-hidden border mb-5 flex flex-col"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      {/* Browser Top Chrome */}
      <div
        className="h-8 px-3 flex items-center justify-between gap-2 border-b"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'rgba(0, 0, 0, 0.35)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
            <span className="w-2 h-2 rounded-full bg-white/10" />
          </div>
          <span
            className="text-[11px] font-mono-tech truncate"
            style={{ color: 'var(--text-muted)' }}
          >
            {project.domain}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onExpand(project)}
          aria-label={`Expandir prévia interativa de ${project.title}`}
          className="text-[11px] font-mono-tech inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          style={{ color: 'var(--accent-primary)' }}
        >
          <Maximize2 className="w-3 h-3" aria-hidden="true" />
          <span>Expandir</span>
        </button>
      </div>

      {/* Scaled Live Site Viewport + Instant Mockup Backdrop */}
      <button
        type="button"
        onClick={() => onExpand(project)}
        aria-label={`Abrir prévia interativa ao vivo de ${project.title}`}
        className="relative w-full aspect-[16/10] overflow-hidden text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
      >
        {/* Instant high-craft UI fallback / loading layer */}
        <div className="absolute inset-0">
          <ProjectMockupBackdrop project={project} />
        </div>

        {/* Real Live Website Scaled Preview */}
        <div ref={viewportRef} className="absolute inset-0 overflow-hidden pointer-events-none">
          <iframe
            src={project.url}
            title={`Prévia do site ${project.title}`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            onLoad={() => setIframeLoaded(true)}
            className={`border-0 origin-top-left transition-opacity duration-500 ${
              iframeLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              width: '1280px',
              height: '800px',
              transform: `scale(${scale})`,
              backgroundColor: '#090d16',
            }}
          />
        </div>

        {/* Subtle Hover Hint Scrim */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-200 flex items-end justify-end p-3 pointer-events-none">
          <span
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-2.5 py-1 rounded-md text-[11px] font-semibold"
            style={{
              backgroundColor: 'var(--bg-header)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-strong)',
            }}
          >
            Clique para navegar na prévia
          </span>
        </div>
      </button>
    </div>
  );
}
