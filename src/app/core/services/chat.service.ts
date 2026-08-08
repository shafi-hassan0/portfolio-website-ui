import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { ApiResponse } from './api-response';

export interface ChatResponse {
  reply: string;
}

@Injectable({ providedIn: 'root' })
export class ChatService {
  private http = inject(HttpClient);

  private baseUrl = `${environment.apiBaseUrl}/chat`;

  sendMessage(message: string) {
    return this.http
      .post<ApiResponse<ChatResponse>>(this.baseUrl, { message })
      .pipe(map((res) => res.data));
  }
}
