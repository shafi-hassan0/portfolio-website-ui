import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgTemplateOutlet } from '@angular/common';

interface DeskItem {
  route: string;
  label: string;
  icon: string;
  /** Position as a percentage of the isometric room scene (desktop only). */
  x: number;
  y: number;
  scale?: number;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly wallItems: DeskItem[] = [
    { route: '/education', label: 'Education', icon: 'frame-diploma', x: 37.5, y: 26.7 },
    { route: '/certifications', label: 'Certifications', icon: 'frame-cert', x: 62.5, y: 26.7 },
  ];

  protected readonly deskItems: DeskItem[] = [
    { route: '/projects', label: 'Projects', icon: 'laptop', x: 50, y: 55.6, scale: 1.4 },
    { route: '/resume', label: 'Resume', icon: 'resume', x: 45, y: 52.2, scale: 0.9 },
    { route: '/now', label: 'Now', icon: 'mug', x: 55, y: 52.2, scale: 0.8 },
    { route: '/contact', label: 'Contact', icon: 'envelope', x: 41.9, y: 48.9, scale: 0.8 },
    { route: '/skills', label: 'Skills', icon: 'pen-cup', x: 58.1, y: 48.9, scale: 0.8 },
    { route: '/playground', label: 'Playground', icon: 'controller', x: 46.3, y: 58.9, scale: 0.75 },
    { route: '/about', label: 'About Me', icon: 'book', x: 53.8, y: 58.9, scale: 0.8 },
    { route: '/experience', label: 'Experience', icon: 'card-box', x: 50, y: 47.2, scale: 0.7 },
  ];

  protected readonly allItems: DeskItem[] = [...this.wallItems, ...this.deskItems];
}
