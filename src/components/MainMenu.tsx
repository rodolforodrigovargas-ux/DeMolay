import { ArrowRight, BookOpen } from 'lucide-react'
import type { Ceremony } from '../types/ceremony'

interface MainMenuProps { ceremonies: Ceremony[]; onSelect: (ceremony: Ceremony) => void }

export function MainMenu({ ceremonies, onSelect }: MainMenuProps) {
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      <section className="mb-9 max-w-3xl">
        <div className="eyebrow"><span /> Biblioteca de movimientos</div>
        <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">Ensayos con orden,<br /><em className="text-[var(--gold)]">presencia y propósito.</em></h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">Selecciona una ceremonia para consultar sus movimientos de piso y prepararte para cada momento de la Sala Capitular.</p>
      </section>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ceremonies.map((ceremony) => <article key={ceremony.id} className="ceremony-card group" onClick={() => onSelect(ceremony)} tabIndex={0} onKeyDown={(event) => event.key === 'Enter' && onSelect(ceremony)}>
          <div className="flex items-start justify-between gap-3"><span className="font-display text-3xl font-semibold text-[var(--gold)]/70">{ceremony.order}</span><span className="category-label">{ceremony.category}</span></div>
          <h3 className="mt-8 min-h-[3.5rem] font-display text-2xl font-semibold leading-tight text-[var(--text)]">{ceremony.title}</h3>
          <p className="mt-4 min-h-[7rem] text-sm leading-relaxed text-[var(--muted)]">{ceremony.description}</p>
          <div className="mt-6 flex flex-wrap gap-1.5">{ceremony.diagrams.map((diagram) => <span key={diagram} className="diagram-chip">{diagram}</span>)}</div>
          <div className="mt-7 flex items-center justify-between border-t border-[var(--line)] pt-4 text-xs font-semibold tracking-wide text-[var(--gold)]"><span className="flex items-center gap-2"><BookOpen size={14} /> {ceremony.diagrams.length} {ceremony.diagrams.length === 1 ? 'diagrama' : 'diagramas'}</span><span className="flex items-center gap-1 transition-transform group-hover:translate-x-1">Ingresar al ensayo <ArrowRight size={15} /></span></div>
        </article>)}
      </div>
      <footer className="mt-14 text-center text-xs tracking-wide text-[var(--muted)]">Herramienta visual de movimientos de piso — Orden DeMolay Bolivia</footer>
    </main>
  )
}
