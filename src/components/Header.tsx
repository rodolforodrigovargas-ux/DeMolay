import { Moon, Sun, Shield } from 'lucide-react'

interface HeaderProps { darkMode: boolean; onToggleTheme: () => void }

export function Header({ darkMode, onToggleTheme }: HeaderProps) {
  return (
    <header className="border-b border-[var(--line)] bg-[var(--surface)]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--gold)]/40 bg-[var(--gold)]/10 text-[var(--gold)]">
            <Shield size={21} strokeWidth={1.6} />
          </div>
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.12em] text-[var(--gold)] uppercase sm:text-base">Orden DeMolay Bolivia</p>
            <h1 className="mt-0.5 text-xs tracking-wide text-[var(--muted)] sm:text-sm">Guía Visual de Ceremonias</h1>
          </div>
        </div>
        <button onClick={onToggleTheme} className="theme-toggle" aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}>
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          <span className="hidden sm:inline">{darkMode ? 'Modo claro' : 'Modo oscuro'}</span>
        </button>
      </div>
    </header>
  )
}
