import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { environment } from '../../../environments';

@Component({
  selector: 'app-catnavigation',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './catnavigation.component.html',
  styleUrl: './catnavigation.component.scss'
})
export class CatnavigationComponent {
  baseURL: string = environment.apiBaseUrl;

}
