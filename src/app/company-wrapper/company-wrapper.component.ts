import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyHeroComponent } from '../company-hero/company-hero.component';
import { CompanyOfferComponent } from '../company-offer/company-offer.component';
import { CompanyJourneyBannerComponent } from '../company-journey-banner/company-journey-banner.component';
import { CompanySiteFotterComponent } from '../company-site-fotter/company-site-fotter.component';
import { SideNavComponent } from '../navigation/side-nav/side-nav.component';

@Component({
  selector: 'app-company-wrapper',
  standalone: true,
  imports: [
    CommonModule,
    CompanyHeroComponent,
    CompanyOfferComponent,
    CompanyJourneyBannerComponent,
    CompanySiteFotterComponent,
    SideNavComponent
  ],
  templateUrl: './company-wrapper.component.html',
  styleUrl: './company-wrapper.component.css'
})
export class CompanyWrapperComponent {}
