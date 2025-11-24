import React from 'react'
import { Cell } from './game'

interface Props {
  cell: Cell
  onClick?: (x: number, y: number) => void
}

class BoardCell extends React.Component<Props> {
  handleClick = () => {
    const { cell, onClick } = this.props
    if (onClick && cell.playable) {
      onClick(cell.x, cell.y)
    }
  }

  render(): React.ReactNode {
    const { cell } = this.props
    const playable = cell.playable ? 'playable' : ''
    return (
      <div className={`cell ${playable}`} onClick={this.handleClick}>
        {cell.text}
      </div>
    )
  }
}

export default BoardCell
