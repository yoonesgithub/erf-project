import { Component, input, output } from '@angular/core';
import { TooltipModule } from 'primeng/tooltip';
import { BitToMegabyte } from '../../../../logic/pipes/global/bit-to-megabyte.pipe';

@Component({
  selector: 'app-file-item',
    imports: [BitToMegabyte, TooltipModule],
  templateUrl: './file-item.html',
  styleUrl: './file-item.scss',
})
export class FileItem {
   file = input.required<File>();
  remove = output<void>();
}
