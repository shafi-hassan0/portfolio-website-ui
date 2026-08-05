import { Component, signal } from '@angular/core';
import { Modal } from '../../shared/modal/modal';
import { Paint } from './games/paint/paint';
import { WhackABug } from './games/whack-a-bug/whack-a-bug';

interface PlaygroundGame {
  id: 'paint' | 'whack-a-bug';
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
    description: 'Whack as many bugs as you can before the 2-minute timer runs out.',
    icon: '🐞',
  },
];

@Component({
  selector: 'app-playground',
  imports: [Modal, Paint, WhackABug],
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
