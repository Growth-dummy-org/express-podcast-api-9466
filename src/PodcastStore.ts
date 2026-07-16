// Node/Express + TypeScript podcast API (build variant 5)

export interface Podcast {
  id: number
  name: string
  rating?: string
}

const items: Podcast[] = []
let seq = 0

export function all(): Podcast[] {
  return items
}

export function add(name: string): Podcast {
  const item: Podcast = { id: ++seq, name }
  items.push(item)
  return item
}
