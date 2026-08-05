import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Slide } from './slide';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardImage,
  MatCardContent,
} from '@angular/material/card';

@Component({
  selector: 'app-slider',
  imports: [CommonModule, MatCard, MatCardHeader, MatCardTitle, MatCardImage, MatCardContent],
  templateUrl: './slider.html',
  styleUrl: './slider.css',
})
export class Slider {
  slides = input.required<Slide[]>();
  clickable = input(false);
  variant = input<'default' | 'sticky-note'>('default');
  slideClick = output<Slide>();

  private readonly viewport = viewChild.required<ElementRef<HTMLDivElement>>('viewport');
  private readonly destroyRef = inject(DestroyRef);

  protected readonly containerWidth = signal(0);
  private readonly rawCurrentSlide = signal(0);

  /** Clamped so an in-flight data load (0 slides -> N slides) never leaves the index out of bounds. */
  protected readonly currentSlide = computed(() =>
    Math.min(this.rawCurrentSlide(), Math.max(this.slides().length - 1, 0)),
  );

  protected readonly isFirst = computed(() => this.currentSlide() === 0);
  protected readonly isLast = computed(() => this.currentSlide() >= this.slides().length - 1);

  constructor() {
    afterNextRender(() => {
      const el = this.viewport().nativeElement;
      this.containerWidth.set(el.clientWidth);

      const observer = new ResizeObserver((entries) => {
        const width = entries[0]?.contentRect.width;
        if (width) this.containerWidth.set(width);
      });
      observer.observe(el);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected readonly slidesContainerWidth = computed(() => ({
    width: `${this.slides().length * this.containerWidth()}px`,
    transform: `translateX(-${this.currentSlide() * this.containerWidth()}px)`,
  }));

  protected getSlideStyle() {
    return { width: `${this.containerWidth()}px` };
  }

  protected onCardClick(slide: Slide) {
    if (this.clickable()) this.slideClick.emit(slide);
  }

  nextSlide() {
    if (!this.isLast()) this.rawCurrentSlide.update((value) => value + 1);
  }

  previousSlide() {
    if (!this.isFirst()) this.rawCurrentSlide.update((value) => value - 1);
  }
}
