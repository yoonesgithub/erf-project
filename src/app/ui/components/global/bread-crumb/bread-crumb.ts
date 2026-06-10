import { ChangeDetectionStrategy, Component, input } from '@angular/core';
;
import { RouterLink } from '@angular/router';

export interface BreadCrumbLink {
  link: string,
  title: string
}

@Component({
  selector: 'app-bread-crumb',
  imports: [RouterLink],
  templateUrl: './bread-crumb.html',
  styleUrl: './bread-crumb.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadCrumb {
  links = input<BreadCrumbLink[]>()
}
