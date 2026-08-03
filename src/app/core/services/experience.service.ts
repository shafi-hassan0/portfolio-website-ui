import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { ApiResponse } from './api-response';
import type { Skill } from './skill.service';

export interface Experience {
  _id: string;
  company: string;
  role: string;
  logo: string;
  location: string;
  employmentType: string;
  startDate: string;
  endDate: string | null;
  description: string;
  responsibilities: string[];
  skillsUsed: string[] | Skill[];
  order: number;
  published: boolean;
}

@Injectable({ providedIn: 'root' })
export class ExperienceService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}/experiences`;

  getAll(expandSkills = true) {
    let params = new HttpParams();
    if (expandSkills) params = params.set('expand', 'skills');
    return this.http
      .get<ApiResponse<Experience[]>>(this.baseUrl, { params })
      .pipe(map((res) => res.data));
  }

  getById(id: string, expandSkills = true) {
    let params = new HttpParams();
    if (expandSkills) params = params.set('expand', 'skills');
    return this.http
      .get<ApiResponse<Experience>>(`${this.baseUrl}/${id}`, { params })
      .pipe(map((res) => res.data));
  }
}
