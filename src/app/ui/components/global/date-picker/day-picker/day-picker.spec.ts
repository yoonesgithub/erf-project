import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayPicker } from './day-picker';

describe('DayPicker', () => {
  let component: DayPicker;
  let fixture: ComponentFixture<DayPicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DayPicker]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayPicker);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
