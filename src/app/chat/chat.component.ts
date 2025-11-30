import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { ChatService } from './chat.service';

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  time?: string;
}

const STORAGE_KEY = 'chat_history';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css'],
  providers: [ChatService],
  animations: [
    trigger('slideUp', [
      transition(':enter', [
        style({ transform: 'translateY(100%)', opacity: 0 }),
        animate('500ms cubic-bezier(0.34, 1.56, 0.64, 1)', style({ transform: 'translateY(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('400ms cubic-bezier(0.25, 0.46, 0.45, 0.94)', style({ transform: 'translateY(100%)', opacity: 0 }))
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('300ms ease-in-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class ChatComponent implements OnInit, OnDestroy {

  messages: ChatMessage[] = [];
  userInput = '';
  isLoading = false;
  isOpen = false;

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.loadChatHistory();
  }

  ngOnDestroy(): void {
    this.saveChatHistory();
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
  }

  clearChat(): void {
    this.messages = [];
    localStorage.removeItem(STORAGE_KEY);
  }

  saveChatHistory(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.messages));
    } catch (error) {
      console.error('Error saving chat history:', error);
    }
  }

  loadChatHistory(): void {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        this.messages = JSON.parse(saved);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  }

  sendMessage(): void {
    const trimmed = this.userInput.trim();
    if (!trimmed) { return; }

    this.messages.push({
      sender: 'user',
      text: trimmed,
      time: this.getTime()
    });

    this.userInput = '';
    this.isLoading = true;

    this.chatService.sendMessage(trimmed).subscribe({
      next: (replyText: string) => {
        setTimeout(() => {
          this.messages.push({
            sender: 'bot',
            text: replyText,
            time: this.getTime()
          });
          this.isLoading = false;
          this.saveChatHistory();
        }, 800);
      },
      error: (err: any) => {
        console.error('Chat error', err);
        this.messages.push({
          sender: 'bot',
          text: 'Sorry, something went wrong. Please try again later.',
          time: this.getTime()
        });
        this.isLoading = false;
        this.saveChatHistory();
      }
    });
  }

  getTime(): string {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}
