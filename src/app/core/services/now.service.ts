import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { ApiResponse } from './api-response';

export interface NowUpdate {
  _id: string;
  currentlyLearning: string[];
  currentlyBuilding: string[];
  recentlyCompleted: string[];
  updatedDate: string;
}

@Injectable({ providedIn: 'root' })
export class NowService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}/now`;

  get() {
    return this.http
      .get<ApiResponse<NowUpdate>>(this.baseUrl)
      .pipe(map((res) => res.data));
  }
}
