import { Component, OnInit, inject, signal } from '@angular/core';
import { Slider } from '../../slider/slider';
import { Slide } from '../../slider/slide';
import { CertificationService } from '../../core/services/certification.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-certifications',
  imports: [Slider],
  templateUrl: './certifications.html',
  styleUrl: './certifications.css',
})
export class Certifications implements OnInit {
  private readonly certificationService = inject(CertificationService);

  protected readonly loading = signal(true);
  protected readonly slides = signal<Slide[]>([]);

  ngOnInit(): void {
    this.certificationService.getAll().subscribe((certifications) => {
      this.slides.set(
        certifications.map((cert) => ({
          id: cert._id,
          title: cert.name,
          description: `Issued by ${cert.issuer} — ${cert.dateEarned}`,
          image: cert.image ? `${environment.assetsBaseUrl}${cert.image}` : undefined,
          link: cert.credentialUrl,
          linkLabel: 'View credential',
        })),
      );
      this.loading.set(false);
    });
  }
}
