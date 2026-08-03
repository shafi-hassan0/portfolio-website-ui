import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { ApiResponse } from './api-response';

export type SkillType =
  | 'language'
  | 'framework'
  | 'library'
  | 'database'
  | 'tool'
  | 'platform'
  | 'soft-skill';

export interface Skill {
  _id: string;
  name: string;
  skillType: SkillType;
  category: string;
  description: string;
  yearsExperience: number;
  proficiency: string;
  relatedProjects: string[];
  relatedExperience: string[];
  icon: string;
  order: number;
  published: boolean;
}

export interface SkillDetail extends Omit<Skill, 'relatedProjects' | 'relatedExperience'> {
  relatedProjects: unknown[];
  relatedExperience: unknown[];
}

@Injectable({ providedIn: 'root' })
export class SkillService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}/skills`;

  getAll(type?: SkillType) {
    let params = new HttpParams();
    if (type) params = params.set('type', type);
    return this.http
      .get<ApiResponse<Skill[]>>(this.baseUrl, { params })
      .pipe(map((res) => res.data));
  }

  getById(id: string) {
    const params = new HttpParams().set('expand', 'projects,experience');
    return this.http
      .get<ApiResponse<SkillDetail>>(`${this.baseUrl}/${id}`, { params })
      .pipe(map((res) => res.data));
  }
}
