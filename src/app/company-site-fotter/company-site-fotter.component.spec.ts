import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanySiteFotterComponent } from './company-site-fotter.component';

describe('CompanySiteFotterComponent', () => {
  let component: CompanySiteFotterComponent;
  let fixture: ComponentFixture<CompanySiteFotterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanySiteFotterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompanySiteFotterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
