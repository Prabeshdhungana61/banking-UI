import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-company-site-fotter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './company-site-fotter.component.html',
  styleUrl: './company-site-fotter.component.css'
})
export class CompanySiteFotterComponent {
  currentYear = new Date().getFullYear();
}
