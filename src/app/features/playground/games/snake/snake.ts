import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';

interface Point {
  x: number;
  y: number;
}

type GameState = 'idle' | 'playing' | 'finished';

const GRID_SIZE = 20;
const CELL_SIZE = 18;
const TICK_MS = 140;

const UP: Point = { x: 0, y: -1 };
const DOWN: Point = { x: 0, y: 1 };
const LEFT: Point = { x: -1, y: 0 };
const RIGHT: Point = { x: 1, y: 0 };

const KEY_DIRECTIONS: Record<string, Point> = {
  ArrowUp: UP,
  ArrowDown: DOWN,
  ArrowLeft: LEFT,
  ArrowRight: RIGHT,
  w: UP,
  s: DOWN,
  a: LEFT,
  d: RIGHT,
};

/**
 * Checks whether two directions are directly opposite each other.
 *
 * @param a - The first direction.
 * @param b - The second direction.
 * @returns `true` if `a` and `b` point in opposite directions.
 */
function isOpposite(a: Point, b: Point): boolean {
  return a.x === -b.x && a.y === -b.y;
}

/**
 * Picks a random grid cell that isn't already occupied.
 *
 * @param occupied - The cells that must be avoided (e.g. the snake's current body).
 * @returns A random unoccupied cell.
 */
function randomEmptyCell(occupied: Point[]): Point {
  let cell: Point;
  do {
    cell = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (occupied.some((p) => p.x === cell.x && p.y === cell.y));
  return cell;
}

@Component({
  selector: 'app-snake',
  standalone: true,
  imports: [],
  templateUrl: './snake.html',
  styleUrl: './snake.css',
})
export class Snake {
  private readonly destroyRef = inject(DestroyRef);
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  protected readonly state = signal<GameState>('idle');
  protected readonly score = signal(0);

  private ctx: CanvasRenderingContext2D | null = null;
  private snake: Point[] = [];
  private direction: Point = RIGHT;
  private nextDirection: Point = RIGHT;
  private food: Point = { x: 0, y: 0 };
  private tickHandle?: ReturnType<typeof setInterval>;

  constructor() {
    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      const context = canvas.getContext('2d');
      if (!context) return;

      const ratio = window.devicePixelRatio || 1;
      const size = GRID_SIZE * CELL_SIZE;
      canvas.width = size * ratio;
      canvas.height = size * ratio;
      context.scale(ratio, ratio);

      this.ctx = context;
      this.drawFrame();
    });

    this.destroyRef.onDestroy(() => this.stopTicking());
  }

  @HostListener('window:keydown', ['$event'])
  protected onKeydown(event: KeyboardEvent): void {
    const dir = KEY_DIRECTIONS[event.key];
    if (!dir) return;
    event.preventDefault();
    this.setDirection(dir);
  }

  protected setDirection(dir: Point): void {
    if (this.state() !== 'playing') return;
    if (isOpposite(dir, this.direction)) return;
    this.nextDirection = dir;
  }

  protected startGame(): void {
    this.stopTicking();
    const startY = Math.floor(GRID_SIZE / 2);
    this.snake = [
      { x: 8, y: startY },
      { x: 7, y: startY },
      { x: 6, y: startY },
    ];
    this.direction = RIGHT;
    this.nextDirection = RIGHT;
    this.food = randomEmptyCell(this.snake);
    this.score.set(0);
    this.state.set('playing');

    this.tickHandle = setInterval(() => this.tick(), TICK_MS);
    this.drawFrame();
  }

  private tick(): void {
    this.direction = this.nextDirection;
    const head = this.snake[0];
    const newHead: Point = { x: head.x + this.direction.x, y: head.y + this.direction.y };

    const hitWall =
      newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE;
    const hitSelf = this.snake.some((p) => p.x === newHead.x && p.y === newHead.y);

    if (hitWall || hitSelf) {
      this.endGame();
      return;
    }

    this.snake.unshift(newHead);

    if (newHead.x === this.food.x && newHead.y === this.food.y) {
      this.score.update((s) => s + 1);
      this.food = randomEmptyCell(this.snake);
    } else {
      this.snake.pop();
    }

    this.drawFrame();
  }

  private endGame(): void {
    this.stopTicking();
    this.state.set('finished');
  }

  private stopTicking(): void {
    clearInterval(this.tickHandle);
    this.tickHandle = undefined;
  }

  private drawFrame(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const size = GRID_SIZE * CELL_SIZE;

    ctx.fillStyle = '#fdf6ec';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(92, 58, 36, 0.08)';
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(size, i * CELL_SIZE);
      ctx.stroke();
    }

    ctx.fillStyle = '#dc2626';
    ctx.fillRect(
      this.food.x * CELL_SIZE + 2,
      this.food.y * CELL_SIZE + 2,
      CELL_SIZE - 4,
      CELL_SIZE - 4,
    );

    this.snake.forEach((segment, i) => {
      ctx.fillStyle = i === 0 ? '#5c3a24' : '#8d5a37';
      ctx.fillRect(
        segment.x * CELL_SIZE + 1,
        segment.y * CELL_SIZE + 1,
        CELL_SIZE - 2,
        CELL_SIZE - 2,
      );
    });
  }
}
