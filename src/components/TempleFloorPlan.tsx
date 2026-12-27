import type { SVGProps } from 'react'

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

export function TempleFloorPlan({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 600 960" role="img" aria-label="Plano limpio y vertical de la Sala Capitular" preserveAspectRatio="xMidYMid meet" {...props}>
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
        <Desk x={150} y={115} width={42} height={54} /><Chair x={108} y={115} rotate={90} /><Chair x={168} y={184} /><Chair x={194} y={184} />
        <Desk x={450} y={115} width={42} height={54} /><Chair x={492} y={115} rotate={-90} /><Chair x={432} y={184} /><Chair x={406} y={184} />
        <Bench x={62} y={226} /><Bench x={509} y={226} /><Bench x={62} y={548} /><Bench x={509} y={548} />
        <Desk x={510} y={482} width={42} height={54} /><Chair x={552} y={482} rotate={-90} />
        <Desk x={300} y={770} width={72} height={40} /><Chair x={300} y={810} /><Chair x={224} y={744} /><Chair x={376} y={744} />
        <Chair x={526} y={820} />
      </g>
      <g id="layer-altar" {...lineProps}>
        <rect x="254" y="468" width="92" height="52" /><rect x="263" y="476" width="74" height="36" /><path d="M278 476v36M300 476v36M322 476v36" />
        <Candle cx={300} cy={370} /><Candle cx={255} cy={406} /><Candle cx={345} cy={406} /><Candle cx={226} cy={454} /><Candle cx={374} cy={454} /><Candle cx={230} cy={510} /><Candle cx={370} cy={510} />
      </g>
      <g id="layer-guides" /><g id="layer-officers" />
    </svg>
  )
}
