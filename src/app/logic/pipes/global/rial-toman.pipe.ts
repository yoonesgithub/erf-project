import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rialToman'
})
export class RialTomanPipe implements PipeTransform {
  transform(value: number): string {
    const finalValue:number = (value / 10);
    return finalValue.toString();
  }
}
