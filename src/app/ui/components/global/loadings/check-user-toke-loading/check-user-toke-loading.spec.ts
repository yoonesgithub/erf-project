import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckUserTokeLoading } from './check-user-toke-loading';

describe('CheckUserTokeLoading', () => {
  let component: CheckUserTokeLoading;
  let fixture: ComponentFixture<CheckUserTokeLoading>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckUserTokeLoading]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckUserTokeLoading);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
