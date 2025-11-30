import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-popup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-popup.component.html',
  styleUrl: './login-popup.component.css'
})
export class LoginPopupComponent {
  @Output() close = new EventEmitter<void>();

  userId = '';
  password = '';
  rememberMe = false;
  showPassword = false;

  signOn(): void {
    if (this.userId && this.password) {
      alert(`Logging in as ${this.userId}`);
      this.resetForm();
      this.close.emit();
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  resetForm(): void {
    this.userId = '';
    this.password = '';
    this.rememberMe = false;
    this.showPassword = false;
  }

  closeModal(): void {
    this.resetForm();
    this.close.emit();
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }
}
