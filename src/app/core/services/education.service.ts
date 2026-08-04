import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { ApiResponse } from './api-response';

export interface Education {
  _id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  achievements: string[];
  published: boolean;
  image?: string;
}

@Injectable({ providedIn: 'root' })
export class EducationService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}/education`;

  getAll() {
    return this.http
      .get<ApiResponse<Education[]>>(this.baseUrl)
      .pipe(map((res) => res.data));
  }
}
