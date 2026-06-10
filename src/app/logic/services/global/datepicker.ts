import { Injectable } from '@angular/core';
  import * as shamsi from 'shamsi-date-converter';
import { DateRawValue, DayType, MonthType } from '../../models/global/global.models';

@Injectable({
  providedIn: 'root'
})
export class Datepicker {
  now(): DateRawValue {
  const now = new Date().toLocaleDateString().split('/').map(Number)
  return {
    month: now[0],
    day: now[1],
    year: now[2]
  }
}
getShamsiFromGregorian(date: DateRawValue): [number, number, number] {
  return shamsi.gregorianToJalali(new Date(date.year, date.month - 1, date.day))
}
getGregorianFromShamsi(date: DateRawValue) {
  return shamsi.jalaliToGregorian(date.year, date.month as MonthType, date.day as DayType)
}
shamsiDateToDateValue(dateArray: [number, number, number]) {
  return {
    month: dateArray[1],
    day: dateArray[2],
    year: dateArray[0]
  }
}
 shamsidateArrayToString = (dateArray: [number, number, number]) =>
   dateArray.map((numberValue: number) => numberValue.toString().padStart(2,'0')).join('-');

  getCurrentDateTimeString(showTime: boolean = true) {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    const day = String(now.getDate()).padStart(2, '0');
    let nowStr = `${year}-${month}-${day}`;
    if(showTime) {
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      nowStr = `${nowStr}T${hours}:${minutes}`;
    }
    return nowStr;
}

 gregStringToShamsiString(value: string, includeTime: boolean = false) {
  if(value) {
    const initialVal = value?.split('T');
      const datePart = initialVal?.[0];
      const timePart = initialVal?.[1]?.slice(0,5) ?? '';
      const splittedDate = datePart?.split('-').map(Number);
      const dateStr = this.getShamsiFromGregorian({year: splittedDate[0], month: splittedDate[1], day: splittedDate[2]}).join('/');
      const finalVal = includeTime ? `${dateStr} ${timePart}` : dateStr;
      return finalVal;
  } else {
    return ''
  }
 }
 get nowShamsiDateStr() {
    const gregNowStr = this.getCurrentDateTimeString(false);
    return this.gregStringToShamsiString(gregNowStr);
 }
}
