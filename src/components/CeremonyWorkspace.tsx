import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Eye, EyeOff, Pause, Play, RotateCcw } from 'lucide-react'
import type { Ceremony } from '../types/ceremony'
import { marshal, pairs, routes, trianglePositions, vaultPositions } from '../data/entranceCeremony'
import { TempleFloorPlan, type AnimatedOfficer } from './TempleFloorPlan'

interface CeremonyWorkspaceProps { ceremony: Ceremony; onBack: () => void }

const PAIR_DURATION = 5200
const MARSHAL_DURATION = 4800

function pointAtRoute(route: { x: number; y: number }[], progress: number) {
  if (progress <= 0) return route[0]
  if (progress >= 1) return route[route.length - 1]
  const lengths = route.slice(1).map((point, index) => Math.hypot(point.x - route[index].x, point.y - route[index].y))
  const total = lengths.reduce((sum, length) => sum + length, 0)
  let distance = total * progress
  for (let index = 0; index < lengths.length; index += 1) {
    if (distance <= lengths[index]) {
      const start = route[index]
      const end = route[index + 1]
      const ratio = distance / lengths[index]
      return { x: start.x + (end.x - start.x) * ratio, y: start.y + (end.y - start.y) * ratio }
    }
    distance -= lengths[index]
  }
  return route[route.length - 1]
}

