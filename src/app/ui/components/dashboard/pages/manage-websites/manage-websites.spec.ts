import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageWebsites } from './manage-websites';

describe('ManageWebsites', () => {
  let component: ManageWebsites;
  let fixture: ComponentFixture<ManageWebsites>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageWebsites],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageWebsites);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
