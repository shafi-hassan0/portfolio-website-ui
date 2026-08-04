import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ContactService } from '../../core/services/contact.service';

interface Toast {
  type: 'success' | 'error';
  message: string;
}

const TOAST_DURATION_MS = 5000;

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private contactService = inject(ContactService);
  private destroyRef = inject(DestroyRef);

  name = '';
  email = '';
  message = '';

  sending = false;
  toast = signal<Toast | null>(null);

  private toastTimeout?: ReturnType<typeof setTimeout>;

  constructor() {
    this.destroyRef.onDestroy(() => clearTimeout(this.toastTimeout));
  }

  sendEmail() {
    if (!this.name || !this.email || !this.message) {
      this.showToast('error', 'Please fill out all fields.');
      return;
    }

    this.sending = true;

    this.contactService
      .sendMessage({
        name: this.name,
        email: this.email,
        message: this.message,
      })
      .subscribe({
        next: () => {
          this.showToast('success', 'Message sent successfully!');

          this.name = '';
          this.email = '';
          this.message = '';

          this.sending = false;
        },

        error: (err: HttpErrorResponse) => {
          const message =
            err.error?.error?.message ??
            'Failed to send message. Please try again later.';
          this.showToast('error', message);
          this.sending = false;
        },
      });
  }

  dismissToast() {
    clearTimeout(this.toastTimeout);
    this.toast.set(null);
  }

  private showToast(type: Toast['type'], message: string) {
    clearTimeout(this.toastTimeout);
    this.toast.set({ type, message });
    this.toastTimeout = setTimeout(() => this.toast.set(null), TOAST_DURATION_MS);
  }
}
