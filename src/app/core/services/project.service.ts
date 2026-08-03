import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { ApiResponse } from './api-response';
import type { Skill } from './skill.service';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Planned';

export interface ProjectImage {
  url: string;
  caption: string;
}

export interface Project {
  _id: string;
  title: string;
  description: string;
  category: string;
  status: ProjectStatus;
  skillsUsed: string[] | Skill[];
  githubUrl: string;
  demoUrl: string;
  images: ProjectImage[];
  featured: boolean;
  dateCreated: string;
  published: boolean;
}

export interface ProjectFilters {
  category?: string;
  featured?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}/projects`;

  getAll(filters: ProjectFilters = {}) {
    let params = new HttpParams();
    if (filters.category) params = params.set('category', filters.category);
    if (filters.featured !== undefined) {
      params = params.set('featured', String(filters.featured));
    }
    return this.http
      .get<ApiResponse<Project[]>>(this.baseUrl, { params })
      .pipe(map((res) => res.data));
  }

  getById(id: string) {
    const params = new HttpParams().set('expand', 'skills');
    return this.http
      .get<ApiResponse<Project>>(`${this.baseUrl}/${id}`, { params })
      .pipe(map((res) => res.data));
  }
}
