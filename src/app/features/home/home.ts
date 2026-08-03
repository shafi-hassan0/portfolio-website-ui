import { Component } from '@angular/core';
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

@Component({
  selector: 'app-home',
  imports: [RouterLink, NgTemplateOutlet, RoomScene],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly wallItems: DeskItem[] = [
    { route: '/education', label: 'Education', icon: 'frame-diploma', x: 38.75, y: 21.25, skew: -24 },
    { route: '/certifications', label: 'Certifications', icon: 'frame-cert', x: 60, y: 21.25, skew: 24 },
  ];

  protected readonly deskItems: DeskItem[] = [
    { route: '/projects', label: 'Projects', icon: 'laptop', x: 46.13, y: 40.13, scale: 1.4 },
    { route: '/resume', label: 'Resume', icon: 'resume', x: 39.75, y: 41.25, scale: 0.9 },
    { route: '/now', label: 'Now', icon: 'mug', x: 52.5, y: 39.0, scale: 0.8 },
    { route: '/contact', label: 'Contact', icon: 'envelope', x: 35.0, y: 42.13, scale: 0.8 },
    { route: '/skills', label: 'Skills', icon: 'pen-cup', x: 57.25, y: 38.25, scale: 0.8 },
    { route: '/playground', label: 'Playground', icon: 'controller', x: 40.25, y: 37.0, scale: 0.75 },
    { route: '/about', label: 'About Me', icon: 'book', x: 54.5, y: 34.5, scale: 0.8 },
    { route: '/experience', label: 'Experience', icon: 'card-box', x: 47.5, y: 35.13, scale: 0.7 },
  ];

  protected readonly allItems: DeskItem[] = [...this.wallItems, ...this.deskItems];
}
