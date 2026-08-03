import { Component, OnInit, ViewEncapsulation, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { forkJoin, map, switchMap } from 'rxjs';

interface RoomManifestEntry {
  file: string;
  zIndex: number;
  interactive: boolean;
  route?: string;
  label?: string;
}

type RoomManifest = Record<string, RoomManifestEntry>;

interface RoomLayer {
  key: string;
  zIndex: number;
  html: SafeHtml;
}

const ROOM_ASSETS_BASE = '/assets/room';

@Component({
  selector: 'app-room-scene',
  imports: [],
  templateUrl: './room-scene.html',
  styleUrl: './room-scene.css',
  encapsulation: ViewEncapsulation.None,
})
export class RoomScene implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly layers = signal<RoomLayer[]>([]);

  ngOnInit(): void {
    this.http
      .get<RoomManifest>(`${ROOM_ASSETS_BASE}/manifest.json`)
      .pipe(
        switchMap((manifest) => {
          const entries = Object.entries(manifest).filter(([, entry]) => !entry.interactive);
          const requests = entries.map(([key, entry]) =>
            this.http
              .get(`${ROOM_ASSETS_BASE}/${entry.file}`, { responseType: 'text' })
              .pipe(map((svg) => ({ key, zIndex: entry.zIndex, svg }))),
          );
          return forkJoin(requests);
        }),
      )
      .subscribe((results) => {
        const layers = results
          .map(({ key, zIndex, svg }) => ({
            key,
            zIndex,
            html: this.sanitizer.bypassSecurityTrustHtml(svg),
          }))
          .sort((a, b) => a.zIndex - b.zIndex);
        this.layers.set(layers);
      });
  }
}
