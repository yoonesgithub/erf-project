import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResolverLoadingProgressBar } from './resolver-loading-progress-bar';

describe('ResolverLoadingProgressBar', () => {
  let component: ResolverLoadingProgressBar;
  let fixture: ComponentFixture<ResolverLoadingProgressBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResolverLoadingProgressBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResolverLoadingProgressBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
