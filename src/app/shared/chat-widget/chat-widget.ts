import { AfterViewChecked, Component, ElementRef, ViewChild, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ChatService } from '../../core/services/chat.service';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

const GREETING =
  "Hi! I'm here to answer questions about Shafi's background, skills, and projects. What would you like to know?";

@Component({
  selector: 'app-chat-widget',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chat-widget.html',
  styleUrl: './chat-widget.css',
})
export class ChatWidget implements AfterViewChecked {
  private chatService = inject(ChatService);

  @ViewChild('messageList') private messageList?: ElementRef<HTMLDivElement>;

  isOpen = signal(false);
  messages = signal<ChatMessage[]>([{ role: 'assistant', text: GREETING }]);
  draft = '';
  sending = signal(false);
  error = signal<string | null>(null);

  private shouldScroll = false;

  toggle() {
    this.isOpen.update((open) => !open);
  }

  send() {
    const text = this.draft.trim();
    if (!text || this.sending()) return;

    this.messages.update((msgs) => [...msgs, { role: 'user', text }]);
    this.draft = '';
    this.error.set(null);
    this.sending.set(true);
    this.shouldScroll = true;

    this.chatService.sendMessage(text).subscribe({
      next: (res) => {
        this.messages.update((msgs) => [...msgs, { role: 'assistant', text: res.reply }]);
        this.sending.set(false);
        this.shouldScroll = true;
      },
      error: (err: HttpErrorResponse) => {
        const message =
          err.status === 429
            ? "You're sending messages a bit fast — give it a minute and try again."
            : (err.error?.error?.message ?? 'Something went wrong. Please try again.');
        this.error.set(message);
        this.sending.set(false);
        this.shouldScroll = true;
      },
    });
  }

  ngAfterViewChecked() {
    if (this.shouldScroll && this.messageList) {
      this.messageList.nativeElement.scrollTop = this.messageList.nativeElement.scrollHeight;
      this.shouldScroll = false;
    }
  }
}
