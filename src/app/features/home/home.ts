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

  /**
   * Hand-drawn isometric objects on the desk (laptop, pencil cup, card box, book, sticky
   * notes), rendered directly in the room's own coordinate space rather than through the
   * generic flat-icon loop, so they can be angled to match the desk's perspective.
   */
  private readonly projectsItem: DeskItem = {
    route: '/projects',
    label: 'Projects',
    icon: 'laptop',
    x: 46.13,
    y: 40.13,
    scale: 1.4,
  };
  private readonly skillsItem: DeskItem = {
    route: '/skills',
    label: 'Skills',
    icon: 'pen-cup',
    x: 57.25,
    y: 38.25,
    scale: 0.8,
  };
  private readonly experienceItem: DeskItem = {
    route: '/experience',
    label: 'Experience',
    icon: 'card-box',
    x: 47.5,
    y: 35.13,
    scale: 0.7,
  };
  private readonly aboutItem: DeskItem = {
    route: '/about',
    label: 'About Me',
    icon: 'book',
    x: 54.5,
    y: 34.5,
    scale: 0.8,
  };
  private readonly nowItem: DeskItem = {
    route: '/now',
    label: 'Now',
    icon: 'mug',
    x: 52.5,
    y: 39.0,
    scale: 0.8,
  };
  private readonly playgroundItem: DeskItem = {
    route: '/playground',
    label: 'Playground',
    icon: 'controller',
    x: 41.3,
    y: 46.1,
    scale: 0.75,
  };
  private readonly resumeItem: DeskItem = {
    route: '/resume',
    label: 'Resume',
    icon: 'resume',
    x: 39.28,
    y: 45.7,
    scale: 0.9,
  };
  private readonly contactItem: DeskItem = {
    route: '/contact',
    label: 'Contact',
    icon: 'envelope',
    x: 33.93,
    y: 49.06,
    scale: 0.8,
  };

  /** All hand-drawn now — nothing left in the generic flat-icon loop. */
  protected readonly deskItems: DeskItem[] = [];

  protected readonly allItems: DeskItem[] = [
    ...this.wallItems,
    this.projectsItem,
    this.skillsItem,
    this.experienceItem,
    this.aboutItem,
    this.nowItem,
    this.playgroundItem,
    this.resumeItem,
    this.contactItem,
    ...this.deskItems,
  ];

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
