import { Component, DestroyRef, inject, signal } from '@angular/core';

const GRID_SIZE = 9;
const GAME_DURATION_SECONDS = 45;
/** How long a bug stays up before hiding again — the bug's "speed": shorter is a fast, hard-to-hit bug. */
const MIN_VISIBLE_MS = 350;
const MAX_VISIBLE_MS = 1500;
const MIN_GAP_MS = 250;
const MAX_GAP_MS = 800;

type GameState = 'idle' | 'playing' | 'finished';

/**
 * Returns a random integer between `min` and `max`, inclusive.
 *
 * @param min - The lower bound (inclusive).
 * @param max - The upper bound (inclusive).
 * @returns A random integer in the range [min, max].
 */
function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

@Component({
  selector: 'app-whack-a-bug',
  standalone: true,
  imports: [],
  templateUrl: './whack-a-bug.html',
  styleUrl: './whack-a-bug.css',
})
export class WhackABug {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly cells = Array.from({ length: GRID_SIZE }, (_, i) => i);
  protected readonly state = signal<GameState>('idle');
  protected readonly score = signal(0);
  protected readonly timeLeft = signal(GAME_DURATION_SECONDS);
  protected readonly activeCell = signal<number | null>(null);

  private timerHandle?: ReturnType<typeof setInterval>;
  private bugTimeout?: ReturnType<typeof setTimeout>;

  constructor() {
    this.destroyRef.onDestroy(() => this.clearTimers());
  }

  protected startGame(): void {
    this.clearTimers();
    this.score.set(0);
    this.timeLeft.set(GAME_DURATION_SECONDS);
    this.activeCell.set(null);
    this.state.set('playing');

    this.timerHandle = setInterval(() => {
      this.timeLeft.update((t) => {
        if (t <= 1) {
          this.endGame();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    this.scheduleNextBug();
  }

  protected whack(cell: number): void {
    if (this.state() !== 'playing' || this.activeCell() !== cell) return;
    this.score.update((s) => s + 1);
    this.activeCell.set(null);
    clearTimeout(this.bugTimeout);
    this.scheduleNextBug();
  }

  private endGame(): void {
    this.clearTimers();
    this.activeCell.set(null);
    this.state.set('finished');
  }

  private clearTimers(): void {
    clearInterval(this.timerHandle);
    clearTimeout(this.bugTimeout);
    this.timerHandle = undefined;
    this.bugTimeout = undefined;
  }

  private scheduleNextBug(): void {
    const gap = randomBetween(MIN_GAP_MS, MAX_GAP_MS);
    this.bugTimeout = setTimeout(() => {
      const next = Math.floor(Math.random() * GRID_SIZE);
      this.activeCell.set(next);

      const visible = randomBetween(MIN_VISIBLE_MS, MAX_VISIBLE_MS);
      this.bugTimeout = setTimeout(() => {
        this.activeCell.set(null);
        this.scheduleNextBug();
      }, visible);
    }, gap);
  }
}
