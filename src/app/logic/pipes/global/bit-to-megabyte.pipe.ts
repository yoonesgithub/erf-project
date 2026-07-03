import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mb',
  standalone: true,
})
export class BitToMegabyte implements PipeTransform {
  transform(value: number): string {
    return `${(value / (1024 * 1024)).toFixed(2)} MB`;
  }
}
