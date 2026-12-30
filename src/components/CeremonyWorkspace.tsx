import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Eye, EyeOff, Pause, Play, RotateCcw } from 'lucide-react'
import type { Ceremony } from '../types/ceremony'
import { marshal, pairs, routes, step22Routes, step23Routes, step24Pivot, step25Routes, step26Pivot, step27Routes, step28Pivot, step29Routes, step30Routes, step30StartDelays, triangleCrouchRows, trianglePositions, vaultPositions } from '../data/entranceCeremony'
import { TempleFloorPlan, type AnimatedOfficer } from './TempleFloorPlan'

interface CeremonyWorkspaceProps { ceremony: Ceremony; onBack: () => void }

const PAIR_DURATION = 5200
const MARSHAL_DURATION = 4800
const QUEUE_ADVANCE_DURATION = 450
const MC_FORWARD_DURATION = 1000
const STEP22_DURATION = 3000
const STEP23_DURATION = 1500
const STEP24_DURATION = 600
const STEP25_DURATION = 2500
const STEP26_DURATION = 600
const STEP27_DURATION = 1500
const STEP28_DURATION = 600
const STEP29_DURATION = 2500
const STEP30_DURATION = 6000
const FINALE_HANDOFF = 500
const CHAIR_HANDOFF = 1000
const STEP30_HANDOFF = 1000
const VAULT_SLOT_SPACING = 22

type FinaleStage = 'idle' | 'handoff' | 'step22' | 'step23' | 'step24' | 'step25' | 'step26' | 'step27' | 'step28' | 'chairHandoff' | 'step29' | 'step30Handoff' | 'step30' | 'complete'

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

function pointOnQuarterTurn(start: { x: number; y: number }, pivot: { x: number; y: number }, progress: number, direction: 1 | -1 = 1) {
  const radius = Math.hypot(start.x - pivot.x, start.y - pivot.y)
  const startAngle = Math.atan2(start.y - pivot.y, start.x - pivot.x)
  const angle = startAngle + direction * (Math.PI / 2) * progress
  return {
    x: pivot.x + radius * Math.cos(angle),
    y: pivot.y + radius * Math.sin(angle),
  }
}

