import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebsiteListItem } from './website-list-item';

describe('WebsiteListItem', () => {
  let component: WebsiteListItem;
  let fixture: ComponentFixture<WebsiteListItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebsiteListItem],
    }).compileComponents();

    fixture = TestBed.createComponent(WebsiteListItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
