import { Component, signal } from '@angular/core';

type Cell = 'X' | 'O' | null;
type GameStatus = 'playing' | 'won' | 'lost' | 'draw';
type Difficulty = 'easy' | 'medium' | 'hard';

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const COMPUTER_MOVE_DELAY_MS = 450;

const OPTIMAL_MOVE_CHANCE: Record<Difficulty, number> = {
  easy: 0.5,
  medium: 0.7,
  hard: 0.9,
};

/**
 * Checks the board for a completed three-in-a-row line.
 *
 * @param board - The current board state.
 * @returns The winning player and the winning line's cell indices, or `null` if there is no winner yet.
 */
function getWinner(board: Cell[]): { winner: 'X' | 'O'; line: number[] } | null {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as 'X' | 'O', line };
    }
  }
  return null;
}

/**
 * Finds every empty cell on the board.
 *
 * @param board - The current board state.
 * @returns The indices of all unoccupied cells.
 */
function emptyCells(board: Cell[]): number[] {
  return board.reduce<number[]>((acc, cell, i) => {
    if (!cell) acc.push(i);
    return acc;
  }, []);
}

/**
 * Recursively scores a board position via the minimax algorithm, assuming both
 * players play optimally from here on.
 *
 * @param board - The board state to evaluate.
 * @param player - The player whose move is being simulated next.
 * @returns 10 if 'O' wins this line of play, -10 if 'X' wins, 0 for a draw.
 */
function minimax(board: Cell[], player: 'X' | 'O'): number {
  const winner = getWinner(board);
  if (winner) return winner.winner === 'O' ? 10 : -10;

  const available = emptyCells(board);
  if (available.length === 0) return 0;

  const scores = available.map((index) => {
    const next = board.slice();
    next[index] = player;
    return minimax(next, player === 'O' ? 'X' : 'O');
  });

  return player === 'O' ? Math.max(...scores) : Math.min(...scores);
}

/**
 * Picks the best available move for the computer ('O') using minimax.
 *
 * @param board - The current board state.
 * @returns The index of the optimal cell to play.
 */
function optimalMove(board: Cell[]): number {
  const available = emptyCells(board);
  let bestScore = -Infinity;
  let move = available[0];

  for (const index of available) {
    const next = board.slice();
    next[index] = 'O';
    const score = minimax(next, 'X');
    if (score > bestScore) {
      bestScore = score;
      move = index;
    }
  }

  return move;
}

/**
 * Picks the computer's next move, playing optimally with a probability set by
 * difficulty and otherwise choosing a random, non-optimal move.
 *
 * @param board - The current board state.
 * @param difficulty - The selected difficulty level, controlling how often the optimal move is played.
 * @returns The index of the cell the computer will play.
 */
function computerMove(board: Cell[], difficulty: Difficulty): number {
  const optimal = optimalMove(board);
  if (Math.random() < OPTIMAL_MOVE_CHANCE[difficulty]) return optimal;

  const otherMoves = emptyCells(board).filter((index) => index !== optimal);
  if (otherMoves.length === 0) return optimal;

  return otherMoves[Math.floor(Math.random() * otherMoves.length)];
}

@Component({
  selector: 'app-tic-tac-toe',
  standalone: true,
  imports: [],
  templateUrl: './tic-tac-toe.html',
  styleUrl: './tic-tac-toe.css',
})
export class TicTacToe {
  protected readonly board = signal<Cell[]>(Array(9).fill(null));
  protected readonly status = signal<GameStatus>('playing');
  protected readonly winningLine = signal<number[] | null>(null);
  protected readonly thinking = signal(false);
  protected readonly difficulty = signal<Difficulty>('medium');
  protected readonly difficultyLevels: Difficulty[] = ['easy', 'medium', 'hard'];

  protected setDifficulty(difficulty: Difficulty): void {
    this.difficulty.set(difficulty);
    this.resetGame();
  }

  protected play(index: number): void {
    if (this.status() !== 'playing' || this.thinking() || this.board()[index]) return;

    const afterPlayer = this.board().slice();
    afterPlayer[index] = 'X';
    this.board.set(afterPlayer);

    const playerResult = getWinner(afterPlayer);
    if (playerResult) {
      this.winningLine.set(playerResult.line);
      this.status.set('won');
      return;
    }
    if (emptyCells(afterPlayer).length === 0) {
      this.status.set('draw');
      return;
    }

    this.thinking.set(true);
    setTimeout(() => {
      const afterComputer = this.board().slice();
      const move = computerMove(afterComputer, this.difficulty());
      afterComputer[move] = 'O';
      this.board.set(afterComputer);
      this.thinking.set(false);

      const computerResult = getWinner(afterComputer);
      if (computerResult) {
        this.winningLine.set(computerResult.line);
        this.status.set('lost');
        return;
      }
      if (emptyCells(afterComputer).length === 0) {
        this.status.set('draw');
      }
    }, COMPUTER_MOVE_DELAY_MS);
  }

  protected resetGame(): void {
    this.board.set(Array(9).fill(null));
    this.status.set('playing');
    this.winningLine.set(null);
    this.thinking.set(false);
  }
}
