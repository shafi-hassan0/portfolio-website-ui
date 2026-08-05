import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillService, Skill, SkillDetail } from '../../core/services/skill.service';
import { Modal } from '../../shared/modal/modal';
import { environment } from '../../../environments/environment';

const PAGE_SIZE = 9;

@Component({
  selector: 'app-skills',
  imports: [CommonModule, Modal],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  private readonly skillService = inject(SkillService);

  protected readonly loading = signal(true);
  protected readonly skills = signal<Skill[]>([]);

  protected readonly selectedSkill = signal<SkillDetail | null>(null);
  protected readonly loadingDetail = signal(false);

  protected readonly pages = computed(() => {
    const skills = this.skills();
    const pages: Skill[][] = [];
    for (let i = 0; i < skills.length; i += PAGE_SIZE) {
      pages.push(skills.slice(i, i + PAGE_SIZE));
    }
    return pages;
  });

  private readonly rawCurrentPage = signal(0);
  protected readonly currentPage = computed(() =>
    Math.min(this.rawCurrentPage(), Math.max(this.pages().length - 1, 0)),
  );
  protected readonly isFirst = computed(() => this.currentPage() === 0);
  protected readonly isLast = computed(() => this.currentPage() >= this.pages().length - 1);

  protected readonly pagesContainerStyle = computed(() => ({
    width: `${this.pages().length * 100}%`,
    transform: `translateX(-${this.currentPage() * (100 / Math.max(this.pages().length, 1))}%)`,
  }));

  protected getPageStyle() {
    return { width: `${100 / Math.max(this.pages().length, 1)}%` };
  }

  ngOnInit(): void {
    this.skillService.getAll().subscribe((skills) => {
      this.skills.set(skills);
      this.loading.set(false);
    });
  }

  protected iconUrl(icon: string): string {
    return `${environment.assetsBaseUrl}${icon}`;
  }

  protected onSkillClick(skill: Skill): void {
    this.loadingDetail.set(true);
    this.skillService.getById(skill._id).subscribe((detail) => {
      this.selectedSkill.set(detail);
      this.loadingDetail.set(false);
    });
  }

  protected closeModal(): void {
    this.selectedSkill.set(null);
  }

  nextPage(): void {
    if (!this.isLast()) this.rawCurrentPage.update((v) => v + 1);
  }

  previousPage(): void {
    if (!this.isFirst()) this.rawCurrentPage.update((v) => v - 1);
  }
}
