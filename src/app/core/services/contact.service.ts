import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { ApiResponse } from './api-response';

export interface ContactRequest {
  name: string;
  email: string;
  message: string;
}

export interface ContactResponse {
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private http = inject(HttpClient);

  private baseUrl = `${environment.apiBaseUrl}/contact`;

  sendMessage(contact: ContactRequest) {
    return this.http
      .post<ApiResponse<ContactResponse>>(this.baseUrl, contact)
      .pipe(map((res) => res.data));
  }
}
