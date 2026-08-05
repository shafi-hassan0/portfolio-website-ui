import { Component, signal } from '@angular/core';
import { Modal } from '../../shared/modal/modal';
import { Paint } from './games/paint/paint';
import { WhackABug } from './games/whack-a-bug/whack-a-bug';
import { TicTacToe } from './games/tic-tac-toe/tic-tac-toe';
import { BallCatch } from './games/ball-catch/ball-catch';
import { Snake } from './games/snake/snake';
import { Snowman } from './games/snowman/snowman';

interface PlaygroundGame {
  id: 'paint' | 'whack-a-bug' | 'tic-tac-toe' | 'ball-catch' | 'snake' | 'snowman';
  title: string;
  description: string;
  icon: string;
}

const GAMES: PlaygroundGame[] = [
  {
    id: 'paint',
    title: 'Paint',
    description: 'Pick a color, doodle on a canvas, and save your picture.',
    icon: '🎨',
  },
  {
    id: 'whack-a-bug',
    title: 'Whack-a-Bug',
    description: 'Whack as many bugs as you can before the 45-second timer runs out.',
    icon: '🐞',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe',
    description: 'Play a round against the computer. Good luck beating it.',
    icon: '❌⭕',
  },
  {
    id: 'ball-catch',
    title: 'Ball Catch',
    description: 'Slide the basket to catch falling balls before the 45-second timer runs out.',
    icon: '🧺',
  },
  {
    id: 'snake',
    title: 'Snake',
    description: 'The retro classic. Eat food, grow longer, and don’t hit the walls or yourself.',
    icon: '🐍',
  },
  {
    id: 'snowman',
    title: 'Snowman',
    description: "Guess the word, letter by letter, across five categories, before it's too late.",
    icon: '⛄',
  },
];

@Component({
  selector: 'app-playground',
  imports: [Modal, Paint, WhackABug, TicTacToe, BallCatch, Snake, Snowman],
  templateUrl: './playground.html',
  styleUrl: './playground.css',
})
export class Playground {
  protected readonly games = GAMES;
  protected readonly selectedGame = signal<PlaygroundGame | null>(null);

  protected selectGame(game: PlaygroundGame): void {
    this.selectedGame.set(game);
  }

  protected closeGame(): void {
    this.selectedGame.set(null);
  }
}
