import { ChangeDetectionStrategy, Component, inject, input, OnInit, output } from '@angular/core';
import { DayPicker } from "./day-picker/day-picker";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Datepicker } from '../../../../logic/services/global/datepicker';
import { DatePickerConfig, DateRawValue } from '../../../../logic/models/global/global.models';
import { Carousel } from "../carousel/carousel";

@Component({
  selector: 'app-date-picker',
  imports: [
    DayPicker,
    ReactiveFormsModule,
    Carousel
],
  templateUrl: './date-picker.html',
  styleUrl: './date-picker.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DatePicker implements OnInit {
  fb = inject(FormBuilder);
  ds = inject(Datepicker);
  ngOnInit(): void {
    this.now = this.ds.shamsiDateToDateValue(this.ds.getShamsiFromGregorian(this.ds.now()));
    this.selectedDate = {...this.now};
    const nowDate = new Date();
    this.timeForm.patchValue({hour: nowDate.getHours().toString().padStart(2,'0'), min: nowDate.getMinutes().toString().padStart(2,'0')})
  }
  timeForm = this.fb.group({
    hour: ['00', [Validators.min(0), Validators.max(23)]],
    min: ['00', [Validators.min(0), Validators.max(60)]]
  })
  now: DateRawValue = {
    month: 0,
    day: 0,
    year: 0
  }
  selectedDate: DateRawValue = {
    month: 0,
    day: 0,
    year: 0
  }
  nextMonth() {
    this.selectedDate.month < 12 && this.selectedDate.month ++;
  }
  prevMonth() {
    this.selectedDate.month > 1 && this.selectedDate.month --;
  }
  nexYear() {
    this.selectedDate.year < (this.now.year + 50) && this.selectedDate.year ++;
  }
  prevYear() {
    this.selectedDate.year > (this.now.year - 50) && this.selectedDate.year --;
  }
  pickDay(day: number) {
    this.selectedDate.day = day
  }
  config = input<DatePickerConfig>({includeTime: false});
  emitValue = output<string>();
  close = output<void>();
  confirmDate() {
    const timeFormVal = this.timeForm.value;
    const timeFormStr = `T${timeFormVal.hour?.padStart(2,'0')}:${timeFormVal.min?.padStart(2,'0')}`;
    const gregorianValue = this.ds.shamsidateArrayToString(this.ds.getGregorianFromShamsi(this.selectedDate));
    const finalVal: string = this.config().includeTime ? `${gregorianValue}${timeFormStr}` : gregorianValue;
    this.emitValue.emit(finalVal);
    this.closeDatePicker();
  }
  closeDatePicker() {
    this.close.emit();
  }
   getYears(): number[] {
    const nowYear = this.now.year;
    return Array.from({ length: 101 }, (_, index) => nowYear - 51 + index);
  }
}
