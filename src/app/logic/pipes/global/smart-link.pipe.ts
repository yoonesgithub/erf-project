import { Pipe, PipeTransform } from '@angular/core';
import { resolveLink } from '../../utility/global/global.utl';

@Pipe({
  name: 'smartLink',
  standalone: true,
})
export class SmartLinkPipe implements PipeTransform {
  transform(value: string): string {
    return resolveLink(value);
  }
}
