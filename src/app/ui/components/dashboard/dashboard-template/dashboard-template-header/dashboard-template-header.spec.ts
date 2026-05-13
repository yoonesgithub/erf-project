import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardTemplateHeader } from './dashboard-template-header';

describe('DashboardTemplateHeader', () => {
  let component: DashboardTemplateHeader;
  let fixture: ComponentFixture<DashboardTemplateHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardTemplateHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardTemplateHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
