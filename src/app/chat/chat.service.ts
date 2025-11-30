import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

interface ApiResponse {
  reply: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  // Replace with your actual API endpoint
  private apiUrl = 'https://api.openai.com/v1/chat/completions';
  // Or use a backend endpoint like: 'http://localhost:3000/api/chat'

  constructor(private http: HttpClient) { }

  sendMessage(message: string): Observable<string> {
    // For now, return mock response immediately to test chat flow
    const mockResponses = [
      'That\'s great! Tell me more.',
      'I understand. How can I help you with that?',
      'Interesting! What would you like to do next?',
      'I\'m here to help. What else can I assist you with?',
      'That sounds good. Anything else?'
    ];
    
    const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    return of(randomResponse);

    /* Original code with API fallback - commented out for debugging
    return this.http.post<ApiResponse>('http://localhost:3000/api/chat', { message }).pipe(
      map(response => response.reply),
      catchError(error => {
        console.error('API error:', error);
        // Fallback to mock response if API is not available
        return of(`Echo: "${message}". (API not connected - mock response)`);
      })
    );
    */
  }
}
