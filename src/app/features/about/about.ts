import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { StoryChapter, StoryChapterService } from '../../core/services/story-chapter.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  private readonly storyChapterService = inject(StoryChapterService);

  protected readonly chapters = signal<StoryChapter[]>([]);
  protected readonly loading = signal(true);
  protected readonly activeIndex = signal(0);
  protected readonly direction = signal<'forward' | 'backward'>('forward');
  protected readonly opened = signal(false);
  protected readonly opening = signal(false);

  protected readonly activeChapter = computed(() => this.chapters()[this.activeIndex()]);
  protected readonly activeChapterParagraphs = computed(() => {
    const chapter = this.activeChapter();
    return chapter ? chapter.content.split('\n\n') : [];
  });
  protected readonly isFirst = computed(() => this.activeIndex() === 0);
  protected readonly isLast = computed(() => this.activeIndex() === this.chapters().length - 1);

  ngOnInit(): void {
    this.storyChapterService.getAll().subscribe((chapters) => {
      this.chapters.set(chapters);
      this.loading.set(false);
      this.preloadChapterImages(chapters);
    });
  }

  /**
   * Warms the browser's image cache for every chapter (not just the active one), so paging
   * through the timeline feels instant instead of waiting on each chapter's own image request.
   * Deferred to idle time so it never competes with the currently visible chapter's images.
   */
  private preloadChapterImages(chapters: StoryChapter[]): void {
    const urls = chapters.flatMap((chapter) =>
      chapter.images.map((image) => this.imageUrl(image.url)),
    );

    const run = () => {
      for (const url of urls) {
        const img = new Image();
        img.src = url;
      }
    };

    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run);
    } else {
      setTimeout(run, 200);
    }
  }

  protected goToChapter(index: number): void {
    if (index === this.activeIndex()) return;
    this.direction.set(index > this.activeIndex() ? 'forward' : 'backward');
    this.activeIndex.set(index);
  }

  protected next(): void {
    if (!this.isLast()) this.goToChapter(this.activeIndex() + 1);
  }

  protected previous(): void {
    if (!this.isFirst()) this.goToChapter(this.activeIndex() - 1);
  }

  protected hideBrokenImage(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  protected imageUrl(path: string): string {
    return `${environment.assetsBaseUrl}${path}`;
  }

  /** Company logos shouldn't be cropped by object-fit: cover like the photos are. */
  protected isLogoImage(path: string): boolean {
    return /tahzoo|kinsale|john-tyler|vcu/i.test(path);
  }

  protected dateRange(chapter: StoryChapter): string {
    return chapter.dateEnd ? `${chapter.dateStart} – ${chapter.dateEnd}` : chapter.dateStart;
  }

  protected openBook(): void {
    if (this.opening() || this.opened()) return;
    this.opening.set(true);
    setTimeout(() => this.opened.set(true), 2200);
  }
}
