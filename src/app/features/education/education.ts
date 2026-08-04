import { Component, OnInit, inject, signal } from '@angular/core';
import { Slider } from '../../slider/slider';
import { Slide } from '../../slider/slide';
import { EducationService } from '../../core/services/education.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-education',
  imports: [Slider],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education implements OnInit {
  private readonly educationService = inject(EducationService);

  protected readonly loading = signal(true);
  protected readonly slides = signal<Slide[]>([]);

  ngOnInit(): void {
    this.educationService.getAll().subscribe((education) => {
      this.slides.set(
        education.map((entry) => ({
          id: entry._id,
          title: `${entry.degree} in ${entry.field}`,
          description: [
            entry.school,
            `${entry.startDate} – ${entry.endDate}`,
            ...(entry.achievements.length > 0 ? [entry.achievements.join('\n')] : []),
          ].join('\n'),
          image: entry.image ? `${environment.assetsBaseUrl}${entry.image}` : undefined,
        })),
      );
      this.loading.set(false);
    });
  }
}
