import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { ApiResponse } from './api-response';

export interface StoryChapterImage {
  url: string;
  caption: string;
}

export interface StoryChapter {
  _id: string;
  chapterNumber: number;
  title: string;
  dateStart: string;
  dateEnd: string | null;
  content: string;
  images: StoryChapterImage[];
  order: number;
  published: boolean;
}

@Injectable({ providedIn: 'root' })
export class StoryChapterService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}/story-chapters`;

  getAll() {
    return this.http
      .get<ApiResponse<StoryChapter[]>>(this.baseUrl)
      .pipe(map((res) => res.data));
  }

  getById(id: string) {
    return this.http
      .get<ApiResponse<StoryChapter>>(`${this.baseUrl}/${id}`)
      .pipe(map((res) => res.data));
  }
}
