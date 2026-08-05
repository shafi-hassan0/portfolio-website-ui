import { Component, ElementRef, afterNextRender, signal, viewChild } from '@angular/core';

interface ColorOption {
  name: string;
  value: string;
}

const COLORS: ColorOption[] = [
  { name: 'Yellow', value: '#f5c518' },
  { name: 'Blue', value: '#2563eb' },
  { name: 'Red', value: '#dc2626' },
  { name: 'Green', value: '#16a34a' },
  { name: 'Black', value: '#1c1917' },
  { name: 'Brown', value: '#78350f' },
];

@Component({
  selector: 'app-paint',
  standalone: true,
  imports: [],
  templateUrl: './paint.html',
  styleUrl: './paint.css',
})
export class Paint {
  protected readonly colors = COLORS;
  protected readonly activeColor = signal(COLORS[4].value);

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private ctx: CanvasRenderingContext2D | null = null;
  private drawing = false;
  private lastX = 0;
  private lastY = 0;

  constructor() {
    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      const context = canvas.getContext('2d');
      if (!context) return;

      const ratio = window.devicePixelRatio || 1;
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.scale(ratio, ratio);

      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, width, height);
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.lineWidth = 4;

      this.ctx = context;
    });
  }

  protected selectColor(color: string): void {
    this.activeColor.set(color);
  }

  protected startDraw(event: PointerEvent): void {
    (event.target as HTMLCanvasElement).setPointerCapture(event.pointerId);
    this.drawing = true;
    const { x, y } = this.getPosition(event);
    this.lastX = x;
    this.lastY = y;
  }

  protected draw(event: PointerEvent): void {
    if (!this.drawing || !this.ctx) return;
    const { x, y } = this.getPosition(event);
    this.ctx.strokeStyle = this.activeColor();
    this.ctx.beginPath();
    this.ctx.moveTo(this.lastX, this.lastY);
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
    this.lastX = x;
    this.lastY = y;
  }

  protected stopDraw(): void {
    this.drawing = false;
  }

  protected clearCanvas(): void {
    if (!this.ctx) return;
    const canvas = this.canvasRef().nativeElement;
    const { width, height } = canvas.getBoundingClientRect();
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(0, 0, width, height);
  }

  protected savePicture(): void {
    const canvas = this.canvasRef().nativeElement;
    const link = document.createElement('a');
    link.download = 'my-painting.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  private getPosition(event: PointerEvent): { x: number; y: number } {
    const rect = this.canvasRef().nativeElement.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }
}
