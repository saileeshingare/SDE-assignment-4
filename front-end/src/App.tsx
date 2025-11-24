import React from 'react';
import './App.css';
import { GameState, Cell } from './game';
import BoardCell from './Cell';

interface Props {}
interface AppState extends GameState {}

class App extends React.Component<Props, AppState> {
  private initialized: boolean = false;

  constructor(props: Props) {
    super(props);
    this.state = {
      cells: [],
      nextPlayer: 'X',
      winner: null,
    };
  }

  newGame = async () => {
    const response = await fetch('/newgame');
    const json: GameState = await response.json();
    this.setState(json);
  };

  undo = async () => {
    const response = await fetch('/undo');
    const json: GameState = await response.json();
    this.setState(json);
  };

  play = (x: number, y: number): React.MouseEventHandler => {
    return async (e) => {
      e.preventDefault();
      const response = await fetch(`/play?x=${x}&y=${y}`);
      const json: GameState = await response.json();
      this.setState(json);
    };
  };

  createCell(cell: Cell, index: number): React.ReactNode {
    if (cell.playable)
      return (
        <div key={index}>
          <a href="/" onClick={this.play(cell.x, cell.y)}>
            <BoardCell cell={cell} />
          </a>
        </div>
      );
    else
      return <BoardCell key={index} cell={cell} />;
  }

  componentDidMount(): void {
    if (!this.initialized) {
      this.newGame();
      this.initialized = true;
    }
  }

  render(): React.ReactNode {
    const instructions = this.state.winner
      ? `Winner: ${this.state.winner}`
      : `Next Player: ${this.state.nextPlayer}`;

    return (
      <div>
        <div id="instructions">{instructions}</div>

        <div id="board">
          {this.state.cells.map((cell, i) => this.createCell(cell, i))}
        </div>

        <div id="bottombar">
          <button onClick={this.newGame}>New Game</button>
          <button onClick={this.undo}>Undo</button>
        </div>
      </div>
    );
  }
}

export default App;
