import { Component, OnInit, inject, signal } from '@angular/core';
import { Slider } from '../../slider/slider';
import { Slide } from '../../slider/slide';
import { ProjectService } from '../../core/services/project.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-projects',
  imports: [Slider],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  private readonly projectService = inject(ProjectService);

  protected readonly loading = signal(true);
  protected readonly slides = signal<Slide[]>([]);

  ngOnInit(): void {
    this.projectService.getAll().subscribe((projects) => {
      this.slides.set(
        projects.map((project) => {
          const link = project.demoUrl || project.githubUrl || undefined;
          const linkLabel = project.demoUrl
            ? 'View Demo'
            : project.githubUrl
              ? 'View on GitHub'
              : undefined;

          return {
            id: project._id,
            title: project.title,
            description: `${project.category} · ${project.status}\n\n${project.description}`,
            image: project.images[0]
              ? `${environment.assetsBaseUrl}${project.images[0].url}`
              : undefined,
            link,
            linkLabel,
          };
        }),
      );
      this.loading.set(false);
    });
  }
}
