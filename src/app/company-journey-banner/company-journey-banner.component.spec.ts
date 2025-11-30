import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyJourneyBannerComponent } from './company-journey-banner.component';

describe('CompanyJourneyBannerComponent', () => {
  let component: CompanyJourneyBannerComponent;
  let fixture: ComponentFixture<CompanyJourneyBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyJourneyBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompanyJourneyBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
