import type { SVGProps } from 'react'
import type { Point } from '../data/entranceCeremony'
import { routes, step30Routes, trianglePositions } from '../data/entranceCeremony'

export interface AnimatedOfficer {
  id: string
  label: string
  position: Point
  status: 'waiting' | 'active' | 'positioned'
  crouched?: boolean
}

interface TempleFloorPlanProps extends SVGProps<SVGSVGElement> {
  officers?: AnimatedOfficer[]
  showGuides?: boolean
  activeRouteOfficerIds?: string[]
  activeRouteStartPositions?: Record<string, Point>
}

const lineProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.4,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
}

function Chair({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${rotate})`} {...lineProps}><rect x="-13" y="-20" width="26" height="40" /><path d="M-13 7h26M-9-20v-5h18v5" /></g>
}

function Desk({ x, y, width = 48, height = 28 }: { x: number; y: number; width?: number; height?: number }) {
  return <g transform={`translate(${x} ${y})`} {...lineProps}><rect x={-width / 2} y={-height / 2} width={width} height={height} /><rect x={-width / 2 + 6} y={-height / 2 + 5} width={width - 12} height={height - 10} /></g>
}

function Bench({ x, y }: { x: number; y: number }) { return <rect x={x} y={y} width="29" height="190" {...lineProps} /> }
function Candle({ cx, cy }: { cx: number; cy: number }) { return <circle cx={cx} cy={cy} r="10" {...lineProps} /> }

export function TempleFloorPlan({ className, officers, showGuides = false, activeRouteOfficerIds = [], activeRouteStartPositions = {}, ...props }: TempleFloorPlanProps) {
  return (
    <svg className={className} viewBox="0 0 600 1200" role="img" aria-label="Plano de la Sala Capitular con formación de entrada" preserveAspectRatio="xMidYMid meet" {...props}>
      <g id="layer-floor">
        <rect x="0" y="0" width="600" height="960" fill="currentColor" opacity="0.025" />
        <rect x="28" y="22" width="544" height="870" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.12" />
      </g>
      <g id="layer-walls" {...lineProps}>
        <path d="M28 22H572V892H28Z" strokeWidth="3" /><path d="M36 30H564V884H36Z" strokeWidth="1.2" opacity="0.7" />
        <path d="M28 892H244M356 892H572M244 892v48M356 892v48M244 940Q300 922 300 870Q300 922 356 940" />
      </g>
      <g id="layer-dais-east" {...lineProps}>
        <path d="M180 112V42H420V112M180 112H420M190 121H410M200 130H400" />
        <path d="M244 42V72H356V42M252 72H348V92H252ZM300 79v7M296.5 82.5h7" />
      </g>
      <g id="layer-furniture" {...lineProps}>
        <Chair x={300} y={91} />
        <Desk x={150} y={115} width={42} height={54} /><Chair x={108} y={115} rotate={90} /><Chair x={158} y={184} /><Chair x={194} y={184} />
        <Desk x={450} y={115} width={42} height={54} /><Chair x={492} y={115} rotate={-90} /><Chair x={432} y={184} /><Chair x={396} y={184} />
        <Bench x={62} y={226} /><Bench x={509} y={226} /><Bench x={62} y={548} /><Bench x={509} y={548} />
        <Desk x={510} y={482} width={42} height={54} /><Chair x={552} y={482} rotate={-90} />
        <Desk x={300} y={770} width={72} height={40} /><Chair x={300} y={810} /><Chair x={224} y={744} /><Chair x={376} y={744} />
        <Chair x={526} y={820} />
        <Chair x={540} y={56} />
      </g>
      <g id="layer-altar" {...lineProps}>
        <rect x="180" y="260" width="240" height="240" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
        <g transform="translate(0 -65)">
          <rect x="254" y="468" width="92" height="52" /><rect x="263" y="476" width="74" height="36" /><path d="M278 476v36M300 476v36M322 476v36" />
        </g>
        <g transform="translate(0 -65)">
          <Candle cx={300} cy={370} /><Candle cx={255} cy={406} /><Candle cx={345} cy={406} /><Candle cx={226} cy={454} /><Candle cx={374} cy={454} /><Candle cx={230} cy={510} /><Candle cx={370} cy={510} />
        </g>
      </g>
      <g id="layer-guides">
        {showGuides && <>
          {activeRouteOfficerIds.length > 0 && (activeRouteOfficerIds.includes('Mcal')
            ? <polyline points={routes.Mcal.map(({ x, y }) => `${x},${y}`).join(' ')} fill="none" stroke="var(--gold, #d4af37)" strokeWidth="2.2" opacity="0.9" />
            : <>
              <polyline points="260,940 260,855 205,855 205,805 112,805" fill="none" stroke="#22c55e" strokeWidth="2" opacity="0.82" />
              <polyline points="340,940 340,855 395,855 395,805 488,805" fill="none" stroke="#22c55e" strokeWidth="2" opacity="0.82" />
            </>)}
          <path d={`M${trianglePositions.MC.x} ${trianglePositions.MC.y} L${trianglePositions['1C'].x} ${trianglePositions['1C'].y} L${trianglePositions['1D'].x} ${trianglePositions['1D'].y} L${trianglePositions['1M'].x} ${trianglePositions['1M'].y} L${trianglePositions['7P'].x} ${trianglePositions['7P'].y} M${trianglePositions.MC.x} ${trianglePositions.MC.y} L${trianglePositions['2C'].x} ${trianglePositions['2C'].y} L${trianglePositions['2D'].x} ${trianglePositions['2D'].y} L${trianglePositions['2M'].x} ${trianglePositions['2M'].y} L${trianglePositions['1P'].x} ${trianglePositions['1P'].y}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 5" opacity="0.45" />
          {activeRouteOfficerIds.filter((id) => id !== 'Mcal').map((id) => {
            const routeStart = activeRouteStartPositions[id]
            const isStep30Route = Object.prototype.hasOwnProperty.call(step30Routes, id)
              && routeStart !== undefined
              && (
                (id === '1C' && routeStart.x === trianglePositions['1C'].x && routeStart.y === trianglePositions['1C'].y)
                || (id === 'Cap' && routeStart.x === trianglePositions.Cap.x && routeStart.y === trianglePositions.Cap.y)
              )
            const route = routeStart
              ? [routeStart, ...(isStep30Route ? step30Routes[id].slice(1) : routes[id].slice(1))]
              : isStep30Route ? step30Routes[id] : routes[id]
            return <polyline key={id} points={route.map(({ x, y }) => `${x},${y}`).join(' ')} fill="none" stroke="var(--gold, #d4af37)" strokeWidth="2.2" opacity="0.9" />
          })}
        </>}
      </g>
      <g id="layer-officers">
        {officers?.map((officer) => <g key={officer.id} transform={`translate(${officer.position.x} ${officer.position.y})`} opacity={officer.crouched ? 0.35 : officer.status === 'waiting' ? 0.48 : 1} style={{ transition: 'opacity 400ms ease' }}>
          <circle r="18" fill="var(--card, #131926)" stroke={officer.status === 'active' ? 'var(--gold, #d4af37)' : 'currentColor'} strokeWidth={officer.status === 'active' ? 2.5 : 1.8} />
          {officer.status === 'active' && <circle r="22" fill="none" stroke="var(--gold, #d4af37)" strokeWidth="1" opacity="0.65" />}
          <text textAnchor="middle" dominantBaseline="central" fontSize={officer.label.length > 2 ? '7.5' : '9'} fontWeight="800" fill="currentColor">{officer.label}</text>
        </g>)}
      </g>
    </svg>
  )
}
