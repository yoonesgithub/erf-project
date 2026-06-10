import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-day-picker',
  imports: [],
  templateUrl: './day-picker.html',
  styleUrl: './day-picker.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DayPicker {
  day = input<number>(1);
  pickDay(day: number) {
    this.setDay.emit(day)
  }
   setDay = output<number>();
}
