import { Component, OnInit, inject, signal } from '@angular/core';
import { Slider } from '../../slider/slider';
import { Slide } from '../../slider/slide';
import { Modal } from '../../shared/modal/modal';
import {
  ExperienceService,
  Experience as ExperienceModel,
} from '../../core/services/experience.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-experience',
  imports: [Slider, Modal],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience implements OnInit {
  private readonly experienceService = inject(ExperienceService);

  protected readonly loading = signal(true);
  protected readonly slides = signal<Slide[]>([]);
  protected readonly experiences = signal<ExperienceModel[]>([]);
  protected readonly selectedExperience = signal<ExperienceModel | null>(null);

  ngOnInit(): void {
    this.experienceService.getAll().subscribe((experiences) => {
      this.experiences.set(experiences);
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

  protected onSlideClick(slide: Slide): void {
    const experience = this.experiences().find((exp) => exp._id === slide.id);
    if (experience) this.selectedExperience.set(experience);
  }

  protected closeModal(): void {
    this.selectedExperience.set(null);
  }
}
