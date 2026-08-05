import { Component, ElementRef, afterNextRender, computed, signal, viewChild } from '@angular/core';

interface WordEntry {
  word: string;
  category: string;
}

type GameState = 'playing' | 'won' | 'lost';

const MAX_WRONG_GUESSES = 10;
const ALPHABET = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

const ANIMALS = [
  'LION',
  'TIGER',
  'ELEPHANT',
  'GIRAFFE',
  'ZEBRA',
  'PANDA',
  'KOALA',
  'KANGAROO',
  'CHEETAH',
  'GORILLA',
  'DOLPHIN',
  'PENGUIN',
  'OCTOPUS',
  'RACCOON',
  'SQUIRREL',
  'HEDGEHOG',
  'FLAMINGO',
  'PEACOCK',
  'CROCODILE',
  'RHINOCEROS',
];

const US_STATES = [
  'CALIFORNIA',
  'TEXAS',
  'FLORIDA',
  'VIRGINIA',
  'GEORGIA',
  'ARIZONA',
  'COLORADO',
  'MICHIGAN',
  'ILLINOIS',
  'WISCONSIN',
  'MINNESOTA',
  'TENNESSEE',
  'KENTUCKY',
  'ALABAMA',
  'MISSOURI',
  'MARYLAND',
  'VERMONT',
  'WYOMING',
  'MONTANA',
  'NEBRASKA',
];

const HOUSEHOLD_ITEMS = [
  'BLENDER',
  'TOASTER',
  'PILLOW',
  'BLANKET',
  'MIRROR',
  'LADDER',
  'HAMMER',
  'SCISSORS',
  'CANDLE',
  'VACUUM',
  'SPATULA',
  'KETTLE',
  'THERMOSTAT',
  'MATTRESS',
  'CUSHION',
  'DOORMAT',
  'FLASHLIGHT',
  'UMBRELLA',
  'BOOKSHELF',
  'THERMOMETER',
];

const FLOWERS = [
  'ROSE',
  'TULIP',
  'DAISY',
  'SUNFLOWER',
  'ORCHID',
  'LILY',
  'MARIGOLD',
  'CARNATION',
  'PETUNIA',
  'JASMINE',
  'LAVENDER',
  'HIBISCUS',
  'DAFFODIL',
  'PEONY',
  'MAGNOLIA',
  'AZALEA',
  'BUTTERCUP',
  'LILAC',
  'POPPY',
  'ZINNIA',
];

const SUPERHEROES = [
  'SUPERMAN',
  'BATMAN',
  'SPIDER MAN',
  'IRON MAN',
  'THOR',
  'HULK',
  'WOLVERINE',
  'DAREDEVIL',
  'AQUAMAN',
  'FLASH',
  'HAWKEYE',
  'BLACK PANTHER',
  'CAPTAIN AMERICA',
  'DOCTOR STRANGE',
  'ANT MAN',
  'STORM',
  'CYCLOPS',
  'ROBIN',
  'GREEN LANTERN',
  'WONDER WOMAN',
];

const WORD_BANK: WordEntry[] = [
  ...ANIMALS.map((word) => ({ word, category: 'Animals' })),
  ...US_STATES.map((word) => ({ word, category: 'US States' })),
  ...HOUSEHOLD_ITEMS.map((word) => ({ word, category: 'Household Items' })),
  ...FLOWERS.map((word) => ({ word, category: 'Flowers' })),
  ...SUPERHEROES.map((word) => ({ word, category: 'Superheroes' })),
];

/**
 * Picks a random word/category pair from the word bank.
 *
 * @returns A randomly selected word entry.
 */
function pickWord(): WordEntry {
  return WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)];
}

/**
 * Draws a filled, stroked circle — used for the snowman's body segments.
 *
 * @param ctx - The canvas rendering context to draw into.
 * @param x - The circle's center x-coordinate.
 * @param y - The circle's center y-coordinate.
 * @param r - The circle's radius.
 */
function drawCircle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

/**
 * Draws a small filled dot — used for the snowman's eyes and mouth.
 *
 * @param ctx - The canvas rendering context to draw into.
 * @param x - The dot's center x-coordinate.
 * @param y - The dot's center y-coordinate.
 * @param r - The dot's radius.
 */
function drawDot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = '#5c3a24';
  ctx.fill();
}

/**
 * Draws a straight stroked line between two points.
 *
 * @param ctx - The canvas rendering context to draw into.
 * @param x1 - The starting point's x-coordinate.
 * @param y1 - The starting point's y-coordinate.
 * @param x2 - The ending point's x-coordinate.
 * @param y2 - The ending point's y-coordinate.
 */
function drawLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

/**
 * Draws the snowman's carrot nose.
 *
 * @param ctx - The canvas rendering context to draw into.
 * @param x - The nose's anchor x-coordinate.
 * @param y - The nose's anchor y-coordinate.
 */
function drawNose(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 14, y + 3);
  ctx.lineTo(x, y + 6);
  ctx.closePath();
  ctx.fillStyle = '#ea580c';
  ctx.fill();
}

/**
 * Draws the snowman's mouth as a row of three dots.
 *
 * @param ctx - The canvas rendering context to draw into.
 * @param x - The mouth's center x-coordinate.
 * @param y - The mouth's center y-coordinate.
 */
function drawMouth(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.fillStyle = '#5c3a24';
  for (let i = 0; i < 3; i++) {
    drawDot(ctx, x - 6 + i * 6, y, 1.5);
  }
}

/**
 * Draws the snowman's top hat.
 *
 * @param ctx - The canvas rendering context to draw into.
 * @param x - The hat's anchor x-coordinate.
 * @param y - The hat's anchor y-coordinate.
 */
function drawHat(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(x - 22, y, 44, 4);
  ctx.fillRect(x - 14, y - 20, 28, 20);
  ctx.strokeRect(x - 14, y - 20, 28, 20);
}

@Component({
  selector: 'app-snowman',
  standalone: true,
  imports: [],
  templateUrl: './snowman.html',
  styleUrl: './snowman.css',
})
export class Snowman {
  protected readonly alphabet = ALPHABET;
  protected readonly maxWrongGuesses = MAX_WRONG_GUESSES;

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private ctx: CanvasRenderingContext2D | null = null;

  protected readonly current = signal<WordEntry>(pickWord());
  protected readonly guessed = signal<Set<string>>(new Set());
  protected readonly state = signal<GameState>('playing');

  protected readonly wrongCount = computed(
    () =>
      Array.from(this.guessed()).filter((letter) => !this.current().word.includes(letter)).length,
  );

  protected readonly remainingChances = computed(() => MAX_WRONG_GUESSES - this.wrongCount());

  protected readonly displayLetters = computed(() =>
    this.current()
      .word.split('')
      .map((char) => ({
        char,
        revealed: char === ' ' || this.guessed().has(char) || this.state() !== 'playing',
      })),
  );

  constructor() {
    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      const context = canvas.getContext('2d');
      if (!context) return;

      const ratio = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      context.scale(ratio, ratio);

      this.ctx = context;
      this.draw();
    });
  }

  protected guess(letter: string): void {
    if (this.state() !== 'playing' || this.guessed().has(letter)) return;

    const next = new Set(this.guessed());
    next.add(letter);
    this.guessed.set(next);

    const word = this.current().word;
    const wrongCount = Array.from(next).filter((l) => !word.includes(l)).length;

    if (wrongCount >= MAX_WRONG_GUESSES) {
      this.state.set('lost');
    } else if (word.split('').every((char) => char === ' ' || next.has(char))) {
      this.state.set('won');
    }

    this.draw();
  }

  protected newWord(): void {
    this.current.set(pickWord());
    this.guessed.set(new Set());
    this.state.set('playing');
    this.draw();
  }

  private draw(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const wrong = this.wrongCount();

    ctx.clearRect(0, 0, 240, 260);

    ctx.strokeStyle = '#c8996b';
    ctx.lineWidth = 3;
    drawLine(ctx, 20, 250, 220, 250);

    ctx.fillStyle = '#fdf6ec';
    ctx.strokeStyle = '#5c3a24';
    ctx.lineWidth = 2;

    if (wrong >= 1) drawCircle(ctx, 120, 205, 45);
    if (wrong >= 2) drawCircle(ctx, 120, 145, 34);
    if (wrong >= 3) drawCircle(ctx, 120, 95, 24);
    if (wrong >= 4) drawDot(ctx, 112, 88, 2.5);
    if (wrong >= 5) drawDot(ctx, 128, 88, 2.5);
    if (wrong >= 6) drawNose(ctx, 120, 95);
    if (wrong >= 7) drawMouth(ctx, 120, 104);
    if (wrong >= 8) {
      ctx.strokeStyle = '#78350f';
      drawLine(ctx, 96, 145, 60, 120);
    }
    if (wrong >= 9) {
      ctx.strokeStyle = '#78350f';
      drawLine(ctx, 144, 145, 180, 120);
    }
    if (wrong >= 10) drawHat(ctx, 120, 74);
  }
}
