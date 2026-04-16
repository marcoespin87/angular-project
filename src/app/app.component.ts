import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MetricsDashboardComponent } from './metrics-dashboard/metrics-dashboard.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MetricsDashboardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'project';
}
