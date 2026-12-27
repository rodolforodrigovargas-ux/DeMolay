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
  MC: { x: 300, y: 510 },
  '1C': { x: 270, y: 543 }, Cap: { x: 300, y: 543 }, '2C': { x: 330, y: 543 },
  '1D': { x: 235, y: 580 }, Pb: { x: 278, y: 580 }, Esc: { x: 322, y: 580 }, '2D': { x: 365, y: 580 },
  '1M': { x: 195, y: 620 }, Ora: { x: 247, y: 620 }, T: { x: 300, y: 620 }, Hos: { x: 353, y: 620 }, '2M': { x: 405, y: 620 },
  '7P': { x: 140, y: 670 }, '6P': { x: 193, y: 670 }, '5P': { x: 247, y: 670 }, '4P': { x: 300, y: 670 },
  '3P': { x: 353, y: 670 }, '2P': { x: 407, y: 670 }, '1P': { x: 460, y: 670 },
}

export const vaultPositions: Record<string, Point> = Object.fromEntries(
  pairs.flatMap((entry, index) => [
    [entry.left.id, { x: 260, y: 982 + index * 22 }],
    [entry.right.id, { x: 340, y: 982 + index * 22 }],
  ]),
)

export const routes: Record<string, Point[]> = Object.fromEntries(
  [['Mcal', marshalRoute], ...pairs.flatMap((entry) => [entry.left, entry.right].map((officer) => [
    officer.id,
    [
      vaultPositions[officer.id],
      { x: officer.side === 'left' ? 260 : 340, y: 940 },
      { x: officer.side === 'left' ? 260 : 340, y: 855 },
      { x: officer.side === 'left' ? 205 : 395, y: 855 },
      { x: officer.side === 'left' ? 205 : 395, y: 805 },
      { x: officer.side === 'left' ? 112 : 488, y: 805 },
      trianglePositions[officer.id],
    ],
  ]))],
)

function pair(order: number, leftId: string, leftName: string, rightId: string, rightName: string): EntrancePair {
  return {
    order,
    left: { id: leftId, label: leftId, name: leftName, side: 'left' },
    right: { id: rightId, label: rightId === 'T' ? 'Tes' : rightId, name: rightName, side: 'right' },
  }
}
