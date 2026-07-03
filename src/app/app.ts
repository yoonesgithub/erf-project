import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { ResolverLoading } from './logic/services/global/resolver-loading';
import { ResolverLoadingProgressBar } from "./ui/components/global/loadings/resolver-loading-progress-bar/resolver-loading-progress-bar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastModule, ResolverLoadingProgressBar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  ngOnInit(): void {

  }
  protected readonly title = signal('project-1-scss');
  resolversLoading = inject(ResolverLoading);
}
