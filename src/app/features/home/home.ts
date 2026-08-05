import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgTemplateOutlet } from '@angular/common';
import { RoomScene } from './room-scene/room-scene';

interface DeskItem {
  route: string;
  label: string;
  icon: string;
  /** Position as a percentage of the isometric room scene (desktop only). */
  x: number;
  y: number;
  scale?: number;
  /** Skew in degrees, for wall items only, to match the wall's isometric slant. */
  skew?: number;
}

interface FurnitureItem {
  key: string;
  route: string;
  label: string;
  /** Tooltip position as a percentage of the isometric room scene. */
  x: number;
  y: number;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, NgTemplateOutlet, RoomScene],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly wallItems: DeskItem[] = [
    {
      route: '/education',
      label: 'Education',
      icon: 'frame-diploma',
      x: 38.75,
      y: 21.25,
      skew: -24,
    },
    {
      route: '/certifications',
      label: 'Certifications',
      icon: 'frame-cert',
      x: 60,
      y: 21.25,
      skew: 24,
    },
  ];

  /** All hand-drawn now — nothing left in the generic flat-icon loop. */
  protected readonly deskItems: DeskItem[] = [];

  /**
   * Tooltips for the hand-drawn furniture objects render in a single shared overlay layer
   * (see home.html), positioned above every SVG on the page, so they can never be clipped
   * by another layer's own stacking context.
   */
  protected readonly furnitureItems: FurnitureItem[] = [
    { key: 'projects', route: '/projects', label: 'Projects', x: 42.19, y: 21.53 },
    { key: 'skills', route: '/skills', label: 'Skills', x: 49.84, y: 18.06 },
    { key: 'experience', route: '/experience', label: 'Experience', x: 46.2, y: 27.13 },
    { key: 'about', route: '/about', label: 'About Me', x: 53.64, y: 33.24 },
    { key: 'now', route: '/now', label: 'Now', x: 50.86, y: 39.31 },
    { key: 'playground', route: '/playground', label: 'Playground', x: 46.0, y: 43.73 },
    { key: 'resume', route: '/resume', label: 'Resume', x: 39.28, y: 45.7 },
    { key: 'contact', route: '/contact', label: 'Contact', x: 33.93, y: 49.06 },
  ];

  protected readonly hoveredFurnitureKey = signal<string | null>(null);

  protected readonly hoveredFurnitureItem = computed(() =>
    this.furnitureItems.find((item) => item.key === this.hoveredFurnitureKey()),
  );
}
