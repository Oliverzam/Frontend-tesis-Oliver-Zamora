import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // ✅ Está bien así
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'front-end';
}
