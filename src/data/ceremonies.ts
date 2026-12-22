import type { Ceremony } from '../types/ceremony'

export const ceremonies: Ceremony[] = [
  {
    id: 'apertura-iniciatico', order: '01', title: 'Apertura — Grado Iniciático', category: 'Trabajos Regulares', diagrams: ['D1', 'D2', 'D3', 'D4'],
    description: 'Alineación e ingreso formando el Triángulo, toma de puestos, verificación del Mariscal, Diáconos, velas, Biblia, Libros Escolares, Bandera y oración del Capellán.',
  },
  {
    id: 'clausura', order: '02', title: 'Ceremonia de Clausura', category: 'Trabajos Regulares', diagrams: ['D1', 'D5', 'D6'],
    description: 'Oración final, cierre de la Biblia, retiro de Libros, apagado de velas, formación del Triángulo de salida y rompimiento para retirarse de la Sala.',
  },
  {
    id: 'apertura-demolay', order: '03', title: 'Apertura — Grado DeMolay', category: 'Trabajos Regulares', diagrams: ['D1'],
    description: 'Recorridos de los Diáconos por la banda de circulación para recabar y comunicar al Primer Consejero, y aviso del Segundo Diácono al Centinela.',
  },
  {
    id: 'iniciacion', order: '04', title: 'Ceremonia de Iniciación', category: 'Grados', diagrams: ['D1', 'D7', 'D8', 'D10'],
    description: 'Mariscal y Mayordomos hacia los candidatos (D10), ingreso con 7 tañidos, formación y rompimiento del Blasón (D7–D8), demostración de Diáconos y 7 circuitos ante los Preceptores.',
  },
  {
    id: 'elevacion', order: '05', title: 'Ceremonia de Elevación', category: 'Grados', diagrams: ['D1', 'D2', 'D3', 'D4', 'D7', 'D8', 'D11', 'D12'],
    description: 'Juicio de Jacques DeMolay en Sala Capitular (D11) o Escenario (D12), tercera parte ceremonial y cuarta parte con el Blasón del juramento final.',
  },
]
