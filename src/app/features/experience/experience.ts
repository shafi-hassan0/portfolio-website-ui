import { Component, OnInit, inject, signal } from '@angular/core';
import { Slider } from '../../slider/slider';
import { Slide } from '../../slider/slide';
import { ExperienceService } from '../../core/services/experience.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-experience',
  imports: [Slider],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience implements OnInit {
  private readonly experienceService = inject(ExperienceService);

  protected readonly loading = signal(true);
  protected readonly slides = signal<Slide[]>([]);

  ngOnInit(): void {
    this.experienceService.getAll().subscribe((experiences) => {
      this.slides.set(
        experiences.map((exp) => ({
          id: exp._id,
          title: `${exp.role} · ${exp.company}`,
          description: `${exp.location} — ${exp.employmentType}\n${exp.startDate} – ${exp.endDate ?? 'Present'}\n\n${exp.description}`,
          image: exp.logo ? `${environment.assetsBaseUrl}${exp.logo}` : undefined,
        })),
      );
      this.loading.set(false);
    });
  }
}
