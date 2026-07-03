import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'date',
})
export class JalaliDatePipe implements PipeTransform {
  transform(
    value: string | number | Date | null | undefined,
    showTime: boolean = false
  ): string {
    if (!value) return '';

    const date = new Date(value);

    // استفاده از Intl برای استخراج اجزای تاریخ با تقویم فارسی
    const formatter = new Intl.DateTimeFormat('fa-IR', {
      calendar: 'persian',
      numberingSystem: 'latn',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: showTime ? '2-digit' : undefined,
      minute: showTime ? '2-digit' : undefined,
      hour12: false // برای نمایش 24 ساعته
    });

    const parts = formatter.formatToParts(date);

    // استخراج مقادیر از قطعات جدا شده
    const year = parts.find(p => p.type === 'year')?.value;
    const month = parts.find(p => p.type === 'month')?.value;
    const day = parts.find(p => p.type === 'day')?.value;

    let result = `${year}/${month}/${day}`;

    if (showTime) {
      const hour = parts.find(p => p.type === 'hour')?.value;
      const minute = parts.find(p => p.type === 'minute')?.value;
      result += ` - ${hour}:${minute}`;
    }

    return result;
  }
}
