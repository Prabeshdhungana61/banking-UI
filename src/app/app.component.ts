import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatComponent } from './chat/chat.component';
import { CompanyWrapperComponent } from './company-wrapper/company-wrapper.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChatComponent, CompanyWrapperComponent, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