export function CeremonyWorkspace({ ceremony, onBack }: CeremonyWorkspaceProps) {
  const isEntranceCeremony = ceremony.id === 'apertura-iniciatico'
  const [isPlaying, setIsPlaying] = useState(false)
  const [marshalComplete, setMarshalComplete] = useState(false)
  const [activePairIndex, setActivePairIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [showGuides, setShowGuides] = useState(true)
  const activeRef = useRef(activePairIndex)
  const progressRef = useRef(progress)
  const marshalCompleteRef = useRef(marshalComplete)

  useEffect(() => { activeRef.current = activePairIndex }, [activePairIndex])
  useEffect(() => { progressRef.current = progress }, [progress])
  useEffect(() => { marshalCompleteRef.current = marshalComplete }, [marshalComplete])
  useEffect(() => {
    if (!isPlaying || !isEntranceCeremony) return undefined
    let frame = 0
    let lastTime = performance.now()
    const tick = (now: number) => {
      const delta = now - lastTime
      lastTime = now
      const nextProgress = progressRef.current + (delta * speed) / (marshalCompleteRef.current ? PAIR_DURATION : MARSHAL_DURATION)
      if (nextProgress >= 1) {
        if (!marshalCompleteRef.current) {
          marshalCompleteRef.current = true
          progressRef.current = 0
          setMarshalComplete(true)
          setProgress(0)
          frame = requestAnimationFrame(tick)
          return
        }
        if (activeRef.current >= pairs.length - 1) {
          activeRef.current = pairs.length
          progressRef.current = 1
          setActivePairIndex(pairs.length)
          setProgress(1)
          setIsPlaying(false)
        } else {
          activeRef.current += 1
          progressRef.current = 0
          setActivePairIndex(activeRef.current)
          setProgress(0)
        }
      } else {
        progressRef.current = nextProgress
        setProgress(nextProgress)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isEntranceCeremony, isPlaying, speed])

  const animatedOfficers = useMemo<AnimatedOfficer[]>(() => pairs.flatMap((pair, pairIndex) => [pair.left, pair.right].map((officer) => {
    const position = !marshalComplete
      ? vaultPositions[officer.id]
      : pairIndex < activePairIndex
        ? trianglePositions[officer.id]
        : pairIndex === activePairIndex && activePairIndex < pairs.length
          ? pointAtRoute(routes[officer.id], progress)
          : vaultPositions[officer.id]
    const status = !marshalComplete ? 'waiting' : pairIndex < activePairIndex ? 'positioned' : pairIndex === activePairIndex && activePairIndex < pairs.length ? 'active' : 'waiting'
    return { id: officer.id, label: officer.label, position, status }
  })), [activePairIndex, marshalComplete, progress])

  const officersWithMarshal = useMemo<AnimatedOfficer[]>(() => [{
    id: marshal.id,
    label: marshal.label,
    position: marshalComplete ? marshal.final : pointAtRoute(routes.Mcal, progress),
    status: marshalComplete ? 'positioned' : 'active',
  }, ...animatedOfficers], [animatedOfficers, marshalComplete, progress])

  const reset = () => { setIsPlaying(false); setMarshalComplete(false); setActivePairIndex(0); setProgress(0) }
  const previousPair = () => {
    setIsPlaying(false)
    if (activePairIndex === 0) setMarshalComplete(false)
    else setActivePairIndex((current) => Math.max(0, Math.min(current, pairs.length) - 1))
    setProgress(0)
  }
  const nextPair = () => {
    setIsPlaying(false)
    if (!marshalComplete) setMarshalComplete(true)
    else setActivePairIndex((current) => Math.min(pairs.length, current + 1))
    setProgress(0)
  }
  const activePair = activePairIndex < pairs.length ? pairs[activePairIndex] : undefined

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      <button onClick={onBack} className="back-button"><ArrowLeft size={16} /> Volver al menú principal</button>
      <div className="mt-10 flex flex-col justify-between gap-6 border-b border-[var(--line)] pb-8 md:flex-row md:items-end">
        <div><div className="eyebrow"><span /> Espacio de ensayo</div><p className="mt-5 text-sm font-semibold tracking-[0.14em] text-[var(--gold)] uppercase">Ceremonia {ceremony.order} · {ceremony.category}</p><h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-[var(--text)] sm:text-5xl">{ceremony.title}</h2></div>
        <div className="flex flex-wrap gap-2">{ceremony.diagrams.map((diagram) => <span key={diagram} className="diagram-chip diagram-chip-large">{diagram}</span>)}</div>
      </div>
      <p className="mt-7 max-w-3xl text-base leading-relaxed text-[var(--muted)]">{ceremony.description}</p>
      {isEntranceCeremony && <section className="mt-7 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4" aria-label="Controles de la Ceremonia de Entrada">
        <div className="flex flex-wrap items-center gap-2">
          <button className="control-button" onClick={() => setIsPlaying((current) => !current)}>{isPlaying ? <Pause size={15} /> : <Play size={15} />} {isPlaying ? 'Pausa' : 'Reproducir'}</button>
          <button className="control-button" onClick={reset}><RotateCcw size={15} /> Reiniciar</button>
          <button className="control-button" onClick={previousPair} disabled={activePairIndex === 0}><ChevronLeft size={15} /> Pareja anterior</button>
          <button className="control-button" onClick={nextPair} disabled={activePairIndex === pairs.length}><ChevronRight size={15} /> Siguiente pareja</button>
          <label className="control-button">Velocidad<select aria-label="Velocidad de animación" className="bg-transparent font-semibold outline-none" value={speed} onChange={(event) => setSpeed(Number(event.target.value))}><option value="0.5">0.5x</option><option value="1">1x</option><option value="1.5">1.5x</option><option value="2">2x</option></select></label>
          <button className="control-button" onClick={() => setShowGuides((current) => !current)}>{showGuides ? <EyeOff size={15} /> : <Eye size={15} />} {showGuides ? 'Ocultar guías' : 'Mostrar guías'}</button>
        </div>
        <p className="mt-3 text-sm font-medium text-[var(--muted)]">{!marshalComplete ? <>Mariscal <strong className="text-[var(--text)]">Mcal</strong> — {isPlaying ? 'realizando el recorrido inicial' : 'listo para ingresar'}</> : activePair ? <>Pareja {activePair.order} de {pairs.length}: <strong className="text-[var(--text)]">{activePair.left.label} y {activePair.right.label}</strong> — {isPlaying ? 'ingresando hacia el Triángulo' : 'lista para ingresar'}</> : <strong className="text-[var(--gold)]">Triángulo completo</strong>}</p>
      </section>}
      <section className="temple-workspace mt-10" aria-label="Plano base de la Sala Capitular">
        <TempleFloorPlan className="temple-floor-plan" officers={isEntranceCeremony ? officersWithMarshal : undefined} showGuides={isEntranceCeremony && showGuides} activeRouteOfficerIds={isEntranceCeremony ? (!marshalComplete ? ['Mcal'] : activePair ? [activePair.left.id, activePair.right.id] : []) : []} />
      </section>
      <div className="mt-5 flex justify-center gap-3 opacity-50"><button className="control-button" disabled>← Anterior</button><button className="control-button" disabled>Siguiente →</button></div>
    </main>
  )
}
