import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardTemplateSideBar } from './dashboard-template-side-bar';

describe('DashboardTemplateSideBar', () => {
  let component: DashboardTemplateSideBar;
  let fixture: ComponentFixture<DashboardTemplateSideBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardTemplateSideBar],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardTemplateSideBar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
