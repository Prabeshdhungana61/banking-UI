import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MenuItem {
  label: string;
  icon: string;
  route?: string;
}

@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './side-nav.component.html',
  styleUrl: './side-nav.component.css'
})
export class SideNavComponent {
  activeItem = 'home';

  menuItems: MenuItem[] = [
    { label: 'Home', icon: '🏠', route: '/home' },
    { label: 'Accounts', icon: '👤', route: '/accounts' },
    { label: 'Cards', icon: '💳', route: '/cards' },
    { label: 'Transfers', icon: '💸', route: '/transfers' },
    { label: 'Support', icon: '💬', route: '/support' }
  ];

  selectItem(label: string): void {
    this.activeItem = label.toLowerCase();
  }
}
