import { Component, OnInit, inject, signal } from '@angular/core';
import { Slider } from '../../slider/slider';
import { Slide } from '../../slider/slide';
import { NowService } from '../../core/services/now.service';

@Component({
  selector: 'app-now',
  imports: [Slider],
  templateUrl: './now.html',
  styleUrl: './now.css',
})
export class Now implements OnInit {
  private readonly nowService = inject(NowService);

  protected readonly loading = signal(true);
  protected readonly updatedDate = signal<string | null>(null);
  protected readonly slides = signal<Slide[]>([]);

  ngOnInit(): void {
    this.nowService.get().subscribe((now) => {
      this.updatedDate.set(now.updatedDate);
      this.slides.set([
        {
          id: 'currently-learning',
          title: 'Currently Learning',
          description: now.currentlyLearning.join('\n'),
        },
        {
          id: 'currently-building',
          title: 'Currently Building',
          description: now.currentlyBuilding.join('\n'),
        },
        {
          id: 'recently-completed',
          title: 'Recently Completed',
          description: now.recentlyCompleted.join('\n'),
        },
      ]);
      this.loading.set(false);
    });
  }
}
