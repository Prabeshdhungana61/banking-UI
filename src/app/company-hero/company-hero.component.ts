import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginPopupComponent } from '../login-popup/login-popup.component';

@Component({
  selector: 'app-company-hero',
  standalone: true,
  imports: [CommonModule, LoginPopupComponent],
  templateUrl: './company-hero.component.html',
  styleUrls: ['./company-hero.component.css']
})
export class CompanyHeroComponent {
  isExploreOpen = false;
  isLearnOpen = false;
  isLoginOpen = false;

  openExplore(): void {
    this.isExploreOpen = true;
  }

  openLearn(): void {
    this.isLearnOpen = true;
  }

  openLogin(): void {
    this.isLoginOpen = true;
  }

  closeModals(): void {
    this.isExploreOpen = false;
    this.isLearnOpen = false;
  }

  closeLogin(): void {
    this.isLoginOpen = false;
  }
}
