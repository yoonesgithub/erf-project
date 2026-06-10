import { Pipe, PipeTransform } from '@angular/core';
import { compeleteApiMediaUrl } from '../../utility/global/api.utl';

@Pipe({
  name: 'apiUrl',
})
export class ApiUrlPipe implements PipeTransform {
  transform(incompleteUrl: string): string {
    return compeleteApiMediaUrl(incompleteUrl);;
  }
}
