import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { ApiResponse } from './api-response';

export interface Certification {
  _id: string;
  name: string;
  issuer: string;
  dateEarned: string;
  credentialUrl: string;
  image: string;
  published: boolean;
}

@Injectable({ providedIn: 'root' })
export class CertificationService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}/certifications`;

  getAll() {
    return this.http
      .get<ApiResponse<Certification[]>>(this.baseUrl)
      .pipe(map((res) => res.data));
  }
}
