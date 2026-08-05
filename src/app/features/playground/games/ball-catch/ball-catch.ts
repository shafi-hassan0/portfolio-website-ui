import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';

interface Ball {
  x: number;
  y: number;
  radius: number;
  speed: number;
  color: string;
}

type GameState = 'idle' | 'playing' | 'finished';

const GAME_DURATION_SECONDS = 45;
const BASKET_WIDTH = 70;
const BASKET_HEIGHT = 40;
const BALL_RADIUS = 14;
const MIN_SPEED = 90;
const MAX_SPEED = 260;
const MIN_SPAWN_GAP_MS = 450;
const MAX_SPAWN_GAP_MS = 900;
const BALL_COLORS = ['#dc2626', '#2563eb', '#16a34a', '#f5c518', '#7c3aed', '#ea580c'];

/**
 * Returns a random floating-point number between `min` and `max`.
 *
 * @param min - The lower bound (inclusive).
 * @param max - The upper bound (exclusive).
 * @returns A random number in the range [min, max).
 */
function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

@Component({
  selector: 'app-ball-catch',
  standalone: true,
  imports: [],
  templateUrl: './ball-catch.html',
  styleUrl: './ball-catch.css',
})
export class BallCatch {
  private readonly destroyRef = inject(DestroyRef);
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  protected readonly state = signal<GameState>('idle');
  protected readonly score = signal(0);
  protected readonly timeLeft = signal(GAME_DURATION_SECONDS);

  private ctx: CanvasRenderingContext2D | null = null;
  private width = 0;
  private height = 0;
  private balls: Ball[] = [];
  private basketX = 0;
  private lastFrameTime = 0;

  private rafHandle?: number;
  private timerHandle?: ReturnType<typeof setInterval>;
  private spawnTimeout?: ReturnType<typeof setTimeout>;

  constructor() {
    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      const context = canvas.getContext('2d');
      if (!context) return;

      const ratio = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      this.width = rect.width;
      this.height = rect.height;
      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      context.scale(ratio, ratio);

      this.ctx = context;
      this.basketX = this.width / 2;
      this.drawFrame();
    });

    this.destroyRef.onDestroy(() => this.stopTimers());
  }

  protected startGame(): void {
    this.stopTimers();
    this.balls = [];
    this.score.set(0);
    this.timeLeft.set(GAME_DURATION_SECONDS);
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

    this.scheduleSpawn();
    this.lastFrameTime = performance.now();
    this.rafHandle = requestAnimationFrame(this.loop);
  }

  protected onPointerMove(event: PointerEvent): void {
    const canvas = this.canvasRef().nativeElement;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    this.basketX = Math.min(Math.max(x, BASKET_WIDTH / 2), this.width - BASKET_WIDTH / 2);
    if (this.state() !== 'playing') this.drawFrame();
  }

  private endGame(): void {
    this.stopTimers();
    this.balls = [];
    this.state.set('finished');
    this.drawFrame();
  }

  private stopTimers(): void {
    clearInterval(this.timerHandle);
    clearTimeout(this.spawnTimeout);
    if (this.rafHandle) cancelAnimationFrame(this.rafHandle);
    this.timerHandle = undefined;
    this.spawnTimeout = undefined;
    this.rafHandle = undefined;
  }

  private scheduleSpawn(): void {
    const gap = randomBetween(MIN_SPAWN_GAP_MS, MAX_SPAWN_GAP_MS);
    this.spawnTimeout = setTimeout(() => {
      if (this.state() !== 'playing') return;
      this.spawnBall();
      this.scheduleSpawn();
    }, gap);
  }

  private spawnBall(): void {
    const x = randomBetween(BALL_RADIUS, Math.max(BALL_RADIUS, this.width - BALL_RADIUS));
    const speed = randomBetween(MIN_SPEED, MAX_SPEED);
    const color = BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)];
    this.balls.push({ x, y: -BALL_RADIUS, radius: BALL_RADIUS, speed, color });
  }

  private readonly loop = (time: number): void => {
    if (this.state() !== 'playing') return;
    const delta = (time - this.lastFrameTime) / 1000;
    this.lastFrameTime = time;

    this.updateBalls(delta);
    this.drawFrame();

    this.rafHandle = requestAnimationFrame(this.loop);
  };

  private updateBalls(delta: number): void {
    const basketTop = this.height - BASKET_HEIGHT;
    const remaining: Ball[] = [];

    for (const ball of this.balls) {
      ball.y += ball.speed * delta;

      const withinBasketX = Math.abs(ball.x - this.basketX) < BASKET_WIDTH / 2;
      const atBasketLevel = ball.y + ball.radius >= basketTop;

      if (withinBasketX && atBasketLevel) {
        this.score.update((s) => s + 1);
        continue;
      }

      if (ball.y - ball.radius > this.height) {
        continue;
      }

      remaining.push(ball);
    }

    this.balls = remaining;
  }

  private drawFrame(): void {
    if (!this.ctx) return;

    this.ctx.fillStyle = '#fdf6ec';
    this.ctx.fillRect(0, 0, this.width, this.height);

    for (const ball of this.balls) {
      this.ctx.beginPath();
      this.ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = ball.color;
      this.ctx.fill();
      this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
      this.ctx.stroke();
    }

    this.drawBasket();
  }

  private drawBasket(): void {
    if (!this.ctx) return;
    const basketTop = this.height - BASKET_HEIGHT;
    const left = this.basketX - BASKET_WIDTH / 2;

    this.ctx.fillStyle = '#8d5a37';
    this.ctx.beginPath();
    this.ctx.moveTo(left, basketTop);
    this.ctx.lineTo(left + BASKET_WIDTH, basketTop);
    this.ctx.lineTo(left + BASKET_WIDTH - 8, this.height);
    this.ctx.lineTo(left + 8, this.height);
    this.ctx.closePath();
    this.ctx.fill();
    this.ctx.strokeStyle = '#5c3a24';
    this.ctx.lineWidth = 2;
    this.ctx.stroke();
  }
}
