import { Component } from '@angular/core';
import { LoadingService } from './modules/share/services/loading.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  isLoading = this.loadingService.isLoading$;

  constructor(private loadingService: LoadingService) {}
}
