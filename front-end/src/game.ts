export interface Cell {
  text: string
  playable: boolean
  x: number
  y: number
}

export interface GameState {
  cells: Cell[]
  nextPlayer: string
  winner: string | null
}
