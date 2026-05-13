import { Component } from '@angular/core';
import { DashboardTemplateHeader } from "./dashboard-template-header/dashboard-template-header";
import { DashboardTemplateSideBar } from "./dashboard-template-side-bar/dashboard-template-side-bar";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard-template',
  imports: [DashboardTemplateHeader, DashboardTemplateSideBar, RouterOutlet],
  templateUrl: './dashboard-template.html',
  styleUrl: './dashboard-template.scss',
})
export class DashboardTemplate {}
