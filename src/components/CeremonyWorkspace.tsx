import { ArrowLeft, Construction, Layers3 } from 'lucide-react'
import type { Ceremony } from '../types/ceremony'

interface CeremonyWorkspaceProps { ceremony: Ceremony; onBack: () => void }

export function CeremonyWorkspace({ ceremony, onBack }: CeremonyWorkspaceProps) {
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      <button onClick={onBack} className="back-button"><ArrowLeft size={16} /> Volver al menú principal</button>
      <div className="mt-10 flex flex-col justify-between gap-6 border-b border-[var(--line)] pb-8 md:flex-row md:items-end">
        <div><div className="eyebrow"><span /> Espacio de ensayo</div><p className="mt-5 text-sm font-semibold tracking-[0.14em] text-[var(--gold)] uppercase">Ceremonia {ceremony.order} · {ceremony.category}</p><h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-[var(--text)] sm:text-5xl">{ceremony.title}</h2></div>
        <div className="flex flex-wrap gap-2">{ceremony.diagrams.map((diagram) => <span key={diagram} className="diagram-chip diagram-chip-large">{diagram}</span>)}</div>
      </div>
      <p className="mt-7 max-w-3xl text-base leading-relaxed text-[var(--muted)]">{ceremony.description}</p>
      <section className="workspace-placeholder mt-10">
        <div className="relative z-10 flex max-w-md flex-col items-center text-center"><div className="mb-5 grid size-16 place-items-center rounded-2xl border border-[var(--gold)]/30 bg-[var(--gold)]/10 text-[var(--gold)]"><Construction size={28} strokeWidth={1.4} /></div><h3 className="font-display text-2xl font-semibold text-[var(--text)]">Plano de sala en preparación</h3><p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">Aquí aparecerá el plano SVG interactivo de esta ceremonia, junto con sus movimientos y controles de navegación.</p><div className="mt-6 flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--muted)]"><Layers3 size={14} className="text-[var(--gold)]" /> Próximamente en la Fase 2</div></div>
      </section>
      <div className="mt-5 flex justify-center gap-3 opacity-50"><button className="control-button" disabled>← Anterior</button><button className="control-button" disabled>Siguiente →</button></div>
    </main>
  )
}