export function CeremonyWorkspace({ ceremony, onBack }: CeremonyWorkspaceProps) {
  const isEntranceCeremony = ceremony.id === 'apertura-iniciatico'
  const [isPlaying, setIsPlaying] = useState(false)
  const [marshalComplete, setMarshalComplete] = useState(false)
  const [activePairIndex, setActivePairIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isManualStepping, setIsManualStepping] = useState(false)
  const [crouchedRowCount, setCrouchedRowCount] = useState(0)
  const [standingRowCount, setStandingRowCount] = useState(0)
  const [finaleStage, setFinaleStage] = useState<FinaleStage>('idle')
  const [finaleProgress, setFinaleProgress] = useState(0)
  const [queueProgress, setQueueProgress] = useState(1)
  const [isQueueAdvancing, setIsQueueAdvancing] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [showGuides, setShowGuides] = useState(true)
  const activeRef = useRef(activePairIndex)
  const progressRef = useRef(progress)
  const queueProgressRef = useRef(queueProgress)
  const queueAdvancingRef = useRef(isQueueAdvancing)
  const marshalCompleteRef = useRef(marshalComplete)
  const isTriangleComplete = marshalComplete && activePairIndex >= pairs.length

  useEffect(() => { activeRef.current = activePairIndex }, [activePairIndex])
  useEffect(() => { progressRef.current = progress }, [progress])
  useEffect(() => { queueProgressRef.current = queueProgress }, [queueProgress])
  useEffect(() => { queueAdvancingRef.current = isQueueAdvancing }, [isQueueAdvancing])
  useEffect(() => { marshalCompleteRef.current = marshalComplete }, [marshalComplete])
  useEffect(() => {
    if (!isPlaying || isManualStepping || !isTriangleComplete || crouchedRowCount === 0 || crouchedRowCount >= triangleCrouchRows.length) return undefined
    const timeout = window.setTimeout(() => {
      setCrouchedRowCount((current) => Math.min(current + 1, triangleCrouchRows.length))
    }, 3000)
    return () => window.clearTimeout(timeout)
  }, [crouchedRowCount, isManualStepping, isPlaying, isTriangleComplete])
  useEffect(() => {
    if (!isPlaying || isManualStepping || !isTriangleComplete || crouchedRowCount < triangleCrouchRows.length || standingRowCount >= triangleCrouchRows.length) return undefined
    const timeout = window.setTimeout(() => {
      setStandingRowCount((current) => Math.min(current + 1, triangleCrouchRows.length))
    }, 3000)
    return () => window.clearTimeout(timeout)
  }, [crouchedRowCount, isManualStepping, isPlaying, isTriangleComplete, standingRowCount])
  useEffect(() => {
    if (!isPlaying || isManualStepping) return undefined
    if (!isTriangleComplete || crouchedRowCount < triangleCrouchRows.length || standingRowCount < triangleCrouchRows.length) return undefined
    if (finaleStage !== 'idle') return undefined
    setFinaleProgress(0)
    setFinaleStage('handoff')
    return undefined
  }, [crouchedRowCount, finaleStage, isManualStepping, isPlaying, isTriangleComplete, standingRowCount])
  useEffect(() => {
    if (!isPlaying || isManualStepping || (finaleStage !== 'handoff' && finaleStage !== 'chairHandoff' && finaleStage !== 'step30Handoff')) return undefined
    const isChairHandoff = finaleStage === 'chairHandoff'
    const isStep30Handoff = finaleStage === 'step30Handoff'
    const timeout = window.setTimeout(() => {
      if (isChairHandoff || isStep30Handoff) setFinaleProgress(0)
      setFinaleStage(isChairHandoff ? 'step29' : isStep30Handoff ? 'step30' : 'step22')
    }, isChairHandoff ? CHAIR_HANDOFF : isStep30Handoff ? STEP30_HANDOFF : FINALE_HANDOFF)
    return () => window.clearTimeout(timeout)
  }, [finaleStage, isManualStepping, isPlaying])
  useEffect(() => {
    if (!isPlaying || isManualStepping) return undefined
    if (finaleStage !== 'step22' && finaleStage !== 'step23' && finaleStage !== 'step24' && finaleStage !== 'step25' && finaleStage !== 'step26' && finaleStage !== 'step27' && finaleStage !== 'step28' && finaleStage !== 'step29' && finaleStage !== 'step30') return undefined
    const duration = finaleStage === 'step22'
      ? STEP22_DURATION
      : finaleStage === 'step23'
        ? STEP23_DURATION
        : finaleStage === 'step24'
          ? STEP24_DURATION
          : finaleStage === 'step25'
            ? STEP25_DURATION
            : finaleStage === 'step26'
              ? STEP26_DURATION
              : finaleStage === 'step27'
                ? STEP27_DURATION
                : finaleStage === 'step28'
                  ? STEP28_DURATION
                  : finaleStage === 'step29' ? STEP29_DURATION : STEP30_DURATION
    const startingProgress = finaleProgress
    let frame = 0
    let startedAt: number | undefined
    const tick = (now: number) => {
      if (startedAt === undefined) startedAt = now - startingProgress * duration
      const nextProgress = Math.min((now - startedAt) / duration, 1)
      setFinaleProgress(nextProgress)
      if (nextProgress >= 1) {
        if (finaleStage === 'step22') {
          setFinaleProgress(0)
          setFinaleStage('step23')
        } else if (finaleStage === 'step23') {
          setFinaleProgress(0)
          setFinaleStage('step24')
        } else if (finaleStage === 'step24') {
          setFinaleProgress(0)
          setFinaleStage('step25')
        } else if (finaleStage === 'step25') {
          setFinaleProgress(0)
          setFinaleStage('step26')
        } else if (finaleStage === 'step26') {
          setFinaleProgress(0)
          setFinaleStage('step27')
        } else if (finaleStage === 'step27') {
          setFinaleProgress(0)
          setFinaleStage('step28')
        } else if (finaleStage === 'step28') {
          setFinaleStage('chairHandoff')
        } else if (finaleStage === 'step29') {
          setFinaleStage('step30Handoff')
        } else if (finaleStage === 'step30') {
          setFinaleStage('complete')
        }
      } else {
        frame = requestAnimationFrame(tick)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [finaleStage, isManualStepping, isPlaying])
  useEffect(() => {
    if (finaleStage === 'complete') setIsPlaying(false)
  }, [finaleStage])
  useEffect(() => {
    if (!isPlaying || !isEntranceCeremony || isTriangleComplete) return undefined
    let frame = 0
    let lastTime = performance.now()
    const tick = (now: number) => {
      const delta = now - lastTime
      lastTime = now
      if (queueAdvancingRef.current) {
        const nextQueueProgress = queueProgressRef.current + delta / QUEUE_ADVANCE_DURATION
        if (nextQueueProgress >= 1) {
          queueProgressRef.current = 1
          queueAdvancingRef.current = false
          progressRef.current = 0
          setQueueProgress(1)
          setIsQueueAdvancing(false)
          setProgress(0)
        } else {
          queueProgressRef.current = nextQueueProgress
          setQueueProgress(nextQueueProgress)
        }
        frame = requestAnimationFrame(tick)
        return
      }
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
          setCrouchedRowCount(1)
          setStandingRowCount(0)
          setFinaleStage('idle')
          setFinaleProgress(0)
          setProgress(1)
        } else {
          activeRef.current += 1
          progressRef.current = 0
          queueProgressRef.current = 0
          queueAdvancingRef.current = true
          setActivePairIndex(activeRef.current)
          setQueueProgress(0)
          setIsQueueAdvancing(true)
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
  }, [isEntranceCeremony, isPlaying, isTriangleComplete, speed])

  const crouchedOfficerIds = useMemo(
    () => new Set(triangleCrouchRows.slice(standingRowCount, crouchedRowCount).flat()),
    [crouchedRowCount, standingRowCount],
  )
  const mcFinaleRoute = finaleStage === 'step22'
    ? step22Routes.mc
    : finaleStage === 'step23'
      ? step23Routes.mc
      : finaleStage === 'step25'
        ? step25Routes.mc
        : finaleStage === 'step27'
          ? step27Routes.mc
          : finaleStage === 'step29' || finaleStage === 'step30Handoff'
            ? step29Routes.mc
        : undefined
  const mcalFinaleRoute = finaleStage === 'step22'
    ? step22Routes.mcal
    : finaleStage === 'step23'
      ? step23Routes.mcal
      : finaleStage === 'step25'
        ? step25Routes.mcal
        : finaleStage === 'step27'
          ? step27Routes.mcal
            : finaleStage === 'step29' || finaleStage === 'step30Handoff'
            ? step29Routes.mcal
        : undefined

  const animatedOfficers = useMemo<AnimatedOfficer[]>(() => pairs.flatMap((pair, pairIndex) => [pair.left, pair.right].map((officer) => {
    const isPositioned = marshalComplete && pairIndex < activePairIndex
    const isActive = marshalComplete && !isQueueAdvancing && pairIndex === activePairIndex && activePairIndex < pairs.length
    const vaultPosition = {
      x: vaultPositions[officer.id].x,
      y: vaultPositions[officer.id].y + (-activePairIndex + (isQueueAdvancing ? 1 - queueProgress : 0)) * VAULT_SLOT_SPACING,
    }
    const route = [vaultPosition, ...routes[officer.id].slice(1)]
    const isTurning = finaleStage === 'step24' || finaleStage === 'step26' || finaleStage === 'step28' || finaleStage === 'chairHandoff'
    const turnStart = finaleStage === 'step24'
      ? step23Routes.mc[step23Routes.mc.length - 1]
      : finaleStage === 'step26' ? step25Routes.mc[step25Routes.mc.length - 1] : step27Routes.mc[step27Routes.mc.length - 1]
    const turnPivot = finaleStage === 'step24' ? step24Pivot : finaleStage === 'step26' ? step26Pivot : step28Pivot
    const turnProgress = finaleStage === 'chairHandoff' ? 1 : finaleProgress
    const turnDirection = finaleStage === 'step28' || finaleStage === 'chairHandoff' ? -1 : 1
    const step30Route = step30Routes[officer.id]
    const step30Delay = step30StartDelays[officer.id] ?? 0
    const step30Progress = Math.max(0, Math.min((finaleProgress - step30Delay) / (1 - step30Delay), 1))
    const position = isPositioned
      ? officer.id === 'MC' && mcFinaleRoute
        ? pointAtRoute(mcFinaleRoute, finaleStage === 'step22' ? Math.min(finaleProgress * STEP22_DURATION / MC_FORWARD_DURATION, 1) : finaleProgress)
        : officer.id === 'MC' && isTurning
          ? pointOnQuarterTurn(turnStart, turnPivot, turnProgress, turnDirection)
          : (finaleStage === 'step30' || finaleStage === 'complete')
            ? officer.id === 'MC'
              ? step29Routes.mc[step29Routes.mc.length - 1]
              : step30Route ? pointAtRoute(step30Route, step30Progress) : trianglePositions[officer.id]
        : trianglePositions[officer.id]
      : isActive
        ? pointAtRoute(route, progress)
        : vaultPosition
    const status = isPositioned ? 'positioned' : isActive ? 'active' : 'waiting'
    return {
      id: officer.id,
      label: officer.label,
      position,
      status,
      crouched: crouchedOfficerIds.has(officer.id),
    }
  })), [activePairIndex, crouchedOfficerIds, finaleProgress, finaleStage, isQueueAdvancing, marshalComplete, mcFinaleRoute, progress, queueProgress])

  const officersWithMarshal = useMemo<AnimatedOfficer[]>(() => [{
    id: marshal.id,
    label: marshal.label,
    position: marshalComplete
      ? mcalFinaleRoute
        ? pointAtRoute(mcalFinaleRoute, finaleProgress)
        : finaleStage === 'step24' || finaleStage === 'step26' || finaleStage === 'step28' || finaleStage === 'chairHandoff'
          ? pointOnQuarterTurn(
            finaleStage === 'step24'
              ? step23Routes.mcal[step23Routes.mcal.length - 1]
              : finaleStage === 'step26'
                ? step25Routes.mcal[step25Routes.mcal.length - 1]
                : step27Routes.mcal[step27Routes.mcal.length - 1],
            finaleStage === 'step24' ? step24Pivot : finaleStage === 'step26' ? step26Pivot : step28Pivot,
            finaleStage === 'chairHandoff' ? 1 : finaleProgress,
            finaleStage === 'step28' || finaleStage === 'chairHandoff' ? -1 : 1,
          )
          : finaleStage === 'step30' || finaleStage === 'complete'
            ? step29Routes.mcal[step29Routes.mcal.length - 1]
          : marshal.final
      : pointAtRoute(routes.Mcal, progress),
    status: marshalComplete ? 'positioned' : 'active',
    crouched: crouchedOfficerIds.has(marshal.id),
  }, ...animatedOfficers], [animatedOfficers, crouchedOfficerIds, finaleProgress, finaleStage, marshalComplete, mcalFinaleRoute, progress])

  const reset = () => {
    setIsPlaying(false)
    setMarshalComplete(false)
    setActivePairIndex(0)
    setProgress(0)
    setIsManualStepping(false)
    setCrouchedRowCount(0)
    setStandingRowCount(0)
    setFinaleStage('idle')
    setFinaleProgress(0)
    setQueueProgress(1)
    setIsQueueAdvancing(false)
    activeRef.current = 0
    progressRef.current = 0
    queueProgressRef.current = 1
    queueAdvancingRef.current = false
    marshalCompleteRef.current = false
  }
  const activePair = activePairIndex < pairs.length ? pairs[activePairIndex] : undefined
  const activeRouteStartPositions = activePair && marshalComplete && !isQueueAdvancing
    ? Object.fromEntries([activePair.left, activePair.right].map((officer) => [officer.id, {
      x: vaultPositions[officer.id].x,
      y: vaultPositions[officer.id].y - activePairIndex * VAULT_SLOT_SPACING,
    }]))
    : undefined
  const finaleStepOffset = finaleStage === 'step22'
    ? 1
    : finaleStage === 'step23'
      ? 2
      : finaleStage === 'step24'
        ? 3
        : finaleStage === 'step25'
          ? 4
          : finaleStage === 'step26'
            ? 5
            : finaleStage === 'step27'
              ? 6
              : finaleStage === 'step28' || finaleStage === 'chairHandoff'
                ? 7
                : finaleStage === 'step29' || finaleStage === 'step30Handoff'
                  ? 8
                  : finaleStage === 'step30' || finaleStage === 'complete' ? 9 : 0
  const currentStep = !marshalComplete
    ? 1
    : isTriangleComplete
      ? pairs.length + 1 + crouchedRowCount + standingRowCount + finaleStepOffset
      : activePairIndex + 2
  const lastStep = pairs.length + 10 + triangleCrouchRows.length * 2
  const moveToStep = (step: number) => {
    const targetStep = Math.max(1, Math.min(lastStep, step))
    const nextMarshalComplete = targetStep > 1
    const nextPairIndex = targetStep <= pairs.length + 1 ? Math.max(0, targetStep - 2) : pairs.length
    const nextCrouchedRowCount = targetStep >= 12 ? Math.min(targetStep - 11, triangleCrouchRows.length) : 0
    const nextStandingRowCount = targetStep >= 17 ? Math.min(targetStep - 16, triangleCrouchRows.length) : 0
    const nextFinaleStage: FinaleStage = targetStep === lastStep - 8
      ? 'step22'
      : targetStep === lastStep - 7
        ? 'step23'
        : targetStep === lastStep - 6
          ? 'step24'
          : targetStep === lastStep - 5
            ? 'step25'
            : targetStep === lastStep - 4
              ? 'step26'
              : targetStep === lastStep - 3
                ? 'step27'
                : targetStep === lastStep - 2
                  ? 'step28'
                  : targetStep === lastStep - 1 ? 'step29' : targetStep === lastStep ? 'step30' : 'idle'

    setIsPlaying(false)
    setIsManualStepping(true)
    setMarshalComplete(nextMarshalComplete)
    marshalCompleteRef.current = nextMarshalComplete
    setActivePairIndex(nextPairIndex)
    activeRef.current = nextPairIndex
    setProgress(0)
    progressRef.current = 0
    setCrouchedRowCount(nextCrouchedRowCount)
    setStandingRowCount(nextStandingRowCount)
    setFinaleStage(nextFinaleStage)
    setFinaleProgress(targetStep >= lastStep - 8 ? 1 : 0)
    setQueueProgress(1)
    queueProgressRef.current = 1
    setIsQueueAdvancing(false)
    queueAdvancingRef.current = false
  }
  const previousStep = () => moveToStep(currentStep - 1)
  const nextStep = () => moveToStep(currentStep + 1)
  const finaleStatus = finaleStage === 'step22'
    ? 'MC avanza y Mcal se coloca debajo'
    : finaleStage === 'step23'
      ? 'MC y Mcal caminan juntos hacia la esquina'
      : finaleStage === 'step24'
        ? 'MC y Mcal giran; Mcal queda a la izquierda del MC'
        : finaleStage === 'step25'
          ? 'MC y Mcal avanzan en línea recta a la esquina superior izquierda'
        : finaleStage === 'step26'
            ? 'Giran en la esquina superior izquierda: Mcal arriba y MC abajo'
          : finaleStage === 'step27'
            ? 'Avanzan al centro del borde superior'
              : finaleStage === 'step28'
                ? 'Giran para que Mcal quede a la izquierda del MC'
                : finaleStage === 'chairHandoff'
              ? 'Pausa antes de ir a sus sillas'
              : finaleStage === 'step29'
                ? 'MC y Mcal van en línea recta a sus sillas'
                : finaleStage === 'step30Handoff'
                  ? 'Pausa de un segundo antes del paso 30'
                  : finaleStage === 'step30'
                    ? 'Los oficiales y Preceptores avanzan a sus puestos'
                : finaleStage === 'complete'
                  ? 'Los oficiales y Preceptores llegaron a sus puestos'
          : standingRowCount === triangleCrouchRows.length
            ? 'Todos de pie'
            : standingRowCount > 0
              ? `Fila ${standingRowCount} de ${triangleCrouchRows.length} levantándose`
              : crouchedRowCount === triangleCrouchRows.length
                ? 'Todos agachados'
                : `Fila ${crouchedRowCount} de ${triangleCrouchRows.length} agachada`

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
          <button className="control-button" onClick={() => { setIsManualStepping(false); setIsPlaying((current) => !current) }} disabled={currentStep >= lastStep && finaleStage === 'complete'}>{isPlaying ? <Pause size={15} /> : <Play size={15} />} {isPlaying ? 'Pausa' : 'Reproducir'}</button>
          <button className="control-button" onClick={reset}><RotateCcw size={15} /> Reiniciar</button>
          <button className="control-button" onClick={previousStep} disabled={currentStep <= 1}><ChevronLeft size={15} /> Anterior paso</button>
          <button className="control-button" onClick={nextStep} disabled={currentStep >= lastStep}><ChevronRight size={15} /> Siguiente paso</button>
          <label className="control-button">Velocidad<select aria-label="Velocidad de animación" className="bg-transparent font-semibold outline-none" value={speed} onChange={(event) => setSpeed(Number(event.target.value))}><option value="0.5">0.5x</option><option value="1">1x</option><option value="1.5">1.5x</option><option value="2">2x</option></select></label>
          <button className="control-button" onClick={() => setShowGuides((current) => !current)}>{showGuides ? <EyeOff size={15} /> : <Eye size={15} />} {showGuides ? 'Ocultar guías' : 'Mostrar guías'}</button>
          <span className="control-button" aria-live="polite">Paso: {currentStep}</span>
        </div>
        <p className="mt-3 text-sm font-medium text-[var(--muted)]">{!marshalComplete ? <>Mariscal <strong className="text-[var(--text)]">Mcal</strong> — {isPlaying ? 'realizando el recorrido inicial' : 'listo para ingresar'}</> : activePair ? <>Pareja {activePair.order} de {pairs.length}: <strong className="text-[var(--text)]">{activePair.left.label} y {activePair.right.label}</strong> — {isQueueAdvancing ? 'avanzando en la Bóveda' : isPlaying ? 'ingresando hacia el Triángulo' : 'lista para ingresar'}</> : isTriangleComplete ? <strong className="text-[var(--gold)]">{finaleStatus}</strong> : <strong className="text-[var(--gold)]">Triángulo completo</strong>}</p>
      </section>}
      <section className="temple-workspace mt-10" aria-label="Plano base de la Sala Capitular">
        <TempleFloorPlan className="temple-floor-plan" officers={isEntranceCeremony ? officersWithMarshal : undefined} showGuides={isEntranceCeremony && showGuides} activeRouteOfficerIds={isEntranceCeremony ? (!marshalComplete ? ['Mcal'] : finaleStage === 'step30' || finaleStage === 'complete' ? [] : activePair && !isQueueAdvancing ? [activePair.left.id, activePair.right.id] : []) : []} activeRouteStartPositions={activeRouteStartPositions} />
      </section>
      <div className="mt-5 flex justify-center gap-3 opacity-50"><button className="control-button" disabled>← Anterior</button><button className="control-button" disabled>Siguiente →</button></div>
    </main>
  )
}
