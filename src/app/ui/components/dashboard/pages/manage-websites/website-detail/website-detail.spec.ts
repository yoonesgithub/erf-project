import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebsiteDetail } from './website-detail';

describe('WebsiteDetail', () => {
  let component: WebsiteDetail;
  let fixture: ComponentFixture<WebsiteDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebsiteDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WebsiteDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
