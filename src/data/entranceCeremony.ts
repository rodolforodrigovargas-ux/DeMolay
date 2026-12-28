export interface Point { x: number; y: number }

export interface EntranceOfficer {
  id: string
  label: string
  name: string
  side: 'left' | 'right'
}

export interface EntrancePair {
  order: number
  left: EntranceOfficer
  right: EntranceOfficer
}

export const pairs: EntrancePair[] = [
  pair(1, 'MC', 'Maestro Consejero', 'Cap', 'Capellán'),
  pair(2, '1C', 'Primer Consejero', '2C', 'Segundo Consejero'),
  pair(3, '1D', 'Primer Diácono', '2D', 'Segundo Diácono'),
  pair(4, '1M', 'Primer Mayordomo', '2M', 'Segundo Mayordomo'),
  pair(5, '7P', 'Séptimo Preceptor', '1P', 'Primer Preceptor'),
  pair(6, 'Pb', 'Portaestandarte', 'Esc', 'Escribano'),
  pair(7, 'Hos', 'Hospitalario', 'Ora', 'Orador'),
  pair(8, '6P', 'Sexto Preceptor', '2P', 'Segundo Preceptor'),
  pair(9, '5P', 'Quinto Preceptor', '3P', 'Tercer Preceptor'),
  pair(10, '4P', 'Cuarto Preceptor', 'T', 'Tesorero'),
]

export const marshal = {
  id: 'Mcal',
  label: 'Mcal',
  name: 'Mariscal',
  start: { x: 300, y: 960 },
  final: { x: 300, y: 260 },
}

export const marshalRoute: Point[] = [
  marshal.start,
  { x: 300, y: 940 },
  { x: 300, y: 850 },
  { x: 112, y: 850 },
  { x: 112, y: 260 },
  marshal.final,
]

export const trianglePositions: Record<string, Point> = {
  MC: { x: 300, y: 500 },
  '1C': { x: 260, y: 543 }, Cap: { x: 300, y: 543 }, '2C': { x: 340, y: 543 },
  '1D': { x: 235, y: 580 }, Pb: { x: 278, y: 580 }, Esc: { x: 322, y: 580 }, '2D': { x: 365, y: 580 },
  '1M': { x: 195, y: 620 }, Ora: { x: 247, y: 620 }, T: { x: 300, y: 620 }, Hos: { x: 353, y: 620 }, '2M': { x: 405, y: 620 },
  '7P': { x: 140, y: 670 }, '6P': { x: 193, y: 670 }, '5P': { x: 247, y: 670 }, '4P': { x: 300, y: 670 },
  '3P': { x: 353, y: 670 }, '2P': { x: 407, y: 670 }, '1P': { x: 460, y: 670 },
}

export const mcForwardPosition: Point = { x: 300, y: 470 }
export const mcalBelowMcPosition: Point = { x: 300, y: 506 }

export const triangleCrouchRows = [
  ['Mcal', 'MC'],
  ['1C', 'Cap', '2C'],
  ['1D', 'Pb', 'Esc', '2D'],
  ['1M', 'Ora', 'T', 'Hos', '2M'],
  ['7P', '6P', '5P', '4P', '3P', '2P', '1P'],
]

export const step22Routes = {
  mc: [trianglePositions.MC, mcForwardPosition],
  mcal: [marshal.final, { x: 420, y: 260 }, { x: 420, y: 500 }, mcalBelowMcPosition],
}

export const step23Routes = {
  mc: [mcForwardPosition, { x: 180, y: 470 }],
  mcal: [mcalBelowMcPosition, { x: 180, y: 506 }],
}

export const step24Pivot: Point = { x: 180, y: 488 }

export const step25Routes = {
  mc: [{ x: 198, y: 488 }, { x: 198, y: 260 }],
  mcal: [{ x: 162, y: 488 }, { x: 162, y: 260 }],
}

export const step26Pivot: Point = { x: 180, y: 260 }

export const step27Routes = {
  mc: [{ x: 180, y: 278 }, { x: 300, y: 270 }],
  mcal: [{ x: 180, y: 242 }, { x: 300, y: 234 }],
}

export const step28Pivot: Point = { x: 300, y: 252 }

export const step29Routes = {
  mc: [{ x: 318, y: 252 }, { x: 300, y: 91 }],
  mcal: [{ x: 282, y: 252 }, { x: 432, y: 184 }],
}

export const vaultPositions: Record<string, Point> = Object.fromEntries(
  pairs.flatMap((entry, index) => [
    [entry.left.id, { x: entry.left.id === 'Hos' ? 340 : 260, y: 982 + index * 22 }],
    [entry.right.id, { x: entry.right.id === 'Ora' ? 260 : 340, y: 982 + index * 22 }],
  ]),
)

export const routes: Record<string, Point[]> = Object.fromEntries(
  [['Mcal', marshalRoute], ...pairs.flatMap((entry) => [entry.left, entry.right].map((officer) => {
    const side = officer.id === 'Hos' ? 'right' : officer.id === 'Ora' ? 'left' : officer.side
    return [
      officer.id,
      [
        vaultPositions[officer.id],
        { x: side === 'left' ? 260 : 340, y: 940 },
        { x: side === 'left' ? 260 : 340, y: 855 },
        { x: side === 'left' ? 205 : 395, y: 855 },
        { x: side === 'left' ? 205 : 395, y: 805 },
        { x: side === 'left' ? 112 : 488, y: 805 },
        trianglePositions[officer.id],
      ],
    ]
  }))],
)

function pair(order: number, leftId: string, leftName: string, rightId: string, rightName: string): EntrancePair {
  return {
    order,
    left: { id: leftId, label: leftId, name: leftName, side: 'left' },
    right: { id: rightId, label: rightId === 'T' ? 'Tes' : rightId, name: rightName, side: 'right' },
  }
}
