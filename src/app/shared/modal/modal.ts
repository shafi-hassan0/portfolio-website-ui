import { Component, HostListener, input, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {
  title = input<string>('');
  size = input<'default' | 'large'>('default');
  closed = output<void>();

  @HostListener('document:keydown.escape')
  protected onEscape() {
    this.closed.emit();
  }

  protected onBackdropClick() {
    this.closed.emit();
  }
}
