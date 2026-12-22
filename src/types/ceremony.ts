export type CeremonyCategory = 'Trabajos Regulares' | 'Ceremonia Especial' | 'Grados'

export interface Ceremony {
  id: string
  order: string
  title: string
  category: CeremonyCategory
  diagrams: string[]
  description: string
}
