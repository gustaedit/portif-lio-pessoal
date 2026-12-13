import { useEffect, useState } from 'react';
import { ArrowUpRight, Monitor, RotateCw, Smartphone, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface LivePreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function LivePreviewModal({ project, onClose }: LivePreviewModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!project) return;
    setIsLoaded(false);
    setViewport('desktop');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundColor: 'rgba(2, 6, 14, 0.88)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-6xl h-[88vh] rounded-2xl border flex flex-col overflow-hidden shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--border-strong)',
        }}
      >
        {/* Top Inspector Bar */}
        <div
          className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--bg-header)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="min-w-0">
            <h3
              id="preview-modal-title"
              className="font-display text-sm sm:text-base font-bold truncate"
              style={{ color: 'var(--text-main)' }}
            >
              {project.title}
            </h3>
            <p className="text-xs font-mono-tech truncate" style={{ color: 'var(--text-muted)' }}>
              {project.url}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Viewport Switcher */}
            <div
              className="hidden sm:flex items-center p-0.5 rounded-lg border"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-primary)',
              }}
              role="group"
              aria-label="Alternar tamanho da tela"
            >
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                aria-pressed={viewport === 'desktop'}
                className="px-2.5 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                style={
                  viewport === 'desktop'
                    ? { backgroundColor: 'var(--accent-primary)', color: 'var(--text-on-accent)' }
                    : { color: 'var(--text-muted)' }
                }
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                aria-pressed={viewport === 'mobile'}
                className="px-2.5 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                style={
                  viewport === 'mobile'
                    ? { backgroundColor: 'var(--accent-primary)', color: 'var(--text-on-accent)' }
                    : { color: 'var(--text-muted)' }
                }
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsLoaded(false);
                setReloadKey((k) => k + 1);
              }}
              aria-label="Recarregar prévia"
              className="p-2 min-h-[36px] min-w-[36px] rounded-lg border inline-flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-main)' }}
            >
              <RotateCw className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--text-on-accent)',
              }}
            >
              <span>Abrir site</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar prévia"
              className="p-2 min-h-[36px] min-w-[36px] rounded-lg border inline-flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-main)' }}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Live Iframe Body */}
        <div
          className="flex-1 relative flex items-center justify-center overflow-hidden p-0 sm:p-4"
          style={{ backgroundColor: 'var(--bg-primary)' }}
        >
          {!isLoaded && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            >
              <p className="text-sm font-medium" style={{ color: 'var(--text-main)' }}>
                Carregando prévia interativa de {project.title}...
              </p>
              <p className="text-xs font-mono-tech">{project.domain}</p>
            </div>
          )}

          <div
            className="h-full transition-all duration-300 overflow-hidden bg-white shadow-2xl"
            style={{
              width: viewport === 'mobile' ? '390px' : '100%',
              maxWidth: '100%',
              borderRadius: viewport === 'mobile' ? '20px' : '8px',
              border: viewport === 'mobile' ? '2px solid var(--border-strong)' : 'none',
            }}
          >
            <iframe
              key={`${project.id}-${reloadKey}`}
              src={project.url}
              title={`Prévia interativa completa de ${project.title}`}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onLoad={() => setIsLoaded(true)}
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
